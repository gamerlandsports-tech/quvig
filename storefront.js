(()=>{
 const departments=[
  ['Almacén','#ffe39c','#f5ae52','#85450c','almacen'],
  ['Lácteos','#bcecff','#70bceb','#175879','lacteos'],
  ['Verdulería','#c8f58b','#75c75c','#245b23','verduleria'],
  ['Bebidas','#b5eff0','#5fc4cf','#12545e','bebidas'],
  ['Carnicería','#ffc7ae','#f28770','#793220','carniceria'],
  ['Limpieza','#dfccff','#ac91ed','#493080','limpieza'],
  ['Helados','#ffcbe5','#f18fc1','#74244e','helados']
 ];
 const host=document.getElementById('departmentCards');
 host.innerHTML=departments.map(([name,light,deep,ink,file])=>'<button type="button" class="department-card" style="--card-light:'+light+';--card-deep:'+deep+';--card-ink:'+ink+'"><span class="department-art" aria-hidden="true"><img src="rubros/'+file+'.png" alt="" draggable="false"></span><span class="department-name">'+name+'</span></button>').join('');
 [...host.querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>{
  showCatalog(departments[i][0]);document.getElementById('resultsTitle').scrollIntoView({behavior:'smooth',block:'start'});
 });
 const motion=window.matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 for(const b of host.querySelectorAll('button')){
  b.addEventListener('pointermove',e=>{
   if(!motion.matches)return;
   const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   b.style.setProperty('--tilt-x',(-y*12)+'deg');b.style.setProperty('--tilt-y',(x*16)+'deg');
  });
  b.addEventListener('pointerleave',()=>{b.style.removeProperty('--tilt-x');b.style.removeProperty('--tilt-y');});
 }
 document.getElementById('homeLink').onclick=e=>{
  e.preventDefault();showHome();document.getElementById('inicio').scrollIntoView({behavior:'smooth',block:'start'});
 };
 if(!order.length)showHome();
})();
