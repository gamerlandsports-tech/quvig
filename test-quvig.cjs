const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {spawn} = require('node:child_process');
const dir = fs.mkdtempSync(path.join(__dirname, 'test-data-'));
const port = 31879;
const child = spawn(process.execPath, [path.join(__dirname,'server.cjs')], {
  env:{...process.env, PORT:String(port), HOST:'127.0.0.1', QUVIG_DATA_DIR:dir}, stdio:['ignore','pipe','pipe']
});
const exited = new Promise(resolve=>child.once('exit',resolve));
const ready = new Promise((resolve,reject)=>{
  child.stdout.once('data',resolve);
  child.once('error',reject);
  child.stderr.on('data',d=>reject(Error(String(d))));
});
async function request(route, body) {
  const res=await fetch('http://127.0.0.1:'+port+route,body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  return {status:res.status, data:await res.json()};
}
(async()=>{
  try {
    await ready;
    const home=await fetch('http://127.0.0.1:'+port+'/');
    assert.match(await home.text(),/QUVIG/);
    const initial=await request('/api/products'); assert.ok(initial.data.length>100);
    const created=await request('/api/products',{name:'Producto de prueba',price:100,stock:5,barcode:'TEST123',category:'Prueba'});
    assert.equal(created.status,200);
    const id=created.data.id;
    const first=await request('/api/sales',{lines:[{id,qty:2}],operator:'Caja 1',payment:'Efectivo'});
    assert.equal(first.status,201); assert.equal(first.data.total,200);
    const second=await request('/api/sales',{lines:[{id,qty:1}],operator:'Caja 2',payment:'Débito'});
    assert.equal(second.status,201);
    const rejected=await request('/api/sales',{lines:[{id,qty:3}],operator:'Caja 2'});
    assert.equal(rejected.status,400);
    const updated=await request('/api/products'); assert.equal(updated.data.find(p=>p.id===id).stock,2);
    const weighed=await request('/api/products',{name:'Producto por kilo',price:2400,stock:5,weighted:true,category:'Prueba'});
    assert.equal(weighed.status,200);
    assert.equal(weighed.data.presentationType,'granel');
    const packaged=await request('/api/products',{name:'Producto envasado',price:1200,stock:4,presentationType:'fabrica',size:'250 g'});
    assert.equal(packaged.status,200); assert.equal(packaged.data.weighted,false);
    const weightSale=await request('/api/sales',{lines:[{id:weighed.data.id,qty:0.75}],operator:'Vendedor'});
    assert.equal(weightSale.status,201); assert.equal(weightSale.data.total,1800);
    const afterWeight=await request('/api/products'); assert.equal(afterWeight.data.find(p=>p.id===weighed.data.id).stock,4.25);
    const defaults=await request('/api/settings'); assert.equal(defaults.data.cashDiscount,0);
    const setDiscount=await request('/api/settings',{cashDiscount:5}); assert.equal(setDiscount.data.cashDiscount,5);
    const cashSale=await request('/api/sales',{lines:[{id:packaged.data.id,qty:2}],payment:'Efectivo'});
    assert.equal(cashSale.data.discountAmount,120); assert.equal(cashSale.data.total,2280);
    const cardSale=await request('/api/sales',{lines:[{id:packaged.data.id,qty:1}],payment:'Débito'});
    assert.equal(cardSale.data.discountAmount,0); assert.equal(cardSale.data.total,1200);
    const manual=await request('/api/settings',{cashDiscount:7.5}); assert.equal(manual.data.cashDiscount,7.5);
    const invalid=await request('/api/settings',{cashDiscount:101}); assert.equal(invalid.status,400);
    const sales=await request('/api/sales'); assert.equal(sales.data.length,5);
    const opened=await request('/api/shifts/open',{operator:'Turno prueba',openingCash:1000});
    assert.equal(opened.data.openingCash,1000);
    const shiftSale=await request('/api/sales',{lines:[{id:weighed.data.id,qty:0.25}],operator:'Turno prueba',payment:'Efectivo'});
    assert.equal(shiftSale.data.total,555);
    const shift=await request('/api/shifts?operator=Turno%20prueba');
    assert.equal(shift.data.active.count,1); assert.equal(shift.data.active.expectedCash,1555);
    const closed=await request('/api/shifts/close',{operator:'Turno prueba',countedCash:1560});
    assert.equal(closed.data.difference,5);
    const popular=await request('/api/popular'); assert.ok(popular.data.ids.includes(weighed.data.id));
    console.log('OK: inicio, catálogo compartido, dos cajas, totales, stock y registro de ventas.');
  } finally {
    child.kill(); await exited;
    for(const name of ['quvig.json','quvig.json.tmp']) {
      const file=path.join(dir,name); if(fs.existsSync(file))fs.unlinkSync(file);
    }
    fs.rmdirSync(dir);
  }
})().catch(e=>{console.error(e);process.exitCode=1;});
