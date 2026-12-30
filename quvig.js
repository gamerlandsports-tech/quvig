const $ = id => document.getElementById(id);
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const money = n => new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:2,minimumFractionDigits:0}).format(n || 0);
const priceOf = p => p?.offerPrice&&p.offerPrice<p.price?p.offerPrice:(p?.price||0);
const localDay = date => { const d = new Date(date); return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'); };
const modes = ['catalogo','admin','venta','caja','cajero','vendedor'];
const saleModes = ['venta','caja','vendedor'];
const bulkProducts = [
  'Maní','Palitos salados','Papas fritas','Semillas de girasol','Levadura',
  'Orégano','Provenzal','Pimentón','Pan','Galleta','Harina','Grasa de vaca',
  'Grasa de chancho','Pimienta','Ají molido','Comino','Cilantro','Hinojo',
  'Canela','Nuez','Nuez moscada','Sésamo',
  'Chisitos','Puflitos','3D','Conos','Papas fritas americanas',
  'Papas fritas tradicionales','Rueditas','Cascarones','Malvaviscos','Tutucas'
];
let mode = 'catalogo', adminTab = 'resumen', products = [], sales = [], orders = [], cashiers = [], attendance = [], creditState = { customers: [], entries: [], payments: [] }, deliveryState = { settings: { deliveryMode: 'propio', deliveryFee: 0 }, orders: [] }, deliveryFilter = 'activos', category = '', onlyOffers = false, popularCarouselTimer = null, query = '', publicLimit = 24, day = localDay(new Date());
let selectedCreditCustomerId = '', activeCreditDetailId = '';
let selectedCashierId = null, cashierReportData = null, cashierPeriod = 'hoy', cashierFrom = localDay(new Date()), cashierTo = localDay(new Date()), cashierSlot = 'todas', cashierHourFrom = '00:00', cashierHourTo = '23:59';
let settings = {cashDiscount:0};
let popularIds = [], shiftExpanded = false, shiftSnapshot = '';
const customerRegisterId=new URLSearchParams(location.search).get('caja')||'';
let registers = [], selectedRegisterId = customerRegisterId;
const carts = { venta: new Map(), caja: new Map(), vendedor: new Map() };
let customerCart = new Map();
try{customerCart=new Map(JSON.parse(localStorage.getItem('quvig-customer-cart')||'[]'));}catch{}
const customerOrderByMode={venta:'',caja:'',vendedor:''};
const operators = { venta:'Dueño', caja:'Cajero 1', vendedor:(new URLSearchParams(location.search).get('vendedor')||'Vendedor').slice(0,70) };
let weightProductId = null, resumeScannerAfterWeight = false, editingWeight = false;
let payment = 'Efectivo', busy = false, toastTimer, cameraStream, cameraReader, cameraTarget = 'sale';
let cameraNativeTimer = null, cameraCanvasTimer = null, cameraAutoVisionTimer = null, cameraAutoVision = false, cameraTorchOn = false, cameraDeviceId = '', adminCategory = '';
let cashierSession = null;
try{cashierSession=JSON.parse(localStorage.getItem('quvig-cashier-session')||'null');}catch{}
let cameraProductId = null;
let voiceRecognition = null;
const cameraIcon = '<svg class="scanner-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7.8 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3.8z"/><circle cx="12" cy="13" r="4"/></svg>';
const cartIcons = {
  edit:'<path d="m14 5 5 5M4 20l4-1 12-12-4-4L4 15z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  remove:'<path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 10v7M14 10v7"/>'
};
function cartIcon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+cartIcons[name]+'</svg>';
}
function toast(message) {
  $('toast').textContent = message; $('toast').style.display = 'block';
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').style.display = 'none', 3500);
}
async function api(path, body) {
  const headers={};if(cashierSession?.token)headers.Authorization='Bearer '+cashierSession.token;
  if(body!==undefined)headers['Content-Type']='application/json';
  const response = await fetch('/api/' + path, body === undefined ? {cache:'no-store',headers} : {
    method:'POST', headers, body:JSON.stringify(body)
  });
  const result = await response.json();
  if (!response.ok) throw Error(result.error || 'No se pudo completar la operación.');
  return result;
}
async function refresh() {
  products = await api('products');
  settings = await api('settings');
  popularIds = (await api('popular')).ids;
  registers = await api('registers');
  orders = await api('orders');
  cashiers = await api('cashiers');
  try { creditState = await api('credit'); } catch {}
  try { deliveryState = await api('delivery'); } catch {}
  if(!registers.some(r=>r.id===selectedRegisterId))selectedRegisterId=registers[0]?.id||'';
  if(mode==='admin') sales = await api('sales');
}
function matches(p, text) {
  const q = norm(text);
  if(!q)return true;
  const hay=norm([p.name,p.brand,p.size,p.category,p.barcode,p.id].join(' '));
  if(hay.includes(q))return true;
  const ignored=new Set(['quiero','quisiera','queria','busco','buscar','buscame','dame','daria','favor','por','me','das','de','del','la','el','los','las','un','una','unos','unas','con','para','que','tenes','tienes','hay','necesito','necesitaria','producto','productos','litro','litros','kilo','kilos','gramos','gramo']);
  const words=q.split(/\s+/).filter(w=>w.length>=2&&!ignored.has(w));
  return words.length>0&&words.every(w=>hay.includes(w));
}
const defaultCategories = ['Almacén', 'Bebidas', 'Artículos de limpieza', 'Verdulería', 'Helados', 'Lácteos', 'Panadería', 'Carnicería', 'Fiambres y quesos', 'Golosinas y kiosco', 'Perfumería e higiene', 'Congelados', 'A granel', 'Otros'];
function allCategories() {
  return [...new Set([...defaultCategories, ...products.map(p=>p.category).filter(Boolean)])].sort((a,b)=>a.localeCompare(b,'es'));
}
function defaultPhotoFor(p) {
  const text = (String(p?.category||'')+' '+String(p?.name||'')).toLowerCase();
  if (/bebida|gaseosa|agua|jugo|cerveza|vino|soda|energizante/.test(text)) return '/rubros/bebidas.png';
  if (/limpieza|detergente|lavandina|desinfectante|esponja|trapo|escoba/.test(text)) return '/rubros/limpieza.png';
  if (/verduler|fruta|verdura|papa|tomate|cebolla|banana|manzana|naranja|lechuga/.test(text)) return '/rubros/verduleria.png';
  if (/helado|congelado|palito|bombón helado/.test(text)) return '/rubros/helados.png';
  if (/lácteo|lacteo|leche|yogur|queso|manteca|crema|dulce de leche/.test(text)) return '/rubros/lacteos.png';
  if (/carnic|carne|pollo|cerdo|asado|fiambre|jamón|salame|salchicha/.test(text)) return '/rubros/carniceria.png';
  return '/rubros/almacen.png';
}
function productLabel(p) { return [p.brand,p.size].filter(Boolean).join(' · '); }
function productLabelHtml(p) {
  const parts=[];
  if(p.brand) parts.push('<strong class="product-brand">'+escapeHtml(p.brand)+'</strong>');
  if(p.size) parts.push(escapeHtml(p.size));
  return parts.join(' · ');
}
function presentationOf(p) {
  return p.presentationType||(p.weighted?'granel':p.barcode||norm(p.size)==='envase'?'fabrica':'sin-clasificar');
}
function presentationLabel(p) {
  return {granel:'A granel',fabrica:'Envasado de fábrica',unidad:'Por unidad','sin-clasificar':'Sin clasificar'}[presentationOf(p)]||'Sin clasificar';
}
function presentationBadge(p) {
  return '<span class="presentation-badge '+escapeHtml(presentationOf(p))+'">'+escapeHtml(presentationLabel(p))+'</span>';
}
function picture(p) {
  return p.photo ? '<div class="picture"><img loading="lazy" src="'+escapeHtml(p.photo)+'" alt="" onerror="this.parentElement.textContent=\'▣\'"></div>' : '<div class="picture" aria-hidden="true">▣</div>';
}
function daySales() { return sales.filter(s => localDay(s.date) === day); }
function switchMode(next) {
  if (!modes.includes(next)) next = 'catalogo';
  if(cashierSession?.token&&!['cajero','vendedor'].includes(next))next='vendedor';
  if(next==='vendedor'&&!cashierSession?.token)next='cajero';
  if (voiceRecognition) { voiceRecognition.abort(); voiceRecognition = null; }
  mode = next; query = ''; category = '';
  document.querySelector('.modes').classList.toggle('hidden',mode==='vendedor');
  document.querySelector('.brand').setAttribute('href',mode==='caja'?'#caja':mode==='vendedor'?'#vendedor':mode==='venta'?'#venta':'#catalogo');
  document.querySelector('.brand small').textContent=mode==='vendedor'?'Ventas':mode==='caja'?'Terminal de venta':'Gestión comercial';
  const activeModule=mode==='venta'||mode==='caja'?'admin':mode==='vendedor'?'cajero':mode;
  document.querySelectorAll('[data-mode]').forEach(b => { b.classList.toggle('active',b.dataset.mode===activeModule); b.setAttribute('aria-current',b.dataset.mode===activeModule?'page':'false'); });
  render();
  if(mode==='admin') api('sales').then(list=>{sales=list;if(mode==='admin'&&!['productos','descuento','cajeros','seguimiento'].includes(adminTab))renderAdmin();}).catch(e=>toast(e.message));
}
function render() {
  if (mode === 'catalogo') renderPublic();
  else if (mode === 'admin') renderAdmin();
  else if (mode === 'cajero') renderCashierLogin();
  else if (mode === 'vendedor') renderSeller();
  else renderSale();
}
function renderCashierLogin() {
  if(cashierSession?.token){
    api('cashiers/session').then(session=>{
      cashierSession={token:cashierSession.token,...session};localStorage.setItem('quvig-cashier-session',JSON.stringify(cashierSession));
      operators.vendedor=session.cashier.name;selectedRegisterId=session.cashier.registerId;mode='vendedor';render();
    }).catch(()=>{cashierSession=null;localStorage.removeItem('quvig-cashier-session');renderCashierLoginForm();});
    $('app').innerHTML='<section class="cashier-login panel"><p class="muted">Verificando el turno…</p></section>';return;
  }
  renderCashierLoginForm();
}
function renderCashierLoginForm() {
  $('app').innerHTML='<section class="cashier-login panel"><div class="eyebrow">Módulo Cajero</div><h1>Iniciar turno</h1><p class="muted">Ingresá con el usuario y PIN que te creó el dueño. Al entrar y al cerrar el turno se registrarán los horarios.</p><form id="cashierLoginForm"><label>Usuario<input name="username" autocomplete="username" autocapitalize="none" required></label><label>PIN<input name="pin" type="password" inputmode="numeric" autocomplete="current-password" required></label><p id="cashierLoginError" class="error" role="status"></p><button class="primary" type="submit">Iniciar sesión</button></form></section>';
  $('cashierLoginForm').addEventListener('submit',async e=>{
    e.preventDefault();const button=e.currentTarget.querySelector('button');button.disabled=true;$('cashierLoginError').textContent='';
    try{cashierSession=await api('cashiers/login',Object.fromEntries(new FormData(e.currentTarget)));localStorage.setItem('quvig-cashier-session',JSON.stringify(cashierSession));operators.vendedor=cashierSession.cashier.name;selectedRegisterId=cashierSession.cashier.registerId;mode='vendedor';location.hash='vendedor';render();toast('Turno iniciado.');}
    catch(error){$('cashierLoginError').textContent=error.message;button.disabled=false;}
  });
}
function hero(kicker, title, description) {
  return '<section class="hero"><div class="eyebrow">'+kicker+'</div><h1>'+title+'</h1><p>'+description+'</p></section>';
}
function categoryButtons() {
  return '<div class="chips"><button data-category="" class="'+(!category?'active':'')+'">Todos</button>'+
    [...new Set(products.map(p=>p.category))].sort((a,b)=>a.localeCompare(b,'es')).map(c=>
      '<button data-category="'+escapeHtml(c)+'" class="'+(category===c?'active':'')+'">'+escapeHtml(c)+'</button>').join('')+'</div>';
}
function departmentIcon(cat) {
  const c=norm(cat);
  if(!c) return '🛒';
  if(c.includes('almacen')) return '<img src="/rubros/almacen.png" alt="">';
  if(c.includes('bebida')) return '<img src="/rubros/bebidas.png" alt="">';
  if(c.includes('carnic')) return '<img src="/rubros/carniceria.png" alt="">';
  if(c.includes('helado')) return '<img src="/rubros/helados.png" alt="">';
  if(c.includes('lacteo')) return '<img src="/rubros/lacteos.png" alt="">';
  if(c.includes('limpieza')) return '<img src="/rubros/limpieza.png" alt="">';
  if(c.includes('verduler')) return '<img src="/rubros/verduleria.png" alt="">';
  if(c.includes('golosina')||c.includes('kiosco')) return '🍬';
  if(c.includes('panad')) return '🥐';
  if(c.includes('fiambre')||c.includes('queso')) return '🧀';
  if(c.includes('perfum')||c.includes('higiene')) return '🧴';
  if(c.includes('congelad')) return '❄️';
  if(c.includes('granel')) return '⚖️';
  return '📦';
}
function renderPublic() {
  const categories=[...new Set(products.map(p=>p.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));
  const featured=(popularIds.map(id=>products.find(p=>p.id===id)).filter(Boolean).length
    ? popularIds.map(id=>products.find(p=>p.id===id)).filter(Boolean)
    : products.slice(0,12)).slice(0,12);
  const offersList=products.filter(p=>p.offerPrice&&p.offerPrice<p.price);
  $('app').innerHTML = '<section class="customer-hero"><div class="customer-copy"><div class="customer-location"><i></i>Nogoyá · Entre Ríos</div><h1>Decilo, compralo, <span>tenelo...</span></h1><p>Armá tu lista del súper con tu voz o escribiendo. Elegí cada producto a tu ritmo.</p><div class="customer-search-wrap"><label class="customer-search"><span aria-hidden="true">⌕</span><input id="publicSearch" placeholder="¿Qué estás buscando?" value="'+escapeHtml(query)+'" aria-label="Buscar productos" autocomplete="off"><button id="heroSearch" type="button" aria-label="Buscar">Buscar</button></label><div id="publicQuickSuggestions" class="public-suggestions" hidden></div></div><div class="customer-tools"><button type="button" data-public-camera>'+cameraIcon+'<span>Scanner</span></button><button type="button" data-voice>🎙 <span>Voz</span></button><span id="voiceStatus" role="status" aria-live="polite"></span></div></div><img class="customer-art" src="/hero-market.svg" alt=""></section>'+
    '<div id="customerCartHolder"></div>'+
    '<div class="customer-offer-cta"><button type="button" id="toggleOffersBtn" class="offer-cta-btn '+(onlyOffers?'active':'')+'" aria-expanded="'+String(onlyOffers)+'">🏷️ Ofertas</button></div>'+
    (onlyOffers?'<section class="customer-section customer-offers-box" id="customerOffersBox"><div class="cards">'+(offersList.length?offersList.map(customerProductCard).join(''):'<p class="empty">No hay productos en oferta en este momento.</p>')+'</div></section>':'')+
    customerRailMarkup('customerPopular','Los más vendidos','Favoritos del local')+
    '<section class="customer-section customer-catalog"><div class="customer-section-head"><div><span class="customer-kicker">Catálogo completo</span><h2 id="customerResultsTitle">'+(category?escapeHtml(category):'Todos los productos')+'</h2></div></div><div class="customer-departments customer-departments-inline"><button class="customer-department '+(!category?'selected':'')+'" data-public-category=""><span class="department-icon">'+departmentIcon('')+'</span><span>Todos</span><b>›</b></button>'+categories.map(c=>'<button class="customer-department '+(category===c?'selected':'')+'" data-public-category="'+escapeHtml(c)+'"><span class="department-icon">'+departmentIcon(c)+'</span><span>'+escapeHtml(c)+'</span><b>›</b></button>').join('')+'</div><div id="publicCards" class="cards"></div><button id="publicMore" class="customer-more hidden" type="button">Mostrar más productos</button></section>';
  const input=$('publicSearch'); input.addEventListener('input',e=>{query=e.target.value; publicLimit=24; publicCards(); renderPublicSuggestions();});
  $('heroSearch').addEventListener('click',()=>{$('customerResultsTitle').scrollIntoView({behavior:'smooth',block:'start'});input.focus();});
  document.querySelector('[data-public-camera]').addEventListener('click',()=>startCamera('public'));
  $('toggleOffersBtn').addEventListener('click',()=>{onlyOffers=!onlyOffers; renderPublic();});
  document.querySelectorAll('[data-public-category]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.publicCategory;publicLimit=24;renderPublic();document.querySelector('.customer-catalog').scrollIntoView({behavior:'smooth'});}));
  document.querySelectorAll('[data-customer-rail]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.customerRail)?.scrollBy({left:Number(b.dataset.direction)*300,behavior:'smooth'})));
  $('publicMore').addEventListener('click',()=>{publicLimit+=24;publicCards();});
  document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;publicLimit=24;renderPublic();document.querySelector('.customer-catalog').scrollIntoView({behavior:'smooth'});}));
  renderCustomerRail('customerPopular',featured); updateCustomerCart();
  clearInterval(popularCarouselTimer);
  const rail=$('customerPopular');
  if(rail&&featured.length>1){
    let paused=false;
    rail.addEventListener('mouseenter',()=>{paused=true;});
    rail.addEventListener('mouseleave',()=>{paused=false;});
    rail.addEventListener('touchstart',()=>{paused=true;},{passive:true});
    rail.addEventListener('touchend',()=>{setTimeout(()=>{paused=false;},2500);},{passive:true});
    popularCarouselTimer=setInterval(()=>{
      if(paused||!document.body.contains(rail))return;
      if(rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-12) rail.scrollTo({left:0,behavior:'smooth'});
      else rail.scrollBy({left:230,behavior:'smooth'});
    },4000);
  }
  publicCards();
}
function customerRailMarkup(id,title,kicker){return '<section class="customer-section customer-rail-section" id="'+id+'Section"><div class="customer-section-head"><div><span class="customer-kicker">'+kicker+'</span><h2>'+title+'</h2></div><div class="customer-rail-controls"><button type="button" data-customer-rail="'+id+'" data-direction="-1" aria-label="Anterior">‹</button><button type="button" data-customer-rail="'+id+'" data-direction="1" aria-label="Siguiente">›</button></div></div><div class="customer-carousel" id="'+id+'"></div></section>';}
function customerProductCard(p){const offered=p.offerPrice&&p.offerPrice<p.price,price=priceOf(p),discount=offered?Math.round((1-price/p.price)*100):0;return '<article class="product customer-product">'+(offered?'<span class="customer-offer-badge">−'+discount+'%</span>':'')+picture(p)+'<span class="tag">'+escapeHtml(p.category)+'</span><h3>'+escapeHtml(p.name)+'</h3>'+presentationBadge(p)+'<p class="muted">'+productLabelHtml(p)+'</p><div class="customer-price">'+(offered?'<del>'+money(p.price)+'</del>':'')+'<strong>'+money(price)+(p.weighted?' / kg':'')+'</strong></div><button type="button" class="customer-add" data-customer-add="'+escapeHtml(p.id)+'">Agregar al pedido <b>+</b></button></article>';}
function saveCustomerCart(){localStorage.setItem('quvig-customer-cart',JSON.stringify([...customerCart]));}
function addCustomerProduct(id){const p=products.find(x=>x.id===id);if(!p)return;const step=p.weighted?.25:1,next=(customerCart.get(id)||0)+step;if(p.stock!==null&&next>p.stock){toast('Stock insuficiente.');return;}customerCart.set(id,Math.round(next*1000)/1000);saveCustomerCart();updateCustomerCart();toast(p.name+' agregado al pedido.');}
function renderCartQuickResults() {
  const box=$('cartQuickResults'), input=$('cartQuickSearch');
  if(!box||!input)return;
  const q=norm(input.value);
  if(!q){box.innerHTML='';return;}
  const hits=products.filter(p=>matches(p,q)).slice(0,8);
  box.innerHTML=hits.map(p=>'<div class="cart-quick-item"><div><b>'+escapeHtml(p.name)+'</b><small>'+money(priceOf(p))+(isWeighted(p)?'/kg':'')+'</small></div><button type="button" class="primary" data-cart-quick-add="'+escapeHtml(p.id)+'">+ Agregar</button></div>').join('')||'<p class="muted">Sin coincidencias.</p>';
}
function updateCustomerCart(){
  const holder=$('customerCartHolder');
  const modalBody=$('customerCartModalBody'), modalFooter=$('customerCartModalFooter'), badge=$('cartModalBadge');
  const itemCount=customerCart.size;
  const total=[...customerCart].reduce((n,[id,qty])=>n+(products.find(p=>p.id===id)?priceOf(products.find(p=>p.id===id))*qty:0),0);
  if(holder){
    holder.innerHTML=itemCount?'<button type="button" class="floating-cart-btn" data-open-cart><span>🛒 Carrito</span><span class="floating-cart-count">'+itemCount+'</span><b>'+money(total)+'</b></button>':'';
  }
  if(badge) badge.textContent=itemCount+(itemCount===1?' ítem':' ítems');
  const lines=[...customerCart].map(([id,qty])=>{const p=products.find(x=>x.id===id);if(!p)return '';const weighted=isWeighted(p),price=priceOf(p),amount=Math.round(price*qty*100)/100;return '<article class="customer-cart-line"><div><b>'+escapeHtml(p.name)+'</b><small>'+ (weighted?Math.round(qty*1000).toLocaleString('es-AR')+' g · '+money(price)+'/kg':money(price)+' / un.')+'</small></div><strong>'+money(amount)+'</strong><div class="customer-cart-actions"><div class="customer-stepper"><button type="button" data-customer-step="-1" data-id="'+escapeHtml(id)+'" aria-label="Quitar una cantidad">−</button>'+(weighted?'<span>'+Math.round(qty*1000)+' g</span>':'<input class="customer-qty-input" type="number" min="1" step="1" value="'+qty+'" data-customer-qty="'+escapeHtml(id)+'" aria-label="Cantidad">')+'<button type="button" data-customer-step="1" data-id="'+escapeHtml(id)+'" aria-label="Agregar una cantidad">+</button></div><button type="button" class="customer-remove" data-customer-remove="'+escapeHtml(id)+'">Quitar</button></div></article>';}).join('');
  if(modalBody) modalBody.innerHTML=itemCount?'<div class="cart-sheet-head"><span>Producto</span><span>Subtotal</span></div>'+lines:'<p class="empty">Tu carrito está vacío.</p>';
  modalBody?.querySelectorAll('[data-customer-qty]').forEach(inp=>inp.addEventListener('change',e=>{
    const id=e.target.dataset.customerQty, p=products.find(x=>x.id===id); if(!p)return;
    const val=Math.max(1,Math.round(Number(e.target.value)||1));
    if(p.stock!==null&&val>p.stock){toast('Stock insuficiente.');e.target.value=customerCart.get(id)||1;return;}
    customerCart.set(id,val); saveCustomerCart(); updateCustomerCart();
  }));
  if(modalFooter){
    const prof=savedCustomerProfile();
    const curPay=['Efectivo','Transferencia','Fiado'].includes(prof.payment)?prof.payment:'Efectivo';
    const isFiado=curPay==='Fiado';
    const cashPct=curPay==='Efectivo'?(settings.cashDiscount||0):0;
    const cashDisc=Math.round(total*cashPct)/100;
    const finalTotal=Math.round((total-cashDisc)*100)/100;
    modalFooter.innerHTML=itemCount?'<div class="customer-cart-footer">'+
      (cashPct?'<div class="discount-breakdown">Subtotal '+money(total)+' · Descuento contado '+cashPct.toLocaleString('es-AR')+' % − '+money(cashDisc)+'</div>':'')+
      '<div class="customer-cart-total"><span>Total estimado</span><b>'+money(finalTotal)+'</b></div>'+
      '<div class="cart-payment-box"><span>¿Cómo lo pagás?</span><div class="cart-payment-options">'+
      '<button type="button" class="cart-pay-opt '+(curPay==='Efectivo'?'active':'')+'" data-cart-pay="Efectivo">Contado'+(settings.cashDiscount?' (−'+settings.cashDiscount+'%)':'')+'</button>'+
      '<button type="button" class="cart-pay-opt '+(curPay==='Transferencia'?'active':'')+'" data-cart-pay="Transferencia">Transferencia</button>'+
      '<button type="button" class="cart-pay-opt '+(isFiado?'active':'')+'" data-cart-pay="Fiado">Anotar en libreta</button>'+
      '</div>'+(isFiado?'<label>Tu DNI para anotar en libreta<input id="cartDniInput" inputmode="numeric" maxlength="12" placeholder="Sin puntos, ej. 30123456" value="'+escapeHtml(prof.dni||'')+'"></label><span class="cart-fiado-note">Se anota en tu libreta y se actualiza al precio vigente del día que vengas a pagar.</span>':'')+'</div>'+
      '<div class="customer-cart-buttons"><button type="button" data-customer-clear>Vaciar</button><button type="button" class="primary" data-customer-submit="delivery">Pedir para delivery</button>'+(customerRegisterId?'<button type="button" class="primary" data-customer-submit="local">Enviar a '+escapeHtml(registers.find(r=>r.id===customerRegisterId)?.name||'esta caja')+'</button>':'')+'</div>'+(customerRegisterId?'':'<p class="muted">Para enviar un pedido desde el local, escaneá el QR que muestra el cajero.</p>')+'</div>':'';
    $('cartDniInput')?.addEventListener('input',e=>{
      const p=savedCustomerProfile(); p.dni=e.target.value.replace(/\D+/g,'');
      localStorage.setItem('quvig-customer-profile',JSON.stringify(p));
    });
  }
  if(!itemCount&&$('customerCartDialog')?.open) $('customerCartDialog').close();
}
$('cartQuickSearch')?.addEventListener('input',renderCartQuickResults);
function savedCustomerProfile(){try{return JSON.parse(localStorage.getItem('quvig-customer-profile')||'{}');}catch{return {};}}
function openCustomerOrder(type){if(!customerCart.size){toast('Agregá productos antes de enviar el pedido.');return;}const form=$('customerOrderForm'),prof=savedCustomerProfile();form.elements.type.value=type;const delivery=type==='delivery';form.elements.customer.value=form.elements.customer.value||prof.customer||'';if(form.elements.payment)form.elements.payment.value=['Efectivo','Transferencia','Fiado'].includes(prof.payment)?prof.payment:'Efectivo';if(form.elements.dni)form.elements.dni.value=prof.dni||'';toggleCustomerDniField();form.querySelectorAll('.delivery-only').forEach(label=>{label.hidden=!delivery;const input=label.querySelector('input');input.required=delivery;if(!delivery)input.value='';else input.value=input.value||prof[input.name]||'';});$('customerOrderTitle').textContent=delivery?'Pedido para delivery':'Pedido para '+(registers.find(r=>r.id===customerRegisterId)?.name||'esta caja');$('customerOrderMessage').textContent=delivery?'El vendedor recibirá tu pedido con el teléfono y domicilio para coordinar la entrega.':'El cajero verá tu pedido y podrá agregar más productos antes de cobrar.';$('customerOrderDialog').showModal();}
function toggleCustomerDniField(){
  const form=$('customerOrderForm'), pay=$('customerOrderPayment')?.value||'Efectivo', field=$('customerDniField');
  if(!field||!form)return;
  const isFiado=pay==='Fiado';
  field.hidden=!isFiado;
  if(form.elements.dni) form.elements.dni.required=isFiado;
}
$('customerOrderPayment')?.addEventListener('change',toggleCustomerDniField);
async function submitOrOpenCustomerOrder(){
  query=''; if($('publicSearch')) $('publicSearch').value=''; publicCards();
  if(!customerCart.size){toast('Agregá productos antes de enviar el pedido.');return;}
  const type=customerRegisterId?'local':'delivery', prof=savedCustomerProfile();
  const canAutoSend=type==='local'?Boolean(prof.customer):Boolean(prof.customer&&prof.phone&&prof.address);
  if(canAutoSend){
    try{
      await api('orders',{type,customer:prof.customer,phone:prof.phone||'',address:prof.address||'',notes:'',payment:prof.payment||'Efectivo',dni:prof.dni||'',registerId:type==='local'?customerRegisterId:null,lines:[...customerCart].map(([id,qty])=>({id,qty}))});
      customerCart.clear(); saveCustomerCart(); updateCustomerCart(); orders=await api('orders');
      toast(type==='delivery'?'Pedido enviado al vendedor.':'Pedido enviado a '+(registers.find(r=>r.id===customerRegisterId)?.name||'la caja')+'.');
      return;
    }catch{}
  }
  openCustomerOrder(type);
}
function showRegisterQR(){if(!selectedRegisterId){toast('Elegí una caja primero.');return;}api('client-link?registerId='+encodeURIComponent(selectedRegisterId)).then(({url,register})=>{const matrix=new ZXing.QRCodeWriter().encode(url,ZXing.BarcodeFormat.QR_CODE,320,320,new Map());const canvas=$('registerQr');canvas.width=matrix.getWidth();canvas.height=matrix.getHeight();const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#102d32';for(let y=0;y<matrix.getHeight();y++)for(let x=0;x<matrix.getWidth();x++)if(matrix.get(x,y))ctx.fillRect(x,y,1,1);$('registerQrTitle').textContent='QR · '+register.name;$('registerQrLink').href=url;$('registerQrLink').textContent=url;$('registerQrDialog').showModal();}).catch(e=>toast(e.message));}
$('customerOrderForm').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,body=Object.fromEntries(new FormData(form));body.registerId=body.type==='local'?customerRegisterId:null;body.lines=[...customerCart].map(([id,qty])=>({id,qty}));const button=form.querySelector('[type="submit"]');button.disabled=true;$('customerOrderMessage').textContent='Enviando…';try{localStorage.setItem('quvig-customer-profile',JSON.stringify({customer:body.customer||'',phone:body.phone||'',address:body.address||'',payment:body.payment||'Efectivo',dni:body.dni||''}));await api('orders',body);customerCart.clear();saveCustomerCart();updateCustomerCart();form.reset();$('customerOrderDialog').close();orders=await api('orders');toast(body.type==='delivery'?'Pedido enviado al vendedor para coordinar el delivery.':'Pedido enviado a '+(registers.find(r=>r.id===body.registerId)?.name||'la caja')+'.');}catch(error){$('customerOrderMessage').textContent=error.message;}finally{button.disabled=false;}});
async function loadCustomerOrder(id){if(!saleModes.includes(mode))return;if(customerOrderByMode[mode]&&customerOrderByMode[mode]!==id){toast('Terminá o vaciá el pedido actual antes de cargar otro pedido de cliente.');return;}const card=orders.find(o=>o.id===id);if(!card)return;const button=document.querySelector('[data-load-customer-order="'+CSS.escape(id)+'"]');if(button)button.disabled=true;try{const order=await api('orders/'+id+'/take',{operator:operators[mode],registerId:selectedRegisterId});for(const line of order.lines){const p=products.find(x=>x.id===line.id);if(p)carts[mode].set(p.id,(carts[mode].get(p.id)||0)+line.qty);}customerOrderByMode[mode]=order.id;if(['Efectivo','Transferencia','Fiado'].includes(order.payment)){payment=order.payment;selectedCreditCustomerId=order.payment==='Fiado'?(order.creditCustomerId||''):'';}orders=orders.map(o=>o.id===order.id?order:o);query='';render();toast('Pedido de '+order.customer+' cargado'+(order.payment==='Fiado'?' (Libreta / Fiado)':order.payment==='Transferencia'?' (Transferencia)':'')+'. Podés agregar más productos antes de cobrar.');}catch(e){toast(e.message);if(button)button.disabled=false;}}
function renderIncomingOrders(){const box=$('incomingOrders');if(!box||!saleModes.includes(mode))return;const operator=operators[mode];const list=orders.filter(o=>{if(o.status==='taken'&&o.assignedOperator!==operator)return false;if(o.registerId&&o.registerId!==selectedRegisterId)return false;return o.status==='pending'||o.status==='taken';});box.hidden=!list.length;box.innerHTML=list.length?'<div class="incoming-head"><div><span class="customer-kicker">Pedidos de clientes</span><h2>Pedidos para preparar</h2></div><span>'+list.length+' en espera</span></div><div class="incoming-list">'+list.map(o=>'<article class="incoming-order"><div><b>'+escapeHtml(o.customer)+'</b><span class="incoming-type">'+(o.type==='delivery'?'Delivery':'En el local · '+escapeHtml(o.registerName||'Caja'))+'</span><small>'+new Date(o.createdAt).toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'})+' · '+o.lines.length+' productos · '+money(o.total)+'</small>'+ (o.type==='delivery'?'<small>'+escapeHtml(o.phone)+' · '+escapeHtml(o.address)+'</small>':'')+'</div><details><summary>Ver pedido</summary>'+o.lines.map(l=>'<div>'+escapeHtml(l.qty)+' × '+escapeHtml(l.name)+' · '+money(l.subtotal)+'</div>').join('')+(o.notes?'<p class="muted">'+escapeHtml(o.notes)+'</p>':'')+'</details><button type="button" class="primary" data-load-customer-order="'+escapeHtml(o.id)+'" '+(customerOrderByMode[mode]===o.id?'disabled':'')+'>'+(customerOrderByMode[mode]===o.id?'Pedido cargado':'Cargar y agregar productos')+'</button></article>').join('')+'</div>':'';}
function renderCustomerRail(id,list){const section=$(id+'Section'),rail=$(id);if(!section||!rail)return;section.hidden=!list.length;rail.innerHTML=list.map(customerProductCard).join('');}
function renderPublicSuggestions() {
  const box=$('publicQuickSuggestions');
  if(!box)return;
  const q=norm(query);
  if(q.length<2){box.hidden=true;box.innerHTML='';return;}
  const list=products.filter(p=>matches(p,q)).slice(0,7);
  if(!list.length){box.hidden=false;box.innerHTML='<div class="public-sugg-empty">Sin coincidencias para «'+escapeHtml(query)+'»</div>';return;}
  box.hidden=false;
  box.innerHTML=list.map(p=>'<div class="public-sugg-row"><img src="'+escapeHtml(p.photo||defaultPhotoFor(p))+'" alt=""><div><b>'+escapeHtml(p.name)+'</b><small>'+(p.brand?escapeHtml(p.brand)+' · ':'')+money(priceOf(p))+(isWeighted(p)?'/kg':'')+'</small></div><button type="button" class="primary" data-customer-add="'+escapeHtml(p.id)+'">+ Agregar</button></div>').join('');
}
function publicCards() {
  const list = products.filter(p=>matches(p,query)&&(!category||p.category===category));
  $('publicCards').innerHTML = list.slice(0,publicLimit).map(customerProductCard).join('') || '<p class="empty">No encontramos productos.</p>';
  $('publicMore').classList.toggle('hidden',list.length<=publicLimit);
  renderPublicSuggestions();
}
function registerSelectMarkup(id,value,label='Caja') {
  return '<label class="register-select operator-register">'+escapeHtml(label)+'<select id="'+id+'">'+
    registers.map(r=>'<option value="'+escapeHtml(r.id)+'" '+(r.id===value?'selected':'')+'>'+escapeHtml(r.name)+'</option>').join('')+
    '</select></label>';
}
function renderAdmin() {
  const today = sales.filter(s=>localDay(s.date)===localDay(new Date()));
  $('app').innerHTML = '<div class="heading"><div><div class="eyebrow">Módulo Dueño</div><h1>Administración</h1></div><button class="primary" data-mode="venta">CAJERO · Cobrar</button></div>'+
    '<div class="tabs">'+[['resumen','Resumen'],['productos','Productos'],['delivery','Delivery'],['fiado','Fiado'],['cajas','Cajas'],['cajeros','Cajeros'],['seguimiento','Seguimiento diario'],['planilla','Planilla de ventas'],['descuento','Descuento contado']].map(([k,v])=>'<button data-tab="'+k+'" class="'+(adminTab===k?'active':'')+'">'+v+'</button>').join('')+'</div><div id="adminContent"></div>';
  if(adminTab==='resumen') {
    const cashierChips=cashiers.length?'<div class="toolbar">'+cashiers.map(c=>'<button type="button" data-cashier-report="'+escapeHtml(c.id)+'">'+escapeHtml(c.name)+' · Ver planilla</button>').join('')+'</div>':'';
    $('adminContent').innerHTML = '<div class="stats"><div class="stat"><span class="muted">Ventas de hoy</span><b>'+today.length+'</b></div><div class="stat"><span class="muted">Ventas del día</span><b>'+money(today.reduce((n,s)=>n+s.total,0))+'</b></div><div class="stat"><span class="muted">Productos</span><b>'+products.length+'</b></div></div>'+
      '<div class="panel"><h2>Equipo de caja</h2><p class="muted">Hacé click en un cajero para abrir su planilla tipo Excel con ventas, horarios, llegadas tarde y productos más vendidos.</p>'+cashierChips+'<div class="toolbar"><button data-tab="cajeros">Administrar cajeros</button><button data-tab="seguimiento">Ver seguimiento diario</button></div></div>'+ 
      '<div class="panel"><h2>Actividad reciente</h2>'+saleTable(today.slice().reverse().slice(0,10))+'</div>';
  } else if(adminTab==='cajeros') {
    if(selectedCashierId&&cashierReportData?.cashier?.id===selectedCashierId){renderCashierSheet();return;}
    $('adminContent').innerHTML='<section class="panel"><div class="heading"><div><h2>Usuarios de cajero</h2><p class="muted">Tocá el nombre de un cajero para abrir su planilla de ventas, asistencia y seguimiento.</p></div><button type="button" class="primary" id="openCreateCashier">+ Crear Cajero</button></div>'+(cashiers.length?'<div class="table-wrap"><table><thead><tr><th>Cajero</th><th>Usuario</th><th>Caja</th><th>Entrada esperada</th><th>Estado</th><th>Planilla</th></tr></thead><tbody>'+cashiers.map(c=>'<tr><td><button type="button" class="cashier-link" data-cashier-report="'+escapeHtml(c.id)+'">'+escapeHtml(c.name)+'</button></td><td>'+escapeHtml(c.username)+'</td><td>'+escapeHtml(registers.find(r=>r.id===c.registerId)?.name||'—')+'</td><td>'+escapeHtml(c.expectedStartTime||'09:00')+'</td><td>'+ (c.active?'Activo':'Inactivo')+'</td><td><button type="button" class="primary" data-cashier-report="'+escapeHtml(c.id)+'">Ver planilla</button></td></tr>').join('')+'</tbody></table></div>':'<p class="empty">Todavía no hay cajeros creados.</p>')+'</section>';
    $('openCreateCashier').addEventListener('click',()=>{
      const form=$('cashierCreateForm'); form.reset();
      $('cashierFormError').textContent='';
      $('cashierRegister').innerHTML=registers.map(r=>'<option value="'+escapeHtml(r.id)+'" '+(r.id===selectedRegisterId?'selected':'')+'>'+escapeHtml(r.name)+'</option>').join('');
      $('cashierDialog').showModal();
    });
  } else if(adminTab==='seguimiento') {
    $('adminContent').innerHTML='<section class="panel"><div class="heading"><div><h2>Seguimiento diario de cajeros</h2><p class="muted">Cada fila registra el inicio y cierre del turno. Tocá un cajero para ver su planilla completa.</p></div><label>Fecha<input id="attendanceDate" type="date" value="'+day+'"></label></div><div id="attendanceTable"></div></section>';
    const load=async()=>{try{attendance=await api('cashiers/attendance?date='+encodeURIComponent($('attendanceDate').value));$('attendanceTable').innerHTML=attendance.length?'<div class="table-wrap"><table><thead><tr><th>Cajero</th><th>Usuario</th><th>Caja</th><th>Entrada</th><th>Salida</th><th>Duración</th><th>Estado</th></tr></thead><tbody>'+attendance.map(a=>{const start=new Date(a.startedAt),end=a.endedAt?new Date(a.endedAt):null,minutes=end?Math.max(0,Math.round((end-start)/60000)):null,cashierObj=cashiers.find(c=>c.id===a.cashierId),exp=cashierObj?.expectedStartTime||'09:00',lateMin=lateMinutesFor(a.startedAt,exp);return '<tr class="'+(lateMin>0?'row-late':'')+'"><td><button type="button" class="cashier-link" data-cashier-report="'+escapeHtml(a.cashierId)+'">'+escapeHtml(a.name)+'</button></td><td>'+escapeHtml(a.username)+'</td><td>'+escapeHtml(a.registerName||'—')+'</td><td>'+start.toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'})+'</td><td>'+(end?end.toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'}):'<b>En turno</b>')+'</td><td>'+(minutes===null?'—':Math.floor(minutes/60)+' h '+String(minutes%60).padStart(2,'0')+' min')+'</td><td>'+(lateMin>0?'<span class="late-badge">TARDE +'+lateMin+' min</span>':'<span class="ok-badge">A tiempo</span>')+'</td></tr>';}).join('')+'</tbody></table></div>':'<p class="empty">No hay turnos registrados para esta fecha.</p>';}catch(error){$('attendanceTable').textContent=error.message;}};
    $('attendanceDate').addEventListener('change',load);load();
  } else if(adminTab==='productos') {
    $('adminContent').innerHTML = '<div class="panel"><div class="heading"><h2>Catálogo y precios</h2><button class="primary" data-new>+ Producto</button></div>'+
      '<form id="bulkForm" class="toolbar"><label>Producto<select id="bulkProduct" required><option value="">Elegir producto…</option>'+
      bulkProducts.map((name,i)=>'<option value="'+i+'">'+escapeHtml(name)+'</option>').join('')+
      '</select></label><label>Presentación<select id="bulkType"><option value="granel">A granel</option><option value="fabrica">Envasado de fábrica</option></select></label><button type="submit">Cargar presentación</button></form>'+
      '<div class="toolbar"><input id="adminSearch" placeholder="Buscar producto o código (tu stock + base Argentina)…" value="'+escapeHtml(query)+'"><select id="adminCategory" aria-label="Filtrar por rubro"><option value="">Todos los rubros</option>'+allCategories().map(c=>'<option value="'+escapeHtml(c)+'" '+(adminCategory===c?'selected':'')+'>'+escapeHtml(c)+'</option>').join('')+'</select></div><div class="table-wrap" id="adminProducts"></div><div id="adminKaggleAuto"></div></div>';
    $('bulkForm').addEventListener('submit',e=>{
      e.preventDefault(); const index=$('bulkProduct').value;
      if(index!==''&&bulkProducts[Number(index)])editProduct(undefined,bulkProducts[Number(index)],$('bulkType').value);
    });
    $('adminSearch').addEventListener('input',e=>{query=e.target.value; adminProducts();});
    $('adminCategory').addEventListener('change',e=>{adminCategory=e.target.value; adminProducts();});
    adminProducts();
  } else if(adminTab==='delivery') {
    renderDeliveryAdmin();
  } else if(adminTab==='fiado') {
    renderCreditAdmin();
  } else if(adminTab==='cajas') {
    $('adminContent').innerHTML='<section class="panel register-panel"><div class="heading"><div><h2>Cajas y fondo inicial</h2>'+
      '<p class="muted">El fondo se propone al abrir el turno y se suma al efectivo esperado al cierre.</p></div></div>'+
      '<div class="register-list">'+registers.map(r=>'<form class="register-row" data-register-form="'+escapeHtml(r.id)+'">'+
        '<label>Nombre<input name="name" maxlength="70" value="'+escapeHtml(r.name)+'" required></label>'+
        '<label>Fondo inicial ($)<input name="openingCash" type="number" min="0" step="0.01" value="'+r.openingCash+'" required></label>'+
        '<button>Guardar caja</button></form>').join('')+'</div>'+
      '<form id="newRegisterForm" class="register-row register-new"><label>Nueva caja<input name="name" maxlength="70" placeholder="Caja 2" required></label>'+
      '<label>Fondo inicial ($)<input name="openingCash" type="number" min="0" step="0.01" value="0" required></label>'+
      '<button class="primary">Agregar caja</button></form></section>';
    document.querySelectorAll('[data-register-form]').forEach(form=>form.addEventListener('submit',async e=>{
      e.preventDefault(); const button=form.querySelector('button');button.disabled=true;
      try{
        const body=Object.fromEntries(new FormData(form)); body.id=form.dataset.registerForm; body.openingCash=Number(body.openingCash);
        await api('registers',body); registers=await api('registers'); renderAdmin();toast('Caja actualizada.');
      }catch(error){toast(error.message);button.disabled=false;}
    }));
    $('newRegisterForm').addEventListener('submit',async e=>{
      e.preventDefault();const button=e.currentTarget.querySelector('button');button.disabled=true;
      try{
        const body=Object.fromEntries(new FormData(e.currentTarget));body.openingCash=Number(body.openingCash);
        await api('registers',body);registers=await api('registers');renderAdmin();toast('Caja agregada.');
      }catch(error){toast(error.message);button.disabled=false;}
    });
  } else if(adminTab==='descuento') {
    const percent=settings.cashDiscount, preset=[0,5,10,15].includes(percent)?String(percent):'manual';
    $('adminContent').innerHTML='<section class="panel discount-panel"><h2>Descuento por pago contado</h2>'+
      '<p class="muted">Se aplica al total cuando la forma de pago es Efectivo. Con 0 % no se aplica descuento.</p>'+
      '<form id="discountForm"><label>Porcentaje rápido<select id="discountPreset">'+
      ['0','5','10','15','manual'].map(v=>'<option value="'+v+'" '+(v===preset?'selected':'')+'>'+(v==='manual'?'Manual':v+' %')+'</option>').join('')+
      '</select></label><label>Descuento (%)<input id="discountPercent" type="number" min="0" max="100" step="0.01" required value="'+percent+'"></label>'+
      '<button class="primary" type="submit">Aplicar porcentaje</button><p id="discountStatus" class="muted" role="status"></p></form></section>';
    $('discountPreset').addEventListener('change',e=>{
      if(e.target.value==='manual'){$('discountPercent').focus();return;}
      $('discountPercent').value=e.target.value;
    });
    $('discountPercent').addEventListener('input',e=>{
      $('discountPreset').value=['0','5','10','15'].includes(e.target.value)?e.target.value:'manual';
    });
    $('discountForm').addEventListener('submit',async e=>{
      e.preventDefault();
      try{
        settings=await api('settings',{cashDiscount:Number($('discountPercent').value)});
        $('discountStatus').textContent='Descuento aplicado: '+settings.cashDiscount.toLocaleString('es-AR')+' %.';
        toast('Descuento actualizado.');
      }catch(error){$('discountStatus').textContent=error.message;}
    });
  } else {
    $('adminContent').innerHTML = '<div class="panel"><div class="heading"><h2>Ventas diarias</h2><button data-export class="primary">Exportar CSV</button></div>'+
      '<label>Fecha<input id="day" type="date" value="'+day+'"></label><div id="dailyTable"></div></div>';
    $('day').addEventListener('change',e=>{day=e.target.value||localDay(new Date()); dailyTable();}); dailyTable();
  }
}
function timeToMinutes(hhmm) {
  const [h,m]=String(hhmm||'09:00').split(':').map(Number);
  return (Number.isFinite(h)?h:9)*60+(Number.isFinite(m)?m:0);
}
function localHHMM(iso) {
  const d=new Date(iso);
  return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
}
function lateMinutesFor(iso, expectedHHMM='09:00') {
  return Math.max(0, timeToMinutes(localHHMM(iso)) - timeToMinutes(expectedHHMM));
}
function applyCashierPeriod(period) {
  cashierPeriod=period;
  const now=new Date(), today=localDay(now);
  if(period==='hoy'){cashierFrom=today;cashierTo=today;}
  else if(period==='semana'){
    const d=new Date(now); const diff=(d.getDay()+6)%7; d.setDate(d.getDate()-diff);
    cashierFrom=localDay(d); cashierTo=today;
  } else if(period==='mes'){
    cashierFrom=today.slice(0,8)+'01'; cashierTo=today;
  } else if(period==='anio'){
    cashierFrom=today.slice(0,5)+'01-01'; cashierTo=today;
  } else if(period==='dia'){
    cashierTo=cashierFrom;
  }
}
function applyCashierSlot(slot) {
  cashierSlot=slot;
  if(slot==='todas'){cashierHourFrom='00:00';cashierHourTo='23:59';}
  else if(slot==='manana'){cashierHourFrom='06:00';cashierHourTo='11:59';}
  else if(slot==='tarde'){cashierHourFrom='12:00';cashierHourTo='17:59';}
  else if(slot==='noche'){cashierHourFrom='18:00';cashierHourTo='23:59';}
}
async function openCashierReport(id) {
  try {
    selectedCashierId=id; adminTab='cajeros';
    applyCashierPeriod(cashierPeriod);
    cashierReportData=await api('cashiers/report?cashierId='+encodeURIComponent(id));
    renderAdmin();
  } catch(e) { toast(e.message); }
}
function renderCashierSheet() {
  const {cashier, shifts, sales:allSales} = cashierReportData;
  const expectedTime=cashier.expectedStartTime||'09:00';
  const from=cashierFrom<=cashierTo?cashierFrom:cashierTo;
  const to=cashierFrom<=cashierTo?cashierTo:cashierFrom;
  const minFrom=timeToMinutes(cashierHourFrom), minTo=timeToMinutes(cashierHourTo);
  const inDate=iso=>{const d=localDay(iso); return d>=from&&d<=to;};
  const inSlot=iso=>{const m=timeToMinutes(localHHMM(iso)); return minFrom<=minTo?(m>=minFrom&&m<=minTo):(m>=minFrom||m<=minTo);};

  const filteredShifts=shifts.filter(s=>inDate(s.startedAt));
  const lateShifts=filteredShifts.map(s=>({...s,lateMin:lateMinutesFor(s.startedAt,expectedTime)})).filter(s=>s.lateMin>0);
  const filteredSales=allSales.filter(s=>inDate(s.date)&&inSlot(s.date));
  const totalAmount=filteredSales.reduce((n,s)=>n+s.total,0);
  const avgTicket=filteredSales.length?totalAmount/filteredSales.length:0;

  const slotDefs=[
    ['06:00 - 09:00',360,539],['09:00 - 12:00',540,719],['12:00 - 15:00',720,899],
    ['15:00 - 18:00',900,1079],['18:00 - 21:00',1080,1259],['21:00 - 00:00',1260,1439],['00:00 - 06:00',0,359]
  ];
  const slotStats=slotDefs.map(([label,a,b])=>{
    const list=filteredSales.filter(s=>{const m=timeToMinutes(localHHMM(s.date));return m>=a&&m<=b;});
    const itemsCount=list.reduce((n,s)=>n+s.lines.reduce((k,l)=>k+(Number.isInteger(l.qty)?l.qty:1),0),0);
    const sum=list.reduce((n,s)=>n+s.total,0);
    return {label,count:list.length,itemsCount,sum,pct:totalAmount?Math.round(sum/totalAmount*100):0};
  });

  const prodMap=new Map();
  for(const s of filteredSales) for(const l of s.lines){
    const prev=prodMap.get(l.id)||{id:l.id,name:l.name,qty:0,total:0,weighted:products.find(p=>p.id===l.id)?.weighted||false,category:products.find(p=>p.id===l.id)?.category||'Otros'};
    prev.qty=Math.round((prev.qty+l.qty)*1000)/1000;
    prev.total=Math.round((prev.total+l.subtotal)*100)/100;
    prodMap.set(l.id,prev);
  }
  const topProducts=[...prodMap.values()].sort((a,b)=>b.total-a.total||b.qty-a.qty);

  const regName=registers.find(r=>r.id===cashier.registerId)?.name||'—';
  const periodBtns=[['hoy','Día activo (Hoy)'],['semana','Esta semana'],['mes','Este mes'],['anio','Este año'],['dia','Por día'],['rango','De tal día a tal día']];
  const slotBtns=[['todas','Todas'],['manana','Mañana (06–12)'],['tarde','Tarde (12–18)'],['noche','Noche (18–24)'],['custom','Franja personalizada']];

  $('adminContent').innerHTML =
    '<section class="panel sheet-header"><div class="heading"><div><button type="button" id="backToCashiers">← Volver a cajeros</button><h2>Planilla de '+escapeHtml(cashier.name)+'</h2><p class="muted">@'+escapeHtml(cashier.username)+' · Caja asignada: <b>'+escapeHtml(regName)+'</b></p></div>'+
    '<div class="actions"><label class="inline-time">Entrada esperada<input id="cashierExpectedInput" type="time" value="'+escapeHtml(expectedTime)+'"></label><button type="button" id="saveCashierSchedule">Guardar horario</button><button type="button" class="primary" id="exportCashierCsv">Exportar Excel (CSV)</button></div></div>'+
    '<div class="sheet-filters"><div class="chips">'+periodBtns.map(([k,v])=>'<button type="button" data-cperiod="'+k+'" class="'+(cashierPeriod===k?'active':'')+'">'+v+'</button>').join('')+'</div>'+
    '<div class="toolbar"><label>Desde<input id="cashierFromInput" type="date" value="'+escapeHtml(from)+'"></label>'+(cashierPeriod==='dia'?'':'<label>Hasta<input id="cashierToInput" type="date" value="'+escapeHtml(to)+'"></label>')+
    '<label>Franja horaria<select id="cashierSlotSelect">'+slotBtns.map(([k,v])=>'<option value="'+k+'" '+(cashierSlot===k?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'+
    '<label>Hora desde<input id="cashierHourFrom" type="time" value="'+escapeHtml(cashierHourFrom)+'"></label><label>Hora hasta<input id="cashierHourTo" type="time" value="'+escapeHtml(cashierHourTo)+'"></label></div></div></section>'+

    (lateShifts.length
      ? '<section class="panel late-summary"><h3>⚠ Llegadas tarde detectadas ('+lateShifts.length+')</h3><p>Horario esperado: <b>'+escapeHtml(expectedTime)+'</b></p><ul>'+lateShifts.map(s=>'<li><b>'+new Date(s.startedAt).toLocaleDateString('es-AR')+'</b> · Entró a las <b>'+localHHMM(s.startedAt)+'</b> (+'+s.lateMin+' min tarde) · '+escapeHtml(s.registerName||'Caja')+'</li>').join('')+'</ul></section>'
      : '<section class="panel ok-summary"><b>✓ Sin llegadas tarde en el período seleccionado</b> (horario esperado: '+escapeHtml(expectedTime)+').</section>')+

    '<div class="stats"><div class="stat"><span class="muted">Ventas</span><b>'+filteredSales.length+'</b></div><div class="stat"><span class="muted">Total vendido</span><b>'+money(totalAmount)+'</b></div><div class="stat"><span class="muted">Ticket promedio</span><b>'+money(avgTicket)+'</b></div><div class="stat"><span class="muted">Turnos</span><b>'+filteredShifts.length+'</b></div><div class="stat '+(lateShifts.length?'stat-late':'')+'"><span class="muted">Llegadas tarde</span><b>'+lateShifts.length+'</b></div></div>'+

    '<section class="panel sheet-section"><h3>1. Horarios de entrada y salida (Asistencia)</h3>'+(filteredShifts.length?'<div class="table-wrap"><table class="excel-table"><thead><tr><th>Fecha</th><th>Día</th><th>Caja</th><th>Entrada</th><th>Salida</th><th>Duración</th><th>Esperada</th><th>Estado</th></tr></thead><tbody>'+
    filteredShifts.map(s=>{
      const start=new Date(s.startedAt), end=s.endedAt?new Date(s.endedAt):null;
      const mins=end?Math.max(0,Math.round((end-start)/60000)):null;
      const late=lateMinutesFor(s.startedAt,expectedTime);
      return '<tr class="'+(late>0?'row-late':'')+'"><td>'+start.toLocaleDateString('es-AR')+'</td><td>'+start.toLocaleDateString('es-AR',{weekday:'short'})+'</td><td>'+escapeHtml(s.registerName||'—')+'</td><td><b>'+localHHMM(s.startedAt)+'</b></td><td>'+(end?localHHMM(s.endedAt):'<b>En turno</b>')+'</td><td>'+(mins===null?'—':Math.floor(mins/60)+' h '+String(mins%60).padStart(2,'0')+' min')+'</td><td>'+escapeHtml(expectedTime)+'</td><td>'+(late>0?'<span class="late-badge">TARDE +'+late+' min</span>':'<span class="ok-badge">A tiempo</span>')+'</td></tr>';
    }).join('')+'</tbody></table></div>':'<p class="empty">No hay turnos registrados en este rango de fechas.</p>')+'</section>'+

    '<section class="panel sheet-section"><h3>2. Seguimiento por franjas horarias</h3><div class="table-wrap"><table class="excel-table"><thead><tr><th>Franja horaria</th><th>Ventas</th><th>Ítems</th><th>Total vendido</th><th>Participación</th></tr></thead><tbody>'+
    slotStats.map(st=>'<tr><td><b>'+st.label+'</b></td><td>'+st.count+'</td><td>'+st.itemsCount+'</td><td><b>'+money(st.sum)+'</b></td><td><div class="bar-cell"><span>'+st.pct+' %</span><i style="width:'+st.pct+'%"></i></div></td></tr>').join('')+
    '</tbody></table></div></section>'+

    '<section class="panel sheet-section"><h3>3. Productos más vendidos por '+escapeHtml(cashier.name)+'</h3>'+(topProducts.length?'<div class="table-wrap"><table class="excel-table"><thead><tr><th>#</th><th>Producto</th><th>Rubro</th><th>Cantidad / Peso</th><th>Total vendido</th><th>%</th></tr></thead><tbody>'+
    topProducts.map((p,i)=>'<tr><td>'+(i+1)+'</td><td><b>'+escapeHtml(p.name)+'</b></td><td><span class="tag">'+escapeHtml(p.category)+'</span></td><td>'+(p.weighted?Math.round(p.qty*1000).toLocaleString('es-AR')+' g ('+p.qty+' kg)':p.qty+' un.')+'</td><td><b>'+money(p.total)+'</b></td><td>'+(totalAmount?Math.round(p.total/totalAmount*100):0)+' %</td></tr>').join('')+
    '</tbody></table></div>':'<p class="empty">No hay productos vendidos en este filtro.</p>')+'</section>'+

    '<section class="panel sheet-section"><h3>4. Planilla detallada de ventas</h3>'+(filteredSales.length?'<div class="table-wrap"><table class="excel-table"><thead><tr><th>Fecha</th><th>Hora</th><th>Caja</th><th>Pago</th><th>Detalle de productos</th><th>Descuento</th><th>Total</th></tr></thead><tbody>'+
    filteredSales.map(s=>'<tr><td>'+new Date(s.date).toLocaleDateString('es-AR')+'</td><td>'+localHHMM(s.date)+'</td><td>'+escapeHtml(s.registerName||'—')+'</td><td>'+escapeHtml(s.payment)+'</td><td>'+s.lines.map(l=>escapeHtml(l.qty)+'× '+escapeHtml(l.name)).join(' · ')+'</td><td>'+(s.discountPercent?s.discountPercent+' % ('+money(s.discountAmount)+')':'—')+'</td><td><b>'+money(s.total)+'</b></td></tr>').join('')+
    '</tbody></table></div>':'<p class="empty">No hay ventas para los filtros seleccionados.</p>')+'</section>';

  $('backToCashiers').addEventListener('click',()=>{selectedCashierId=null;renderAdmin();});
  $('saveCashierSchedule').addEventListener('click',async()=>{
    try{
      const updated=await api('cashiers/schedule',{id:cashier.id,expectedStartTime:$('cashierExpectedInput').value});
      cashierReportData.cashier=updated;
      cashiers=cashiers.map(c=>c.id===updated.id?updated:c);
      renderCashierSheet(); toast('Horario esperado actualizado.');
    }catch(e){toast(e.message);}
  });
  document.querySelectorAll('[data-cperiod]').forEach(b=>b.addEventListener('click',()=>{
    applyCashierPeriod(b.dataset.cperiod); renderCashierSheet();
  }));
  $('cashierFromInput').addEventListener('change',e=>{
    cashierFrom=e.target.value||localDay(new Date());
    if(cashierPeriod==='dia') cashierTo=cashierFrom;
    else if(!['rango','dia'].includes(cashierPeriod)) cashierPeriod='rango';
    renderCashierSheet();
  });
  $('cashierToInput')?.addEventListener('change',e=>{
    cashierTo=e.target.value||cashierFrom; cashierPeriod='rango'; renderCashierSheet();
  });
  $('cashierSlotSelect').addEventListener('change',e=>{applyCashierSlot(e.target.value);renderCashierSheet();});
  $('cashierHourFrom').addEventListener('change',e=>{cashierSlot='custom';cashierHourFrom=e.target.value||'00:00';renderCashierSheet();});
  $('cashierHourTo').addEventListener('change',e=>{cashierSlot='custom';cashierHourTo=e.target.value||'23:59';renderCashierSheet();});
  $('exportCashierCsv').addEventListener('click',()=>{
    const rows=[['Tipo','Fecha','Hora','Caja','Pago/Estado','Detalle','Cantidad/Minutos','Total']];
    for(const s of filteredShifts){
      const late=lateMinutesFor(s.startedAt,expectedTime);
      rows.push(['Asistencia',new Date(s.startedAt).toLocaleDateString('es-AR'),localHHMM(s.startedAt)+' - '+(s.endedAt?localHHMM(s.endedAt):'En turno'),s.registerName||'',late>0?'TARDE':'A tiempo','Esperada '+expectedTime,late,0]);
    }
    for(const s of filteredSales) for(const l of s.lines){
      rows.push(['Venta',new Date(s.date).toLocaleDateString('es-AR'),localHHMM(s.date),s.registerName||'',s.payment,l.name,l.qty,l.subtotal]);
    }
    const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n');
    const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
    a.download='quvig-cajero-'+cashier.username+'-'+from+'-a-'+to+'.csv'; a.click();
  });
}
let adminKaggleTimer = null;
function adminProducts() {
  const list=products.filter(p=>matches(p,query)&&(!adminCategory||p.category===adminCategory));
  $('adminProducts').innerHTML='<table><thead><tr><th>Producto</th><th>Precio</th><th>Editar</th><th>Rubro</th><th>Presentación</th><th>Stock</th><th>Código</th></tr></thead><tbody>'+
    (list.length?list.map(p=>'<tr><td><div class="actions"><img src="'+escapeHtml(p.photo||defaultPhotoFor(p))+'" alt="" style="width:34px;height:34px;object-fit:contain;border-radius:6px;background:#eaf2ef"><div><b>'+escapeHtml(p.name)+'</b><div class="muted">'+(productLabelHtml(p)||'—')+'</div></div></div></td><td>'+(p.offerPrice&&p.offerPrice<p.price?'<del>'+money(p.price)+'</del><br><b>'+money(priceOf(p))+'</b>':'<b>'+money(p.price)+'</b>')+(isWeighted(p)?' <small class="muted">/kg</small>':'')+'</td><td><button data-edit="'+escapeHtml(p.id)+'">Editar</button></td><td><span class="tag">'+escapeHtml(p.category||'Otros')+'</span></td><td>'+presentationBadge(p)+'</td><td>'+(p.stock===null?'Sin seguimiento':p.stock)+'</td><td>'+escapeHtml(p.barcode||'—')+'</td></tr>').join(''):'<tr><td colspan="7" class="muted">Sin coincidencias en tu stock actual.</td></tr>')+'</tbody></table>';

  const kBox=$('adminKaggleAuto');
  if(!kBox)return;
  clearTimeout(adminKaggleTimer);
  const q=query.trim();
  if(q.length<2){kBox.innerHTML='';return;}
  adminKaggleTimer=setTimeout(async()=>{
    try{
      const hits=(await api('kaggle/search?q='+encodeURIComponent(q))).filter(k=>!products.some(p=>p.barcode===k.barcode));
      if(query.trim()!==q)return;
      window._kaggleHits=hits;
      kBox.innerHTML=hits.length?'<div class="kaggle-box"><p class="muted"><b>Base conjunta automática (Kaggle):</b> '+hits.length+' productos listos para incorporar con tu precio</p><div class="kaggle-results">'+hits.map((k,idx)=>'<div class="cart-quick-item"><div><b>'+escapeHtml(k.name)+'</b><small>'+(k.brand?'<b>'+escapeHtml(k.brand)+'</b> · ':'')+escapeHtml(k.size)+' · '+escapeHtml(k.category)+' · EAN '+escapeHtml(k.barcode)+'</small></div><button type="button" class="primary" data-kaggle-pick="'+idx+'">+ Incorporar</button></div>').join('')+'</div></div>':'';
      kBox.querySelectorAll('[data-kaggle-pick]').forEach(btn=>btn.addEventListener('click',()=>{
        const item=window._kaggleHits?.[Number(btn.dataset.kagglePick)];
        if(item) openEditorWithPrefill(item);
      }));
    }catch{}
  },220);
}
function saleTable(list) {
  if(!list.length) return '<p class="empty">Todavía no hay ventas para mostrar.</p>';
  return '<div class="table-wrap"><table><thead><tr><th>Hora</th><th>Vendedor</th><th>Caja</th><th>Pago</th><th>Detalle</th><th>Descuento</th><th>Total</th></tr></thead><tbody>'+
    list.map(s=>'<tr><td>'+new Date(s.date).toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'})+'</td><td>'+escapeHtml(s.operator)+'</td><td>'+escapeHtml(s.registerName||'—')+'</td><td>'+escapeHtml(s.payment)+'</td><td><details><summary>'+s.lines.length+' productos</summary>'+
    s.lines.map(l=>'<div>'+escapeHtml(l.qty)+' × '+escapeHtml(l.name)+' · '+money(l.subtotal)+'</div>').join('')+'</details></td><td>'+(s.discountPercent?escapeHtml(s.discountPercent)+' % · '+money(s.discountAmount):'—')+'</td><td><b>'+money(s.total)+'</b></td></tr>').join('')+'</tbody></table></div>';
}
function dailyTable() {
  const list=daySales().slice().reverse();
  $('dailyTable').innerHTML='<div class="total"><span>'+list.length+' ventas</span><b>'+money(list.reduce((n,s)=>n+s.total,0))+'</b></div>'+saleTable(list);
}
function exportDay() {
  const rows=[['Fecha','Hora','Venta','Vendedor','Caja','Pago','Producto','Cantidad','Precio unitario','Subtotal','Descuento %','Descuento $','Total venta']];
  for(const s of daySales()) for(const l of s.lines) rows.push([localDay(s.date),new Date(s.date).toLocaleTimeString('es-AR'),s.id,s.operator,s.registerName||'',s.payment,l.name+' '+l.size,l.qty,l.price,l.subtotal,s.discountPercent||0,s.discountAmount||0,s.total]);
  const csv='\uFEFF'+rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(';')).join('\r\n');
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a'); a.href=url; a.download='QUVIG-ventas-'+day+'.csv'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function renderSeller() {
  if(!cashierSession?.token){mode='cajero';renderCashierLoginForm();return;}
  const cashier=cashierSession.cashier;
  $('app').innerHTML='<div class="heading"><div><div class="eyebrow">Módulo Cajero</div><h1>Caja</h1></div>'+ 
    '<div class="seller-identity"><div class="identity-row"><span class="identity-role">Vendedor</span><strong class="identity-name">'+escapeHtml(operators.vendedor)+'</strong></div>'+
    '<div class="identity-row identity-register"><span>Caja</span><b>'+escapeHtml(registers.find(r=>r.id===selectedRegisterId)?.name||'Sin caja')+'</b></div><button type="button" data-cashier-logout>Cerrar turno</button></div></div>'+ 
    '<section id="incomingOrders" class="incoming-orders panel" hidden></section><div class="sales-layout"><section class="panel"><h2>Agregar productos</h2>'+ 
    '<div class="toolbar"><button class="primary scanner-button" data-camera>'+cameraIcon+' Scanner</button><button data-voice>🎙 Voz</button></div>'+
    '<p id="voiceStatus" class="muted" role="status"></p>'+
    '<label class="search-label">Búsqueda manual<input id="saleSearch" autocomplete="off" placeholder="Nombre, marca o presentación…" value="'+escapeHtml(query)+'"></label>'+
    '<div id="saleResults" class="results"></div><div id="quickProducts"></div></section>'+
    '<aside class="panel sale-order"><div class="heading"><h2>Pedido actual</h2><button data-clear>Vaciar</button></div>'+
    '<div id="cartLines"></div><div id="cartDiscount" class="discount-breakdown" hidden></div><div class="total"><span>Total</span><b id="cartTotal"></b></div>'+
    '<label class="search-label">Forma de pago<select id="payment">'+
    ['Efectivo','Débito','Crédito','Transferencia','Otro'].map(v=>'<option '+(payment===v?'selected':'')+'>'+v+'</option>').join('')+
    '</select></label><div class="toolbar"><button id="checkout" class="primary wide" data-checkout>Terminar venta</button></div></aside></div>'+shiftPanelMarkup();
  $('saleSearch').addEventListener('input',e=>{query=e.target.value;saleResults();});
  $('payment').addEventListener('change',e=>{
    payment=e.target.value;
    if($('saleCreditBox')) $('saleCreditBox').hidden=payment!=='Fiado';
    updateSaleCreditBanner();
    cartLines();
  });
  $('saleCreditCustomer')?.addEventListener('change',e=>{selectedCreditCustomerId=e.target.value;updateSaleCreditBanner();});
  updateSaleCreditBanner();
  saleResults(); cartLines(); bindShiftPanel(); renderIncomingOrders();
}
function renderSale() {
  const registerBox=registerSelectMarkup('saleRegister',selectedRegisterId);
  $('app').innerHTML='<div class="heading sales-heading"><div><div class="eyebrow">Módulo Dueño · Cajero</div><h1>Ventas</h1></div><button type="button" data-mode="admin">ADMIN</button>'+ 
    '<div class="sale-identity"><label class="operator-heading"><span>Vendedor</span><input id="operator" maxlength="70" value="'+escapeHtml(operators[mode])+'"></label>'+registerBox+'</div></div>'+
    (mode==='caja'?'<div class="toolbar"><button class="primary" type="button" data-register-qr>Mostrar QR de esta caja</button></div>':'')+
    '<section id="incomingOrders" class="incoming-orders panel" hidden></section><div class="sales-layout"><section class="panel"><h2>Agregar productos</h2><div class="toolbar"><button class="primary scanner-button" data-camera>'+cameraIcon+' Scanner</button><button type="button" data-camera-credit>🪪 Escanear cliente Fiado</button><button data-voice>🎙 Voz</button></div><p id="voiceStatus" class="muted" role="status"></p>'+ 
    '<label class="search-label">Búsqueda manual<input id="saleSearch" autocomplete="off" placeholder="Nombre, marca o presentación…" value="'+escapeHtml(query)+'"></label>'+
    '<div id="saleResults" class="results"></div><div id="quickProducts"></div></section>'+
    '<aside class="panel sale-order"><div class="heading"><h2>Pedido actual</h2><button data-clear>Vaciar</button></div>'+
    '<div id="cartLines"></div><div id="cartDiscount" class="discount-breakdown" hidden></div><div class="total"><span>Total</span><b id="cartTotal"></b></div>'+
    '<label>Forma de pago<select id="payment">'+['Efectivo','Débito','Crédito','Transferencia','Fiado','Otro'].map(v=>'<option '+(payment===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'+
    '<div id="saleCreditBox" '+(payment==='Fiado'?'':'hidden')+' style="margin-top:8px"><label>Cliente Fiado (DNI o escaneá su tarjeta)<select id="saleCreditCustomer"><option value="">Elegir cliente…</option>'+
    creditState.customers.map(c=>'<option value="'+escapeHtml(c.id)+'" '+(selectedCreditCustomerId===c.id?'selected':'')+'>'+escapeHtml(c.name)+' · DNI '+escapeHtml(c.dni)+' (Debe '+money(c.balance)+')</option>').join('')+
    '</select></label><div id="saleCreditBanner"></div></div>'+
    '<div class="toolbar"><button id="checkout" class="primary wide" data-checkout>Confirmar venta</button></div></aside></div>'+shiftPanelMarkup();
  $('saleSearch').addEventListener('input',e=>{query=e.target.value; saleResults();});
  $('operator').addEventListener('input',e=>operators[mode]=e.target.value);
  $('operator').addEventListener('change',()=>{if(shiftExpanded)loadShift(true);});
  $('saleRegister').addEventListener('change',e=>{
    selectedRegisterId=e.target.value;shiftSnapshot='';
    if(shiftExpanded)loadShift(true);
    const label=document.querySelector('.operator-heading small');
    if(label)label.textContent='Caja · '+(registers.find(r=>r.id===selectedRegisterId)?.name||'');
  });
  $('payment').addEventListener('change',e=>{
    payment=e.target.value;
    if($('saleCreditBox')) $('saleCreditBox').hidden=payment!=='Fiado';
    updateSaleCreditBanner();
    cartLines();
  });
  $('saleCreditCustomer')?.addEventListener('change',e=>{selectedCreditCustomerId=e.target.value;updateSaleCreditBanner();});
  updateSaleCreditBanner();
  saleResults(); cartLines(); bindShiftPanel(); renderIncomingOrders();
}
function saleResults() {
  renderQuickProducts();
  const terms=norm(query).split(/\s+/).filter(Boolean);
  if(!terms.length){$('saleResults').innerHTML='';return;}
  const ranked=products.map(p=>{
    const name=norm(p.name), words=name.split(/\s+/);
    const searchable=norm([p.name,p.brand,p.size,p.category,p.barcode].join(' '));
    if(!terms.every(term=>searchable.includes(term))) return null;
    const score=terms.reduce((n,term)=>n+(name.startsWith(term)?0:words.some(w=>w.startsWith(term))?1:name.includes(term)?2:3),0);
    return {p,score};
  }).filter(Boolean);
  if(terms.length) ranked.sort((a,b)=>a.score-b.score||a.p.name.localeCompare(b.p.name,'es'));
  const list=terms.length?ranked:ranked.slice(0,12);
  const marked=name=>String(name).split(/(\s+)/).map(word=>
    terms.some(term=>norm(word).includes(term))?'<mark>'+escapeHtml(word)+'</mark>':escapeHtml(word)
  ).join('');
  const count=terms.length?'<p class="search-count" role="status">'+list.length+' artículos encontrados</p>':'';
  $('saleResults').innerHTML=count+(list.map(({p})=>'<div class="result"><div><b>'+marked(p.name)+'</b><div>'+presentationBadge(p)+'</div><div class="muted">'+(productLabelHtml(p)?productLabelHtml(p)+' · ':'')+money(priceOf(p))+(isWeighted(p)?' / kg':' / unidad')+'</div></div><button data-add="'+escapeHtml(p.id)+'">'+(isWeighted(p)?'+ Pesar (g)':'+ Agregar')+'</button></div>').join('')||'<p class="empty">No encontramos productos.</p>');
  $('saleResults').scrollTop=0;
}
function renderQuickProducts() {
  const box=$('quickProducts'); if(!box||!saleModes.includes(mode))return;
  if(carts[mode].size||norm(query)){box.hidden=true;return;}
  const ranked=popularIds.map(id=>products.find(p=>p.id===id)).filter(Boolean);
  const list=ranked.length?ranked:products.slice(0,8);
  box.hidden=!list.length;
  box.innerHTML='<div class="quick-heading"><h3>Los más vendidos</h3></div>'+
    '<div class="quick-list">'+list.map(p=>'<button data-add="'+escapeHtml(p.id)+'"><b>'+escapeHtml(p.name)+'</b><span>'+money(priceOf(p))+(p.weighted?'/kg':'')+'</span></button>').join('')+'</div>';
}
function shiftPanelMarkup() {
  return '<details id="shiftPanel" class="panel shift-panel" '+(shiftExpanded?'open':'')+'>'+
    '<summary>Ventas del turno</summary><div id="shiftContent"></div></details>';
}
function bindShiftPanel() {
  const panel=$('shiftPanel'); if(!panel)return;
  shiftSnapshot='';
  panel.addEventListener('toggle',()=>{
    if(!panel.isConnected)return;
    shiftExpanded=panel.open;
    if(panel.open)loadShift(true);
  });
  if(panel.open)loadShift(true);
}
async function loadShift(force=false) {
  const current=mode, operator=operators[current]?.trim(), content=$('shiftContent');
  if(!content||!operator)return;
  try{
    const data=await api('shifts?operator='+encodeURIComponent(operator)+'&registerId='+encodeURIComponent(selectedRegisterId));
    if(mode!==current||operators[current]?.trim()!==operator||!content.isConnected)return;
    const snapshot=JSON.stringify([operator,selectedRegisterId,data]);
    if(!force&&snapshot===shiftSnapshot)return;
    shiftSnapshot=snapshot; renderShift(data,operator);
  }catch(e){if(content.isConnected)content.textContent=e.message;}
}
function renderShift(data,operator) {
  const content=$('shiftContent'), shift=data.active, registerName=data.register?.name||shift?.registerName||'Caja';
  const paymentRows=s=>Object.entries(s.payments).map(([name,amount])=>
    '<div class="shift-line"><span>'+escapeHtml(name)+'</span><b>'+money(amount)+'</b></div>').join('');
  const sellerRows=s=>Object.entries(s.sellers||{}).map(([name,amount])=>
    '<div class="shift-line"><span>'+escapeHtml(name)+'</span><b>'+money(amount)+'</b></div>').join('');
  const saleRows=s=>s.sales.length?s.sales.map(v=>
    '<div class="shift-line"><span>'+new Date(v.date).toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'})+
    ' · '+escapeHtml(v.operator||operator)+' · '+escapeHtml(v.payment)+'</span><b>'+money(v.total)+'</b></div>').join(''):'<p class="muted">Todavía no hay ventas en este turno.</p>';
  content.innerHTML='<p class="muted">Caja · <b>'+escapeHtml(registerName)+'</b> · Vendedor · <b>'+escapeHtml(operator)+'</b></p>'+
    (shift?'<div class="shift-stats"><div><span>Ventas</span><b>'+shift.count+'</b></div><div><span>Total vendido</span><b>'+money(shift.total)+'</b></div>'+
      '<div><span>Efectivo esperado</span><b>'+money(shift.expectedCash)+'</b></div></div>'+
      '<div class="shift-line"><span>Fondo inicial</span><b>'+money(shift.openingCash)+'</b></div>'+
      '<h3>Por forma de pago</h3>'+paymentRows(shift)+(Object.keys(shift.sellers||{}).length>1?'<h3>Ventas por vendedor</h3>'+sellerRows(shift):'')+
      '<h3>Detalle de ventas</h3><div class="shift-sales">'+saleRows(shift)+'</div>'+
      (shift.movements?.length?'<h3>Movimientos de efectivo</h3>'+shift.movements.map(m=>'<div class="shift-line"><span>'+escapeHtml(m.type==='ingreso'?'Ingreso':'Retiro')+' · '+escapeHtml(m.reason)+'</span><b>'+money(m.amount)+'</b></div>').join(''):'')+
      '<form id="cashMovementForm" class="shift-form"><label>Movimiento<select name="type"><option value="ingreso">Ingreso de efectivo</option><option value="retiro">Retiro de efectivo</option></select></label>'+
      '<label>Importe ($)<input name="amount" type="number" min="0.01" step="0.01" required></label>'+
      '<label>Motivo<input name="reason" maxlength="160" placeholder="Reposición, pago, retiro…" required></label><button>Registrar movimiento</button></form>'+
      '<form id="closeShiftForm" class="shift-form"><label>Efectivo contado ($)<input name="cash" type="number" min="0" step="0.01" required></label>'+
      '<span class="muted">Esperado '+money(shift.expectedCash)+' · la diferencia se calcula al cerrar.</span><button class="primary">Cerrar turno</button></form>':
      '<p class="muted">Fondo inicial de '+escapeHtml(registerName)+' configurado por el dueño: '+money(data.register?.openingCash||0)+'. Podés ajustarlo al abrir el turno.</p>'+
      '<form id="openShiftForm" class="shift-form"><label>Fondo inicial en efectivo ($)<input name="cash" type="number" min="0" step="0.01" value="'+(data.register?.openingCash||0)+'" required></label>'+
      '<button class="primary">Iniciar turno</button></form>')+
    (data.unassignedToday?.count?'<details class="last-shift"><summary>Ventas de hoy anteriores al registro de turnos</summary>'+
      '<p class="muted">No están incluidas en el efectivo esperado del turno.</p>'+
      '<div class="shift-line"><span>Total</span><b>'+money(data.unassignedToday.total)+'</b></div>'+saleRows(data.unassignedToday)+'</details>':'')+
    (data.lastClosed?'<details class="last-shift"><summary>Último turno cerrado</summary>'+
      '<div class="shift-line"><span>Total vendido</span><b>'+money(data.lastClosed.total)+'</b></div>'+
      '<div class="shift-line"><span>Efectivo contado</span><b>'+money(data.lastClosed.countedCash)+'</b></div>'+
      '<div class="shift-line"><span>Diferencia de caja</span><b>'+money(data.lastClosed.difference)+'</b></div></details>':'');
  const form=$('openShiftForm')||$('closeShiftForm');
  if(form)form.addEventListener('submit',async e=>{
    e.preventDefault(); const opening=form.id==='openShiftForm', cash=Number(form.elements.cash.value);
    const button=form.querySelector('button'); button.disabled=true;
    try{
      await api(opening?'shifts/open':'shifts/close',opening?{operator,registerId:selectedRegisterId,openingCash:cash}:{operator,registerId:selectedRegisterId,countedCash:cash});
      toast(opening?'Turno iniciado.':'Turno cerrado.'); await loadShift(true);
    }catch(error){toast(error.message);button.disabled=false;}
  });
  const movement=$('cashMovementForm');
  if(movement)movement.addEventListener('submit',async e=>{
    e.preventDefault();const button=movement.querySelector('button');button.disabled=true;
    const body=Object.fromEntries(new FormData(movement));body.operator=operator;body.registerId=selectedRegisterId;body.amount=Number(body.amount);
    try{await api('shifts/movement',body);toast('Movimiento registrado.');await loadShift(true);}
    catch(error){toast(error.message);button.disabled=false;}
  });
}
function isWeighted(p) {
  return Boolean(p && (p.weighted || presentationOf(p) === 'granel'));
}
function extractGramsFromQuery(q) {
  const text=norm(q);
  const g=text.match(/\b(\d+)\s*(?:g|gr|gramo|gramos)\b/);
  if(g)return Number(g[1]);
  const k=text.match(/\b(\d+(?:[.,]\d+)?)\s*(?:kg|kilo|kilos)\b/);
  if(k)return Math.round(Number(k[1].replace(',','.'))*1000);
  return 0;
}
function addProduct(id) {
  const p=products.find(x=>x.id===id); if(!p) return;
  if(isWeighted(p)){openWeight(p,false,false,extractGramsFromQuery(query));return;}
  const cart=carts[mode]; const qty=(cart.get(id)||0)+1;
  if(p.stock!==null&&qty>p.stock) {toast('Stock insuficiente.');return;}
  cart.set(id,qty); cartLines(); showOrderAfterAddition(); toast(p.name+' · '+money(priceOf(p)));
}
function showOrderAfterAddition() {
  query='';
  if($('saleSearch')){$('saleSearch').value='';saleResults();}
}
function parseWeight(value) {
  const text=String(value).trim();
  if(!/^\d+$/.test(text))return NaN;
  const grams=Number(text);
  return Number.isSafeInteger(grams)&&grams>0&&grams<=100000000?grams/1000:NaN;
}
function updateWeightPreview() {
  const p=products.find(x=>x.id===weightProductId), kg=parseWeight($('weightInput').value);
  const activeCart=mode==='catalogo'?customerCart:carts[mode];
  const existing=editingWeight?0:(activeCart?.get(weightProductId)||0);
  const totalKg=Number.isFinite(kg)?existing+kg:existing;
  $('weightTotal').textContent=money(p&&Number.isFinite(kg)?Math.round(priceOf(p)*totalKg*100)/100:0);
  if($('weightBreakdown')) {
    $('weightBreakdown').textContent=p&&Number.isFinite(kg)
      ? Math.round(kg*1000).toLocaleString('es-AR')+' g ('+kg.toLocaleString('es-AR',{minimumFractionDigits:3,maximumFractionDigits:3})+' kg) × '+money(priceOf(p))+'/kg'
      : '';
  }
  $('weightError').textContent='';
}
function openWeight(p, resume=false, edit=false, presetGrams=0) {
  weightProductId=p.id; resumeScannerAfterWeight=resume; editingWeight=edit;
  $('weightTitle').textContent=edit?'Editar peso':'Ingresar peso en gramos';
  $('weightSubmit').textContent=edit?'Guardar peso':'Agregar al pedido';
  $('weightName').textContent=p.name;
  const activeCart=mode==='catalogo'?customerCart:carts[mode];
  const existing=activeCart?.get(p.id)||0;
  $('weightPrice').textContent=money(priceOf(p))+' por kg'+(!edit&&existing?' · Ya cargados '+Math.round(existing*1000).toLocaleString('es-AR')+' g':'');
  const kg=edit?(activeCart?.get(p.id)||0):0;
  $('weightInput').value=edit?String(Math.round(kg*1000)):(presetGrams>0?String(presetGrams):'');
  updateWeightPreview();
  $('weightDialog').showModal(); $('weightInput').focus(); if($('weightInput').value)$('weightInput').select();
}
$('weightInput').addEventListener('input',updateWeightPreview);
document.querySelectorAll('[data-weight-preset]').forEach(btn=>btn.addEventListener('click',()=>{
  $('weightInput').value=btn.dataset.weightPreset;
  updateWeightPreview();
  $('weightInput').focus();
}));
$('weightForm').addEventListener('submit',e=>{
  e.preventDefault();
  const p=products.find(x=>x.id===weightProductId), kg=parseWeight($('weightInput').value);
  if(!p||(!saleModes.includes(mode)&&mode!=='catalogo'))return;
  if(!Number.isFinite(kg)){$('weightError').textContent='Ingresá los gramos indicados por la balanza, por ejemplo 750.';return;}
  const cart=mode==='catalogo'?customerCart:carts[mode];
  const totalKg=Math.round(((editingWeight?0:(cart.get(p.id)||0))+kg)*1000)/1000;
  if(p.stock!==null&&totalKg>p.stock){$('weightError').textContent='Stock insuficiente.';return;}
  cart.set(p.id,totalKg);
  if(mode==='catalogo'){saveCustomerCart();updateCustomerCart();}
  else{cartLines();showOrderAfterAddition();}
  $('weightDialog').close();
  toast(p.name+' · '+Math.round(kg*1000).toLocaleString('es-AR')+' g');
});
$('weightDialog').addEventListener('close',()=>{
  const resume=resumeScannerAfterWeight;
  weightProductId=null; resumeScannerAfterWeight=false; editingWeight=false;
  if(resume&&saleModes.includes(mode))setTimeout(()=>{if(!$('weightDialog').open&&!$('cameraDialog').open)startCamera('sale');},150);
});
function updateSaleCreditBanner() {
  const box=$('saleCreditBanner');
  if(!box)return;
  const c=(creditState.customers||[]).find(x=>x.id===selectedCreditCustomerId);
  box.innerHTML=c?'<div class="credit-active-banner"><b>Cliente cargado: '+escapeHtml(c.name)+'</b><small>DNI '+escapeHtml(c.dni)+' · Deuda al día: '+money(c.balance)+'</small></div>':'';
}
function findCreditCustomerByCode(code) {
  const raw=String(code||'').trim();
  const dniMatch=raw.match(/^QUVIG-DNI-(\d{6,12})$/i)||raw.match(/^(\d{6,12})$/);
  if(!dniMatch)return null;
  return creditState.customers.find(c=>c.dni===dniMatch[1])||null;
}
let scanAudioCtx = null;
function unlockScanBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!scanAudioCtx) scanAudioCtx = new AudioCtx();
    if (scanAudioCtx.state === 'suspended') scanAudioCtx.resume().catch(() => {});
  } catch {}
}
function playScanBeep() {
  try {
    unlockScanBeep();
    if (!scanAudioCtx) return;
    const now = scanAudioCtx.currentTime;
    const osc = scanAudioCtx.createOscillator();
    const gain = scanAudioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1760, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.22, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(scanAudioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  } catch {}
}
function addCode(code, fromCamera=false) {
  const value=String(code||'').trim(); if(!value) return;
  if(!fromCamera) playScanBeep();
  const creditCust=findCreditCustomerByCode(value);
  if(creditCust){
    payment='Fiado'; selectedCreditCustomerId=creditCust.id;
    if($('payment')) $('payment').value='Fiado';
    if($('saleCreditBox')) $('saleCreditBox').hidden=false;
    if($('saleCreditCustomer')) $('saleCreditCustomer').value=creditCust.id;
    updateSaleCreditBanner();
    toast('Cliente Fiado cargado: '+creditCust.name+' · Deuda: '+money(creditCust.balance));
    return;
  }
  const p=products.find(p=>p.barcode===value||p.id===value);
  if(p){ addProduct(p.id); return; }
  if(/^\d{8,14}$/.test(value)){
    api('kaggle/lookup?code='+encodeURIComponent(value))
      .then(hit=>{toast('Encontrado automáticamente: '+hit.name+'. Ingresá tu precio para guardarlo.');openEditorWithPrefill(hit);})
      .catch(()=>toast('Código sin asociar en tu stock ni en la base Kaggle.'));
    return;
  }
  toast('Código sin asociar. Cargalo en Administrador → Productos.');
}
function cartLines() {
  const cart=carts[mode]; let total=0;
  renderQuickProducts();
  const order=document.querySelector('.sale-order');
  if(order)order.hidden=!cart.size;
  const rows=[...cart].map(([id,qty])=>{
    const p=products.find(x=>x.id===id); if(!p)return '';
    total+=Math.round(priceOf(p)*qty*100)/100;
    const safeId=escapeHtml(id);
    const weighted=isWeighted(p);
    const meta=weighted?Math.round(qty*1000).toLocaleString('es-AR')+' g · '+money(priceOf(p))+'/kg':money(priceOf(p))+'/un.';
    const controls=weighted?
      '<button data-weight-edit="'+safeId+'" title="Editar gramos" aria-label="Editar gramos">'+Math.round(qty*1000).toLocaleString('es-AR')+' g</button>'+
      '<button data-weight-add="'+safeId+'" title="Sumar gramos" aria-label="Sumar gramos">+ g</button>':
      '<button data-step="-1" data-id="'+safeId+'" title="Restar unidad" aria-label="Restar unidad">'+cartIcon('minus')+'</button>'+
      '<input class="qty" type="number" min="1" step="1" value="'+qty+'" data-qty="'+safeId+'" aria-label="Cantidad">'+
      '<button data-step="1" data-id="'+safeId+'" title="Sumar unidad" aria-label="Sumar unidad">'+cartIcon('plus')+'</button>';
    return '<article class="cart-row"><b class="cart-row-name" title="'+escapeHtml(p.name)+'">'+escapeHtml(p.name)+'</b>'+
      '<strong class="cart-row-total">'+money(priceOf(p)*qty)+'</strong>'+ 
      '<span class="cart-row-meta" title="'+escapeHtml(meta)+'">'+meta+'</span>'+
      '<div class="cart-row-tools">'+controls+'<button class="cart-delete" data-remove="'+safeId+'" title="Quitar producto" aria-label="Quitar '+escapeHtml(p.name)+'">'+cartIcon('remove')+'</button></div></article>';
  }).join('');
  $('cartLines').innerHTML=rows?'<div class="cart-table-head"><span>Producto</span><span>Subtotal</span></div>'+rows:
    '<p class="empty">Escaneá o agregá un producto para empezar.</p>';
  const percent=payment==='Efectivo'?settings.cashDiscount:0;
  const discount=Math.round(total*percent)/100;
  const breakdown=$('cartDiscount');
  if(breakdown){
    breakdown.hidden=!percent;
    breakdown.textContent=percent?'Subtotal '+money(total)+' · Descuento '+percent.toLocaleString('es-AR')+' % − '+money(discount):'';
  }
  $('cartTotal').textContent=money(Math.round((total-discount)*100)/100); $('checkout').disabled=!cart.size||busy;
}
async function checkout() {
  if(busy||!carts[mode]?.size)return;
  const current=mode; busy=true; cartLines();
  try {
    const sale=await api('sales',{lines:[...carts[current]].map(([id,qty])=>({id,qty})),operator:operators[current],registerId:selectedRegisterId,payment,creditCustomerId:payment==='Fiado'?selectedCreditCustomerId:'',orderId:customerOrderByMode[current]||''});
    carts[current].clear(); customerOrderByMode[current]=''; try { await refresh(); } catch {}
    if(mode===current) {query=''; render();}
    toast('Venta registrada · '+money(sale.total));
  } catch(e) {toast(e.message);} finally {busy=false; if(mode===current) cartLines();}
}
function openEditorWithPrefill(prefill) {
  const existing=products.find(x=>x.barcode&&x.barcode===prefill.barcode);
  if(existing){editProduct(existing.id);toast('Este código ya está en tu catálogo.');return;}
  editProduct();
  const form=$('productForm');
  form.elements.name.value=prefill.name||'';
  form.elements.brand.value=prefill.brand||'';
  form.elements.size.value=prefill.size||'';
  form.elements.barcode.value=prefill.barcode||'';
  const catSelect=form.elements.category;
  if(prefill.category&&[...catSelect.options].some(o=>o.value===prefill.category)) catSelect.value=prefill.category;
  form.elements.presentationType.value='fabrica';
  $('productPhotoPreview').src=prefill.photo||defaultPhotoFor(prefill);
  $('editorTitle').textContent='Cargar producto desde Kaggle';
  form.elements.price.focus();
}
let editorVisionPhotos = [];
const visionHints = ['De frente','Otro ángulo / girado','Otro tamaño o unidad','Más cerca (textura)','Sobre balanza o mostrador'];
const MAX_VISION_PHOTOS = 5;
function renderVisionThumbs() {
  const box=$('visionThumbs'), badge=$('visionCountBadge'), snapBtn=$('cameraTrainSnapBtn'), trainBtn=$('trainCameraBtn'), extraLbl=$('visionExtraFile')?.parentElement;
  const count=editorVisionPhotos.length;
  if(badge) badge.textContent=count+' / '+MAX_VISION_PHOTOS+' fotos'+(count>=MAX_VISION_PHOTOS?' ✓':'');
  if(snapBtn){
    snapBtn.disabled=count>=MAX_VISION_PHOTOS;
    snapBtn.textContent=count>=MAX_VISION_PHOTOS?'✓ 5/5 fotos completas':'📸 Capturar muestra ('+count+'/5) · '+visionHints[count];
  }
  if(trainBtn) trainBtn.disabled=count>=MAX_VISION_PHOTOS;
  if(extraLbl) extraLbl.classList.toggle('hidden', count>=MAX_VISION_PHOTOS);
  if(box) box.innerHTML=editorVisionPhotos.map((src,i)=>'<div class="vision-thumb"><img src="'+src+'" alt="Muestra '+(i+1)+'"><button type="button" data-remove-vision="'+i+'" aria-label="Quitar">✕</button></div>').join('');
}
function addVisionSampleFromSource(el) {
  if(editorVisionPhotos.length>=MAX_VISION_PHOTOS){renderVisionThumbs();return false;}
  const size=160;
  const minSide=Math.min(el.videoWidth||el.width, el.videoHeight||el.height);
  const sx=Math.max(0,Math.round(((el.videoWidth||el.width)-minSide)/2));
  const sy=Math.max(0,Math.round(((el.videoHeight||el.height)-minSide)/2));
  const canvas=document.createElement('canvas'); canvas.width=size; canvas.height=size;
  canvas.getContext('2d').drawImage(el,sx,sy,minSide,minSide,0,0,size,size);
  const dataUrl=canvas.toDataURL('image/jpeg',0.78);
  editorVisionPhotos.push(dataUrl);
  if(!$('productForm').elements.photo.value){
    $('productForm').elements.photo.value=dataUrl;
    $('productPhotoPreview').src=dataUrl;
  }
  renderVisionThumbs();
  return true;
}
function editProduct(id, bulkName, type='granel') {
  const p=products.find(x=>x.id===id)||(bulkName?
    {name:bulkName+(type==='granel'?' a granel':' envasado de fábrica'),brand:'',size:'',price:'',stock:'',category:type==='granel'?'A granel':'Almacén',barcode:'',presentationType:type,photo:'',visionPhotos:[]}:
    {name:'',brand:'',size:'',price:'',stock:'',category:'Almacén',barcode:'',presentationType:'sin-clasificar',photo:'',visionPhotos:[]});
  const form=$('productForm'); form.reset();
  const catSelect=form.elements.category;
  const cats=allCategories();
  if(p.category&&!cats.includes(p.category)) cats.push(p.category);
  catSelect.innerHTML=cats.map(c=>'<option value="'+escapeHtml(c)+'">'+escapeHtml(c)+'</option>').join('');
  for(const field of ['id','name','brand','size','price','offerPrice','stock','category','barcode','photo']) form.elements[field].value=p[field]??'';
  form.elements.presentationType.value=presentationOf(p);
  $('productPhotoPreview').src=p.photo||defaultPhotoFor(p);
  editorVisionPhotos=Array.isArray(p.visionPhotos)?p.visionPhotos.slice(0,MAX_VISION_PHOTOS):[];
  renderVisionThumbs();
  $('editorTitle').textContent=id?'Editar producto':bulkName?'Nueva presentación':'Nuevo producto'; $('formError').textContent=''; $('editor').showModal();
}
$('productForm').elements.category.addEventListener('change',()=>{
  const form=$('productForm');
  if(!form.elements.photo.value) $('productPhotoPreview').src=defaultPhotoFor({category:form.elements.category.value,name:form.elements.name.value});
});
$('productForm').elements.barcode.addEventListener('change',async e=>{
  const code=e.target.value.trim();
  const form=$('productForm');
  if(!/^\d{8,14}$/.test(code)||form.elements.id.value||form.elements.name.value.trim())return;
  try{
    const hit=await api('kaggle/lookup?code='+encodeURIComponent(code));
    form.elements.name.value=hit.name||'';
    form.elements.brand.value=hit.brand||'';
    form.elements.size.value=hit.size||'';
    if(hit.category&&[...form.elements.category.options].some(o=>o.value===hit.category)) form.elements.category.value=hit.category;
    form.elements.presentationType.value='fabrica';
    $('productPhotoPreview').src=hit.photo||defaultPhotoFor(hit);
    toast('Autocompletado desde Kaggle: '+hit.name);
  }catch{}
});
function handleProductPhotoFile(file) {
  if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    const img=new Image();
    img.onload=()=>{
      const max=360, scale=Math.min(1,max/Math.max(img.width,img.height));
      const canvas=document.createElement('canvas');
      canvas.width=Math.max(1,Math.round(img.width*scale));
      canvas.height=Math.max(1,Math.round(img.height*scale));
      canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
      const dataUrl=canvas.toDataURL('image/png');
      $('productForm').elements.photo.value=dataUrl;
      $('productPhotoPreview').src=dataUrl;
    };
    img.src=String(reader.result||'');
  };
  reader.readAsDataURL(file);
}
$('productPhotoFile')?.addEventListener('change',e=>handleProductPhotoFile(e.target.files?.[0]));
$('productPhotoCamera')?.addEventListener('change',e=>{handleProductPhotoFile(e.target.files?.[0]);e.target.value='';});
$('productPhotoClear')?.addEventListener('click',()=>{
  const form=$('productForm');
  form.elements.photo.value='';
  if($('productPhotoFile')) $('productPhotoFile').value='';
  if($('productPhotoCamera')) $('productPhotoCamera').value='';
  $('productPhotoPreview').src=defaultPhotoFor({category:form.elements.category.value,name:form.elements.name.value});
});
$('visionThumbs')?.addEventListener('click',e=>{
  const btn=e.target.closest('[data-remove-vision]'); if(!btn)return;
  editorVisionPhotos.splice(Number(btn.dataset.removeVision),1);
  renderVisionThumbs();
});
$('trainCameraBtn')?.addEventListener('click',()=>startCamera('train'));
$('visionExtraFile')?.addEventListener('change',e=>{
  const file=e.target.files?.[0]; e.target.value=''; if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{const img=new Image(); img.onload=()=>addVisionSampleFromSource(img); img.src=String(reader.result||'');};
  reader.readAsDataURL(file);
});
$('productForm').addEventListener('submit',async e=>{
  e.preventDefault(); const form=e.currentTarget, body=Object.fromEntries(new FormData(form)); body.weighted=body.presentationType==='granel';
  body.visionPhotos=editorVisionPhotos;
  try {await api('products',body); productEmbeddingCache.clear(); await refresh(); $('editor').close(); renderAdmin(); toast('Producto guardado.');}
  catch(error){$('formError').textContent=error.message;}
});
$('cashierCreateForm')?.addEventListener('submit',async e=>{
  e.preventDefault(); const body=Object.fromEntries(new FormData(e.currentTarget));
  try {await api('cashiers',body); cashiers=await api('cashiers'); $('cashierDialog').close(); renderAdmin(); toast('Usuario de cajero creado.');}
  catch(error){$('cashierFormError').textContent=error.message;}
});
function cameraTrack() {
  return cameraStream?.getVideoTracks?.()[0] || null;
}
function updateTorchButton(supported) {
  const btn = $('cameraTorch');
  if (!btn) return;
  btn.hidden = !supported;
  btn.setAttribute('aria-pressed', String(cameraTorchOn));
  btn.textContent = cameraTorchOn ? 'Linterna: ON' : 'Linterna';
}
async function setTorch(enabled) {
  const track = cameraTrack();
  if (!track?.getCapabilities?.().torch) return false;
  try {
    await track.applyConstraints({ advanced: [{ torch: enabled }] });
    cameraTorchOn = enabled;
    updateTorchButton(true);
    return true;
  } catch {
    return false;
  }
}
function stopCamera() {
  clearInterval(cameraNativeTimer); cameraNativeTimer = null;
  clearInterval(cameraCanvasTimer); cameraCanvasTimer = null;
  clearInterval(cameraAutoVisionTimer); cameraAutoVisionTimer = null;
  cameraAutoVision = false;
  document.querySelector('#cameraDialog .scan-view')?.classList.remove('is-vision');
  if($('cameraFromImageBtn')){$('cameraFromImageBtn').textContent='Desde imagen';$('cameraFromImageBtn').setAttribute('aria-pressed','false');}
  if (cameraTorchOn) { cameraTrack()?.applyConstraints({ advanced: [{ torch: false }] }).catch(()=>{}); }
  cameraTorchOn = false; updateTorchButton(false);
  cameraReader?.stopContinuousDecode(); cameraReader?.reset(); cameraReader=null;
  cameraStream?.getTracks().forEach(t=>t.stop()); cameraStream=null; $('cameraVideo').srcObject=null;
}
$('cameraTorch')?.addEventListener('click', () => { setTorch(!cameraTorchOn); });
$('cameraSelect')?.addEventListener('change', e => {
  cameraDeviceId = e.target.value;
  if ($('cameraDialog').open) startCamera(cameraTarget);
});
$('cameraDialog').addEventListener('close',stopCamera);
let localVisionModel = null, localVisionPromise = null;
function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector('script[src="' + src + '"]')) { resolve(); return; }
    const s = document.createElement('script');
    s.src = src; s.async = true;
    s.onload = resolve;
    s.onerror = () => reject(Error('No se pudo cargar el motor visual local.'));
    document.head.appendChild(s);
  });
}
async function getLocalVisionModel() {
  if (localVisionModel) return localVisionModel;
  if (!localVisionPromise) {
    localVisionPromise = (async () => {
      await loadScriptOnce('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js');
      await loadScriptOnce('https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js');
      localVisionModel = await window.mobilenet.load({ version: 2, alpha: 1.0 });
      return localVisionModel;
    })().catch(err => { localVisionPromise = null; throw err; });
  }
  return localVisionPromise;
}
const visionClassMap = [
  [/banana/, ['banana', 'bananas']],
  [/orange|mandarin|tangerine/, ['naranja', 'mandarina']],
  [/lemon/, ['limon']],
  [/granny smith|apple|pomegranate|fig/, ['manzana']],
  [/strawberry/, ['frutilla']],
  [/pineapple/, ['anana']],
  [/watermelon/, ['sandia']],
  [/broccoli/, ['brocoli']],
  [/cauliflower/, ['coliflor']],
  [/cabbage|lettuce/, ['lechuga', 'repollo']],
  [/cucumber|zucchini/, ['pepino', 'zapallito']],
  [/bell pepper|chili/, ['morron', 'pimiento', 'aji']],
  [/carrot/, ['zanahoria']],
  [/tomato/, ['tomate']],
  [/potato|yam|turnip/, ['papa', 'batata']],
  [/onion|garlic/, ['cebolla', 'ajo']],
  [/corn/, ['choclo']],
  [/mushroom/, ['champinon']],
  [/pop bottle|soda/, ['gaseosa', 'coca', 'pepsi', 'sprite', 'fanta']],
  [/water bottle|water jug/, ['agua']],
  [/beer bottle|beer glass/, ['cerveza']],
  [/wine bottle/, ['vino']],
  [/milk|jug|pitcher/, ['leche', 'yogur', 'jugo']],
  [/ice cream|ice lolly|popsicle/, ['helado']],
  [/french loaf|bagel|pretzel|bakery|bread|dough/, ['pan', 'galleta', 'factura']],
  [/chocolate|truffle|candy/, ['chocolate', 'alfajor', 'galletita', 'golosina']],
  [/coffee|espresso|cup/, ['cafe', 'te', 'yerba']],
  [/packet|envelope|bag|pouch/, ['yerba', 'fideos', 'arroz', 'azucar', 'harina', 'galletitas', 'papas']],
  [/soap|lotion|detergent|spray/, ['detergente', 'lavandina', 'jabon', 'shampoo', 'limpieza']],
  [/toilet tissue|paper towel/, ['papel', 'servilleta']]
];
function matchVisionPredictions(predictions) {
  const terms = [];
  const rawLabels = [];
  for (const pred of predictions || []) {
    const cls = norm(pred.className || '');
    rawLabels.push(cls.split(',')[0].trim());
    for (const [rx, esWords] of visionClassMap) {
      if (rx.test(cls)) terms.push(...esWords);
    }
    for (const w of cls.split(/[\s,_-]+/)) {
      if (w.length >= 3) terms.push(w);
    }
  }
  const uniqueTerms = [...new Set(terms)];
  const scored = products.map(p => {
    const hay = norm([p.name, p.brand, p.size, p.category].join(' '));
    const nameN = norm(p.name), brandN = norm(p.brand);
    let score = 0;
    for (const t of uniqueTerms) {
      if (nameN.includes(t)) score += 10;
      else if (brandN && brandN.includes(t)) score += 7;
      else if (hay.includes(t)) score += 4;
    }
    return { p, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
  return { label: rawLabels[0] || '', matches: scored.map(x => x.p) };
}
const productEmbeddingCache = new Map();
function cosineSim(a, b) {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
  return na && nb ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0;
}
function loadImageForVision(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
function l2Normalize(arr) {
  let normSq = 0;
  for (let i = 0; i < arr.length; i++) normSq += arr[i] * arr[i];
  const inv = normSq > 0 ? 1 / Math.sqrt(normSq) : 1;
  const out = new Float32Array(arr.length);
  for (let i = 0; i < arr.length; i++) out[i] = arr[i] * inv;
  return out;
}
function extractVisualFeatures(model, sourceEl) {
  const size = 160;
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const sw = sourceEl.videoWidth || sourceEl.naturalWidth || sourceEl.width || size;
  const sh = sourceEl.videoHeight || sourceEl.naturalHeight || sourceEl.height || size;
  const side = Math.min(sw, sh);
  const sx = Math.max(0, Math.round((sw - side) / 2));
  const sy = Math.max(0, Math.round((sh - side) / 2));
  // Auto-normalize brightness/contrast slightly to handle dim/bright store lighting
  ctx.filter = 'contrast(1.12) saturate(1.1)';
  ctx.drawImage(sourceEl, sx, sy, side, side, 0, 0, size, size);
  const imgData = ctx.getImageData(0, 0, size, size).data;

  // 1. Lighting-invariant HSV histogram (12 hue bins x 3 sat/val bands = 36 dims)
  const hsvHist = new Float32Array(36);
  // 2. 3x3 spatial color signature (27 dims)
  const grid = new Float32Array(27);
  const gridCount = new Float32Array(9);
  // 3. Center vs border luminance & texture contrast (8 dims)
  const edgeHist = new Float32Array(8);

  for (let y = 0; y < size; y += 2) {
    const gy = Math.min(2, Math.floor((y / size) * 3));
    for (let x = 0; x < size; x += 2) {
      const gx = Math.min(2, Math.floor((x / size) * 3));
      const idx = (y * size + x) * 4;
      const r = imgData[idx] / 255, g = imgData[idx + 1] / 255, b = imgData[idx + 2] / 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
      const v = max, s = max === 0 ? 0 : d / max;
      let h = 0;
      if (d > 0) {
        if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        else if (max === g) h = ((b - r) / d + 2) / 6;
        else h = ((r - g) / d + 4) / 6;
      }
      // Weight center pixels 2x higher than background edges
      const cx = (x / size) - 0.5, cy = (y / size) - 0.5;
      const w = (cx * cx + cy * cy < 0.14) ? 2.0 : 0.7;
      const hBin = Math.min(11, Math.floor(h * 12));
      const svBin = s < 0.18 ? (v < 0.45 ? 0 : 1) : 2;
      hsvHist[hBin * 3 + svBin] += w;

      const gIdx = gy * 3 + gx;
      grid[gIdx * 3] += r; grid[gIdx * 3 + 1] += g; grid[gIdx * 3 + 2] += b;
      gridCount[gIdx]++;

      if (x + 2 < size && y + 2 < size) {
        const idxR = (y * size + (x + 2)) * 4;
        const idxD = ((y + 2) * size + x) * 4;
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const lumR = (0.299 * imgData[idxR] + 0.587 * imgData[idxR + 1] + 0.114 * imgData[idxR + 2]) / 255;
        const lumD = (0.299 * imgData[idxD] + 0.587 * imgData[idxD + 1] + 0.114 * imgData[idxD + 2]) / 255;
        const grad = Math.min(1, Math.abs(lum - lumR) + Math.abs(lum - lumD));
        edgeHist[Math.min(7, Math.floor(grad * 8))] += w;
      }
    }
  }
  for (let i = 0; i < 9; i++) {
    if (gridCount[i]) { grid[i * 3] /= gridCount[i]; grid[i * 3 + 1] /= gridCount[i]; grid[i * 3 + 2] /= gridCount[i]; }
  }
  const t = model.infer(canvas, true);
  return t.data().then(rawVec => {
    t.dispose();
    return {
      vec: l2Normalize(rawVec),
      hsv: l2Normalize(hsvHist),
      grid: l2Normalize(grid),
      edge: l2Normalize(edgeHist),
      canvas
    };
  });
}
function compareVisualFeatures(a, b) {
  const sem = cosineSim(a.vec, b.vec);
  const col = cosineSim(a.hsv, b.hsv);
  const spa = cosineSim(a.grid, b.grid);
  const tex = cosineSim(a.edge, b.edge);
  return 0.56 * sem + 0.24 * col + 0.12 * spa + 0.08 * tex;
}
async function matchBySavedPhotos(model, queryFeatsList) {
  const candidates = products.filter(p => (Array.isArray(p.visionPhotos) && p.visionPhotos.length) || (p.photo && !p.photo.startsWith('/rubros/')));
  const ranked = [];
  for (const p of candidates) {
    const photos = [...(Array.isArray(p.visionPhotos) ? p.visionPhotos : [])];
    if (p.photo && !p.photo.startsWith('/rubros/') && !photos.includes(p.photo)) photos.push(p.photo);
    const key = photos.join('|');
    let entry = productEmbeddingCache.get(p.id);
    if (!entry || entry.key !== key) {
      const feats = [];
      for (const src of photos) {
        try {
          const img = await loadImageForVision(src);
          feats.push(await extractVisualFeatures(model, img));
        } catch {}
      }
      entry = { key, feats };
      productEmbeddingCache.set(p.id, entry);
    }
    if (!entry.feats.length) continue;
    let bestSampleScore = 0;
    const perPhotoMax = entry.feats.map(f => {
      let m = 0;
      for (const qf of queryFeatsList) {
        const s = compareVisualFeatures(qf, f);
        if (s > m) m = s;
      }
      if (m > bestSampleScore) bestSampleScore = m;
      return m;
    }).sort((a, b) => b - a);
    const topK = perPhotoMax.slice(0, Math.min(3, perPhotoMax.length));
    const avgTop = topK.reduce((n, x) => n + x, 0) / topK.length;
    const combined = 0.60 * bestSampleScore + 0.40 * avgTop;
    ranked.push({ product: p, score: combined, samples: entry.feats.length });
  }
  ranked.sort((a, b) => b.score - a.score);
  const top = ranked[0];
  if (!top) return null;
  const threshold = top.samples >= 3 ? 0.54 : 0.64;
  return top.score >= threshold ? { product: top.product, similarity: top.score } : null;
}
let visionStreakId = '', visionStreakCount = 0;
async function identifyProductElement(sourceEl, autoMode=false) {
  const box=$('cameraPhotoMatches');
  if(!autoMode){
    $('cameraPreview').hidden=true;
    if(box){box.hidden=true;box.innerHTML='';}
    cameraMessage(localVisionModel ? 'Reconociendo objeto…' : 'Cargando reconocimiento visual gratuito (solo la primera vez)…');
  }
  const model = await getLocalVisionModel();
  // Multi-scale crops: full square + tight 68% center square to handle distance/size variations
  const sw = sourceEl.videoWidth || sourceEl.width, sh = sourceEl.videoHeight || sourceEl.height;
  const fullFeat = await extractVisualFeatures(model, sourceEl);
  const tightCanvas = document.createElement('canvas');
  const tw = Math.round(Math.min(sw, sh) * 0.68);
  tightCanvas.width = 160; tightCanvas.height = 160;
  tightCanvas.getContext('2d').drawImage(sourceEl, Math.round((sw - tw) / 2), Math.round((sh - tw) / 2), tw, tw, 0, 0, 160, 160);
  const tightFeat = await extractVisualFeatures(model, tightCanvas);

  const photoHit = await matchBySavedPhotos(model, [fullFeat, tightFeat]);
  const predictions = await model.classify(fullFeat.canvas, 5);
  if(!$('cameraDialog').open)return false;
  const { label, matches } = matchVisionPredictions(predictions);

  let chosen = photoHit?.product || null;
  if (autoMode && chosen) {
    if (photoHit.similarity < 0.68) {
      if (visionStreakId === chosen.id) visionStreakCount++;
      else { visionStreakId = chosen.id; visionStreakCount = 1; }
      if (visionStreakCount < 2) {
        cameraMessage('Confirmando: '+chosen.name+' ('+Math.round(photoHit.similarity*100)+'%)…');
        return false;
      }
    }
  } else if (!chosen) {
    chosen = matches[0] || null;
  }

  if(!chosen){
    visionStreakId = ''; visionStreakCount = 0;
    if(!autoMode) cameraMessage('Observo «'+(label||'objeto sin coincidencia')+'», pero no encontré un producto equivalente en tu catálogo.');
    else if(label) cameraMessage('Enfocando… veo «'+label+'» (acercá o centrá el producto)');
    return false;
  }
  visionStreakId = ''; visionStreakCount = 0;
  navigator.vibrate?.(50);
  $('cameraDialog').close();
  toast(photoHit ? 'Reconocido ('+Math.round(photoHit.similarity*100)+'%): '+chosen.name : 'Detectado ('+label+'): '+chosen.name);
  if(isWeighted(chosen)){
    openWeight(chosen,false,false);
  }else if(saleModes.includes(mode)){
    addProduct(chosen.id);
  }else{
    addCustomerProduct(chosen.id);
  }
  return true;
}
$('cameraTrainSnapBtn')?.addEventListener('click',()=>{
  const video=$('cameraVideo');
  if(!video||video.readyState<2||!video.videoWidth){cameraMessage('Esperá a que la cámara esté lista.');return;}
  if(!addVisionSampleFromSource(video))return;
  navigator.vibrate?.(35);
  if(editorVisionPhotos.length>=MAX_VISION_PHOTOS){
    $('cameraDialog').close();
    toast('¡5/5 fotos capturadas! Tocá Guardar producto.');
  }else{
    cameraMessage('Muestra '+editorVisionPhotos.length+'/5 guardada. Siguiente: '+visionHints[editorVisionPhotos.length]);
  }
});
$('cameraFromImageBtn')?.addEventListener('click',async()=>{
  const video=$('cameraVideo'), btn=$('cameraFromImageBtn'), scanView=document.querySelector('#cameraDialog .scan-view');
  if(!video||video.readyState<2||!video.videoWidth){
    cameraMessage('Activando cámara en vivo…');
    return;
  }
  cameraAutoVision = !cameraAutoVision;
  clearInterval(cameraAutoVisionTimer); cameraAutoVisionTimer = null;
  scanView?.classList.toggle('is-vision', cameraAutoVision);
  if(!cameraAutoVision){
    btn.textContent='Desde imagen';
    btn.setAttribute('aria-pressed','false');
    cameraMessage('Modo código de barras activo.');
    return;
  }
  btn.textContent='Reconociendo en vivo… (tocar para volver)';
  btn.setAttribute('aria-pressed','true');
  cameraMessage(localVisionModel?'Apuntá al objeto: reconociendo automáticamente…':'Cargando reconocimiento visual gratuito (solo esta vez)…');
  try{
    await getLocalVisionModel();
  }catch(err){
    cameraAutoVision=false;
    scanView?.classList.remove('is-vision');
    btn.textContent='Desde imagen';
    btn.setAttribute('aria-pressed','false');
    cameraMessage(err.message||'No se pudo cargar el reconocimiento visual.');
    return;
  }
  let busyVision=false;
  visionStreakId=''; visionStreakCount=0;
  const scanFrame=async()=>{
    if(!$('cameraDialog').open||!cameraAutoVision||busyVision||video.readyState<2||!video.videoWidth)return;
    busyVision=true;
    try{
      await identifyProductElement(video,true);
    }catch(err){
      if(cameraAutoVision) cameraMessage(err.message||'Error al analizar la imagen.');
    }
    finally{busyVision=false;}
  };
  scanFrame();
  cameraAutoVisionTimer=setInterval(scanFrame,650);
});
$('cameraPhotoFile')?.addEventListener('change',e=>{
  const file=e.target.files?.[0];
  e.target.value='';
  if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    const img=new Image();
    img.onload=async()=>{
      try{await identifyProductElement(img);}
      catch(err){cameraMessage(err.message||'No se pudo identificar la foto.');}
    };
    img.src=String(reader.result||'');
  };
  reader.readAsDataURL(file);
});
let pendingKaggleCameraItem = null;
$('cameraAdd').addEventListener('click',()=>{
  if(pendingKaggleCameraItem){
    const item=pendingKaggleCameraItem; pendingKaggleCameraItem=null;
    $('cameraDialog').close();
    openEditorWithPrefill(item);
    return;
  }
  const id=cameraProductId;
  if(id&&cameraTarget==='public'){
    const product=products.find(p=>p.id===id); $('cameraDialog').close(); query=product?.name||''; category=''; publicLimit=24; renderPublic(); $('customerResultsTitle').scrollIntoView({behavior:'smooth'}); return;
  }
  if(!id||!saleModes.includes(mode))return;
  $('cameraDialog').close(); addProduct(id);
});
function cameraMessage(message='') {
  $('cameraStatus').textContent=message; $('cameraStatus').hidden=!message;
}
function previewCameraProduct(product, kaggleItem=null) {
  cameraProductId=product?.id||null;
  pendingKaggleCameraItem=kaggleItem||null;
  const activeItem=product||kaggleItem;
  $('cameraPreview').hidden=!activeItem;
  if(!activeItem){cameraMessage('Producto no encontrado en tu stock ni en Kaggle.');return;}
  cameraMessage();
  $('cameraProductName').textContent=activeItem.name;
  $('cameraProductDetails').innerHTML=productLabelHtml(activeItem)+(kaggleItem?' · <span class="tag">Base automática Kaggle</span>':'');
  $('cameraProductPrice').textContent=kaggleItem?'Sin precio local todavía':(money(priceOf(product))+(product.weighted?' / kg':' / unidad'));
  $('cameraAdd').textContent=kaggleItem?'Poner precio y cargar al stock':(cameraTarget==='public'?'Ver en catálogo':'Agregar al carrito');
  $('cameraAdd').disabled=!kaggleItem&&cameraTarget!=='public'&&product.stock!==null&&product.stock<=0;
}
function acceptCameraCode(value) {
  const target=cameraTarget;
  $('cameraDialog').close();
  if(target==='editor'){
    const inp=$('productForm').elements.barcode;
    inp.value=value;
    inp.dispatchEvent(new Event('change'));
  } else addCode(value, true);
}
async function populateCameraList() {
  const select=$('cameraSelect');
  if(!select||!navigator.mediaDevices?.enumerateDevices)return;
  try{
    const devices=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput');
    if(devices.length<2){select.hidden=true;return;}
    const activeId=cameraTrack()?.getSettings?.().deviceId||cameraDeviceId;
    select.innerHTML=devices.map((d,i)=>'<option value="'+escapeHtml(d.deviceId)+'" '+(d.deviceId===activeId?'selected':'')+'>'+escapeHtml(d.label||'Cámara '+(i+1))+'</option>').join('');
    select.hidden=false;
  }catch{select.hidden=true;}
}
async function openCameraStream() {
  const videoConstraint=cameraDeviceId
    ? {deviceId:{exact:cameraDeviceId},width:{ideal:1280},height:{ideal:720}}
    : {facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}};
  try{
    return await navigator.mediaDevices.getUserMedia({video:videoConstraint,audio:false});
  }catch(err){
    if(err.name==='NotAllowedError'||err.name==='PermissionDeniedError') throw err;
    try{
      return await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});
    }catch{
      return await navigator.mediaDevices.getUserMedia({video:true,audio:false});
    }
  }
}
async function startCamera(target) {
  unlockScanBeep();
  stopCamera();
  cameraTarget=target; cameraProductId=null; cameraTorchOn=false; updateTorchButton(false);
  $('cameraPreview').hidden=true;
  if($('cameraPhotoMatches')){$('cameraPhotoMatches').hidden=true;$('cameraPhotoMatches').innerHTML='';}
  const titleEl=document.querySelector('#cameraDialog .heading h2');
  const scanView=document.querySelector('#cameraDialog .scan-view');
  if(titleEl) titleEl.textContent=(target==='train')?'Capturar 5 fotos':'Scanner';
  scanView?.classList.toggle('is-vision', target==='train');
  if($('cameraFromImageBtn')){$('cameraFromImageBtn').hidden=(target==='editor'||target==='train');$('cameraFromImageBtn').textContent='Desde imagen';$('cameraFromImageBtn').setAttribute('aria-pressed','false');}
  if($('cameraTrainSnapBtn')){$('cameraTrainSnapBtn').hidden=(target!=='train');renderVisionThumbs();}
  cameraMessage(target==='train'?'Enfocá el producto y sacá hasta 5 fotos ('+editorVisionPhotos.length+'/5).':target==='editor'?'Apuntá la cámara al código de barras o QR.':'Apuntá al código de barras o tocá «Desde imagen».');
  if(!$('cameraDialog').open) $('cameraDialog').showModal();
  try {
    if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia) {
      if(target==='train'){$('cameraDialog').close();$('visionExtraFile')?.click();return;}
      cameraMessage('La cámara en vivo no está disponible aquí. Usá la cámara del teléfono:');
      if($('cameraFallbackBar')) $('cameraFallbackBar').hidden=false;
      return;
    }
    cameraStream=await openCameraStream();
    if(!$('cameraDialog').open){stopCamera();return;}
    const video=$('cameraVideo');
    video.muted=true; video.playsInline=true; video.setAttribute('playsinline',''); video.setAttribute('muted','');
    video.srcObject=cameraStream;
    try{await video.play();}catch{}
    await populateCameraList();

    const track=cameraTrack();
    const caps=track?.getCapabilities?.()||{};
    if(Array.isArray(caps.focusMode)&&caps.focusMode.includes('continuous')){
      track.applyConstraints({advanced:[{focusMode:'continuous'}]}).catch(()=>{});
    }
    updateTorchButton(Boolean(caps.torch));

    let lastCode='', lastCodeAt=0;
    const onCodeDetected=async raw=>{
      const code=String(raw||'').trim();
      const now=Date.now();
      if(!code||(code===lastCode&&now-lastCodeAt<1800))return;
      lastCode=code; lastCodeAt=now;
      playScanBeep();
      navigator.vibrate?.(50);
      if(target==='editor'){acceptCameraCode(code);return;}
      const creditCust=findCreditCustomerByCode(code);
      if(creditCust&&saleModes.includes(mode)){$('cameraDialog').close();addCode(code,true);return;}
      const product=products.find(p=>String(p.barcode||'').trim()===code||String(p.id)===code);
      if(product){previewCameraProduct(product);return;}
      if(/^\d{8,14}$/.test(code)){
        cameraMessage('Buscando código en base conjunta…');
        try{
          const kHit=await api('kaggle/lookup?code='+encodeURIComponent(code));
          if($('cameraDialog').open) previewCameraProduct(null,kHit);
          return;
        }catch{}
      }
      previewCameraProduct(null);
    };

    if(target==='train') return;
    const wantedFormats=['ean_13','ean_8','upc_a','upc_e','code_128','code_39','itf','qr_code'];
    if('BarcodeDetector' in window){
      try{
        const supported=await window.BarcodeDetector.getSupportedFormats();
        const formats=wantedFormats.filter(f=>supported.includes(f));
        if(formats.length){
          const detector=new window.BarcodeDetector({formats});
          let scanning=false;
          cameraNativeTimer=setInterval(async()=>{
            if(!$('cameraDialog').open||scanning||video.readyState<2)return;
            scanning=true;
            try{
              const codes=await detector.detect(video);
              if(codes.length&&codes[0].rawValue) onCodeDetected(codes[0].rawValue);
            }catch{}
            finally{scanning=false;}
          },130);
        }
      }catch{}
    }

    const hints=new Map(); hints.set(ZXing.DecodeHintType.TRY_HARDER,true);
    hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS,[ZXing.BarcodeFormat.QR_CODE,ZXing.BarcodeFormat.EAN_13,ZXing.BarcodeFormat.EAN_8,ZXing.BarcodeFormat.UPC_A,ZXing.BarcodeFormat.UPC_E,ZXing.BarcodeFormat.CODE_128,ZXing.BarcodeFormat.CODE_39,ZXing.BarcodeFormat.ITF]);
    cameraReader=new ZXing.BrowserMultiFormatReader(hints,160);
    const canvas=document.createElement('canvas');
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    cameraCanvasTimer=setInterval(()=>{
      if(!$('cameraDialog').open||video.readyState<2||!video.videoWidth)return;
      const vw=video.videoWidth, vh=video.videoHeight;
      const sy=Math.round(vh*0.22), sh=Math.max(1,Math.round(vh*0.56));
      canvas.width=Math.max(640,vw); canvas.height=Math.max(240,Math.round(sh*(canvas.width/vw)));
      ctx.filter='contrast(1.45) grayscale(1)';
      ctx.drawImage(video,0,sy,vw,sh,0,0,canvas.width,canvas.height);
      try{
        const result=cameraReader.decodeFromCanvas(canvas);
        if(result) onCodeDetected(result.getText());
      }catch{}
    },220);
  } catch(e){
    stopCamera();
    if(target==='train'){$('cameraDialog').close();$('visionExtraFile')?.click();return;}
    const messages={
      NotAllowedError:'Permití el acceso a la cámara o usá el botón de abajo.',
      NotFoundError:'No se encontró cámara en vivo. Usá la cámara del teléfono:',
      NotReadableError:'La cámara en vivo está ocupada. Usá la cámara del teléfono:'
    };
    cameraMessage(messages[e.name]||'No se pudo abrir la cámara en vivo. Usá la cámara del teléfono:');
    if($('cameraFallbackBar')) $('cameraFallbackBar').hidden=false;
  }
}
const voiceNumbers={un:1,una:1,uno:1,unca:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,doce:12};
const voiceNoise=new Set(['sabes','que','quiero','quisiera','queria','busco','buscar','buscame','dame','daria','favor','por','me','das','de','del','la','el','los','las','pero','sea','que','con','para','tenes','tienes','hay','necesito','necesitaria','producto','productos','poneme','pone','agrega','agregame','manda','mandame','llevar','llevo','algo','asi','como','tipo','bien','enviar','envio','envia','mandar','pedido','listo','tambien','aparte','ademas','despues','luego']);
function fuzzyTokenMatch(a,b){
  if(a===b)return true;
  if(a.length>=4&&b.length>=4&&(a.includes(b)||b.includes(a)))return true;
  if(a.length>=5&&b.length>=5&&a.slice(0,3)===b.slice(0,3)){
    let diff=0;
    for(let i=0;i<Math.min(a.length,b.length);i++) if(a[i]!==b[i]) diff++;
    if(diff+Math.abs(a.length-b.length)<=3)return true;
  }
  return false;
}
function splitVoiceClauses(text){
  const primary=text.split(/(?:[,;.]|\b(?:tambien|aparte|ademas|despues|luego)\b|\by\b(?!(?:\s*(?:medio|media|cuarto))\b))/).map(s=>s.trim()).filter(Boolean);
  const clauses=[];
  const qtyWords=new Set(['un','una','uno','unca','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','doce','medio','cuarto']);
  const intentWords=new Set(['quiero','dame','poneme','pone','agrega','agregame','mandame','necesito','llevo']);
  for(const chunk of primary){
    const words=chunk.split(/\s+/).filter(Boolean);
    let cur=[];
    for(let i=0;i<words.length;i++){
      const w=words[i], prev=words[i-1]||'', next=words[i+1]||'';
      const isSizeNum=(/^\d+(?:[.,]\d+)?$/.test(w)||qtyWords.has(w))&&(/^(l|lt|lts|litro|litros|ml|cc|g|gr|gramo|gramos|kg|kilo|kilos)$/.test(next)&&prev==='de');
      const isQtyStart=(qtyWords.has(w)||(/^\d+$/.test(w)&&Number(w)<=50))&&!isSizeNum&&prev!=='de'&&prev!=='y';
      const isIntentStart=intentWords.has(w);
      if((isQtyStart||isIntentStart)&&cur.some(t=>!voiceNoise.has(t)&&!qtyWords.has(t)&&!/^\d+$/.test(t))){
        clauses.push(cur.join(' '));
        cur=[];
      }
      cur.push(w);
    }
    if(cur.length) clauses.push(cur.join(' '));
  }
  return clauses;
}
function parseVoiceSegment(segment){
  let text=norm(segment).replace(/(\d+)\s*(litro|litros|lt|lts|l)\b/g,'$1l').replace(/(\d+)\s*(kilo|kilos|kg)\b/g,'$1kg').replace(/(\d+)\s*(gramo|gramos|gr|g)\b/g,'$1g').replace(/(\d+)\s*(ml|cc)\b/g,'$1ml');
  text=text.replace(/\bde\s+medio\b/g,'500ml').replace(/\bmedio\s+litro\b/g,'500ml');
  const rawTokens=text.split(/\s+/).filter(Boolean);
  let qty=1, massKg=0, qtyPicked=false;
  for(let i=0;i<rawTokens.length;i++){
    const t=rawTokens[i], prev=rawTokens[i-1]||'', next=rawTokens[i+1]||'';
    const isSizeToken = prev==='de' || prev==='x' || /^(l|lt|lts|litro|litros|ml|cc|g|gr|kg|kilo|kilos)$/.test(next);
    if(!qtyPicked && !isSizeToken && voiceNumbers[t]){qty=voiceNumbers[t];qtyPicked=true;continue;}
    if(!qtyPicked && !isSizeToken && /^\d+$/.test(t)){
      const n=Number(t);
      if(n>=1 && n<=20 && i<=2){qty=n;qtyPicked=true;}
      continue;
    }
    const g=t.match(/^(\d+)g$/); if(g){massKg=Number(g[1])/1000;continue;}
    const k=t.match(/^(\d+(?:[.,]\d+)?)kg$/); if(k){massKg=Number(k[1].replace(',','.'));continue;}
    if(t==='medio'&&rawTokens[i+1]==='kilo'){massKg=0.5;}
    if(t==='cuarto'&&rawTokens[i+1]==='kilo'){massKg=0.25;}
  }
  const tokens=rawTokens.filter(t=>!voiceNoise.has(t)&&!voiceNumbers[t]&&!/^\d+$/.test(t)&&!/^\d+(?:g|kg)$/.test(t));
  if(!tokens.length)return null;

  let best=null, bestScore=0;
  for(const p of products){
    const nameN=norm(p.name), brandN=norm(p.brand), sizeN=norm(p.size).replace(/\s+/g,''), catN=norm(p.category);
    const hayWords=(nameN+' '+brandN+' '+sizeN+' '+catN).split(/\s+/).filter(Boolean);
    let score=0, matchedTokens=0;
    for(const tok of tokens){
      if(sizeN&&(tok===sizeN||(tok==='500ml'&&/500\s*ml|0[.,]5\s*l|lata/.test(sizeN+nameN)))){score+=18;matchedTokens++;continue;}
      if(nameN.includes(tok)){score+=12;matchedTokens++;continue;}
      if(brandN&&brandN.includes(tok)){score+=10;matchedTokens++;continue;}
      if(hayWords.some(w=>fuzzyTokenMatch(tok,w))){score+=6;matchedTokens++;}
    }
    if(matchedTokens===0)continue;
    score+=matchedTokens*4;
    if(matchedTokens===tokens.length)score+=8;
    if(score>bestScore){bestScore=score;best=p;}
  }
  if(!best||bestScore<10)return null;
  const finalQty=isWeighted(best)?(massKg>0?massKg:qty):Math.max(1,Math.min(20,Math.round(qty)));
  return {product:best,qty:Math.round(finalQty*1000)/1000};
}
function parseVoiceOrder(transcript){
  const cleaned=norm(transcript).replace(/\b(enviar|envio|envia|mandar)\s*(pedido|ahora)?\b/g,' ').trim();
  if(!cleaned)return [];
  const parts=splitVoiceClauses(cleaned);
  const items=[];
  for(const part of parts){
    const hit=parseVoiceSegment(part);
    if(hit)items.push(hit);
  }
  return items;
}
function voiceSearch() {
  const status=message=>{if($('voiceStatus')) $('voiceStatus').textContent=message;};
  const button=document.querySelector('[data-voice]');
  if(voiceRecognition){
    voiceRecognition._manualStop=true;
    voiceRecognition.stop();
    return;
  }
  const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Speech){status('Este navegador no ofrece reconocimiento de voz. Podés usar el micrófono del teclado en Búsqueda manual.');return;}
  let shouldKeepListening=true, lastGlobalHash='', lastGlobalAt=0;
  const clearSearchBox=()=>{
    query='';
    if($('publicSearch')){$('publicSearch').value='';publicCards();}
    if($('saleSearch')){$('saleSearch').value='';saleResults();}
  };
  const finishAndOpenCart=()=>{
    shouldKeepListening=false;
    try{voiceRecognition?.stop();}catch{}
    clearSearchBox();
    if(mode==='catalogo'&&customerCart.size){
      status('Lista completa ('+customerCart.size+' productos). Revisá y confirmá en el carrito.');
      updateCustomerCart();
      if($('cartQuickSearch')) $('cartQuickSearch').value='';
      renderCartQuickResults();
      $('customerCartDialog')?.showModal();
    }else if(saleModes.includes(mode)&&carts[mode].size){
      status('Productos agregados al pedido.');
    }else{
      status('');
    }
  };
  const addParsedItems=parsed=>{
    const labels=[];
    for(const {product,qty} of parsed){
      if(mode==='catalogo'){
        const next=Math.round(((customerCart.get(product.id)||0)+qty)*1000)/1000;
        if(product.stock===null||next<=product.stock){customerCart.set(product.id,next);saveCustomerCart();updateCustomerCart();labels.push((isWeighted(product)?Math.round(qty*1000)+' g':qty+' ×')+' '+product.name);}
      }else if(saleModes.includes(mode)){
        const next=Math.round(((carts[mode].get(product.id)||0)+qty)*1000)/1000;
        if(product.stock===null||next<=product.stock){carts[mode].set(product.id,next);cartLines();labels.push((isWeighted(product)?Math.round(qty*1000)+' g':qty+' ×')+' '+product.name);}
      }
    }
    return labels;
  };
  const startRecognizer=()=>{
    if(!shouldKeepListening)return;
    const r=new Speech(); r.lang='es-AR'; r.interimResults=true; r.continuous=true; r.maxAlternatives=1;
    voiceRecognition=r;
    const processedResults=new Set();
    r.onstart=()=>{
      const totalItems=mode==='catalogo'?customerCart.size:(carts[mode]?.size||0);
      status(totalItems?'Escuchando ('+totalItems+' en lista)… Seguí pidiendo o decí «enviar».':'Escuchando sin límite de tiempo… Pedí todo y decí «enviar» al terminar.');
      if(button) button.textContent='Detener voz';
    };
    r.onresult=e=>{
      let finalChunk='', interimChunk='';
      for(let i=e.resultIndex;i<e.results.length;i++){
        const text=e.results[i][0]?.transcript||'';
        if(e.results[i].isFinal){
          if(!processedResults.has(i)){processedResults.add(i);finalChunk+=' '+text;}
        }else interimChunk+=' '+text;
      }
      const checkText=norm(finalChunk||interimChunk);
      if(/\b(enviar|envio|envia)\b/.test(checkText)){
        if(finalChunk.trim()){
          const fn=norm(finalChunk);
          if(fn!==lastGlobalHash||Date.now()-lastGlobalAt>3000){
            lastGlobalHash=fn; lastGlobalAt=Date.now();
            addParsedItems(parseVoiceOrder(finalChunk));
          }
        }
        finishAndOpenCart();
        return;
      }
      if(interimChunk.trim()){
        status('Escuchando: «'+interimChunk.trim()+'»');
      }
      if(finalChunk.trim()){
        const fn=norm(finalChunk);
        if(fn===lastGlobalHash&&Date.now()-lastGlobalAt<3500)return;
        lastGlobalHash=fn; lastGlobalAt=Date.now();
        const labels=addParsedItems(parseVoiceOrder(finalChunk));
        clearSearchBox();
        if(labels.length){
          const totalItems=mode==='catalogo'?customerCart.size:(carts[mode]?.size||0);
          status('Agregado: '+labels.join(', ')+' · Total en lista: '+totalItems+' · Seguí o decí «enviar».');
          toast('Agregado: '+labels.join(', '));
        }else{
          status('No encontré «'+finalChunk.trim()+'». Seguí nombrando productos o decí «enviar».');
        }
      }
    };
    r.onerror=e=>{
      if(e.error==='aborted')return;
      if(e.error==='no-speech'&&shouldKeepListening)return;
      shouldKeepListening=false;
      const errors={
        'not-allowed':'El micrófono no tiene permiso. Revisá el permiso del sitio y del teléfono.',
        'service-not-allowed':'El servicio de voz no está disponible en este navegador.',
        'audio-capture':'No se encontró un micrófono disponible.',
        'no-speech':'No se detectó voz. Tocá Voz para intentarlo otra vez.',
        'network':'El servicio de voz no pudo conectarse.'
      };
      status((!window.isSecureContext?'Para usar voz desde el celular, abrí QUVIG mediante HTTPS. ': '')+(errors[e.error]||'No se pudo iniciar el reconocimiento de voz.'));
    };
    r.onend=()=>{
      if(r._manualStop){shouldKeepListening=false;}
      if(shouldKeepListening){
        setTimeout(()=>{if(shouldKeepListening)try{startRecognizer();}catch{}},150);
        return;
      }
      if(voiceRecognition===r) voiceRecognition=null;
      if(button) button.textContent='🎙 Voz';
    };
    try{r.start();}catch{voiceRecognition=null;shouldKeepListening=false;status('No se pudo iniciar el dictado.');}
  };
  startRecognizer();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button, a'); if(!b)return;
  if(b.hasAttribute('data-cashier-logout')){
    b.disabled=true;api('cashiers/logout',{}).then(()=>toast('Turno cerrado.')).catch(err=>toast(err.message)).finally(()=>{
      cashierSession=null;localStorage.removeItem('quvig-cashier-session');mode='cajero';location.hash='cajero';renderCashierLoginForm();
    });return;
  }
  if(b.dataset.cartPay){
    const p=savedCustomerProfile(); p.payment=b.dataset.cartPay;
    localStorage.setItem('quvig-customer-profile',JSON.stringify(p));
    updateCustomerCart(); return;
  }
  if(b.hasAttribute('data-open-cart')){updateCustomerCart();if($('cartQuickSearch'))$('cartQuickSearch').value='';renderCartQuickResults();$('customerCartDialog').showModal();return;}
  if(b.dataset.cartQuickAdd){addCustomerProduct(b.dataset.cartQuickAdd);return;}
  if(b.dataset.photoPick){
    const p=products.find(x=>x.id===b.dataset.photoPick);
    if(!p)return;
    if(saleModes.includes(mode)&&isWeighted(p)){$('cameraDialog').close();openWeight(p,false,false);return;}
    if(mode==='catalogo'){ $('cameraDialog').close(); addCustomerProduct(p.id); return; }
    previewCameraProduct(p);
    return;
  }
  if(b.dataset.customerAdd){addCustomerProduct(b.dataset.customerAdd);return;}
  if(b.dataset.customerSubmit){$('customerCartDialog')?.close();openCustomerOrder(b.dataset.customerSubmit);return;}
  if(b.hasAttribute('data-customer-clear')){customerCart.clear();saveCustomerCart();updateCustomerCart();return;}
  if(b.dataset.customerRemove){customerCart.delete(b.dataset.customerRemove);saveCustomerCart();updateCustomerCart();return;}
  if(b.dataset.customerStep){const id=b.dataset.id,p=products.find(x=>x.id===id);if(!p)return;const old=customerCart.get(id)||0,step=p.weighted?.1:1,next=Math.round((old+Number(b.dataset.customerStep)*step)*1000)/1000;if(next<=0)customerCart.delete(id);else if(p.stock===null||next<=p.stock)customerCart.set(id,next);else{toast('Stock insuficiente.');return;}saveCustomerCart();updateCustomerCart();return;}
  if(b.dataset.loadCustomerOrder){loadCustomerOrder(b.dataset.loadCustomerOrder);return;}
  if(b.hasAttribute('data-register-qr')){showRegisterQR();return;}
  if(b.dataset.mode){location.hash=b.dataset.mode; return;}
  if(b.dataset.close){$(b.dataset.close).close();return;}
  if(b.hasAttribute('data-category')){category=b.dataset.category;renderPublic();return;}
  if(b.dataset.cashierReport){openCashierReport(b.dataset.cashierReport);return;}
  if(b.dataset.tab){adminTab=b.dataset.tab;selectedCashierId=null;query='';renderAdmin();return;}
  if(b.hasAttribute('data-new')){editProduct();return;}
  if(b.dataset.edit){editProduct(b.dataset.edit);return;}
  if(b.hasAttribute('data-export')){exportDay();return;}
  if(b.dataset.weightEdit||b.dataset.weightAdd){
    const p=products.find(x=>x.id===(b.dataset.weightEdit||b.dataset.weightAdd));
    if(p&&isWeighted(p)&&saleModes.includes(mode))openWeight(p,false,Boolean(b.dataset.weightEdit));
    return;
  }
  if(b.dataset.step && saleModes.includes(mode)){
    const id=b.dataset.id, p=products.find(x=>x.id===id), cart=carts[mode];
    if(!p||!cart.has(id))return;
    const qty=cart.get(id)+Number(b.dataset.step)*(p.weighted?0.1:1);
    if(qty<=0)cart.delete(id);
    else if(p.stock===null||qty<=p.stock)cart.set(id,Math.round(qty*1000)/1000);
    else {toast('Stock insuficiente.');return;}
    cartLines();return;
  }
  if(b.dataset.add){addProduct(b.dataset.add);return;}
  if(b.dataset.remove){carts[mode].delete(b.dataset.remove);cartLines();return;}
  if(b.hasAttribute('data-clear')){const id=customerOrderByMode[mode];carts[mode].clear();customerOrderByMode[mode]='';cartLines();renderIncomingOrders();if(id)api('orders/'+id+'/release',{operator:operators[mode]}).then(()=>api('orders')).then(next=>{orders=next;renderIncomingOrders();}).catch(err=>toast(err.message));return;}
  if(b.hasAttribute('data-checkout')){checkout();return;}
  if(b.hasAttribute('data-camera')){startCamera('sale');return;}
  if(b.hasAttribute('data-camera-credit')){startCamera('sale');return;}
  if(b.hasAttribute('data-public-camera')){startCamera('public');return;}
  if(b.hasAttribute('data-camera-editor')){startCamera('editor');return;}
  if(b.hasAttribute('data-voice')){voiceSearch();}
});
document.addEventListener('change',e=>{
  if(!e.target.dataset.qty)return;
  const id=e.target.dataset.qty, p=products.find(x=>x.id===id);
  if(!p)return;
  const entered=Number(e.target.value), qty=p.weighted?entered/1000:entered;
  if(qty>0&&Number.isSafeInteger(entered)&&(p.stock===null||qty<=p.stock)) carts[mode].set(id,qty);
  else toast('Cantidad inválida o stock insuficiente.');
  cartLines();
});
function route(){switchMode(location.hash.slice(1));}
window.addEventListener('hashchange',route);
async function init() {
  try {
    await refresh();
    if(cashierSession?.token){
      try{const session=await api('cashiers/session');cashierSession={token:cashierSession.token,...session};localStorage.setItem('quvig-cashier-session',JSON.stringify(cashierSession));operators.vendedor=session.cashier.name;selectedRegisterId=session.cashier.registerId;}
      catch{cashierSession=null;localStorage.removeItem('quvig-cashier-session');}
    }
    route();
  }
  catch { $('app').innerHTML='<div class="panel"><h2>No se pudo conectar con QUVIG</h2><p class="muted">Iniciá el servidor y recargá la página.</p></div>'; }
}
setInterval(async()=>{
  try {
    const next=await api('products');
    const nextSettings=await api('settings');
    const nextPopular=(await api('popular')).ids;
    const nextRegisters=await api('registers');
    const nextOrders=await api('orders');
    if(JSON.stringify(nextRegisters)!==JSON.stringify(registers)){
      registers=nextRegisters;
      if(!registers.some(r=>r.id===selectedRegisterId))selectedRegisterId=registers[0]?.id||'';
      if(saleModes.includes(mode))render();
      else if(mode==='admin'&&!['productos','descuento','cajas','cajeros','seguimiento'].includes(adminTab))renderAdmin();
    }
    if(JSON.stringify(nextPopular)!==JSON.stringify(popularIds)){
      popularIds=nextPopular;
      if(saleModes.includes(mode))renderQuickProducts();
    }
    if(JSON.stringify(nextOrders)!==JSON.stringify(orders)){
      orders=nextOrders;
      if(saleModes.includes(mode))renderIncomingOrders();
    }
    if(nextSettings.cashDiscount!==settings.cashDiscount){
      settings=nextSettings;
      if(saleModes.includes(mode))cartLines();
    }
    if(JSON.stringify(next)!==JSON.stringify(products)){
      products=next;
      if(mode==='catalogo')renderPublic();
      else if(saleModes.includes(mode)){saleResults();cartLines();}
      else if(adminTab==='productos')adminProducts();
    }
    if(mode==='admin'&&!['productos','descuento','cajas','cajeros','seguimiento'].includes(adminTab)){
      const nextSales=await api('sales');
      if(JSON.stringify(nextSales)!==JSON.stringify(sales)){sales=nextSales;renderAdmin();}
    }
    if(saleModes.includes(mode)&&shiftExpanded&&!$('shiftPanel')?.contains(document.activeElement))loadShift();
  }catch{}
},10000);
function applyZoom(level) {
  const next=['normal','lg','xl','3x'].includes(level)?level:'normal';
  if(next==='normal') delete document.documentElement.dataset.zoom;
  else document.documentElement.dataset.zoom=next;
  localStorage.setItem('quvig-zoom',next);
  const btn=$('zoomToggle');
  if(btn){
    btn.dataset.level=next;
    btn.textContent={normal:'🔍 Zoom',lg:'🔍 1.5x',xl:'🔍 2x','3x':'🔍 3x'}[next];
  }
}
$('zoomToggle')?.addEventListener('click',()=>{
  const cur=document.documentElement.dataset.zoom||'normal';
  applyZoom(cur==='normal'?'lg':cur==='lg'?'xl':cur==='xl'?'3x':'normal');
});
applyZoom(localStorage.getItem('quvig-zoom')||'normal');

function drawBarcodePattern(canvas, text) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
  // Deterministic high-contrast bar pattern + quiet zones for visual card + QR companion
  const bars = [];
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    for (let bit = 6; bit >= 0; bit--) bars.push((code >> bit) & 1);
    bars.push(0);
  }
  const margin = 14, barW = Math.max(1, Math.floor((w - margin * 2) / bars.length));
  const startX = Math.floor((w - bars.length * barW) / 2);
  ctx.fillStyle = '#122930';
  bars.forEach((b, idx) => { if (b) ctx.fillRect(startX + idx * barW, 4, barW, h - 8); });
}
function showCreditQr(customer) {
  const code=customer.code||('QUVIG-DNI-'+customer.dni);
  const matrix=new ZXing.QRCodeWriter().encode(code,ZXing.BarcodeFormat.QR_CODE,240,240,new Map());
  const canvas=$('creditQrCanvas');
  canvas.width=matrix.getWidth(); canvas.height=matrix.getHeight();
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#fff'; ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='#122930';
  for(let y=0;y<matrix.getHeight();y++) for(let x=0;x<matrix.getWidth();x++) if(matrix.get(x,y)) ctx.fillRect(x,y,1,1);
  drawBarcodePattern($('creditBarcodeCanvas'), code);
  $('creditQrName').textContent=customer.name;
  $('creditCardTitle').textContent=customer.name;
  $('creditCardDni').textContent='DNI '+customer.dni;
  $('creditCardMeta').textContent=[customer.phone,customer.address].filter(Boolean).join(' · ')||'Cliente habilitado';
  $('creditCardCode').textContent=code;
  $('creditQrDialog').showModal();
}
$('printCreditCard')?.addEventListener('click',()=>{window.print();});
$('downloadCreditCard')?.addEventListener('click',()=>{
  const qr=$('creditQrCanvas'), bar=$('creditBarcodeCanvas');
  const out=document.createElement('canvas'); out.width=360; out.height=430;
  const ctx=out.getContext('2d');
  ctx.fillStyle='#fff'; ctx.fillRect(0,0,out.width,out.height);
  ctx.strokeStyle='#087b70'; ctx.lineWidth=4; ctx.strokeRect(8,8,out.width-16,out.height-16);
  ctx.fillStyle='#087b70'; ctx.font='bold 14px sans-serif'; ctx.textAlign='center';
  ctx.fillText('QUVIG · TARJETA CLIENTE FIADO',180,36);
  ctx.fillStyle='#122930'; ctx.font='bold 20px sans-serif';
  ctx.fillText($('creditCardTitle').textContent,180,66);
  ctx.font='bold 14px sans-serif';
  ctx.fillText($('creditCardDni').textContent,180,90);
  if(qr) ctx.drawImage(qr,80,104,200,200);
  if(bar) ctx.drawImage(bar,50,316,260,52);
  ctx.font='12px monospace';
  ctx.fillText($('creditCardCode').textContent,180,394);
  const a=document.createElement('a'); a.href=out.toDataURL('image/png');
  a.download='tarjeta-fiado-'+($('creditCardDni').textContent.replace(/\s+/g,'-'))+'.png';
  a.click();
});
$('creditCustomerForm')?.addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.currentTarget, body=Object.fromEntries(new FormData(form));
  $('creditCustomerError').textContent='';
  try{
    const saved=await api('credit/customers',body);
    creditState=await api('credit');
    $('creditCustomerDialog').close();
    renderAdmin();
    toast('Cliente de Fiado guardado.');
    if(!body.id) showCreditQr(saved);
  }catch(err){$('creditCustomerError').textContent=err.message;}
});

function deliveryStatusOf(o) {
  if(o.deliveryStatus) return o.deliveryStatus;
  if(o.status==='completed') return 'entregado';
  if(o.status==='taken') return 'preparando';
  return 'pendiente';
}
function deliveryStatusLabel(st) {
  return {pendiente:'Pendiente',preparando:'En preparación','en-camino':'En camino',entregado:'Entregado'}[st]||'Pendiente';
}
function renderDeliveryAdmin() {
  const all=(deliveryState.orders||[]);
  const curMode=deliveryState.settings?.deliveryMode||'propio';
  const curFee=deliveryState.settings?.deliveryFee||0;
  const activeCount=all.filter(o=>deliveryStatusOf(o)!=='entregado').length;
  const onWayCount=all.filter(o=>deliveryStatusOf(o)==='en-camino').length;
  const deliveredToday=all.filter(o=>deliveryStatusOf(o)==='entregado'&&localDay(o.deliveredAt||o.createdAt)===localDay(new Date())).length;
  const list=all.filter(o=>{
    const st=deliveryStatusOf(o);
    if(deliveryFilter==='activos') return st!=='entregado';
    if(deliveryFilter==='entregados') return st==='entregado';
    return true;
  });

  $('adminContent').innerHTML=
    '<div class="stats"><div class="stat"><span class="muted">Delivery pendientes</span><b>'+activeCount+'</b></div><div class="stat"><span class="muted">En camino ahora</span><b>'+onWayCount+'</b></div><div class="stat"><span class="muted">Entregados hoy</span><b>'+deliveredToday+'</b></div></div>'+
    '<section class="panel sheet-section"><div class="heading"><div><h2>Modalidad de envío</h2><p class="muted">Elegí cómo realiza las entregas el comercio (podés cambiarlo por pedido también).</p></div></div>'+
    '<form id="deliveryConfigForm" class="toolbar"><label>Flota principal<select name="deliveryMode"><option value="propio" '+(curMode==='propio'?'selected':'')+'>Delivery propio del negocio (cadete del local)</option><option value="app" '+(curMode==='app'?'selected':'')+'>Delivery propio de la aplicación (QUVIG)</option></select></label>'+
    '<label>Costo de envío sugerido ($)<input name="deliveryFee" type="number" min="0" step="0.01" value="'+curFee+'"></label><button class="primary" type="submit">Guardar modalidad</button></form></section>'+
    '<section class="panel"><div class="heading"><div><h2>Seguimiento de pedidos Delivery</h2><p class="muted">Listado en tiempo real de los pedidos a domicilio, estado de envío, dirección y contacto.</p></div>'+
    '<div class="chips"><button type="button" data-del-filter="activos" class="'+(deliveryFilter==='activos'?'active':'')+'">Por enviar ('+activeCount+')</button><button type="button" data-del-filter="entregados" class="'+(deliveryFilter==='entregados'?'active':'')+'">Entregados</button><button type="button" data-del-filter="todos" class="'+(deliveryFilter==='todos'?'active':'')+'">Todos ('+all.length+')</button></div></div>'+
    (list.length?'<div class="delivery-cards">'+list.map(o=>{
      const st=deliveryStatusOf(o), fleet=o.deliveryFleet||curMode;
      const mapUrl='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(o.address||'');
      const phoneDigits=String(o.phone||'').replace(/\D+/g,'');
      return '<article class="delivery-card '+(st==='entregado'?'is-done':'')+'">'+
        '<div class="delivery-card-head"><div><span class="delivery-badge status-'+st+'">'+deliveryStatusLabel(st)+'</span> <b>'+escapeHtml(o.customer)+'</b> <small class="muted">'+new Date(o.createdAt).toLocaleString('es-AR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+'</small></div><strong>'+money(o.total)+'</strong></div>'+
        '<div class="delivery-card-meta"><span>📍 <b>'+escapeHtml(o.address)+'</b> · <a href="'+mapUrl+'" target="_blank" rel="noopener">Ver mapa</a></span><span>📞 <a href="tel:'+escapeHtml(o.phone)+'">'+escapeHtml(o.phone)+'</a>'+(phoneDigits?' · <a href="https://wa.me/'+phoneDigits+'" target="_blank" rel="noopener">WhatsApp</a>':'')+'</span><span>💳 '+escapeHtml(o.payment==='Fiado'?'Libreta / Fiado':o.payment==='Transferencia'?'Transferencia':'Contado')+'</span></div>'+
        '<details><summary>Ver productos ('+o.lines.length+')</summary>'+o.lines.map(l=>'<div>'+escapeHtml(l.qty)+' × '+escapeHtml(l.name)+' · '+money(l.subtotal)+'</div>').join('')+(o.notes?'<p class="muted">Nota: '+escapeHtml(o.notes)+'</p>':'')+'</details>'+
        '<form class="delivery-controls" data-delivery-form="'+escapeHtml(o.id)+'">'+
        '<label>Modalidad<select name="deliveryFleet"><option value="propio" '+(fleet==='propio'?'selected':'')+'>Propio del negocio</option><option value="app" '+(fleet==='app'?'selected':'')+'>Delivery de la app</option></select></label>'+
        '<label>Repartidor<input name="driverName" placeholder="Nombre del cadete…" value="'+escapeHtml(o.driverName||'')+'"></label>'+
        '<label>Estado<select name="deliveryStatus"><option value="pendiente" '+(st==='pendiente'?'selected':'')+'>Pendiente</option><option value="preparando" '+(st==='preparando'?'selected':'')+'>En preparación</option><option value="en-camino" '+(st==='en-camino'?'selected':'')+'>En camino</option><option value="entregado" '+(st==='entregado'?'selected':'')+'>Entregado</option></select></label>'+
        '<button class="primary" type="submit">Actualizar</button></form></article>';
    }).join('')+'</div>':'<p class="empty">No hay pedidos de delivery en este filtro.</p>')+'</section>';

  $('deliveryConfigForm')?.addEventListener('submit',async e=>{
    e.preventDefault();
    const body=Object.fromEntries(new FormData(e.currentTarget));
    try{settings=await api('delivery/settings',body);deliveryState.settings=settings;renderDeliveryAdmin();toast('Modalidad de delivery guardada.');}
    catch(err){toast(err.message);}
  });
  document.querySelectorAll('[data-del-filter]').forEach(b=>b.addEventListener('click',()=>{deliveryFilter=b.dataset.delFilter;renderDeliveryAdmin();}));
  document.querySelectorAll('[data-delivery-form]').forEach(f=>f.addEventListener('submit',async e=>{
    e.preventDefault();
    const body=Object.fromEntries(new FormData(e.currentTarget));
    try{
      await api('orders/'+encodeURIComponent(f.dataset.deliveryForm)+'/delivery',body);
      deliveryState=await api('delivery');
      renderDeliveryAdmin();
      toast('Estado de delivery actualizado.');
    }catch(err){toast(err.message);}
  }));
}

function renderCreditAdmin() {
  const customers=creditState.customers||[];
  const detailCust=activeCreditDetailId?customers.find(c=>c.id===activeCreditDetailId):null;
  if(detailCust){
    const entries=(creditState.entries||[]).filter(e=>e.customerId===detailCust.id);
    const pays=(creditState.payments||[]).filter(p=>p.customerId===detailCust.id);
    $('adminContent').innerHTML=
      '<section class="panel sheet-header"><div class="heading"><div><button type="button" id="backToCreditList">← Volver a Fiado</button><h2>'+escapeHtml(detailCust.name)+' · DNI '+escapeHtml(detailCust.dni)+'</h2><p class="muted">'+escapeHtml([detailCust.phone,detailCust.address,detailCust.notes].filter(Boolean).join(' · ')||'Sin observaciones')+'</p></div>'+
      '<div class="actions"><button type="button" id="detailCreditQr">Ver / Imprimir QR</button></div></div>'+
      '<div class="stats"><div class="stat"><span class="muted">Deuda actualizada (al día)</span><b>'+money(detailCust.balance)+'</b></div><div class="stat"><span class="muted">Pedidos pendientes</span><b>'+detailCust.pendingCount+'</b></div><div class="stat"><span class="muted">Abonos a cuenta</span><b>'+money(detailCust.paidCredit)+'</b></div></div>'+
      (detailCust.balance>0?'<form id="creditPayForm" class="toolbar"><label>Importe a cobrar ($)<input name="amount" type="number" min="0.01" step="0.01" value="'+detailCust.balance+'" required></label><label>Forma de pago<select name="payment"><option>Efectivo</option><option>Transferencia</option><option>Débito</option><option>Crédito</option></select></label><button class="primary" type="submit">Registrar pago / Saldar</button></form>':'<p class="ok-summary">✓ Cuenta al día (sin deuda pendiente).</p>')+
      '</section>'+
      '<section class="panel sheet-section"><h3>Detalle de consumos Fiado (recalculado al precio de hoy)</h3>'+(entries.length?'<div class="table-wrap"><table class="excel-table"><thead><tr><th>Fecha</th><th>Productos</th><th>Original</th><th>Valor hoy</th><th>Estado</th></tr></thead><tbody>'+
      entries.map(e=>'<tr><td>'+new Date(e.date).toLocaleDateString('es-AR')+' '+localHHMM(e.date)+'</td><td>'+e.lines.map(l=>escapeHtml(l.qty)+'× '+escapeHtml(l.name)+' ('+money(l.currentPrice)+' c/u hoy)').join('<br>')+'</td><td>'+money(e.originalTotal)+'</td><td><b>'+money(e.currentTotal)+'</b></td><td>'+(e.paidAt?'<span class="ok-badge">Pagado</span>':'<span class="late-badge">Pendiente</span>')+'</td></tr>').join('')+
      '</tbody></table></div>':'<p class="empty">Todavía no tiene consumos fiados.</p>')+'</section>'+
      '<section class="panel sheet-section"><h3>Historial de pagos</h3>'+(pays.length?'<div class="table-wrap"><table class="excel-table"><thead><tr><th>Fecha</th><th>Forma de pago</th><th>Importe</th></tr></thead><tbody>'+
      pays.map(p=>'<tr><td>'+new Date(p.date).toLocaleDateString('es-AR')+' '+localHHMM(p.date)+'</td><td>'+escapeHtml(p.payment)+'</td><td><b>'+money(p.amount)+'</b></td></tr>').join('')+
      '</tbody></table></div>':'<p class="empty">Sin pagos registrados.</p>')+'</section>';
    $('backToCreditList').addEventListener('click',()=>{activeCreditDetailId='';renderCreditAdmin();});
    $('detailCreditQr').addEventListener('click',()=>showCreditQr(detailCust));
    $('creditPayForm')?.addEventListener('submit',async e=>{
      e.preventDefault();
      const body=Object.fromEntries(new FormData(e.currentTarget));
      body.customerId=detailCust.id; body.amount=Number(body.amount); body.operator='Dueño';
      try{creditState=await api('credit/pay',body);renderCreditAdmin();toast('Pago registrado.');}
      catch(err){toast(err.message);}
    });
    return;
  }
  const totalFiado=customers.reduce((n,c)=>n+c.balance,0);
  $('adminContent').innerHTML=
    '<div class="stats"><div class="stat"><span class="muted">Clientes habilitados</span><b>'+customers.length+'</b></div><div class="stat"><span class="muted">Total Fiado al día</span><b>'+money(totalFiado)+'</b></div></div>'+
    '<section class="panel"><div class="heading"><div><h2>Clientes de Fiado</h2><p class="muted">Los saldos se actualizan automáticamente al precio vigente del día. Tocá un cliente para ver su cuenta o imprimir su QR.</p></div><button type="button" class="primary" id="openNewCreditCustomer">+ Nuevo cliente Fiado</button></div>'+
    (customers.length?'<div class="table-wrap"><table class="excel-table"><thead><tr><th>Cliente</th><th>DNI</th><th>Deuda al día</th><th>Pendientes</th><th>Credencial</th><th>Cuenta</th></tr></thead><tbody>'+
    customers.map(c=>'<tr><td><b>'+escapeHtml(c.name)+'</b><div class="muted">'+escapeHtml(c.phone||c.address||'')+'</div></td><td>'+escapeHtml(c.dni)+'</td><td><b>'+money(c.balance)+'</b></td><td>'+c.pendingCount+'</td><td><button type="button" data-credit-qr="'+escapeHtml(c.id)+'">🪪 Tarjeta / QR</button></td><td><button type="button" class="primary" data-credit-detail="'+escapeHtml(c.id)+'">Ver cuenta</button></td></tr>').join('')+
    '</tbody></table></div>':'<p class="empty">Todavía no hay clientes registrados para Fiado.</p>')+'</section>';
  $('openNewCreditCustomer').addEventListener('click',()=>{
    const f=$('creditCustomerForm'); f.reset(); f.elements.id.value=''; $('creditCustomerError').textContent=''; $('creditCustomerTitle').textContent='Nuevo cliente de Fiado'; $('creditCustomerDialog').showModal();
  });
  document.querySelectorAll('[data-credit-qr]').forEach(b=>b.addEventListener('click',()=>{
    const c=customers.find(x=>x.id===b.dataset.creditQr); if(c)showCreditQr(c);
  }));
  document.querySelectorAll('[data-credit-detail]').forEach(b=>b.addEventListener('click',()=>{
    activeCreditDetailId=b.dataset.creditDetail; renderCreditAdmin();
  }));
}

init();
