(()=>{
 const $=id=>document.getElementById(id);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const readOrders=()=>{try{return JSON.parse(localStorage.getItem('carrivoz-orders-v1')||'[]');}catch{return [];}};
 const valid=window.CarriVozRouting.valid;
 const dialog=document.createElement('dialog');dialog.className='manage-dialog';dialog.id='trackingDialog';
 dialog.innerHTML='<div class="dialog-head"><h2>Seguimiento local</h2><button class="text-btn" id="closeTracking">Cerrar</button></div><p class="sub">Pedidos de este navegador. Las horas son estimadas.</p><div id="trackingContent"></div>';
 document.body.append(dialog);
 const button=document.createElement('button');button.className='chip';button.textContent='Seguimiento';$('summaryBtn').after(button);
 function refreshTracking(){
  if(!dialog.open)return;
  const orders=readOrders().slice().reverse();
  $('trackingContent').innerHTML=orders.length?orders.map(o=>{
   const t=o.tracking;
   return '<div class="logistics-card"><strong>'+esc(o.id)+'</strong><small>'+esc(o.address)+'</small>'+
    (o.delivered?'<p>Entregado</p>':t?'<p>Llegada estimada '+new Date(t.eta).toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'})+' · '+Number(t.km).toLocaleString('es-AR',{maximumFractionDigits:1})+' km</p>':'<p>Esperando planificación.</p>')+'</div>';
  }).join(''):'<p>No hay pedidos de prueba guardados.</p>';
 }
 button.onclick=()=>{dialog.showModal();refreshTracking();};$('closeTracking').onclick=()=>dialog.close();
 const box=document.querySelector('.location-box'),pick=document.createElement('button'),host=document.createElement('div');
 pick.type='button';pick.className='chip';pick.textContent='Elegir punto en el mapa';box.append(pick,host);
 let map=null;
 pick.onclick=()=>{
  if(map){map.destroy();map=null;return;}
  const p={lat:$('addrLat').value,lng:$('addrLng').value};
  map=window.CarriVozMap.create(host,valid(p)?p:{lat:-32.39564,lng:-59.78808},point=>{
   $('addrLat').value=point.lat.toFixed(6);$('addrLng').value=point.lng.toFixed(6);
   $('addrLat').dispatchEvent(new Event('input',{bubbles:true}));map?.update([{...point,label:'+'}]);
  });
  if(valid(p))map.update([{...p,label:'+'}]);
 };
 $('addressDialog').addEventListener('close',()=>{if(map){map.destroy();map=null;}});
 window.CarriVozCustomer={refreshTracking};
})();
