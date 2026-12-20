(()=>{
 const $=id=>document.getElementById(id),R=window.CarriVozRouting;
 const center={lat:-32.39564,lng:-59.78808};
 const dialog=$('deliveryMapDialog'),target=$('mapTarget'),result=$('mapResult');
 let map=null,origin=null,stops=[{id:1,point:null,time:''}],nextId=2,line=[],sequence=[],revision=0;
 const pointLabel=p=>p?p.lat.toFixed(5)+', '+p.lng.toFixed(5):'Sin marcar';
 function resetRoute(){revision++;line=[];sequence=[];result.hidden=true;}
 function draw(){
  if(!map)return;
  const markers=[];
  if(origin)markers.push({...origin,label:'S',kind:'driver',title:'Salida'});
  stops.forEach((s,i)=>{if(s.point)markers.push({...s.point,label:String(sequence.length?sequence.findIndex(x=>x.id===s.id)+1:i+1),kind:'order',title:'Entrega '+(i+1)});});
  map.update(markers,line);
 }
 function render(){
  const selected=target.value;
  target.replaceChildren(new Option('Salida','origin'));
  stops.forEach((s,i)=>target.add(new Option('Entrega '+(i+1),String(s.id))));
  if([...target.options].some(o=>o.value===selected))target.value=selected;
  const list=$('mapStopList');list.replaceChildren();
  const start=document.createElement('div');start.textContent='Salida · '+pointLabel(origin);list.append(start);
  stops.forEach((s,i)=>{
   const row=document.createElement('div'),label=document.createElement('span');
   label.textContent='Entrega '+(i+1)+' · '+pointLabel(s.point);row.append(label);
   const time=document.createElement('input');time.type='time';time.value=s.time;time.title='Hora de llegada del pedido';time.setAttribute('aria-label','Hora de ingreso de entrega '+(i+1));
   time.onchange=()=>{s.time=time.value;resetRoute();draw();};row.append(time);
   if(stops.length>1){const remove=document.createElement('button');remove.type='button';remove.textContent='Quitar';remove.onclick=()=>{stops=stops.filter(x=>x.id!==s.id);resetRoute();render();};row.append(remove);}
   list.append(row);
  });
  $('addMapStop').disabled=stops.length>=8;draw();
 }
 function pick(p){
  resetRoute();
  if(target.value==='origin')origin=p;
  else {const stop=stops.find(s=>String(s.id)===target.value);if(stop)stop.point=p;}
  render();
  const next=!origin?'origin':stops.find(s=>!s.point)?.id;
  if(next!=null)target.value=String(next);
 }
 $('deliveryMapBtn').onclick=()=>{
  dialog.showModal();
  requestAnimationFrame(()=>{
   if(!map)map=window.CarriVozMap.create($('deliveryMap'),center,pick);
   render();map.focus([origin,...stops.map(s=>s.point)].filter(Boolean).length?[origin,...stops.map(s=>s.point)].filter(Boolean):[center]);
  });
 };
 $('closeDeliveryMap').onclick=()=>dialog.close();
 $('setManualPoint').onclick=()=>{
  const p={lat:$('manualLat').value,lng:$('manualLng').value};
  if(!R.valid(p)){result.hidden=false;result.textContent='Ingresá una latitud y longitud válidas.';return;}
  const point={lat:Number(p.lat),lng:Number(p.lng)};
  pick(point);map?.focus([point]);$('manualLat').value='';$('manualLng').value='';
 };
 $('addMapStop').onclick=()=>{
  if(stops.length>=8)return;
  const id=nextId++;stops.push({id,point:null,time:''});resetRoute();render();target.value=String(id);
 };
 function arrival(s,now){
  if(!s.time)return new Date(now).toISOString();
  const [h,m]=s.time.split(':').map(Number),d=new Date(now);d.setHours(h,m,0,0);
  if(d.getTime()>now)d.setDate(d.getDate()-1);
  return d.toISOString();
 }
 async function request(path){
  for(const base of ['https://routing.openstreetmap.de/routed-car/','https://router.project-osrm.org/']){
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
   try{
    const res=await fetch(base+path,{signal:controller.signal});if(!res.ok)continue;
    const data=await res.json();if(data.code==='Ok')return data;
   }catch{}finally{clearTimeout(timer);}
  }
  throw Error('Ruta no disponible');
 }
 $('calculateDelivery').onclick=async()=>{
  const consumption=Number($('mapConsumption').value);
  result.hidden=false;
  if(!origin||stops.some(s=>!R.valid(s.point))){result.textContent='Marcá la salida y todas las entregas en el mapa.';return;}
  if(!Number.isFinite(consumption)||consumption<1||consumption>50){result.textContent='Ingresá un consumo entre 1 y 50 L/100 km.';return;}
  const version=revision,now=Date.now(),points=[origin,...stops.map(s=>s.point)];
  const orders=stops.map(s=>({id:s.id,point:s.point,date:arrival(s,now)}));
  const coords=ps=>ps.map(p=>p.lng+','+p.lat).join(';');
  const button=$('calculateDelivery');button.disabled=true;result.textContent='Calculando recorrido…';
  let matrix=R.approximate(points),mode='Estimación sin calles';
  try{
   const data=await request('table/v1/driving/'+coords(points)+'?annotations=duration');
   if(!data.durations||data.durations.some(r=>r.some(v=>v===null)))throw Error();
   matrix={durations:data.durations,distances:matrix.distances};mode='Tiempos por calles, distancia estimada';
  }catch{}
  const plan=R.plan(origin,orders,matrix,now);
  let geometry=[];
  if(mode!=='Estimación sin calles'){
   try{
    const route=await request('route/v1/driving/'+coords([origin,...plan.stops.map(s=>s.point)])+'?overview=simplified&geometries=geojson');
    const chosen=route.routes[0];
    geometry=chosen.geometry.coordinates.map(([lng,lat])=>({lat,lng}));
    let elapsed=0,km=0;
    chosen.legs.forEach((leg,i)=>{
     elapsed+=leg.duration;km+=leg.distance/1000;
     Object.assign(plan.stops[i],{eta:now+elapsed*1000,km,legKm:leg.distance/1000,legSeconds:leg.duration});
     elapsed+=300;
    });
    plan.km=km;plan.seconds=elapsed;mode='Recorrido por calles';
   }catch{}
  }
  button.disabled=false;
  if(version!==revision)return;
  sequence=plan.stops;line=geometry.length?geometry:[origin,...sequence.map(s=>s.point)];
  draw();map.focus([origin,...sequence.map(s=>s.point)]);
  const clock=t=>new Date(t).toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'});
  const number=n=>n.toLocaleString('es-AR',{maximumFractionDigits:1});
  result.textContent=mode+' · '+number(plan.km)+' km · '+number(plan.km*consumption/100)+' L estimados\n'+
   sequence.map((s,i)=>'Entrega '+(stops.findIndex(x=>x.id===s.id)+1)+' · llegada '+clock(s.eta)+' · '+number(s.km)+' km desde la salida').join('\n');
 };
})();
