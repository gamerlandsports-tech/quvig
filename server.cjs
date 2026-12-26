const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { randomUUID, randomBytes, scryptSync, timingSafeEqual, createHash } = require('node:crypto');

const root = __dirname;
const isVercel = Boolean(process.env.VERCEL);
const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || '').trim();
const geminiApiKey = (process.env.GEMINI_API_KEY || '').trim();
const hasSupabase = Boolean(supabaseUrl && supabaseAnonKey);
const hasBlob = !hasSupabase && Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const blobApi = hasBlob ? require('@vercel/blob') : null;
const dataDir = process.env.QUVIG_DATA_DIR || (isVercel ? '/tmp/quvig-data' : path.join(root, 'data'));
const dataFile = path.join(dataDir, 'quvig.json');
if (!hasSupabase && !hasBlob) fs.mkdirSync(dataDir, { recursive: true });

function defaultPhotoFor(p) {
  const text = `${p.category || ''} ${p.name || ''}`.toLowerCase();
  if (/bebida|gaseosa|agua|jugo|cerveza|vino|soda|energizante/.test(text)) return '/rubros/bebidas.png';
  if (/limpieza|detergente|lavandina|desinfectante|esponja|trapo|escoba/.test(text)) return '/rubros/limpieza.png';
  if (/verduler|fruta|verdura|papa|tomate|cebolla|banana|manzana|naranja|lechuga/.test(text)) return '/rubros/verduleria.png';
  if (/helado|congelado|palito|bombón helado/.test(text)) return '/rubros/helados.png';
  if (/lácteo|lacteo|leche|yogur|queso|manteca|crema|dulce de leche/.test(text)) return '/rubros/lacteos.png';
  if (/carnic|carne|pollo|cerdo|asado|fiambre|jamón|salame|salchicha/.test(text)) return '/rubros/carniceria.png';
  return '/rubros/almacen.png';
}

function seedData() {
  const source = fs.readFileSync(path.join(root, 'catalog.js'), 'utf8');
  const original = JSON.parse(source.slice(source.indexOf('['), source.lastIndexOf(']') + 1));
  const usedCodes = new Set();
  return {
    products: original.map(p => {
      const sourceCode = String(p.source || '').match(/openfoodfacts\.org\/product\/(\d{8,14})(?:\/|$)/)?.[1] || '';
      const barcode = sourceCode && !usedCodes.has(sourceCode) ? sourceCode : '';
      if (barcode) usedCodes.add(barcode);
      const photo = p.photo ? '/fotos/' + (p.photoId || p.id) + '.jpg' : defaultPhotoFor(p);
      return {
        id: p.id, name: p.name, brand: p.brand || '', size: p.size || '',
        category: p.category || 'Otros', price: p.price, barcode, stock: null,
        weighted: Boolean(p.weighted), photo
      };
    }),
    sales: []
  };
}

function saveLocal(data) {
  fs.mkdirSync(dataDir, { recursive: true });
  const temp = dataFile + '.tmp';
  fs.writeFileSync(temp, JSON.stringify(data, null, 2));
  fs.renameSync(temp, dataFile);
}

async function save(data) {
  if (hasSupabase) {
    const res = await fetch(supabaseUrl.replace(/\/$/, '') + '/functions/v1/quvig-store', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + supabaseAnonKey,
        'apikey': supabaseAnonKey
      },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw Error('No se pudo guardar en Supabase (' + res.status + ').');
    return;
  }
  if (hasBlob) {
    await blobApi.put('quvig.json', JSON.stringify(data), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json'
    });
    return;
  }
  saveLocal(data);
}
const presentationTypes = ['granel','fabrica','unidad','sin-clasificar'];
function isBulkProduct(p) {
  if (p.weighted) return true;
  if (String(p.brand || '').toLowerCase() === 'a granel') return true;
  if (String(p.size || '').toLowerCase() === '1 kg' && ['Verdulería', 'Carnicería', 'Fiambres y quesos', 'A granel'].includes(p.category)) return true;
  return false;
}
function presentationOf(p) {
  if (presentationTypes.includes(p.presentationType)) {
    if (p.presentationType === 'sin-clasificar' && isBulkProduct(p)) return 'granel';
    return p.presentationType;
  }
  if (isBulkProduct(p)) return 'granel';
  if (p.barcode || String(p.size || '').toLowerCase()==='envase') return 'fabrica';
  return 'sin-clasificar';
}
function normalizeData(data) {
  data.products=(data.products||[]).map(p=>{
    const presentationType=presentationOf(p);
    return {...p,presentationType,weighted:presentationType==='granel',photo:p.photo||defaultPhotoFor(p)};
  });
  data.settings={
    cashDiscount:Math.max(0,Math.min(100,Number(data.settings?.cashDiscount)||0)),
    deliveryMode:data.settings?.deliveryMode==='app'?'app':'propio',
    deliveryFee:Math.max(0,Number(data.settings?.deliveryFee)||0)
  };
  data.shifts=Array.isArray(data.shifts)?data.shifts:[];
  data.orders=Array.isArray(data.orders)?data.orders:[];
  data.registers=Array.isArray(data.registers)?data.registers:[{id:'caja-1',name:'Caja 1',openingCash:0}];
  data.cashiers=Array.isArray(data.cashiers)?data.cashiers:[];
  data.cashierSessions=Array.isArray(data.cashierSessions)?data.cashierSessions:[];
  data.creditCustomers=Array.isArray(data.creditCustomers)?data.creditCustomers:[];
  data.creditEntries=Array.isArray(data.creditEntries)?data.creditEntries:[];
  data.creditPayments=Array.isArray(data.creditPayments)?data.creditPayments:[];
  return data;
}
function currentProductPrice(data, id, fallbackPrice) {
  const p = data.products.find(x => x.id === id);
  if (!p) return fallbackPrice;
  return p.offerPrice && p.offerPrice < p.price ? p.offerPrice : p.price;
}
function enrichCredit(data) {
  const entries = data.creditEntries.map(e => {
    const lines = (e.lines || []).map(l => {
      const unitPrice = currentProductPrice(data, l.id, l.price);
      const currentSubtotal = roundMoney(unitPrice * l.qty);
      return { ...l, currentPrice: unitPrice, currentSubtotal };
    });
    const currentTotal = roundMoney(lines.reduce((n, l) => n + l.currentSubtotal, 0));
    return { ...e, lines, currentTotal };
  });
  const customers = data.creditCustomers.map(c => {
    const custEntries = entries.filter(e => e.customerId === c.id && !e.paidAt);
    const payments = data.creditPayments.filter(p => p.customerId === c.id);
    const paidCredit = roundMoney(payments.filter(p => !p.appliedToEntryId).reduce((n, p) => n + p.amount, 0));
    const rawDebt = roundMoney(custEntries.reduce((n, e) => n + e.currentTotal, 0));
    const balance = roundMoney(Math.max(0, rawDebt - paidCredit));
    return { ...c, rawDebt, paidCredit, balance, pendingCount: custEntries.length };
  });
  return { customers, entries: entries.slice().sort((a, b) => b.date.localeCompare(a.date)), payments: data.creditPayments.slice().sort((a, b) => b.date.localeCompare(a.date)) };
}
async function read() {
  if (hasSupabase) {
    const res = await fetch(supabaseUrl.replace(/\/$/, '') + '/functions/v1/quvig-store', {
      method: 'GET',
      headers: {
        'Authorization': 'Bearer ' + supabaseAnonKey,
        'apikey': supabaseAnonKey
      }
    });
    if (!res.ok) throw Error('No se pudo leer desde Supabase (' + res.status + ').');
    const payload = await res.json();
    if (payload && payload.exists && payload.data) {
      return normalizeData(payload.data);
    }
    const initial = seedData();
    await save(initial);
    return normalizeData(initial);
  }
  if (hasBlob) {
    try {
      const result = await blobApi.get('quvig.json', { access: 'private', useCache: false });
      if (result && result.statusCode === 200) {
        const text = await new Response(result.stream).text();
        return normalizeData(JSON.parse(text));
      }
    } catch (e) {
      if (e?.name !== 'BlobNotFoundError' && !/not found/i.test(String(e?.message || ''))) throw e;
    }
    const initial = seedData();
    await save(initial);
    return normalizeData(initial);
  }
  if (!fs.existsSync(dataFile)) saveLocal(seedData());
  return normalizeData(JSON.parse(fs.readFileSync(dataFile, 'utf8')));
}
const roundMoney=n=>Math.round(n*100)/100;
function registerFor(data,id) {
  if(!id)return null;
  const register=data.registers.find(r=>r.id===id);
  if(!register)throw Error('Caja inexistente.');
  return register;
}
function shiftFor(data,operator,register=null) {
  if(register){
    const active=data.shifts.find(s=>!s.endedAt&&s.registerId===register.id&&s.operator===operator);
    if(active)return active;
    const legacy=data.shifts.find(s=>!s.endedAt&&!s.registerId&&s.operator===operator&&operator===register.name);
    if(legacy){legacy.registerId=register.id;legacy.registerName=register.name;legacy.movements=legacy.movements||[];return legacy;}
    return null;
  }
  return data.shifts.find(s=>!s.endedAt&&!s.registerId&&s.operator===operator);
}
function openShift(data,operator,openingCash=0,register=null) {
  const shift={id:randomUUID(),operator,registerId:register?.id||null,registerName:register?.name||operator,
    startedAt:new Date().toISOString(),openingCash,movements:[],endedAt:null};
  data.shifts.push(shift); return shift;
}
function shiftSummary(data,shift) {
  if(!shift)return null;
  const sales=data.sales.filter(s=>s.shiftId===shift.id);
  const payments={};
  const sellers={};
  for(const s of sales)payments[s.payment]=roundMoney((payments[s.payment]||0)+s.total);
  for(const s of sales){const name=s.operator||'Sin vendedor'; sellers[name]=roundMoney((sellers[name]||0)+s.total);}
  const movements=shift.movements||[];
  const cashIn=roundMoney(movements.filter(m=>m.type==='ingreso').reduce((n,m)=>n+m.amount,0));
  const cashOut=roundMoney(movements.filter(m=>m.type==='retiro').reduce((n,m)=>n+m.amount,0));
  return {...shift,count:sales.length,total:roundMoney(sales.reduce((n,s)=>n+s.total,0)),payments,
    sellers,movements,cashIn,cashOut,expectedCash:roundMoney(shift.openingCash+(payments.Efectivo||0)+cashIn-cashOut),
    sales:sales.map(s=>({id:s.id,date:s.date,operator:s.operator,payment:s.payment,total:s.total})).reverse()};
}
function operatorName(value) {
  const name=String(value||'').trim().slice(0,70);
  if(!name)throw Error('Ingresá el nombre del vendedor o caja.');
  return name;
}
function cashValue(value) {
  const n=Number(value);
  if(value===''||value==null||!Number.isFinite(n)||n<0)throw Error('Ingresá un importe de efectivo válido.');
  return roundMoney(n);
}
function sessionToken(req){return String(req.headers.authorization||'').replace(/^Bearer\s+/i,'').trim();}
function tokenHash(token){return createHash('sha256').update(token).digest('hex');}
function activeCashierSession(req,data){const token=sessionToken(req);if(!token)return null;const hash=tokenHash(token);return data.cashierSessions.find(s=>s.tokenHash===hash&&!s.endedAt)||null;}
const send = (res, status, value) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(value));
};
function productFields(body) {
  const name = String(body.name || '').trim();
  const price = Number(body.price);
  const stock = body.stock === '' || body.stock == null ? null : Number(body.stock);
  const offerPrice=body.offerPrice===''||body.offerPrice==null?null:Number(body.offerPrice);
  if (!name || !Number.isFinite(price) || price <= 0 || (stock !== null && (!Number.isFinite(stock) || stock < 0)) || (offerPrice!==null&&(!Number.isFinite(offerPrice)||offerPrice<=0||offerPrice>=price))) throw Error('Ingresá nombre y precios válidos. El precio de oferta debe ser menor al precio normal.');
  const presentationType=presentationTypes.includes(body.presentationType)?body.presentationType:(body.weighted?'granel':'sin-clasificar');
  const rawPhoto=typeof body.photo==='string'?body.photo.trim():'';
  const photo=rawPhoto&&(/^(\/fotos\/|\/rubros\/|data:image\/(png|jpeg|webp);base64,)/.test(rawPhoto))&&rawPhoto.length<=700000?rawPhoto:'';
  return { name: name.slice(0, 120), brand: String(body.brand || '').trim().slice(0, 80),
    size: String(body.size || '').trim().slice(0, 40), category: String(body.category || 'Otros').trim().slice(0, 60),
    price: Math.round(price * 100) / 100, offerPrice:offerPrice===null?null:Math.round(offerPrice*100)/100, stock, barcode: String(body.barcode || '').trim().slice(0, 100), presentationType, weighted: presentationType==='granel', photo };
}
async function bodyOf(req) {
  let body = '';
  for await (const chunk of req) { body += chunk; if (body.length > 3000000) throw Error('Solicitud demasiado grande.'); }
  return JSON.parse(body || '{}');
}
const mime = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.png':'image/png' };
const handleRequest=async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const route = url.pathname;
    if(route==='/api/cashiers'&&req.method==='GET')return send(res,200,(await read()).cashiers.map(({pinSalt,pinHash,...c})=>c));
    if(route==='/api/cashiers'&&req.method==='POST'){
      const body=await bodyOf(req),data=await read(),name=String(body.name||'').trim().slice(0,70),username=String(body.username||'').trim().toLowerCase().slice(0,40),pin=String(body.pin||'');
      if(!name||!username||!/^\d{4,8}$/.test(pin))throw Error('Ingresá nombre, usuario y PIN de 4 a 8 dígitos.');
      if(data.cashiers.some(c=>c.username===username))throw Error('Ese usuario ya existe.');
      const register=registerFor(data,body.registerId);if(!register)throw Error('Elegí una caja para el cajero.');
      const expectedStartTime=/^\d{2}:\d{2}$/.test(String(body.expectedStartTime||''))?String(body.expectedStartTime):'09:00';
      const pinSalt=randomBytes(16).toString('hex'),pinHash=scryptSync(pin,pinSalt,64).toString('hex');
      const cashier={id:randomUUID(),name,username,pinSalt,pinHash,registerId:register.id,expectedStartTime,active:true,createdAt:new Date().toISOString()};
      data.cashiers.push(cashier);await save(data);const {pinSalt:salt,pinHash:hash,...safe}=cashier;return send(res,201,safe);
    }
    if(route==='/api/cashiers/schedule'&&req.method==='POST'){
      const body=await bodyOf(req),data=await read(),cashier=data.cashiers.find(c=>c.id===body.id);
      if(!cashier)throw Error('Cajero inexistente.');
      if(body.expectedStartTime!==undefined){
        if(!/^\d{2}:\d{2}$/.test(String(body.expectedStartTime)))throw Error('Ingresá un horario válido (HH:MM).');
        cashier.expectedStartTime=String(body.expectedStartTime);
      }
      if(body.registerId) cashier.registerId=registerFor(data,body.registerId).id;
      if(typeof body.active==='boolean') cashier.active=body.active;
      await save(data);
      const {pinSalt,pinHash,...safe}=cashier;
      return send(res,200,safe);
    }
    if(route==='/api/cashiers/report'&&req.method==='GET'){
      const data=await read(),cashierId=url.searchParams.get('cashierId');
      const cashier=data.cashiers.find(c=>c.id===cashierId);
      if(!cashier)throw Error('Cajero inexistente.');
      const shifts=data.shifts.filter(s=>s.cashierId===cashier.id||(!s.cashierId&&s.operator===cashier.name)).sort((a,b)=>b.startedAt.localeCompare(a.startedAt));
      const shiftIds=new Set(shifts.map(s=>s.id));
      const salesList=data.sales.filter(s=>shiftIds.has(s.shiftId)||s.operator===cashier.name).sort((a,b)=>b.date.localeCompare(a.date));
      const {pinSalt,pinHash,...safe}=cashier;
      return send(res,200,{cashier:safe,shifts,sales:salesList});
    }
    if(route==='/api/cashiers/login'&&req.method==='POST'){
      const body=await bodyOf(req),data=await read(),username=String(body.username||'').trim().toLowerCase(),cashier=data.cashiers.find(c=>c.username===username&&c.active);
      if(!cashier)throw Error('Usuario o PIN incorrecto.');
      const pin=String(body.pin||''),candidate=scryptSync(pin,cashier.pinSalt,64),stored=Buffer.from(cashier.pinHash,'hex');
      if(stored.length!==candidate.length||!timingSafeEqual(stored,candidate))throw Error('Usuario o PIN incorrecto.');
      const register=registerFor(data,cashier.registerId),handoffAt=new Date().toISOString();
      for(const previous of data.cashierSessions.filter(s=>!s.endedAt&&data.cashiers.find(c=>c.id===s.cashierId)?.registerId===cashier.registerId)){
        const oldShift=data.shifts.find(s=>s.id===previous.shiftId);if(oldShift&&!oldShift.endedAt){oldShift.endedAt=handoffAt;oldShift.endedBy='cambio de cajero';oldShift.countedCash=shiftSummary(data,oldShift).expectedCash;oldShift.difference=0;}previous.endedAt=handoffAt;
      }
      const shift=openShift(data,cashier.name,register?.openingCash||0,register);shift.cashierId=cashier.id;shift.cashierUsername=cashier.username;
      const token=randomBytes(32).toString('hex'),session={id:randomUUID(),cashierId:cashier.id,shiftId:shift.id,startedAt:shift.startedAt,tokenHash:tokenHash(token),endedAt:null};
      data.cashierSessions.push(session);await save(data);return send(res,200,{token,cashier:{id:cashier.id,name:cashier.name,username:cashier.username,registerId:cashier.registerId},shiftId:shift.id,startedAt:session.startedAt});
    }
    if(route==='/api/cashiers/session'&&req.method==='GET'){
      const data=await read(),session=activeCashierSession(req,data);if(!session)return send(res,401,{error:'La sesión de cajero terminó. Iniciá sesión otra vez.'});
      const cashier=data.cashiers.find(c=>c.id===session.cashierId),shift=data.shifts.find(s=>s.id===session.shiftId);if(!cashier||!shift)return send(res,401,{error:'No se encontró el turno del cajero.'});
      return send(res,200,{cashier:{id:cashier.id,name:cashier.name,username:cashier.username,registerId:cashier.registerId},shiftId:shift.id,startedAt:session.startedAt});
    }
    if(route==='/api/cashiers/logout'&&req.method==='POST'){
      const data=await read(),session=activeCashierSession(req,data);if(!session)return send(res,401,{error:'La sesión de cajero ya está cerrada.'});
      const endedAt=new Date().toISOString(),shift=data.shifts.find(s=>s.id===session.shiftId);if(shift&&!shift.endedAt){shift.endedAt=endedAt;shift.endedBy='logout';shift.countedCash=shiftSummary(data,shift).expectedCash;shift.difference=0;}
      session.endedAt=endedAt;await save(data);return send(res,200,{endedAt});
    }
    if(route==='/api/cashiers/attendance'&&req.method==='GET'){
      const data=await read(),date=url.searchParams.get('date')||new Date().toISOString().slice(0,10);
      return send(res,200,data.shifts.filter(s=>s.cashierId&&s.startedAt.slice(0,10)===date).map(s=>({cashierId:s.cashierId,name:s.operator,username:s.cashierUsername,startedAt:s.startedAt,endedAt:s.endedAt||null,registerName:s.registerName,shiftId:s.id})).sort((a,b)=>a.startedAt.localeCompare(b.startedAt)));
    }
    if (route === '/api/products' && req.method === 'GET') return send(res, 200, (await read()).products);
    if (route === '/api/recognize-photo' && req.method === 'POST') {
      if (!geminiApiKey) return send(res, 503, { error: 'Falta configurar GEMINI_API_KEY en Vercel para identificar productos por foto.' });
      const body = await bodyOf(req);
      const rawImg = String(body.image || '').trim();
      const match = rawImg.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
      if (!match) throw Error('Imagen inválida para analizar.');
      const [, mimeType, base64Data] = match;
      const prompt = 'Mirás el frame en vivo de la cámara de un comercio. Si NO hay un producto claro de almacén, verdulería, bebidas, lácteos, limpieza, carnicería o kiosco en el centro, respondé {"productName":"","brand":"","category":"","keywords":[]}. Si SÍ hay un producto claro, respondé ÚNICAMENTE JSON válido sin markdown: {"productName":"nombre corto en español argentino (ej: papa, banana, yogur, yerba mate, gaseosa cola)","brand":"marca visible o vacío","category":"rubro probable","keywords":["palabra1","palabra2","palabra3"]}';
      const gRes = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=' + encodeURIComponent(geminiApiKey), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }, { inlineData: { mimeType, data: base64Data } }] }],
          generationConfig: { temperature: 0.1, responseMimeType: 'application/json' }
        })
      });
      if (!gRes.ok) {
        const errText = await gRes.text().catch(() => '');
        return send(res, gRes.status === 429 ? 429 : 502, { error: gRes.status === 429 ? 'Se alcanzó el límite temporal gratuito de Gemini. Probá en unos segundos.' : 'No se pudo analizar la foto (' + gRes.status + '). ' + errText.slice(0, 120) });
      }
      const gJson = await gRes.json();
      const rawText = gJson?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      let detected = {};
      try { detected = JSON.parse(rawText); } catch {}
      const normText = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
      const searchTerms = [
        ...normText(detected.productName).split(/\s+/),
        ...normText(detected.brand).split(/\s+/),
        ...(Array.isArray(detected.keywords) ? detected.keywords.flatMap(k => normText(k).split(/\s+/)) : [])
      ].filter(w => w.length >= 3);
      const data = await read();
      const scored = data.products.map(p => {
        const hay = normText([p.name, p.brand, p.size, p.category].join(' '));
        const nameN = normText(p.name), brandN = normText(p.brand);
        let score = 0;
        for (const term of new Set(searchTerms)) {
          if (nameN.includes(term)) score += 10;
          else if (brandN && brandN.includes(term)) score += 8;
          else if (hay.includes(term)) score += 4;
        }
        return { p, score };
      }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 6);
      return send(res, 200, { detected, matches: scored.map(x => x.p) });
    }
    if (route === '/api/credit' && req.method === 'GET') return send(res, 200, enrichCredit(await read()));
    if (route === '/api/credit/customers' && req.method === 'POST') {
      const body=await bodyOf(req), data=await read();
      const name=String(body.name||'').trim().slice(0,80);
      const dni=String(body.dni||'').replace(/\D+/g,'').slice(0,12);
      const phone=String(body.phone||'').trim().slice(0,40);
      const address=String(body.address||'').trim().slice(0,180);
      const notes=String(body.notes||'').trim().slice(0,200);
      if(!name||dni.length<6)throw Error('Ingresá nombre completo y DNI válido (solo números, mínimo 6 dígitos).');
      const existing=body.id?data.creditCustomers.find(c=>c.id===body.id):null;
      if(body.id&&!existing)throw Error('Cliente de fiado inexistente.');
      if(data.creditCustomers.some(c=>c.dni===dni&&c.id!==body.id))throw Error('Ya existe un cliente registrado con ese DNI.');
      const code='QUVIG-DNI-'+dni;
      const customer=existing?Object.assign(existing,{name,dni,phone,address,notes,code}):{id:randomUUID(),name,dni,phone,address,notes,code,createdAt:new Date().toISOString()};
      if(!existing)data.creditCustomers.push(customer);
      await save(data); return send(res,existing?200:201,customer);
    }
    if (route === '/api/credit/pay' && req.method === 'POST') {
      const body=await bodyOf(req), data=await read();
      const customer=data.creditCustomers.find(c=>c.id===body.customerId);
      if(!customer)throw Error('Cliente de fiado inexistente.');
      const amount=cashValue(body.amount);
      if(amount<=0)throw Error('Ingresá un importe mayor a cero.');
      const paymentMethod=['Efectivo','Débito','Crédito','Transferencia','Otro'].includes(body.payment)?body.payment:'Efectivo';
      const enriched=enrichCredit(data);
      const custState=enriched.customers.find(c=>c.id===customer.id);
      if(amount>=custState.balance-0.01){
        const now=new Date().toISOString();
        for(const e of data.creditEntries) if(e.customerId===customer.id&&!e.paidAt) e.paidAt=now;
        for(const p of data.creditPayments) if(p.customerId===customer.id&&!p.appliedToEntryId) p.appliedToEntryId=now;
        data.creditPayments.push({id:randomUUID(),customerId:customer.id,amount:custState.balance,payment:paymentMethod,date:now,operator:String(body.operator||'Caja').slice(0,70),appliedToEntryId:now});
      } else {
        data.creditPayments.push({id:randomUUID(),customerId:customer.id,amount,payment:paymentMethod,date:new Date().toISOString(),operator:String(body.operator||'Caja').slice(0,70),appliedToEntryId:null});
      }
      await save(data); return send(res,200,enrichCredit(data));
    }
    if (route === '/api/sales' && req.method === 'GET') return send(res, 200, (await read()).sales);
    if (route === '/api/settings' && req.method === 'GET') return send(res, 200, (await read()).settings);
    if (route === '/api/registers' && req.method === 'GET') return send(res,200,(await read()).registers);
    if (route === '/api/registers' && req.method === 'POST') {
      const body=await bodyOf(req), data=await read(), name=String(body.name||'').trim().slice(0,70);
      const openingCash=cashValue(body.openingCash);
      if(!name)throw Error('Ingresá un nombre para la caja.');
      const existing=body.id?data.registers.find(r=>r.id===body.id):null;
      if(body.id&&!existing)throw Error('Caja inexistente.');
      if(data.registers.some(r=>r.name.toLowerCase()===name.toLowerCase()&&r.id!==body.id))throw Error('Ya existe una caja con ese nombre.');
      const register=existing?Object.assign(existing,{name,openingCash}):{id:randomUUID(),name,openingCash};
      if(!existing)data.registers.push(register);
      await save(data); return send(res,200,register);
    }
    if (route === '/api/client-link' && req.method === 'GET') {
      const data=await read(), register=registerFor(data,url.searchParams.get('registerId'));
      const host=String(req.headers.host||'127.0.0.1'), requestedHost=host.replace(/^\[|\]$/g,'').split(':')[0];
      let linkHost=requestedHost;
      if(['localhost','127.0.0.1','::1'].includes(requestedHost)){
        const interfaces=os.networkInterfaces();
        const ips=Object.values(interfaces).flat().filter(x=>x&&!x.internal&&x.family==='IPv4').map(x=>x.address);
        linkHost=ips.find(ip=>ip.startsWith('192.168.')||ip.startsWith('10.')||/^172\.(1[6-9]|2\d|3[01])\./.test(ip))||ips[0]||requestedHost;
      }
      const proto=String(req.headers['x-forwarded-proto']||'http').split(',')[0];
      const base=proto+'://'+(linkHost.includes(':')?'['+linkHost+']':linkHost)+':'+(host.includes(':')?host.split(':').at(-1):'3010');
      const link=new URL(base+'/'); link.searchParams.set('caja',register.id); link.hash='catalogo';
      return send(res,200,{url:link.toString(),register});
    }
    if (route === '/api/delivery' && req.method === 'GET') {
      const data=await read();
      const orders=data.orders.filter(o=>o.type==='delivery').sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
      return send(res,200,{settings:data.settings,orders});
    }
    if (route === '/api/delivery/settings' && req.method === 'POST') {
      const body=await bodyOf(req), data=await read();
      data.settings.deliveryMode=body.deliveryMode==='app'?'app':'propio';
      data.settings.deliveryFee=Math.max(0,roundMoney(Number(body.deliveryFee)||0));
      await save(data); return send(res,200,data.settings);
    }
    const deliveryOrder=route.match(/^\/api\/orders\/([a-f0-9-]+)\/delivery$/i);
    if (deliveryOrder && req.method === 'POST') {
      const body=await bodyOf(req), data=await read();
      const order=data.orders.find(o=>o.id===deliveryOrder[1]&&o.type==='delivery');
      if(!order)throw Error('Pedido de delivery inexistente.');
      const allowed=['pendiente','preparando','en-camino','entregado'];
      if(body.deliveryStatus&&allowed.includes(body.deliveryStatus)) order.deliveryStatus=body.deliveryStatus;
      if(body.deliveryFleet&&['propio','app'].includes(body.deliveryFleet)) order.deliveryFleet=body.deliveryFleet;
      if(body.driverName!==undefined) order.driverName=String(body.driverName||'').trim().slice(0,70);
      if(order.deliveryStatus==='en-camino'&&!order.dispatchedAt) order.dispatchedAt=new Date().toISOString();
      if(order.deliveryStatus==='entregado') order.deliveredAt=order.deliveredAt||new Date().toISOString();
      await save(data); return send(res,200,order);
    }
    if (route === '/api/orders' && req.method === 'GET') return send(res,200,(await read()).orders.filter(o=>['pending','taken'].includes(o.status)).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)));
    if (route === '/api/orders' && req.method === 'POST') {
      const body=await bodyOf(req), data=await read(), type=body.type==='delivery'?'delivery':'local';
      if(!Array.isArray(body.lines)||!body.lines.length)throw Error('El pedido está vacío.');
      const customer=String(body.customer||'').trim().slice(0,80), phone=String(body.phone||'').trim().slice(0,40), address=String(body.address||'').trim().slice(0,180), notes=String(body.notes||'').trim().slice(0,300);
      if(!customer)throw Error('Ingresá el nombre para identificar el pedido.');
      if(type==='delivery'&&(!phone||!address))throw Error('Para delivery ingresá un teléfono y domicilio.');
      const register=type==='local'?registerFor(data,body.registerId):null;
      if(type==='local'&&!register)throw Error('Escaneá el QR de la caja para enviar un pedido en el local.');
      const rawPay=String(body.payment||'Efectivo');
      const paymentMode=rawPay==='Fiado'?'Fiado':rawPay==='Transferencia'?'Transferencia':'Efectivo';
      const dni=String(body.dni||'').replace(/\D+/g,'').slice(0,12);
      let creditCustomer=null;
      if(paymentMode==='Fiado'){
        creditCustomer=data.creditCustomers.find(c=>c.dni===dni);
        if(!creditCustomer)throw Error('Para pedir Fiado ingresá un DNI habilitado en el comercio.');
      }
      const quantities=new Map();
      for(const line of body.lines){const qty=Number(line.qty);if(!Number.isFinite(qty)||qty<=0||qty>100000)throw Error('Cantidad inválida.');quantities.set(String(line.id),(quantities.get(String(line.id))||0)+qty);}
      const lines=[];
      for(const [id,qty] of quantities){const p=data.products.find(x=>x.id===id);if(!p)throw Error('Producto inexistente.');if(!p.weighted&&!Number.isInteger(qty))throw Error('Este producto se vende por unidad: '+p.name);if(p.stock!==null&&qty>p.stock)throw Error('Stock insuficiente: '+p.name);const price=p.offerPrice&&p.offerPrice<p.price?p.offerPrice:p.price;lines.push({id,name:p.name,size:p.size,qty,price,subtotal:roundMoney(price*qty)});}
      const order={id:randomUUID(),createdAt:new Date().toISOString(),type,customer,phone,address,notes,payment:paymentMode,creditCustomerId:creditCustomer?.id||null,dni:creditCustomer?.dni||null,registerId:register?.id||null,registerName:register?.name||null,status:'pending',lines,total:roundMoney(lines.reduce((n,l)=>n+l.subtotal,0))};
      data.orders.push(order);await save(data);return send(res,201,order);
    }
    const takeOrder=route.match(/^\/api\/orders\/([a-f0-9-]+)\/take$/i);
    if(takeOrder&&req.method==='POST'){
      const body=await bodyOf(req),data=await read(),order=data.orders.find(o=>o.id===takeOrder[1]);if(!order)throw Error('Pedido inexistente.');
      const operator=operatorName(body.operator),register=registerFor(data,body.registerId);
      if(order.registerId&&register?.id!==order.registerId)throw Error('Este pedido está asignado a otra caja.');
      if(order.status==='taken'&&order.assignedOperator!==operator)throw Error('Otro vendedor ya tomó este pedido.');
      order.status='taken';order.assignedOperator=operator;order.assignedRegisterId=register?.id||null;order.takenAt=order.takenAt||new Date().toISOString();await save(data);return send(res,200,order);
    }
    const releaseOrder=route.match(/^\/api\/orders\/([a-f0-9-]+)\/release$/i);
    if(releaseOrder&&req.method==='POST'){
      const body=await bodyOf(req),data=await read(),order=data.orders.find(o=>o.id===releaseOrder[1]);if(!order)throw Error('Pedido inexistente.');
      if(order.status!=='taken'||order.assignedOperator!==operatorName(body.operator))throw Error('Solo el vendedor que tomó el pedido puede devolverlo a la cola.');
      order.status='pending';delete order.assignedOperator;delete order.assignedRegisterId;delete order.takenAt;await save(data);return send(res,200,order);
    }
    if (route === '/api/popular' && req.method === 'GET') {
      const data=await read(), counts=new Map();
      for(const s of data.sales) for(const id of new Set(s.lines.map(l=>l.id))) counts.set(id,(counts.get(id)||0)+1);
      const ids=[...counts].sort((a,b)=>b[1]-a[1]).filter(([id])=>data.products.some(p=>p.id===id)).slice(0,12).map(([id])=>id);
      return send(res,200,{ids});
    }
    if (route === '/api/shifts' && req.method === 'GET') {
      const operator=operatorName(url.searchParams.get('operator')), data=await read();
      const register=registerFor(data,url.searchParams.get('registerId'));
      const closed=data.shifts.filter(s=>(register?s.registerId===register.id:!s.registerId&&s.operator===operator)&&s.endedAt).at(-1);
      const today=new Date().toDateString();
      const previous=data.sales.filter(s=>!s.shiftId&&s.operator===operator&&new Date(s.date).toDateString()===today);
      const unassignedToday={count:previous.length,total:roundMoney(previous.reduce((n,s)=>n+s.total,0)),
        sales:previous.map(s=>({id:s.id,date:s.date,payment:s.payment,total:s.total})).reverse()};
      return send(res,200,{register,active:shiftSummary(data,shiftFor(data,operator,register)),lastClosed:shiftSummary(data,closed),unassignedToday});
    }
    if (route === '/api/shifts/open' && req.method === 'POST') {
      const body=await bodyOf(req), operator=operatorName(body.operator), data=await read(), register=registerFor(data,body.registerId);
      const openingCash=cashValue(body.openingCash??register?.openingCash??0);
      if(shiftFor(data,operator,register))throw Error('Ya hay un turno abierto para esta caja.');
      const shift=openShift(data,operator,openingCash,register); await save(data); return send(res,200,shiftSummary(data,shift));
    }
    if (route === '/api/shifts/close' && req.method === 'POST') {
      const body=await bodyOf(req), operator=operatorName(body.operator), countedCash=cashValue(body.countedCash), data=await read();
      const register=registerFor(data,body.registerId), shift=shiftFor(data,operator,register); if(!shift)throw Error('No hay un turno abierto.');
      const expected=shiftSummary(data,shift).expectedCash;
      Object.assign(shift,{endedAt:new Date().toISOString(),countedCash,difference:roundMoney(countedCash-expected)});
      await save(data); return send(res,200,shiftSummary(data,shift));
    }
    if (route === '/api/shifts/movement' && req.method === 'POST') {
      const body=await bodyOf(req), operator=operatorName(body.operator), data=await read(), register=registerFor(data,body.registerId);
      const shift=shiftFor(data,operator,register);
      if(!shift)throw Error('Primero iniciá el turno.');
      const amount=cashValue(body.amount), reason=String(body.reason||'').trim().slice(0,160);
      if(!['ingreso','retiro'].includes(body.type)||amount<=0||!reason)throw Error('Ingresá tipo, importe y motivo.');
      if(body.type==='retiro'&&amount>shiftSummary(data,shift).expectedCash)throw Error('El retiro supera el efectivo esperado.');
      shift.movements=shift.movements||[];
      shift.movements.push({id:randomUUID(),date:new Date().toISOString(),operator,type:body.type,amount,reason});
      await save(data); return send(res,200,shiftSummary(data,shift));
    }
    if (route === '/api/settings' && req.method === 'POST') {
      const body=await bodyOf(req), value=Number(body.cashDiscount);
      if(body.cashDiscount===''||body.cashDiscount==null||!Number.isFinite(value)||value<0||value>100) throw Error('Ingresá un porcentaje entre 0 y 100.');
      const data=await read(); data.settings.cashDiscount=Math.round(value*100)/100;
      await save(data); return send(res, 200, data.settings);
    }
    if (route === '/api/products' && req.method === 'POST') {
      const body = await bodyOf(req), fields = productFields(body), data = await read();
      const existing = body.id && data.products.find(p => p.id === body.id);
      if (body.id && !existing) throw Error('Producto inexistente.');
      if (fields.barcode && data.products.some(p => p.barcode === fields.barcode && p.id !== body.id)) throw Error('Ese código ya pertenece a otro producto.');
      if (!fields.photo) fields.photo = existing?.photo || defaultPhotoFor(fields);
      const product = existing ? Object.assign(existing, fields) : { id: randomUUID(), ...fields };
      if (!existing) data.products.push(product);
      await save(data); return send(res, 200, product);
    }
    if (route === '/api/sales' && req.method === 'POST') {
      const body = await bodyOf(req), data = await read();
      if (!Array.isArray(body.lines) || !body.lines.length) throw Error('La venta está vacía.');
      const customerOrder=body.orderId?data.orders.find(o=>o.id===body.orderId):null;
      if(body.orderId&&!customerOrder)throw Error('El pedido del cliente ya no está disponible.');
      if(customerOrder&&customerOrder.status!=='taken')throw Error('Primero cargá el pedido del cliente en esta caja.');
      if(customerOrder?.registerId&&customerOrder.registerId!==body.registerId)throw Error('El pedido pertenece a otra caja.');
      const quantities = new Map();
      for (const line of body.lines) {
        const qty = Number(line.qty);
        if (!Number.isFinite(qty) || qty <= 0 || qty > 100000) throw Error('Cantidad inválida.');
        quantities.set(line.id, (quantities.get(line.id) || 0) + qty);
      }
      const lines = [];
      for (const [id, qty] of quantities) {
        const p = data.products.find(x => x.id === id);
        if (!p) throw Error('Producto inexistente.');
        if (!p.weighted && !Number.isInteger(qty)) throw Error('Este producto se vende por unidad: ' + p.name);
        if (p.stock !== null && qty > p.stock) throw Error('Stock insuficiente: ' + p.name);
        const price=p.offerPrice&&p.offerPrice<p.price?p.offerPrice:p.price;
        lines.push({ id, name: p.name, size: p.size, qty, price, subtotal: Math.round(qty * price * 100) / 100 });
      }
      const payment = ['Efectivo','Débito','Crédito','Transferencia','Fiado','Otro'].includes(body.payment) ? body.payment : 'Otro';
      let creditCustomer = null;
      if (payment === 'Fiado') {
        const dni = String(body.dni || '').replace(/\D+/g, '');
        creditCustomer = data.creditCustomers.find(c => c.id === body.creditCustomerId || (dni && c.dni === dni));
        if (!creditCustomer) throw Error('Seleccioná o escaneá un cliente habilitado para vender en modo Fiado.');
      }
      const subtotal=Math.round(lines.reduce((n,l)=>n+l.subtotal,0)*100)/100;
      const discountPercent=payment==='Efectivo'?data.settings.cashDiscount:0;
      const discountAmount=Math.round(subtotal*discountPercent)/100;
      const operator=operatorName(body.operator||'Caja');
      const register=registerFor(data,body.registerId);
      const shift=shiftFor(data,operator,register)||openShift(data,operator,register?.openingCash||0,register);
      const sale = { id: randomUUID(), date: new Date().toISOString(), operator, shiftId:shift.id, registerId:register?.id||null, registerName:register?.name||operator, payment, creditCustomerId:creditCustomer?.id||null, creditCustomerName:creditCustomer?.name||null, lines, orderId:customerOrder?.id||null,
        subtotal, discountPercent, discountAmount, total:Math.round((subtotal-discountAmount)*100)/100 };
      for (const [id, qty] of quantities) { const p = data.products.find(x => x.id === id); if (p.stock !== null) p.stock = Math.round((p.stock - qty) * 1000) / 1000; }
      if(creditCustomer){
        data.creditEntries.push({id:randomUUID(),customerId:creditCustomer.id,saleId:sale.id,date:sale.date,operator,lines,originalTotal:sale.total,paidAt:null});
      }
      if(customerOrder){customerOrder.status='completed';customerOrder.saleId=sale.id;customerOrder.completedAt=sale.date;}
      data.sales.push(sale); await save(data); return send(res, 201, sale);
    }
    if (route.startsWith('/api/')) return send(res, 404, { error: 'Ruta inexistente.' });
    const relative = route === '/' ? 'index.html' : decodeURIComponent(route.slice(1));
    if (!['index.html','quvig.js','quvig.css','quvig-mark.svg','hero-market.svg','zxing.min.js'].includes(relative) && !/^fotos\/[a-zA-Z0-9_-]+\.jpg$/.test(relative) && !/^rubros\/[a-zA-Z0-9_-]+\.(png|svg)$/.test(relative)) { res.writeHead(404); return res.end(); }
    const file = path.join(root, relative);
    if (!fs.existsSync(file)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  } catch (error) { send(res, 400, { error: error.message || 'No se pudo completar la operación.' }); }
};
if (require.main === module) {
  const host = process.env.HOST || '0.0.0.0';
  const configuredPort = Number(process.env.PORT || 3010);
  http.createServer(handleRequest).listen(configuredPort, host, () => {
    console.log('QUVIG disponible en http://' + host + ':' + configuredPort);
  });
}
module.exports = handleRequest;
