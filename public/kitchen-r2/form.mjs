import {version, brief, permission, marketing, choices, validate, phone, attribution} from './model.mjs';
const demo = !!document.getElementById('demo');
const pixel = document.body.dataset.pixel;
const attrib = attribution(new URLSearchParams(location.search));
let verifiedZIP;
let lastEvent;
function timeout(ms) {
  const controller = new AbortController();
  setTimeout(()=>controller.abort(),ms);
  return controller.signal;
}
function uuid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  return Array.from(bytes,(b,i)=>([4,6,8,10].includes(i)?'-':'')+b.toString(16).padStart(2,'0')).join('');
}
function displayPhone(v) {
  const n = phone(v);
  return n ? '('+n.slice(2,5)+') '+n.slice(5,8)+'-'+n.slice(8) : '';
}

// No third-party script until the user has opted in and the form is gone.
function conversion(id) {
  if (!pixel || demo || lastEvent === id || navigator.globalPrivacyControl) return;
  lastEvent = id;
  if (!window.fbq) {
    const fbq = window.fbq = function(...args) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    };
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.push = fbq;
    window._fbq = fbq;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.append(script);
    fbq('set','autoConfig',false,pixel);
    fbq('init',pixel);
    fbq('trackSingle',pixel,'PageView');
  }
  window.fbq('trackSingle',pixel,'Lead',{}, {eventID:id});
}

const $=selector=>document.querySelector(selector), $$=selector=>Array.from(document.querySelectorAll(selector));
const widget=$('#questions'), topBlock=$('.hero');
const topics=['Free estimate','Timing','Project scope','Decision','Your estimate'];
const prompts=['What’s your project ZIP code?','When would you like to get started?','What are you planning for your kitchen?','Who’s helping decide?','Review your kitchen project'];
const product={zip:'ZIP code',timing:'Timing',scope:'Project',role:'Decision'};
let state,step=0,complete=false,editing=false,busy=false,requestId,epoch=0;
const create=(root,tag,txt='',cls='')=>{const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;root.append(n);return n};
const button=(root,text,action,cls='primary')=>{const el=create(root,'button',text,cls);el.type='button';el.addEventListener('click',action);return el};
const info=(msg)=>create(widget,'p',msg,'caption');
function error(msg,field){let box=$('#issue');box.hidden=false;box.textContent=msg;if(field){field.setAttribute('aria-invalid','true');field.focus()}}
function begin(){
 return {service:'kitchen',version,brief,trap:'',source:attrib,phoneConfirmed:false,consent:false,measure:false};
}
function invalidate(){requestId=null;state.consent=false;state.phoneConfirmed=false;state.measure=false}
function move(n,saveHistory=true,focus=true){
 ++epoch;step=n;busy=false;
 if(saveHistory&&location.protocol!=='file:'){try{history.pushState({formStep:n},'')}catch{}}
 topBlock.classList.toggle('busy',n>0);
 $('#resume').textContent=n===0?'Start my free estimate':n===5?'Start another estimate':'Continue my estimate';
 $('#stage').textContent=topics[n]||'Estimate request';
 $('#stepCount').textContent=n===5?'Complete':'Step '+(n+1)+' of 5';
 $$('.meter i').forEach((el,k)=>el.classList.toggle('on',k<=n));
 widget.textContent='';let h=create(widget,'h3',prompts[n]||(demo?'Test complete.':'We received your request.'));h.id='question';h.tabIndex=-1;
 if(n===0)zipStep();if(n>=1&&n<=3)optionStep(n);if(n===4)recap();if(n===5)done();
 const issue=create(widget,'p','','error');issue.hidden=true;issue.id='issue';issue.setAttribute('role','alert');
 if(focus){h.focus({preventScroll:true});if($('#quiz').getBoundingClientRect().top<0||innerWidth<861||$('#quiz').getBoundingClientRect().bottom>innerHeight)$('#quiz').scrollIntoView({block:'start',behavior:'auto'})}
}
function advance(){const n=editing?4:step+1;editing=false;move(n)}
function back(){if(busy)return;const n=editing?4:step-1;editing=false;move(n)}
function zipStep(){
 const row=create(widget,'div','','zipRow'),wrap=create(row,'div','','zipWrap');
 wrap.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></svg>';
 const input=create(wrap,'input');Object.assign(input,{type:'text',id:'zip',inputMode:'numeric',placeholder:'5-digit ZIP',autocomplete:'off',value:state.zip||''});
 input.setAttribute('aria-labelledby','question');input.setAttribute('aria-describedby','issue');
 const check=async()=>{
  if(busy)return;
  const value=input.value.trim();let status=/^\d{5}$/.test(value)?'unknown':'invalid';
  if(status!=='invalid'){
   busy=true; const e=epoch; checkButton.disabled=true; checkButton.textContent='Checking…';
   try{const r=await fetch('/api/estimate/zip',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({zip:value}),cache:'no-store',signal:timeout(6000)});
    status=r.ok?(await r.json()).status:'unknown'
   }catch{status='unknown'}finally{busy=false;checkButton.disabled=false;checkButton.textContent='Check my ZIP'}
   if(epoch!==e||value!==input.value.trim())return;
   if(status!=='in'&&status!=='outside')status='unknown'
  }
  if(status==='invalid')return error('Enter a five-digit US ZIP code.',input);
  if(status==='unknown')return error('ZIP coverage is unavailable. Please try again later.',input);
  if(status==='outside')return error('We don’t currently serve that ZIP. Check the number and try again.',input);
  verifiedZIP=value;
  if(value!==state.zip)invalidate();state.zip=value;advance()
 };
 input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');$('#issue').hidden=true});
 input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();check()}});
 const checkButton=button(row,'Check my ZIP',check);
 if(demo){
  const sample=create(widget,'div','Test ZIPs','sample');
  for(const z of ['33133','33301','33432'])button(sample,z,()=>{input.value=z;check()},'');
 }
 if(editing)button(widget,'Cancel edit',back,'back');
}
function optionStep(n){
 if(n===2)info('We remodel complete kitchens of every size. Repairs and single-item updates are outside this service.').style.marginBottom='15px';
 const field=['','timing','scope','role'][n],panel=create(widget,'div');panel.setAttribute('role','group');panel.setAttribute('aria-labelledby','question');
 for(const [k,label] of Object.entries(choices[field])){
  const opt=button(panel,label,()=>{if(k!==state[field])invalidate();state[field]=k;advance()},'choice'+(k===state[field]?' selected':''));
  opt.setAttribute('aria-pressed',String(k===state[field]))
 }
 button(widget,editing?'Cancel edit':'Back',back,'back')
}
function recap(){
 for(let [k,title] of Object.entries(product)){
  let row=create(widget,'div','','summaryRow'),line=create(row,'span');
  create(line,'small',title);line.append(document.createTextNode(k==='zip'?state.zip:choices[k][state[k]]));
  button(row,'Edit',()=>{if(busy)return;editing=true;move(Object.keys(product).indexOf(k))},'edit').setAttribute('aria-label','Edit '+title)
 }
 if(demo){let tip=create(widget,'div','Private test only.','sample');button(tip,'Use sample details',()=>{nameInput.value='Alex Example';tel.value='(305) 555-0148';updateContact()},'')}
 let grid=create(widget,'div','','contactGrid');
 function field(text,id,placeholder,value){let label=create(grid,'label',text);label.htmlFor=id;
  const input=create(label,'input');Object.assign(input,{type:id==='phone'?'tel':'text',placeholder,id,value:value||'',autocomplete:demo?'off':id==='phone'?'tel':'name',maxLength:id==='phone'?32:100});input.setAttribute('aria-describedby','issue');input.addEventListener('input',updateContact);return input}
 const nameInput=field('Full name','fullName','Your name',state.name),tel=field('Phone number','phone','(305) 555-0148',state.phone);
 let q=create(widget,'label','','check'),confirm=create(q,'input'),text=create(q,'span');
 confirm.type='checkbox';confirm.checked=state.phoneConfirmed;confirm.onchange=()=>state.phoneConfirmed=confirm.checked;
 let p=create(widget,'label','','check'),consent=create(p,'input');consent.type='checkbox';consent.checked=state.consent;
 create(p,'span',permission);
 consent.onchange=()=>state.consent=consent.checked;
 const trap=create(widget,'label','Website','trap');
 trap.setAttribute('aria-hidden','true');
 const website=create(trap,'input');
 Object.assign(website,{name:'website',autocomplete:'off',tabIndex:-1});
 let opt;
 if(pixel && !navigator.globalPrivacyControl) {
  const label=create(widget,'label','','check');
  opt=create(label,'input');
  opt.type='checkbox';
  opt.checked=state.measure;
  opt.onchange=()=>{requestId=null;state.measure=opt.checked};
  create(label,'span',marketing);
 }
 function reflect(){text.textContent=phone(tel.value)?'Confirm my phone number is '+displayPhone(tel.value)+'.':'I confirm my phone number is correct.'}
 function updateContact(){invalidate();if(opt)opt.checked=false;state.name=nameInput.value;state.phone=tel.value;consent.checked=false;confirm.checked=false;reflect();if($('#issue'))$('#issue').hidden=true}
 reflect();tel.onblur=()=>{if(phone(tel.value))tel.value=displayPhone(tel.value)};
 if(demo)info('Use Alex Example and (305) 555-0148. No lead will be sent.');
 else {
  const link=create(info(''),'a','Privacy policy');
  Object.assign(link,{href:'/privacy-policy/',target:'_blank',rel:'noopener noreferrer'});
 }
 const controls=create(widget,'div','','nextRow');
 button(controls,'Back',back,'back');
 const submit=button(controls,'Request my estimate',async()=>{
  if(busy)return;
  if(state.zip!==verifiedZIP)return error('Please check your ZIP again.');
  state.trap=website.value;
  const check=validate(state);
  if(check==='name')return error('Enter your full name.',nameInput);
  if(check==='phone')return error('Enter a ten-digit US phone number.',tel);
  if(check==='confirmation')return error('Please confirm the phone number shown.',confirm);
  if(check==='consent')return error('Please review the estimate contact permission.',consent);
  if(check!=='ok')return error('Check your answers before continuing.');
  
  busy=true;submit.disabled=true;submit.textContent='Checking…';
  if(!requestId)requestId = uuid();
  const fields=Array.from(widget.querySelectorAll('input,button'));
  fields.forEach(el=>el.disabled=true);
  let result;
  try {
    const response=await fetch('/api/estimate',{
      method:'POST',credentials:'same-origin',cache:'no-store',
      headers:{'Content-Type':'application/json','Idempotency-Key':requestId},
      body:JSON.stringify(state),signal:timeout(16000)
    });
    result=await response.json();
    if(!response.ok || result.result!=='confirmed' || !result.lead_id || !result.event_id)throw Error();
  } catch {
    busy=false;
    fields.forEach(el=>el.disabled=false);
    submit.textContent='Retry my request';
    return error(demo?'Please use only the sample name and phone number.':'We couldn’t confirm receipt. Retry or call (786) 238-1213.');
  }
  const measure=state.measure;
  state=begin();complete=true;editing=false;move(5);
  if(measure && result.track)conversion(result.event_id);
 });
}
function done(){
 create(widget,'p',demo?'Test finished. No lead was sent.':'We’ll call to discuss your kitchen and arrange a free estimate. No appointment has been booked.','success');
 button(widget,'Start over',restart);
}
function restart(){if(lastEvent){location.replace(location.pathname);return}verifiedZIP=null;state=begin();requestId=null;editing=false;complete=false;move(0)}
addEventListener('popstate',e=>{if(busy)return;if(complete){restart();return}let n=e.state?.formStep??0;editing=false;
 if(!Number.isInteger(n)||n<0||n>0&&!state.zip||n>1&&!state.timing||n>2&&!state.scope||n>3&&!state.role||n>4)n=0;move(n,false)});
$('#resume').onclick=()=>{if(complete)restart();else{$('#quiz').scrollIntoView({block:'start'});$('#question').focus({preventScroll:true})}};
$$('[data-mode]').forEach(el=>el.onclick=()=>{
 let n=Number(el.dataset.mode);
 $$('.drawing img').forEach((svg,i)=>svg.setAttribute('aria-hidden',String(n!==i)));
 $$('[data-mode]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 $('#layoutDesc').textContent=['An island creates a prep station with seating.','A peninsula connects the worktop to the side wall.','Parallel counters keep prep and cooking within reach.'][n]
});
$('#compare').onclick=()=>{
 let changed=$('#plan2').classList.toggle('moved');$('#compare').setAttribute('aria-pressed',String(changed));
 $('#compare').textContent=changed?'Show original layout':'Try the new layout';
 $('#planState').textContent=changed?'Both drawers open freely.':'The drawers overlap.';
 $('#plan2').setAttribute('aria-label',$('#planState').textContent)
};
state=begin();move(0,false,false);

