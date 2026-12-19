(()=>{
 const key='carrivoz-catalog-v1';
 const defaults={sugar:1390,yerba:2890,cola:2190,arroz:1990};
 let changes={};
 try{changes=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
 for(const [id,price] of Object.entries(defaults)){
  if(!changes[id])changes[id]={id,offerPrice:price};
 }
 for(const [id,change] of Object.entries(changes)){
  let p=items.find(x=>x.id===id);
  if(p)Object.assign(p,change);
  else if(change.name){p={emoji:'🛒',tint:'#edf4e9',photo:false,aliases:[],...change,id};items.push(p);}
  if(!p)continue;
  const regular=Number(p.regularPrice||p.price);
  p.regularPrice=regular;
  if(Number(p.offerPrice)>0&&Number(p.offerPrice)<regular)p.price=Number(p.offerPrice);
  else{p.offerPrice=null;p.price=regular;}
 }
 window.CarriVozCatalogStore={
  save(change){
   const next={...changes,[change.id]:{...(changes[change.id]||{}),...change}};
   localStorage.setItem(key,JSON.stringify(next));changes=next;
  }
 };
})();
