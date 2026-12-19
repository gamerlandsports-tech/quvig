const $=id=>document.getElementById(id);
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$ '+new Intl.NumberFormat('es-AR',{maximumFractionDigits:0}).format(n);
const number=n=>new Intl.NumberFormat('es-AR',{maximumFractionDigits:2}).format(n);
const categories=['Todos','Almacén','Lácteos','Limpieza','Verdulería','Bebidas','Helados','Carnicería'];
// Presentaciones cerradas. Cada incremento representa un envase completo.
const packSpecs={
 sugar:['500 g'],yerba:['250 g','1 kg'],arroz:['500 g'],harina:['500 g'],
 fideos:['250 g','1 kg'],sal:['1 kg'],lentejas:['1 kg'],garbanzos:['1 kg'],
 cafe:['500 g'],avena:['1 kg'],milk:['500 ml'],cola:['1 L','2 L']
};
for(const p of items.slice()){
 if(p.weighted||p.unitVariant||!['Almacén','Lácteos'].includes(p.category)||packSpecs[p.id])continue;
 const m=p.size.match(/^([\d,.]+)\s*(kg|g)$/i);if(!m)continue;
 const grams=Number(m[1].replace(',','.'))*(m[2].toLowerCase()==='kg'?1000:1);
 if(grams===1000||grams===250)packSpecs[p.id]=['500 g'];
 if(grams===500)packSpecs[p.id]=['1 kg'];
}
for(const [id,sizes] of Object.entries(packSpecs)){
 const p=items.find(x=>x.id===id);if(!p)continue;
 const m=p.size.match(/^([\d,.]+)\s*(kg|g|l|ml)$/i);if(!m)continue;
 const base=Number(m[1].replace(',','.'))*({kg:1000,g:1,l:1000,ml:1}[m[2].toLowerCase()]);
 for(const size of sizes){
  const s=size.match(/^([\d,.]+)\s*(kg|g|l|ml)$/i),n=Number(s[1].replace(',','.'))*({kg:1000,g:1,l:1000,ml:1}[s[2].toLowerCase()]);
  items.push({...p,id:'pack'+id+size.replace(/\W/g,''),size,price:Math.round(p.price*n/base/10)*10,
   regularPrice:p.regularPrice?Math.round(p.regularPrice*n/base/10)*10:undefined,
   offerPrice:p.offerPrice?Math.round(p.price*n/base/10)*10:undefined,
   photo:false,source:'',credit:'',packVariant:true,baseId:id,weighted:false,unitVariant:false});
 }
}
items.push({id:'saladitas',name:'Galletitas saladas',brand:'Genérico',category:'Almacén',size:'300 g',price:2200,
 aliases:['galletitas saladas','galletas saladas','crackers','galletita salada'],emoji:'🍪',tint:'#edf1e6',photo:false});
const nums={un:1,una:1,uno:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,medio:.5,media:.5,cuarto:.25,cien:100,ciento:100,doscientos:200,trescientos:300,cuatrocientos:400,quinientos:500,seiscientos:600,setecientos:700,ochocientos:800,novecientos:900};
const aliasMap=new Map();
function addAlias(alias,ids){const a=norm(alias);if(a){const variants=ids.filter(id=>items.some(p=>p.id===id&&p.hasUnitVariant)).map(id=>'unidad'+id);aliasMap.set(a,new Set([...(aliasMap.get(a)||[]),...ids,...variants]));}}
for(const p of items)for(const alias of p.aliases){addAlias(alias,[p.id]);}
for(const [alias,ids] of Object.entries({
 'tomatitos':['tomate'],'papitas':['papa'],'papita':['papa'],'cebollitas':['cebolla'],
 'zanahoritas':['zanahoria'],'manzanitas':['manzana'],'bananitas':['banana'],'ajitos':['ajo'],
 'lechita':['milk','milk2'],'huevitos':['huevos'],'quesito':['queso'],'pancito':['flauta','pan'],
 'carne para milanesas':['milanesa'],'carne para picar':['picada'],'carne picada comun':['picada'],
 'lavarropas':['lavarropas','jabonropa'],'lavandina comun':['lavandina'],
 'detergente liquido':['detergente'],'jabon para lavar':['jabonropa','lavarropas'],
 'fideos mostachol':['mostachol'],'fideos tirabuzon':['tirabuzon'],
 'dulce de leche granizado':['tramontana','dulcegran']
}))addAlias(alias,ids.filter(id=>items.some(p=>p.id===id)));
for(const [alias,targets] of Object.entries({
 'mantequilla':['manteca'],'porotos':['porotos'],'batatas':['batata'],
 'carne molida':['picada'],'picada especial':['picada'],'carne picada especial':['picada'],
 'milanesas':['milanesa','milapollo','unidadmilanesa','unidadmilapollo'],'milanesa':['milanesa','milapollo','unidadmilanesa','unidadmilapollo'],
 'pollo trozado':['muslo','pechuga','suprema','alitas'],'filetes de merluza':['merluza'],
 'jabon de lavar':['jabonropa','lavarropas'],'jabon para lavar la ropa':['jabonropa','lavarropas'],
 'lavarropas liquido':['jabonropa'],'jabon blanco':['jabonbarra'],
 'detergente de cocina':['detergente'],'papel de cocina':['rollo'],
 'lavavajillas':['detergente'],'lavar los platos':['detergente'],'lavar platos':['detergente'],
 'lavar la ropa':['jabonropa','lavarropas'],'jabon en pan':['jabonbarra'],
 'cloro':['lavandina'],'lavandina para ropa':['lavandina','cloro'],
 'carne para guiso':['aguja','falda','roast'],'carne para puchero':['falda','aguja'],
 'carne de vaca':['picada','milanesa','asado','vacio'],'carne vacuna':['picada','milanesa','asado','vacio'],
 'agua sin burbujas':['agua','agua500'],'agua con burbujas':['aguagas','aguasoda'],
 'para tomar mate':['yerba','yerba2'],'papel para el baño':['papel'],
 'bolsas de residuos':['bolsa'],'papel sanitario':['papel'],
 'yerba suave':['yerba','yerba2'],'fideos secos':['fideos','tirabuzon','fetuccini','mostachol'],
 'salsa de tomate':['puretom','tomatelata','pureperita'],'aceite comestible':['aceite','aceitemezcla'],
 'jugo de naranja':['jugo'],'agua mineral sin gas':['agua','agua500'],
 'papa blanca':['papa'],'papas blancas':['papa'],'cebolla de verdeo':['puerro'],
 'aguas':['agua','aguagas','agua500'],'gaseosa cola':['cola','zero','gaseosacolapepsi'],
 'fiambre':['jamon','salame','morta','paleta','tocino'],'fiambres':['jamon','salame','morta','paleta','tocino'],
 'helado de crema':['vainilla','helcopadulce','chocolate','frutilla'],
 'postre helado':['vainilla','chocolate','frutilla','helopist']
}))addAlias(alias,targets.filter(id=>items.some(p=>p.id===id)));
for(const [alias,categoryName,pattern] of [['queso','Lácteos',/queso|mozzarella|provoleta/i],['quesos','Lácteos',/queso|mozzarella|provoleta/i],['pescado','Carnicería',/merluza|atun fresco|salmon/i],['fiambre','Carnicería',/jamon|salame|mortadela|paleta|panceta/i]]){
 addAlias(alias,items.filter(p=>p.category===categoryName&&pattern.test(norm(p.name))).map(p=>p.id));
}
for(const [alias,c] of [['helado','Helados'],['helados','Helados'],['verduras','Verdulería'],['frutas','Verdulería'],['carne','Carnicería'],['bebidas','Bebidas'],['limpieza','Limpieza']])addAlias(alias,items.filter(p=>p.category===c).map(p=>p.id));
addAlias('gaseosa',items.filter(p=>p.category==='Bebidas'&&/gaseosa/i.test(p.name)).map(p=>p.id));
addAlias('gaseosas',items.filter(p=>p.category==='Bebidas'&&/gaseosa/i.test(p.name)).map(p=>p.id));
addAlias('fideos',items.filter(p=>/fideos/i.test(p.name)).map(p=>p.id));
const aliases=[...aliasMap.keys()].sort((a,b)=>b.length-a.length);
const sound=s=>norm(s).replace(/h/g,'').replace(/v/g,'b').replace(/z/g,'s').replace(/c(?=[ei])/g,'s').replace(/qu/g,'k').replace(/c(?=[aou])/g,'k').replace(/ll/g,'y');
function distance(a,b){
 let row=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next;}return row[b.length];
}
const fuzzyAliases=aliases.map(a=>({a,s:sound(a),words:a.split(' ').length}));
const stop=new Set('quiero necesito dame damele me das dame por favor pone poneme comprar compra traeme agrega agregame para con una uno unos unas de del la las el los y o kg kilo kilos gramo gramos medio media cuarto litro litros botella botellas paquete paquetes sachet sachets maple bolsa bolsas bandeja bandejas unidad unidades'.split(' '));
function fuzzyHits(q,existing){
 const tokens=[...q.matchAll(/[a-z0-9]+/g)].map(m=>({word:m[0],start:m.index,end:m.index+m[0].length}));
 const proposed=[];
 for(let i=0;i<tokens.length;i++){
  if(stop.has(tokens[i].word))continue;
  for(const entry of fuzzyAliases){
   if(entry.s.length<5||i+entry.words>tokens.length)continue;
   const end=tokens[i+entry.words-1].end,start=tokens[i].start;
   if(existing.some(h=>start<h.end&&end>h.start))continue;
   const candidate=sound(q.slice(start,end));
   if(Math.abs(candidate.length-entry.s.length)>Math.max(1,Math.floor(entry.s.length*.23)))continue;
   const d=distance(candidate,entry.s),score=1-d/Math.max(candidate.length,entry.s.length);
   if(score>=.78)proposed.push({a:entry.a,start,end,score});
  }
 }
 proposed.sort((a,b)=>b.score-a.score||(b.end-b.start)-(a.end-a.start));
 for(const h of proposed)if(!existing.some(x=>h.start<x.end&&h.end>x.start))existing.push(h);
}
function requestedAmount(before,p){
 const words=before.trim().split(' ').filter(Boolean);
 const value=w=>nums[w]??(Number(w)||0);
 if(p.weighted){
  for(let i=words.length-1;i>=0;i--){
   if(/^(kilo|kilos|kilogramo|kilogramos|kg)$/.test(words[i])){
    const extra=words.slice(i+1).join(' ');
    let base=value(words[i-1])||1;
    if(words[i-1]==='de'&&words[i-2]==='cuarto')base=.25;
    if(words[i-1]==='de'&&words[i-2]==='cuartos')base=(value(words[i-3])||1)/4;
    if(extra.startsWith('y medio')||extra.startsWith('y media'))base+=.5;
    if(extra.startsWith('y cuarto'))base+=.25;
    return Math.min(99,base);
   }
   if(/^(gramo|gramos|gr|g)$/.test(words[i]))return Math.min(99,(value(words[i-1])||1000)/1000);
  }
  if(words.includes('cuarto')&&words.at(-1)==='de')return .25;
  if((words.includes('medio')||words.includes('media'))&&words.at(-1)==='de')return .5;
 }
 for(let i=words.length-1;i>=0&&i>=words.length-5;i--)if(value(words[i]))return Math.min(99,Math.max(1,Math.round(value(words[i]))));
 return 1;
}

const preferred=['sugar','milk','yerba','cola','arroz','fideos','harina','aceite','sal','huevos','papa','tomate','cebolla','zanahoria','banana','manzana','picada','milanesa','pollo','pechuga','detergente','lavandina','jabonropa','papel','vainilla','chocolate','agua'];
const priority=new Map(preferred.map((id,i)=>[id,i]));
const byId=id=>items.find(p=>p.id===id);
const unit=p=>p.weighted?'kg':p.size;
function displayQty(n,p){
 if(p.weighted)return number(n)+' kg';
 if(p.size==='1 kg')return number(n)+' kg';
 return number(n)+' × '+p.size;
}
function measure(text){
 const words=norm(text).split(' '),units={kilo:['mass',1000],kilos:['mass',1000],kilogramo:['mass',1000],kilogramos:['mass',1000],kg:['mass',1000],gramo:['mass',1],gramos:['mass',1],gr:['mass',1],g:['mass',1],litro:['volume',1000],litros:['volume',1000],l:['volume',1000],ml:['volume',1],mililitros:['volume',1]};
 const val=w=>nums[w]??(Number(String(w||'').replace('p','.'))||0);
 for(let i=0;i<words.length;i++){
  if(!units[words[i]])continue;
  let n=val(words[i-1])||1;
  if(words[i-1]==='de'&&words[i-2]==='cuarto')n=.25;
  if(words[i-1]==='de'&&words[i-2]==='cuartos')n=(val(words[i-3])||1)/4;
  if(words[i+1]==='y'&&['medio','media'].includes(words[i+2]))n+=.5;
  if(words[i+1]==='y'&&words[i+2]==='cuarto')n+=.25;
  const [kind,mult]=units[words[i]];return {kind,amount:n*mult};
 }
 return null;
}
function packSize(p){
 const m=p.size.match(/^([\d,.]+)\s*(kg|g|l|ml)$/i);if(!m)return null;
 const u=m[2].toLowerCase();return {kind:['kg','g'].includes(u)?'mass':'volume',amount:Number(m[1].replace(',','.'))*({kg:1000,g:1,l:1000,ml:1}[u])};
}
function amountFor(before,p,after=''){
 const m=measure(before),size=packSize(p);
 if(p.weighted)return m?.kind==='mass'?m.amount/1000:requestedAmount(before,p);
 if(m&&size&&m.kind===size.kind)return Math.max(1,Math.ceil(m.amount/size.amount));
 return requestedAmount(before,p);
}
function interpret(value){
 const q=norm(String(value).replace(/(\d)[,.](\d)/g,'$1p$2').replace(/[,;]/g,' y ')),padded=' '+q+' ',hits=[];
 for(const a of aliases){
  let pos=0;const needle=' '+a+' ';
  while((pos=padded.indexOf(needle,pos))!==-1){
   const start=pos,end=pos+a.length;
   if(!hits.some(h=>start<h.end&&end>h.start))hits.push({a,start,end});
   pos+=needle.length-1;
  }
 }
 fuzzyHits(q,hits);hits.sort((a,b)=>a.start-b.start);
 for(let i=hits.length-1;i>0;i--){
  const c=hits[i],prev=hits[i-1],gap=q.slice(prev.end,c.start).trim();
  const prevIds=aliasMap.get(prev.a)||new Set(),currIds=aliasMap.get(c.a)||new Set();
  if(items.some(p=>prevIds.has(p.id)&&currIds.has(p.id)&&norm(p.brand)===c.a)&&!/\b(y|o|un|una|dos|tres)\b/.test(gap))hits.splice(i,1);
 }
 const result=[];
 for(let i=0;i<hits.length;i++){
  const h=hits[i],after=q.slice(h.end,hits[i+1]?.start??q.length).split(/\s+y\s+(?!(?:medio|media|cuarto)\b)/)[0];
  let before=q.slice(i?hits[i-1].end:0,h.start);
  if(i&&/\s+y\s+/.test(' '+before+' '))before=(' '+before+' ').replace(/^.*?\s+y\s+/,'').trim();
  let candidates=items.filter(p=>aliasMap.get(h.a)?.has(p.id));
  const byWeight=/\b(kilo|kilos|kilogramo|kilogramos|kg|gramo|gramos|gr|cuarto|medio|media)\b/.test(before);
  const last=before.trim().split(' ').at(-1),byCount=!!(nums[last]||Number(last));
  if(byWeight)candidates=candidates.filter(p=>!p.unitVariant);
  else if(byCount&&candidates.some(p=>p.unitVariant))candidates=candidates.filter(p=>!p.hasUnitVariant);
  if(['leche','leches'].includes(h.a))candidates=candidates.filter(p=>!/polvo|almendra|chocolat/.test(norm(p.name))||q.includes(norm(p.name).split(' ').at(-1)));
  if(['azucar','azucares'].includes(h.a))candidates=candidates.filter(p=>!/impalpable|mascabo|rubia|morena/.test(norm(p.name)));
  const allCandidates=candidates.slice();
  const brands=candidates.filter(p=>norm(p.brand).length>2&&(' '+after+' ').includes(' '+norm(p.brand)+' '));
  if(brands.length)candidates=brands;
  const explicit=measure(after),totalMeasure=measure(before);
  if(explicit){
   const exact=candidates.filter(p=>{const s=packSize(p);return s&&s.kind===explicit.kind&&s.amount===explicit.amount;});
   if(exact.length)candidates=exact;
  }else if(totalMeasure){
   const fit=candidates.filter(p=>{const s=packSize(p);return s&&s.kind===totalMeasure.kind&&totalMeasure.amount>=s.amount&&totalMeasure.amount%s.amount===0;});
   if(fit.length)candidates=fit;
   else{const exact=candidates.filter(p=>{const s=packSize(p);return s&&s.kind===totalMeasure.kind&&s.amount===totalMeasure.amount;});if(exact.length)candidates=exact;}
  }
  candidates.sort((a,b)=>(priority.get(a.id)??1000)-(priority.get(b.id)??1000));
  if(candidates.length)result.push({alias:h.a,ids:allCandidates.map(p=>p.id),id:candidates[0].id,qty:amountFor(before,candidates[0],after)});
 }
 if(!result.length){
  const candidates=items.filter(p=>!['Genérico','A granel','Artesanal','Carnicería','Granja'].includes(p.brand)&&norm(p.brand).length>2&&(' '+q+' ').includes(' '+norm(p.brand)+' '));
  if(candidates.length)result.push({alias:q,ids:candidates.map(p=>p.id),id:candidates[0].id,qty:1});
 }
 return result;
}
let order=[],cart={},mode='order',category='Todos',limit=30,choices=null,nextKey=1;
try{
 const savedCart=JSON.parse(localStorage.getItem('mercado-voz-cart')||'{}');
 for(const p of items)if(Number.isFinite(savedCart[p.id])&&savedCart[p.id]>0)cart[p.id]=Math.min(99,savedCart[p.id]);
 const saved=JSON.parse(localStorage.getItem('mercado-voz-pedido-v3')||'[]');
 if(Array.isArray(saved))for(const r of saved)if(byId(r.id)&&Number.isFinite(r.qty)){
  const pending=Math.round((r.qty-(r.added||0))*100)/100;
  if(pending>0)order.push({...r,qty:pending,added:0,key:nextKey++});
 }
}catch{}
function save(){
 try{localStorage.setItem('mercado-voz-cart',JSON.stringify(cart));localStorage.setItem('mercado-voz-pedido-v3',JSON.stringify(order));}catch{}
}
function say(s){$('status').textContent=s;}
function addOrder(r){
 const old=order.find(x=>x.id===r.id);
 if(old)old.qty=Math.min(99,Math.round((old.qty+r.qty)*100)/100);
 else order.push({key:nextKey++,id:r.id,qty:r.qty,added:0,ids:r.ids||[r.id]});
}
function addRequest(text){
 if(!text.trim()){say('Escribí o dictá un pedido.');return;}
 const found=interpret(text);
 mode='order';choices=null;
 const wantsChoices=/\b(otras marcas|otra marca|alternativas|opciones|mas marcas)\b/.test(norm(text));
 if(wantsChoices&&(found.length||order.length)){
  const r=found[0],existing=r?order.find(x=>r.ids.includes(x.id)):order.at(-1);
  const ids=r?r.ids:existing.ids;
  choices={ids:ids||[existing.id],key:existing?.key||null,qty:r?.qty||existing.qty};
  say('Elegí una de las alternativas para continuar.');render();return;
 }
 if(!found.length){say('No encontré ese producto. Probá otro nombre o abrí el catálogo.');render();return;}
 for(const r of found)addOrder(r);
 save();say('Pedido actualizado. Podés seguir hablando o agregar los productos al carrito.');render();
}
function cartChange(id,delta){
 const p=byId(id);if(!p)return;
 const n=Math.round(((cart[id]||0)+delta)*100)/100;
 if(n<=0)delete cart[id];else cart[id]=Math.min(99,p.weighted?n:Math.round(n));
 save();render();
}
function photoHTML(p){
 const src=p.image|| (p.photo?'fotos/'+(p.photoId||p.id)+'.jpg':'');
 const img=src?`<img src="${esc(src)}" alt="" loading="lazy" onerror="this.remove()">`:'';
 return `<span class="thumb" aria-hidden="true"><span>${p.emoji}</span>${img}</span>`;
}
function rowHTML(p,detail,actions,extra=''){
 return `<div class="product-row ${extra}">${photoHTML(p)}<div class="row-info"><strong>${esc(p.name)}</strong><small>${esc(p.brand)} · ${esc(p.size)}</small><span class="row-price">${p.offerPrice?'<del>'+money(p.regularPrice||p.price)+'</del> ':''}${money(p.price)}${p.weighted?' / kg':''} ${p.offerPrice?'<span class="sale-tag">Oferta</span>':''}</span></div><div class="row-actions">${detail}${actions}</div></div>`;
}
function render(){
 $('categories').classList.toggle('hidden',mode!=='catalog');
 $('listBtn')?.classList.toggle('hidden',mode==='order'||!order.length);
 $('resultsTitle').textContent=mode==='home'?'Productos destacados':mode==='order'?'Tu lista de pedido':mode==='offers'?'Ofertas':category==='Todos'?'Catálogo completo':category;
 $('resultsSub').textContent=mode==='home'?'Una selección del catálogo para empezar.':mode==='order'?'Revisá las cantidades y usá + para pasar cada producto al carrito.':'Elegí un producto para agregarlo al carrito.';
 $('all').setAttribute('aria-current',mode==='catalog'?'page':'false');
 $('offersBtn').setAttribute('aria-current',mode==='offers'?'page':'false');
 $('categories').innerHTML=categories.map(c=>`<button class="category ${category===c?'active':''}" data-category="${c}">${c}</button>`).join('');
 let rows='';
 if(mode==='order'){
  rows=order.map(r=>{
   const p=byId(r.id);
   const detail=`<div class="qty-control"><button data-order-step="${r.key}" data-delta="-1" ${r.qty<=(p.weighted ? .25 : 1)?'disabled':''} aria-label="Reducir cantidad">−</button><span class="qty-pill">${displayQty(r.qty,p)}</span><button data-order-step="${r.key}" data-delta="1" aria-label="Aumentar cantidad">+</button></div>`;
   const actions=`<button class="add-btn" data-add-row="${r.key}" aria-label="Agregar ${esc(p.name)} al carrito">+</button><button class="text-btn" data-alts="${r.key}">Cambiar</button><button class="text-btn" data-drop="${r.key}">Quitar</button>`;
   return rowHTML(p,detail,actions);
  }).join('')||'<div class="empty-list">Tu lista está vacía. Dictá o escribí un pedido para empezar.</div>';
  $('count').textContent=order.length+' productos';
 }else{
  const featured=['milk','yerba','sugar','cola','arroz','huevos','papa','detergente'];
  const list=mode==='home'?featured.map(id=>byId(id)).filter(Boolean):items.filter(p=>!p.unitVariant&&(mode==='offers'?!!p.offerPrice:(category==='Todos'||p.category===category)));
  rows=list.slice(0,limit).map(p=>rowHTML(p,'',`<button class="add-btn" data-add-cart="${p.id}" aria-label="Agregar ${esc(p.name)} al carrito">+</button>`)).join('');
  $('count').textContent=list.length+' productos';
  $('more').classList.toggle('hidden',mode!=='home'&&limit>=list.length);
  $('more').textContent=mode==='home'?'Ver catálogo completo':'Mostrar más';
 }
 $('products').innerHTML=rows;
 if(mode==='order')$('more').classList.add('hidden');
 const panel=$('alternatives');
 panel.classList.toggle('hidden',!choices);
 if(choices){
  panel.innerHTML='<div class="section-head"><strong>Elegí una alternativa</strong><button class="text-btn" data-close-alts>Cerrar</button></div>'+choices.ids.slice(0,30).map(id=>{
   const p=byId(id);return rowHTML(p,'',`<button class="choose-btn" data-choose="${id}">Elegir</button>`);
  }).join('');
 }
 const selected=items.filter(p=>cart[p.id]);
 $('cartItems').innerHTML=selected.length?selected.map(p=>`<div class="cartline"><div><strong>${esc(p.name)}</strong><small>${displayQty(cart[p.id],p)}</small><br><button class="text-btn" data-cart-step="${p.id}" data-delta="-1" aria-label="Reducir cantidad">−</button><button class="text-btn" data-cart-step="${p.id}" data-delta="1" aria-label="Aumentar cantidad">+</button><button class="remove" data-remove="${p.id}">Quitar</button></div><b>${money(cart[p.id]*p.price)}</b></div>`).join(''):'<div class="empty">Tu carrito está vacío.</div>';
 $('total').textContent=money(selected.reduce((s,p)=>s+cart[p.id]*p.price,0));
 if($('mobileTotal'))$('mobileTotal').textContent=$('total').textContent;
 $('summaryBtn').disabled=!selected.length;$('summary').classList.add('hidden');
 if($('confirmDemoOrder'))$('confirmDemoOrder').hidden=true;
}
function showCatalog(c='Todos'){mode='catalog';category=c;limit=30;choices=null;say('Catálogo disponible.');render();}
function showHome(){mode='home';category='Todos';limit=30;choices=null;render();}
$('categories').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b)showCatalog(b.dataset.category);});
$('products').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.addCart){cartChange(d.addCart,1);say('Producto agregado al carrito.');return;}
 if(d.orderStep){
  const r=order.find(x=>x.key===Number(d.orderStep)),p=r&&byId(r.id);if(!p)return;
  r.qty=Math.min(99,Math.round((r.qty+Number(d.delta)*(p.weighted?.25:1))*100)/100);
  save();render();return;
 }
 const r=order.find(x=>x.key===Number(d.addRow||d.drop||d.alts));if(!r)return;
 if(d.addRow){
  order=order.filter(x=>x.key!==r.key);choices=null;cartChange(r.id,r.qty);
  say('Producto agregado al carrito.');
 }
 if(d.drop){order=order.filter(x=>x.key!==r.key);choices=null;save();render();}
 if(d.alts){choices={ids:r.ids?.length?r.ids:[r.id],key:r.key,qty:r.qty};render();$('alternatives').scrollIntoView?.({block:'nearest'});}
});
$('alternatives').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if('closeAlts' in b.dataset){choices=null;render();return;}
 const id=b.dataset.choose;if(!id||!choices)return;
 const r=order.find(x=>x.key===choices.key);
 if(r&&!r.added){r.id=id;r.ids=choices.ids;}
 else if(!r)addOrder({id,qty:choices.qty,ids:choices.ids});
 choices=null;save();render();say('Alternativa elegida.');
});
$('cartItems').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.remove){delete cart[d.remove];for(const r of order)if(r.id===d.remove)r.added=0;save();render();}
 if(d.cartStep){const p=byId(d.cartStep),step=p.weighted ? .25 : 1,delta=Number(d.delta)*step;
  cartChange(p.id,delta);
 }
});
$('searchForm').addEventListener('submit',e=>{e.preventDefault();addRequest($('query').value);$('query').value='';});
$('all').onclick=()=>showCatalog();
$('offersBtn').onclick=()=>{mode='offers';limit=30;choices=null;say('Ofertas disponibles.');render();};
$('listBtn').onclick=()=>{mode='order';choices=null;render();};
$('more').onclick=()=>{if(mode==='home'){showCatalog();return;}limit+=30;render();};
$('summaryBtn').onclick=()=>{
 const delivery=window.CarriVozDeliverySummary?window.CarriVozDeliverySummary():'';
 $('summary').textContent='Pedido de ejemplo · '+$('total').textContent+'. '+delivery+' No se enviará ningún pedido.';
 $('summary').classList.remove('hidden');
};
const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null,listening=false,sessionActive=false,restarting=false,finishing=false,committed=true;
let voiceText='',baseText='',lastVoice=0,voiceTimer=null,restartTimer=null,finishTimer=null,voiceError=false;
const silenceMs=2000;
let audioStream=null,audioContext=null,audioInterval=null,audioActive=false,monitorGeneration=0,audioHeard=false;
function voiceState(active){
 listening=active;$('mic').classList.toggle('listening',active);
 $('micLabel').textContent=active?'Escuchando…':'Pedilo';
 $('mic').setAttribute('aria-label',active?'Detener escucha':'Pedilo, activar pedido por voz');
}
function stopMonitor(){
 monitorGeneration++;audioActive=false;audioHeard=false;
 if(audioInterval!==null){clearInterval(audioInterval);audioInterval=null;}
 if(audioStream){for(const t of audioStream.getTracks())t.stop();audioStream=null;}
 if(audioContext){audioContext.close().catch(()=>{});audioContext=null;}
}
async function startMonitor(){
 const AudioCtx=window.AudioContext||window.webkitAudioContext;
 if(!AudioCtx||typeof navigator==='undefined'||!navigator.mediaDevices?.getUserMedia)return;
 const generation=++monitorGeneration;
 try{
  const stream=await navigator.mediaDevices.getUserMedia({audio:true});
  if(generation!==monitorGeneration||!sessionActive){stream.getTracks().forEach(t=>t.stop());return;}
  audioStream=stream;audioContext=new AudioCtx();
  const analyser=audioContext.createAnalyser();analyser.fftSize=1024;
  audioContext.createMediaStreamSource(stream).connect(analyser);
  const data=new Float32Array(analyser.fftSize);
  let floor=.003,consecutive=0;
  audioActive=true;clearTimeout(voiceTimer);
  audioInterval=setInterval(()=>{
   analyser.getFloatTimeDomainData(data);
   let sum=0,sq=0;for(const x of data){sum+=x;sq+=x*x;}
   const rms=Math.sqrt(Math.max(0,sq/data.length-(sum/data.length)**2));
   const threshold=Math.max(.012,floor*2.8);
   if(rms>threshold){consecutive++;if(consecutive>=2){audioHeard=true;lastVoice=Date.now();}}
   else{consecutive=0;if(rms<.015)floor=Math.min(.008,floor*.98+rms*.02);}
   if(sessionActive&&audioHeard&&voiceText.trim()&&Date.now()-lastVoice>=silenceMs)completeVoice();
  },80);
 }catch{
  if(generation===monitorGeneration){stopMonitor();scheduleVoice();}
 }
}
function finalizeVoice(){
 if(committed)return;
 committed=true;sessionActive=false;finishing=false;
 clearTimeout(voiceTimer);clearTimeout(restartTimer);clearTimeout(finishTimer);stopMonitor();
 voiceState(false);$('query').value='';
 if(!voiceError&&voiceText.trim())addRequest(voiceText.trim());
}
function completeVoice(){
 if(committed||finishing)return;
 finishing=true;sessionActive=false;
 clearTimeout(voiceTimer);clearTimeout(restartTimer);stopMonitor();
 if(listening&&rec){
  try{rec.stop();}catch{finalizeVoice();return;}
  if(!committed)finishTimer=setTimeout(finalizeVoice,500);
 }else finalizeVoice();
}
function scheduleVoice(){
 clearTimeout(voiceTimer);
 if(!sessionActive||audioActive||!voiceText.trim()||voiceError||committed)return;
 voiceTimer=setTimeout(completeVoice,Math.max(0,silenceMs-(Date.now()-lastVoice)));
}
if(Speech){
 rec=new Speech();rec.lang='es-AR';rec.continuous=true;rec.interimResults=true;
 rec.onstart=()=>{
  if(restarting){restarting=false;voiceState(true);return;}
  voiceState(true);say('Te escucho.');
 };
 rec.onspeechstart=()=>{if(!audioActive)lastVoice=Date.now();clearTimeout(voiceTimer);};
 rec.onspeechend=()=>{if(!audioActive)lastVoice=Date.now();scheduleVoice();};
 rec.onresult=e=>{
  if(committed)return;
  const text=(baseText+' '+Array.from(e.results,r=>r[0].transcript).join(' ')).trim();
  if(text!==voiceText){
   voiceText=text;
   if(!audioActive||!audioHeard)lastVoice=Date.now();
   if(audioActive&&!audioHeard)audioHeard=true;
  }
  if(!finishing)$('query').value=voiceText;
  scheduleVoice();
 };
 rec.onend=()=>{
  voiceState(false);
  if(finishing||!sessionActive){finalizeVoice();return;}
  if(!voiceText||voiceError){sessionActive=false;stopMonitor();return;}
  if(!audioActive&&Date.now()-lastVoice>=silenceMs){completeVoice();return;}
  scheduleVoice();
  restartTimer=setTimeout(()=>{
   if(!sessionActive||listening||committed)return;
   baseText=voiceText;restarting=true;
   try{rec.start();}catch{restarting=false;}
  },120);
 };
 rec.onerror=e=>{
  if(e.error==='no-speech'&&voiceText)return;
  voiceError=true;sessionActive=false;clearTimeout(voiceTimer);clearTimeout(restartTimer);stopMonitor();
  voiceState(false);$('query').value='';committed=true;
  say(e.error==='not-allowed'?'El micrófono no está autorizado. Podés escribir el pedido.':'No se pudo reconocer la voz. Intentá de nuevo o escribí el pedido.');
 };
}
$('mic').onclick=()=>{
 if(!rec){say('Este navegador no admite reconocimiento de voz. Probá con Chrome o Edge.');return;}
 if(sessionActive||listening){completeVoice();return;}
 voiceText='';baseText='';voiceError=false;committed=false;finishing=false;restarting=false;sessionActive=true;
 $('query').value='';lastVoice=Date.now();
 try{rec.start();startMonitor();}
 catch{sessionActive=false;committed=true;stopMonitor();say('No se pudo iniciar el micrófono. Podés escribir el pedido.');}
};
$('micLabel').onclick=()=>$('mic').click();

if($('credits'))$('credits').innerHTML=items.filter(p=>p.source&&!p.unitVariant).map(p=>`<li><a href="${esc(p.source)}" target="_blank" rel="noopener">${esc(p.name)}</a> · ${esc(p.credit||'Open Food Facts')}</li>`).join('');
render();
