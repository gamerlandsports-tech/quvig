(()=>{
 const root=document.getElementById('showcase');
 const newIds=['yogur','tomate','detergente','chocolate','huevos','milk','papa','aceite','fideos'];
 const artIds=new Set(['yerba','sugar','harina2','milk','queso','yogur','tomate','zanahoria','manzana','cola','agua','jugo','bola','pollo','atun','detergente','rollo','bolsa','frutilla','heladochoco','vainilla']);
 function art(p){
  if(p.image||p.photo)return photoHTML(p);
  if(artIds.has(p.id))return '<span class="showcase-illustration"><img src="rubros/illustrations/'+p.id+'.svg" alt=""></span>';
  return photoHTML(p);
 }
 function card(p){
  const discount=p.offerPrice&&p.regularPrice>p.price?Math.round((1-p.price/p.regularPrice)*100):0;
  return '<article class="showcase-card"><div class="showcase-art">'+art(p)+
   (discount?'<span class="showcase-badge">'+discount+'% OFF</span>':'')+'</div>'+
   '<div class="showcase-info"><strong>'+esc(p.name)+'</strong><small>'+esc(p.brand)+' · '+esc(p.size)+'</small>'+
   (discount?'<del>'+money(p.regularPrice)+'</del>':'<span class="price-spacer"></span>')+
   '<div class="showcase-price"><b>'+money(p.price)+'</b><button type="button" data-showcase-add="'+esc(p.id)+'" aria-label="Agregar '+esc(p.name)+' al carrito">+</button></div></div></article>';
 }
 function rail(title,subtitle,products,offers){
  if(!products.length)return;
  const section=document.createElement('section');section.className='showcase-section';
  section.innerHTML='<div class="showcase-heading"><div><p class="section-kicker">'+subtitle+'</p><h2>'+title+'</h2></div>'+
   '<div class="showcase-actions">'+(offers?'<button type="button" class="showcase-all">Ver ofertas</button>':'')+
   '<button type="button" class="showcase-arrow" data-dir="-1" aria-label="Desplazar hacia atrás">‹</button>'+
   '<button type="button" class="showcase-arrow" data-dir="1" aria-label="Desplazar hacia adelante">›</button></div></div>'+
   '<div class="showcase-rail">'+products.map(card).join('')+'</div>';
  root.append(section);
  const track=section.querySelector('.showcase-rail'),arrows=[...section.querySelectorAll('[data-dir]')];
  function update(){
   arrows[0].disabled=track.scrollLeft<2;
   arrows[1].disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2;
  }
  arrows.forEach(b=>b.onclick=()=>track.scrollBy({left:Number(b.dataset.dir)*track.clientWidth*.8,behavior:'smooth'}));
  track.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
  requestAnimationFrame(update);
  section.querySelector('.showcase-all')?.addEventListener('click',()=>{
   document.getElementById('offersBtn').click();document.getElementById('resultsTitle').scrollIntoView({behavior:'smooth'});
  });
 }
 const available=items.filter(p=>!p.unitVariant&&!p.packVariant);
 rail('Ofertas del día','Precios especiales',available.filter(p=>p.offerPrice&&p.regularPrice>p.price),true);
 const fresh=available.filter(p=>p.isNew).concat(newIds.map(id=>available.find(p=>p.id===id)).filter(Boolean));
 rail('Novedades','Una selección para descubrir',[...new Map(fresh.map(p=>[p.id,p])).values()],false);
 root.addEventListener('click',e=>{
  const b=e.target.closest('[data-showcase-add]');if(!b)return;
  cartChange(b.dataset.showcaseAdd,1);say('Producto agregado al carrito.');
  b.classList.add('added');setTimeout(()=>b.classList.remove('added'),700);
 });
})();
