(()=>{
 const mic=$('mic'),label=$('micLabel'),query=$('query');
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
 const silence=2000;
 let recognition=null,active=false,ending=false,segments=[],current='',timer=null,retry=null,finish=null,startup=null,last=0,attempt=0;
 const key=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
 function words(s){return s.trim().split(/\s+/).filter(Boolean);}
 function equal(a,b){return key(a)===key(b);}
 function tidy(s){
  const a=words(s);
  // Algunos motores móviles repiten el bloque provisional al confirmarlo.
  for(let i=0;i<a.length;){
   let repeated=0;
   for(let n=Math.min(12,Math.floor((a.length-i)/2));n>=1;n--){
    if(a.slice(i,i+n).every((w,j)=>equal(w,a[i+n+j]))){repeated=n;break;}
   }
   if(repeated){a.splice(i+repeated,repeated);if(i)i--; }else i++;
  }
  return a.join(' ');
 }
 function join(parts){
  let a=[];
  for(const part of parts){
   const b=words(tidy(part));let overlap=0;
   for(let n=Math.min(a.length,b.length,12);n>0;n--){
    if(a.slice(-n).every((w,i)=>equal(w,b[i]))){overlap=n;break;}
   }
   a.push(...b.slice(overlap));
  }
  return tidy(a.join(' '));
 }
 const transcript=()=>join([...segments,current].filter(Boolean));
 function clear(){clearTimeout(timer);clearTimeout(retry);clearTimeout(finish);clearTimeout(startup);}
 function ui(on){
  mic.classList.toggle('listening',on);label.textContent=on?'Escuchando…':'Pedilo';
  mic.setAttribute('aria-label',on?'Terminar dictado':'Pedilo, activar pedido por voz');
 }
 function done(message){
  if(!active)return;
  const text=transcript();active=false;ending=false;clear();ui(false);query.value='';
  recognition=null;
  if(text)addRequest(text);else say(message||'No se detectó un pedido. Volvé a tocar Pedilo.');
 }
 function stop(){
  if(!active||ending)return;
  ending=true;clear();
  try{recognition?.stop();}catch{done();return;}
  if(active)finish=setTimeout(()=>done(),900);
 }
 function schedule(){
  clearTimeout(timer);
  if(!active||ending||!transcript())return;
  timer=setTimeout(stop,Math.max(0,silence-(Date.now()-last)));
 }
 function start(){
  if(active){stop();return;}
  if(!Speech){say('Tu navegador no ofrece dictado. Abrí la página en Chrome o Safari actualizado, o usá el micrófono del teclado.');query.focus();return;}
  if(!window.isSecureContext){say('El dictado necesita abrir CarriVoz por HTTPS.');return;}
  active=true;ending=false;segments=[];current='';attempt=0;last=Date.now();query.value='';ui(true);say('Iniciando micrófono…');
  launch();
 }
 function launch(){
  if(!active||ending)return;
  let r;
  try{r=new Speech();}catch{done('No se pudo iniciar el dictado.');return;}
  recognition=r;r.lang='es-AR';r.continuous=true;r.interimResults=true;
  let results=[],hadSpeech=false,failed=false;
  r.onstart=()=>{clearTimeout(startup);if(active&&!ending)say('Te escucho. El pedido se agrega tras dos segundos de silencio.');};
  r.onspeechstart=()=>{if(!active||ending)return;hadSpeech=true;last=Date.now();clearTimeout(timer);};
  r.onspeechend=()=>{if(!active||ending)return;last=Date.now();schedule();};
  r.onresult=e=>{
   if(!active||recognition!==r)return;
   for(let i=e.resultIndex;i<e.results.length;i++)results[i]={text:e.results[i][0].transcript.trim(),final:e.results[i].isFinal};
   results.length=e.results.length;
   const next=results.map(x=>x?.text||'').filter(Boolean).join(' ').trim();
   if(next!==current){current=next;last=Date.now();hadSpeech=true;}
   query.value=transcript();if(!ending)schedule();
  };
  r.onerror=e=>{
   clearTimeout(startup);
   if(!active||ending)return;
   if(e.error==='no-speech')return;
   failed=true;
   const message=e.error==='not-allowed'||e.error==='service-not-allowed'
    ?'El micrófono no está autorizado. Revisá el permiso del sitio o usá el teclado.'
    :e.error==='audio-capture'?'No se encontró un micrófono disponible.'
    :'El dictado se interrumpió. Probá abrir la página directamente en Chrome o Safari.';
   if(transcript()){done();}else done(message);
  };
  r.onend=()=>{
   clearTimeout(startup);
   if(!active||failed||recognition!==r)return;
   if(ending){done();return;}
   if(current){segments.push(current);current='';}
   recognition=null;
   if(transcript()&&Date.now()-last>=silence){done();return;}
   if(!hadSpeech&&++attempt>=3){done('No se detectó voz. Revisá el micrófono y volvé a tocar Pedilo.');return;}
   schedule();
   retry=setTimeout(()=>{if(active&&!ending)launch();},150);
  };
  try{
   r.start();
   startup=setTimeout(()=>{
    if(!active||recognition!==r)return;
    try{r.abort();}catch{}
    done('El micrófono no respondió. Abrí CarriVoz directamente en el navegador y revisá el permiso del sitio.');
   },8000);
  }catch{
   if(transcript())done();
   else done('No se pudo iniciar el micrófono. Abrí la página directamente en el navegador y volvé a intentar.');
  }
 }
 mic.onclick=start;label.onclick=start;
})();
