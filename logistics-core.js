(()=>{
 const rad=x=>x*Math.PI/180;
 const valid=p=>!!p&&p.lat!==null&&p.lng!==null&&p.lat!==''&&p.lng!==''&&Number.isFinite(+p.lat)&&Number.isFinite(+p.lng)&&Math.abs(+p.lat)<=85&&Math.abs(+p.lng)<=180;
 function distance(a,b){
  const dlat=rad(b.lat-a.lat),dlng=rad(b.lng-a.lng);
  const h=Math.sin(dlat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dlng/2)**2;
  return 6371*2*Math.asin(Math.sqrt(Math.min(1,h)));
 }
 function approximate(points){
  return {durations:points.map(a=>points.map(b=>distance(a,b)*1.3/25*3600)),distances:points.map(a=>points.map(b=>distance(a,b)*1.3))};
 }
 function plan(driver,orders,matrix,now=Date.now(),serviceMinutes=5){
  const remaining=orders.map((o,i)=>({o,i:i+1})),stops=[],sequence=[];
  let current=0,elapsed=0,km=0;
  while(remaining.length){
   let best=0,bestScore=Infinity;
   remaining.forEach(({o,i},j)=>{
    const age=Math.max(0,(now-Date.parse(o.date))/1000)||0;
    const travel=matrix.durations[current]?.[i];
    const score=(Number.isFinite(travel)?travel:Infinity)-Math.min(3600,age)*.65;
    if(score<bestScore){bestScore=score;best=j;}
   });
   if(!Number.isFinite(bestScore))break;
   const entry=remaining.splice(best,1)[0];sequence.push(entry);current=entry.i;
  }
  // Mejora el recorrido abierto considerando distancia y espera de pedidos antiguos.
  function cost(seq){
   let prev=0,seconds=0,score=0;
   for(const {o,i} of seq){
    const t=matrix.durations[prev]?.[i],d=matrix.distances[prev]?.[i];
    if(!Number.isFinite(t)||!Number.isFinite(d))return Infinity;
    seconds+=t;
    const age=Math.max(0,(now-Date.parse(o.date))/1000)||0;
    score+=d+seconds/3600*(1+Math.min(2,age/1800))*2;
    seconds+=serviceMinutes*60;prev=i;
   }
   return score;
  }
  let bestCost=cost(sequence);
  for(let pass=0;pass<3;pass++){
   let changed=false;
   for(let a=0;a<sequence.length-1;a++)for(let b=a+1;b<sequence.length;b++){
    const candidate=sequence.slice(0,a).concat(sequence.slice(a,b+1).reverse(),sequence.slice(b+1)),c=cost(candidate);
    if(c<bestCost-.001){sequence.splice(0,sequence.length,...candidate);bestCost=c;changed=true;}
   }
   if(!changed)break;
  }
  current=0;
  for(const {o,i} of sequence){
   const seconds=matrix.durations[current][i];
   const legKm=matrix.distances?.[current]?.[i];
   if(!Number.isFinite(seconds)||!Number.isFinite(legKm))break;
   elapsed+=seconds;km+=legKm;
   stops.push({id:o.id,point:o.point,legSeconds:seconds,legKm,km,eta:now+elapsed*1000});
   elapsed+=serviceMinutes*60;current=i;
  }
  return {stops,km,seconds:elapsed,created:now};
 }
 window.CarriVozRouting={valid,distance,approximate,plan};
})();
