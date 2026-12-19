(()=>{
 const departments=[
  ['Almacén','#ffe39c','#f5ae52','#85450c','yerba',[['yerba','Yerba'],['sugar','Azúcar'],['harina2','Harina']]],
  ['Lácteos','#bcecff','#70bceb','#175879','milk',[['milk','Leche'],['queso','Queso'],['yogur','Yogur']]],
  ['Verdulería','#c8f58b','#75c75c','#245b23','tomate',[['tomate','Tomate'],['zanahoria','Zanahoria'],['manzana','Manzana']]],
  ['Bebidas','#b5eff0','#5fc4cf','#12545e','cola',[['cola','Gaseosa'],['agua','Agua'],['jugo','Jugo']]],
  ['Carnicería','#ffc7ae','#f28770','#793220','bola',[['bola','Carne vacuna'],['pollo','Pollo'],['atun','Atún']]],
  ['Limpieza','#dfccff','#ac91ed','#493080','detergente',[['detergente','Detergente'],['rollo','Papel de cocina'],['bolsa','Bolsas']]],
  ['Helados','#ffcbe5','#f18fc1','#74244e','frutilla',[['frutilla','Cucurucho'],['heladochoco','Chocolate'],['vainilla','Vainilla']]]
 ];
 const host=document.getElementById('departmentCards');
 const preview=document.getElementById('departmentPreview');
 const image=id=>'rubros/illustrations/'+id+'.svg';
 function fillPreview(i){
  const [name,,,,,products]=departments[i];
  preview.replaceChildren();
  const title=document.createElement('strong');title.textContent=name;preview.append(title);
  const row=document.createElement('div');row.className='preview-products';
  for(const [id,label] of products){
   const item=document.createElement('span'),img=document.createElement('img'),text=document.createElement('span');
   img.src=image(id);img.alt='';text.textContent=label;item.append(img,text);row.append(item);
  }
  const open=document.createElement('button');open.className='primary';open.textContent='Ver rubro';open.onclick=()=>openDepartment(i);
  preview.append(row,open);preview.hidden=false;
 }
 function openDepartment(i){
  showCatalog(departments[i][0]);preview.hidden=true;
  document.getElementById('resultsTitle').scrollIntoView({behavior:'smooth',block:'start'});
 }
 host.innerHTML=departments.map(([name,light,deep,ink,hero,products],i)=>
  '<button type="button" class="department-card" style="--card-light:'+light+';--card-deep:'+deep+';--card-ink:'+ink+'" aria-label="Explorar '+name+'">'+
  '<span class="department-art"><img src="'+image(hero)+'" alt="" draggable="false"></span>'+
  '<span class="department-name">'+name+'</span><span class="department-fan" aria-hidden="true">'+
  products.map(([id,label])=>'<span><img src="'+image(id)+'" alt=""><small>'+label+'</small></span>').join('')+'</span></button>'
 ).join('');
 let selected=-1;
 const touch=window.matchMedia('(hover:none), (pointer:coarse), (max-width:680px)');
 [...host.querySelectorAll('button')].forEach((button,i)=>button.onclick=()=>{
  if(touch.matches&&selected!==i){selected=i;fillPreview(i);return;}
  selected=-1;openDepartment(i);
 });
 document.getElementById('homeLink').onclick=e=>{
  e.preventDefault();showHome();preview.hidden=true;selected=-1;
  document.getElementById('inicio').scrollIntoView({behavior:'smooth',block:'start'});
 };
 if(!order.length)showHome();
})();
