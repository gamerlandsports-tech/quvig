(()=>{
 const $=id=>document.getElementById(id),ordersKey='carrivoz-orders-v1';
 const confirm=document.createElement('button');
 confirm.id='confirmDemoOrder';confirm.className='primary';confirm.textContent='Confirmar pedido de prueba';confirm.hidden=true;
 $('summary').after(confirm);
 $('summaryBtn').addEventListener('click',()=>{confirm.hidden=false;});
 confirm.onclick=()=>{
  let profile={},orders=[];
  try{profile=JSON.parse(localStorage.getItem('carrivoz-profile-v1')||'{}')||{};orders=JSON.parse(localStorage.getItem(ordersKey)||'[]');}catch{}
  const address=profile.addresses?.find(a=>a.id===profile.deliveryId);
  if(!profile.name||!address){say('Completá tu perfil y elegí un domicilio antes de confirmar.');$('profileBtn').click();return;}
  const lines=items.filter(p=>cart[p.id]).map(p=>({id:p.id,name:p.name+' · '+p.brand+' · '+p.size,qty:cart[p.id],price:p.price,weighted:!!p.weighted}));
  if(!lines.length)return;
  const point=window.CarriVozRouting.valid(address)?{lat:+address.lat,lng:+address.lng}:null;
  const date=new Date().toISOString(),id='CV-'+Date.now().toString(36).toUpperCase();
  const order={id,date,customer:[profile.name,profile.last].filter(Boolean).join(' '),address:[address.label,address.street,address.number,address.city,address.province].filter(Boolean).join(', '),point,lines,total:lines.reduce((s,l)=>s+l.qty*l.price,0)};
  try{localStorage.setItem(ordersKey,JSON.stringify([...orders,order]));}catch{say('No hay espacio para guardar el pedido.');return;}
  cart={};save();render();say('Pedido de prueba '+id+' guardado en este navegador.');
  window.CarriVozCustomer?.refreshTracking();
 };
})();
