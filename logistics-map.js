(()=>{
 const tile=256,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 function project(p,z){
  const s=tile*2**z,lat=clamp(+p.lat,-85,85)*Math.PI/180;
  return {x:(+p.lng+180)/360*s,y:(1-Math.asinh(Math.tan(lat))/Math.PI)/2*s};
 }
 function unproject(x,y,z){
  const s=tile*2**z;
  return {lng:clamp(x/s*360-180,-180,180),lat:Math.atan(Math.sinh(Math.PI*(1-2*clamp(y,0,s)/s)))*180/Math.PI};
 }
 function create(host,initial,onPick){
  let center=initial||{lat:-32.39564,lng:-59.78808},zoom=13,markers=[],line=[],drag=null,frame=0;
  host.classList.add('street-map');
  host.innerHTML='<div class="map-tiles"></div><svg class="map-overlay" aria-hidden="true"></svg><div class="map-markers"></div><div class="map-zoom"><button type="button" aria-label="Acercar">+</button><button type="button" aria-label="Alejar">−</button></div><div class="map-credit">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></div><div class="map-warning" hidden><span>El mapa no pudo cargar.</span><button type="button">Ver mapa alternativo</button></div><div class="map-embed" hidden><button type="button">Volver al mapa de puntos</button><iframe title="Mapa alternativo de OpenStreetMap" loading="lazy"></iframe></div>';
  const tiles=host.querySelector('.map-tiles'),svg=host.querySelector('svg'),pins=host.querySelector('.map-markers');
  const warning=host.querySelector('.map-warning'),embed=host.querySelector('.map-embed');
  let tileWait=null;
  function checkTiles(force=false){
   const images=[...tiles.querySelectorAll('img')];
   warning.hidden=!images.length||images.some(i=>i.complete&&i.naturalWidth>0)||(!force&&images.some(i=>!i.complete));
  }
  warning.querySelector('button').onclick=()=>{
   const c=project(center,zoom),w=host.clientWidth||500,h=host.clientHeight||300;
   const sw=unproject(c.x-w/2,c.y+h/2,zoom),ne=unproject(c.x+w/2,c.y-h/2,zoom);
   const bbox=[sw.lng,sw.lat,ne.lng,ne.lat].join(',');
   embed.querySelector('iframe').src='https://www.openstreetmap.org/export/embed.html?bbox='+encodeURIComponent(bbox)+'&layer=mapnik&marker='+center.lat+'%2C'+center.lng;
   embed.hidden=false;
  };
  embed.querySelector('button').onclick=()=>{embed.hidden=true;embed.querySelector('iframe').removeAttribute('src');};
  const tileCache=new Map();
  function draw(){
   const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
   const c=project(center,zoom),left=c.x-w/2,top=c.y-h/2,n=2**zoom,needed=new Set();
   for(let x=Math.floor(left/tile);x<=Math.floor((left+w)/tile);x++)for(let y=Math.floor(top/tile);y<=Math.floor((top+h)/tile);y++){
    if(x<0||x>=n||y<0||y>=n)continue;
    const key=zoom+'/'+x+'/'+y;needed.add(key);
    let img=tileCache.get(key);
    if(!img){
     img=document.createElement('img');img.alt='';img.draggable=false;img.referrerPolicy='strict-origin-when-cross-origin';
     img.onload=()=>checkTiles();img.onerror=()=>{img.dataset.failed='1';checkTiles();};
     img.src='https://tile.openstreetmap.org/'+key+'.png';tileCache.set(key,img);tiles.append(img);
    }
    img.style.left=Math.round(x*tile-left)+'px';img.style.top=Math.round(y*tile-top)+'px';
   }
   for(const [k,img] of tileCache)if(!needed.has(k)){img.remove();tileCache.delete(k);}
   checkTiles();
   clearTimeout(tileWait);tileWait=setTimeout(()=>checkTiles(true),8000);
   const screen=p=>{const v=project(p,zoom);return [v.x-left,v.y-top];};
   svg.setAttribute('viewBox','0 0 '+w+' '+h);
   svg.replaceChildren();
   if(line.length){
    const path=document.createElementNS('http://www.w3.org/2000/svg','polyline');
    path.setAttribute('points',line.map(p=>screen(p).join(',')).join(' '));path.setAttribute('fill','none');path.setAttribute('stroke','#087b59');path.setAttribute('stroke-width','5');path.setAttribute('stroke-linejoin','round');path.setAttribute('stroke-linecap','round');svg.append(path);
   }
   pins.replaceChildren();
   for(const m of markers){
    const [x,y]=screen(m);if(x<0||y<0||x>w||y>h)continue;
    const pin=document.createElement('span');pin.className='map-pin '+(m.kind||'');pin.textContent=m.label;pin.title=m.title||m.label;pin.style.left=x+'px';pin.style.top=y+'px';pins.append(pin);
   }
  }
  function queue(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw();});}
  function setZoom(z){zoom=clamp(z,5,18);draw();}
  const buttons=host.querySelectorAll('.map-zoom button');
  buttons[0].onclick=()=>setZoom(zoom+1);buttons[1].onclick=()=>setZoom(zoom-1);
  host.addEventListener('pointerdown',e=>{
   if(e.target.closest('button,a,.map-warning,.map-embed'))return;
   drag={x:e.clientX,y:e.clientY,c:project(center,zoom),id:e.pointerId,moved:false};
   host.setPointerCapture(e.pointerId);
  });
  host.addEventListener('pointermove',e=>{
   if(!drag||e.pointerId!==drag.id)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(Math.hypot(dx,dy)>5)drag.moved=true;
   if(drag.moved){center=unproject(drag.c.x-dx,drag.c.y-dy,zoom);queue();}
  });
  host.addEventListener('pointerup',e=>{
   if(!drag||e.pointerId!==drag.id)return;
   if(!drag.moved&&onPick){
    const rect=host.getBoundingClientRect(),c=project(center,zoom);
    onPick(unproject(c.x+e.clientX-rect.left-rect.width/2,c.y+e.clientY-rect.top-rect.height/2,zoom));
   }
   drag=null;draw();
  });
  host.addEventListener('pointercancel',()=>{drag=null;});
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(queue):null;
  if(observer)observer.observe(host);else window.addEventListener('resize',queue);
  draw();
  return {
   update(ms,ls=[]){markers=ms;line=ls;draw();},
   focus(points){
    if(!points.length)return;
    const w=host.clientWidth||500,h=host.clientHeight||300;
    for(let z=points.length===1?14:16;z>=5;z--){
     const ps=points.map(p=>project(p,z)),xs=ps.map(p=>p.x),ys=ps.map(p=>p.y);
     const x1=Math.min(...xs),x2=Math.max(...xs),y1=Math.min(...ys),y2=Math.max(...ys);
     if((x2-x1<w-70&&y2-y1<h-70)||z===5){zoom=z;center=unproject((x1+x2)/2,(y1+y2)/2,z);break;}
    }
    draw();
   },
   destroy(){observer?.disconnect();window.removeEventListener('resize',queue);clearTimeout(tileWait);if(frame)cancelAnimationFrame(frame);host.replaceChildren();host.classList.remove('street-map');}
  };
  }
 window.CarriVozMap={create};
})();
