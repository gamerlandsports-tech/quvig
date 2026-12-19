(()=>{
 const $=id=>document.getElementById(id);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const key='carrivoz-profile-v1';
 let profile={name:'',last:'',email:'',phone:'',addresses:[],defaultId:'',deliveryId:''};
 try{
  const saved=JSON.parse(localStorage.getItem(key)||'null');
  if(saved&&Array.isArray(saved.addresses))profile={...profile,...saved};
 }catch{}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(profile));}catch{}};
 const address=id=>profile.addresses.find(a=>a.id===id);
 const addressText=a=>[a.street+' '+a.number,a.city,a.zip,a.province,a.country].filter(Boolean).join(', ');
 const point=a=>a.lat!==''&&a.lng!==''&&a.lat!=null&&a.lng!=null&&Number.isFinite(Number(a.lat))&&Number.isFinite(Number(a.lng))?a.lat+','+a.lng:'';
 function google(a,directions=false){
  const q=point(a)||addressText(a);
  return 'https://www.google.com/maps/'+(directions?'dir':'search')+'/?api=1&'+(directions?'destination':'query')+'='+encodeURIComponent(q);
 }
 function osm(a){
  if(point(a))return 'https://www.openstreetmap.org/?mlat='+encodeURIComponent(a.lat)+'&mlon='+encodeURIComponent(a.lng)+'#map=18/'+encodeURIComponent(a.lat)+'/'+encodeURIComponent(a.lng);
  return 'https://www.openstreetmap.org/search?query='+encodeURIComponent(addressText(a));
 }
 function validMapUrl(value){
  if(!value)return true;
  try{
   const u=new URL(value),h=u.hostname.toLowerCase();
   return u.protocol==='https:'&&(
    ['google.com','www.google.com','maps.google.com','google.com.ar','www.google.com.ar'].includes(h)&&u.pathname.startsWith('/maps')||
    h==='maps.app.goo.gl'||h==='goo.gl'&&u.pathname.startsWith('/maps/')||
    ['openstreetmap.org','www.openstreetmap.org'].includes(h)
   );
  }catch{return false;}
 }
 function mapLinks(a,includeRoute=true){
  if(!a.street||!a.city)return '';
  const links=[['Google Maps',google(a)],['OpenStreetMap',osm(a)]];
  if(a.mapUrl&&validMapUrl(a.mapUrl))links.push(['Punto compartido',a.mapUrl]);
  if(includeRoute)links.push(['Cómo llegar',google(a,true)]);
  return links.map(([label,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>').join('');
 }
 function refresh(){
  if(!address(profile.defaultId))profile.defaultId=profile.addresses[0]?.id||'';
  if(!address(profile.deliveryId))profile.deliveryId=profile.defaultId;
  $('profileBtn').textContent=profile.name?'Mi perfil · '+profile.name:'Registrarme';
  $('profileTitle').textContent=profile.name?'Mi perfil':'Registro de usuario';
  $('profileSave').textContent=profile.name?'Guardar perfil':'Crear usuario';
  const select=$('deliverySelect');
  select.innerHTML=profile.addresses.length?profile.addresses.map(a=>'<option value="'+esc(a.id)+'">'+esc(a.label+' · '+a.street+' '+a.number)+'</option>').join(''):'<option value="">Sin domicilio</option>';
  select.value=profile.deliveryId;
  const chosen=address(profile.deliveryId);
  $('deliveryLinks').innerHTML=chosen?'<p class="note">'+esc(addressText(chosen))+'</p><div class="map-links">'+mapLinks(chosen)+'</div>':'<p class="note">Registrá un domicilio para elegir la entrega.</p>';
  $('addressList').innerHTML=profile.addresses.length?profile.addresses.map(a=>
   '<div class="address-item"><strong>'+esc(a.label)+(a.id===profile.defaultId?' · Predeterminado':'')+'</strong><small>'+esc(addressText(a))+(a.unit?' · '+esc(a.unit):'')+'</small>'+
   '<div class="map-links">'+mapLinks(a,false)+'</div><div class="address-actions">'+
   '<button class="text-btn" data-edit-address="'+esc(a.id)+'">Editar</button>'+
   (a.id!==profile.defaultId?'<button class="text-btn" data-default-address="'+esc(a.id)+'">Predeterminado</button>':'')+
   '<button class="text-btn" data-delete-address="'+esc(a.id)+'">Quitar</button></div></div>'
  ).join(''):'<p class="note">Todavía no hay domicilios guardados.</p>';
 }
 function openProfile(){
  $('profileName').value=profile.name;$('profileLast').value=profile.last;
  $('profileEmail').value=profile.email;$('profilePhone').value=profile.phone;
  refresh();if(!$('profileDialog').open)$('profileDialog').showModal();
 }
 let editingId='',returnToProfile=false;
 const fields={label:'addrLabel',street:'addrStreet',number:'addrNumber',unit:'addrUnit',city:'addrCity',zip:'addrZip',province:'addrProvince',country:'addrCountry',notes:'addrNotes',lat:'addrLat',lng:'addrLng',mapUrl:'addrMapUrl'};
 function readAddress(){const a={};for(const [k,id] of Object.entries(fields))a[k]=$(id).value.trim();return a;}
 function preview(){
  const a=readAddress();
  $('mapPreview').innerHTML=a.street&&a.city?mapLinks(a,false):'';
 }
 function openAddress(id=''){
  if(!profile.name){openProfile();return;}
  editingId=id;returnToProfile=true;
  if($('profileDialog').open)$('profileDialog').close();
  const a=address(id)||{label:'Domicilio '+(profile.addresses.length+1),country:'Argentina'};
  for(const [k,field] of Object.entries(fields))$(field).value=a[k]??'';
  $('addrMapUrl').setCustomValidity('');$('addrDefault').checked=!profile.addresses.length||id===profile.defaultId;
  $('locationStatus').textContent='';$('addressDialog').querySelector('details').open=false;
  preview();$('addressDialog').showModal();
 }
 $('profileBtn').onclick=openProfile;$('manageDelivery').onclick=openProfile;
 $('profilePhone').addEventListener('input',()=>$('profilePhone').setCustomValidity(''));
 $('profileForm').onsubmit=e=>{
  e.preventDefault();const phone=$('profilePhone').value.trim(),digits=phone.replace(/\D/g,'');
  if(digits.length<8||digits.length>15){$('profilePhone').setCustomValidity('Ingresá un teléfono con entre 8 y 15 dígitos.');$('profilePhone').reportValidity();return;}
  Object.assign(profile,{name:$('profileName').value.trim(),last:$('profileLast').value.trim(),email:$('profileEmail').value.trim(),phone});
  save();refresh();
  if(!profile.addresses.length)openAddress();
  else{$('profileDialog').close();}
 };
 $('newAddress').onclick=()=>openAddress();
 $('addressList').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.editAddress)openAddress(d.editAddress);
  if(d.defaultAddress){profile.defaultId=d.defaultAddress;profile.deliveryId=d.defaultAddress;save();refresh();}
  if(d.deleteAddress&&confirm('¿Querés quitar este domicilio guardado?')){
   profile.addresses=profile.addresses.filter(a=>a.id!==d.deleteAddress);refresh();save();
  }
 };
 $('addressForm').addEventListener('input',()=>{$('addrMapUrl').setCustomValidity('');preview();});
 $('addressForm').onsubmit=e=>{
  e.preventDefault();const a=readAddress();
  if(!validMapUrl(a.mapUrl)){$('addrMapUrl').setCustomValidity('Usá un enlace HTTPS de Google Maps u OpenStreetMap.');$('addrMapUrl').reportValidity();return;}
  if((a.lat==='')!==(a.lng==='')){$('locationStatus').textContent='Completá latitud y longitud, o dejá ambas vacías.';return;}
  if(!a.lat&&a.mapUrl){
   let decoded=a.mapUrl;try{decoded=decodeURIComponent(decoded)}catch{}
   const m=decoded.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/)||decoded.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/)||decoded.match(/[?&](?:q|query)=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
   if(m&&Math.abs(Number(m[1]))<=90&&Math.abs(Number(m[2]))<=180){a.lat=m[1];a.lng=m[2];}
  }
  a.id=editingId||'addr-'+Date.now()+'-'+Math.random().toString(36).slice(2,8);
  const index=profile.addresses.findIndex(x=>x.id===a.id);
  if(index<0)profile.addresses.push(a);else profile.addresses[index]=a;
  if($('addrDefault').checked||!profile.defaultId){profile.defaultId=a.id;profile.deliveryId=a.id;}
  save();refresh();$('addressDialog').close();
 };
 $('locateBtn').onclick=()=>{
  if(!navigator.geolocation){$('locationStatus').textContent='Este navegador no ofrece ubicación. Podés pegar un enlace del mapa.';return;}
  $('locationStatus').textContent='Solicitando ubicación al dispositivo…';
  navigator.geolocation.getCurrentPosition(pos=>{
   $('addrLat').value=pos.coords.latitude.toFixed(6);$('addrLng').value=pos.coords.longitude.toFixed(6);
   $('locationStatus').textContent='Ubicación guardada en el formulario. Verificá que coincida con el domicilio.';preview();
  },()=>{$('locationStatus').textContent='No se pudo obtener la ubicación. Podés usar un enlace o ingresar coordenadas.';},{enableHighAccuracy:true,timeout:10000,maximumAge:0});
 };
 $('addressDialog').addEventListener('close',()=>{if(returnToProfile){returnToProfile=false;openProfile();}});
 document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).close());
 $('deliverySelect').onchange=()=>{profile.deliveryId=$('deliverySelect').value;save();refresh();};
 window.CarriVozDeliverySummary=()=>{
  const a=address(profile.deliveryId);
  return a?'Entrega en '+a.label+' · '+addressText(a)+(a.unit?' · '+a.unit:''):'Falta elegir un domicilio de entrega en Mi perfil.';
 };
 refresh();
})();
