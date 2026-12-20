(()=>{
 const departments=[
  ['Almacén','#ffe39c','#f5ae52','#85450c','yerba'],
  ['Lácteos','#bcecff','#70bceb','#175879','milk'],
  ['Verdulería','#c8f58b','#75c75c','#245b23','tomate'],
  ['Bebidas','#b5eff0','#5fc4cf','#12545e','cola'],
  ['Carnicería','#ffc7ae','#f28770','#793220','bola'],
  ['Limpieza','#dfccff','#ac91ed','#493080','detergente'],
  ['Helados','#ffcbe5','#f18fc1','#74244e','frutilla']
 ];
 const host=document.getElementById('departmentCards');
 host.innerHTML=departments.map(([name,light,deep,ink,hero])=>
  '<button type="button" class="department-card" style="--card-light:'+light+';--card-deep:'+deep+';--card-ink:'+ink+'" aria-label="Explorar '+name+'">'+
  '<span class="department-art"><img src="rubros/illustrations/'+hero+'.svg" alt="" draggable="false"></span>'+
  '<span class="department-name">'+name+'</span></button>'
 ).join('');
 const motion=window.matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 [...host.querySelectorAll('button')].forEach((button,i)=>{
  let pulse;
  button.addEventListener('pointermove',e=>{
   if(!motion.matches)return;
   const r=button.getBoundingClientRect();
   const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   button.style.setProperty('--art-x',(-y*10)+'deg');
   button.style.setProperty('--art-y',(x*14)+'deg');
  });
  button.addEventListener('pointerleave',()=>{
   button.style.removeProperty('--art-x');button.style.removeProperty('--art-y');
  });
  button.onclick=()=>{
   clearTimeout(pulse);button.classList.remove('art-pulse');
   void button.offsetWidth;button.classList.add('art-pulse');
   pulse=setTimeout(()=>button.classList.remove('art-pulse'),650);
   showCatalog(departments[i][0]);
  };
 });
 document.getElementById('homeLink').onclick=e=>{
  e.preventDefault();showHome();document.getElementById('inicio').scrollIntoView({behavior:'smooth',block:'start'});
 };
 if(!order.length)showHome();
})();
