import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {page,handle} from '../src/lib/estimate/server.mjs';
import {site,path} from '../src/lib/estimate/delivery.mjs';
import {version,brief,attribution,validate} from '../public/kitchen-r2/model.mjs';

const lead = {name:'Alex Example',phone:'(305) 555-0148',service:'kitchen',version,brief,
  timing:'quarter',scope:'same',role:'self',zip:'33133',trap:'',phoneConfirmed:true,consent:true,
  measure:false,source:{utm_source:'ig',creative_key:'V02',lp_version:version}};
const key = randomUUID();
const env = {FGI_KITCHEN_MODE:'live',FGI_PRIVACY_VERIFIED:'yes',FGI_EDGE_LIMIT_VERIFIED:'yes',
  FGI_KITCHEN_ZIPS:'33133,33301',FGI_RECEIPT_KEY:randomUUID(),ZOHO_CLIENT_ID:'mock',
  ZOHO_CLIENT_SECRET:'mock',ZOHO_REFRESH_TOKEN:'mock',FGI_PIXEL:'123456789',
  FGI_GRAPH_VERSION:'v00.0',FGI_CAPI_TOKEN:'mock'};
function post(data,kind='lead',headers={},config=env) {
  const req=new Request(site+'/api/estimate',{method:'POST',body:JSON.stringify(data),
    headers:{'Idempotency-Key':key,'content-type':'application/json',origin:site,
      'x-nf-client-connection-ip':randomUUID(),...headers}});
  return handle(req,kind,config);
}
test('no configuration or incorrect host cannot open the live flow',async()=>{
  const req = new Request(site+path);
  assert.equal(page(req,{}).status,404);
  assert.equal(page(new Request('https://example.com'+path),env).status,404);
  for(const field of ['FGI_PRIVACY_VERIFIED','FGI_EDGE_LIMIT_VERIFIED','FGI_KITCHEN_ZIPS','ZOHO_REFRESH_TOKEN']) {
    assert.equal(page(req,{...env,[field]:''}).status,404);
  }
  const html = await page(req,env).text();
  assert.ok(html.includes('/privacy-policy/') && !html.includes('mock'));
  const preview = {FGI_KITCHEN_MODE:'preview',FGI_PREVIEW_PASSWORD:randomUUID()};
  assert.equal(page(req,preview).status,404);
  assert.equal(page(new Request('https://example.com'+path),preview).status,401);
});
test('ZIP, consent, source, size, origin and rate checks',async()=>{
  assert.equal(validate(lead),'ok');
  for (const patch of [{name:' '},{phone:'999'},{scope:'repair'},{trap:'bot'},{consent:false},
    {phoneConfirmed:false},{role:'other'},{zip:'90210'},{source:{extra:'x'}},{timing:'never'}]) {
    assert.equal((await post({...lead,...patch})).status,400);
  }
  assert.deepEqual(attribution(new URLSearchParams('utm_source=ig&utm_source=fb&creative_key=V02&name=x')),{creative_key:'V02'});
  assert.equal((await post(lead,'lead',{origin:'https://example.com'})).status,403);
  assert.equal((await post(lead,'lead',{'idempotency-key':'no'})).status,400);
  assert.equal((await post({value:'X'.repeat(9000)})).status,400);
  for (const [zip,status] of [['33133','in'],['90210','outside']]) {
    assert.equal((await (await post({zip},'zip')).json()).status,status);
  }
  for(let i=0;i<41;i++) {
    const result=await post({zip:'33133'},'zip',{'x-nf-client-connection-ip':'test'});
    assert.equal(result.status,i<40?200:429);
  }
});
test('Zoho receipt, duplicate phone, lost response, opt-in and CAPI isolation',async t=>{
  let mode='ok',saved,events=0,payload;
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    if(url.includes('accounts.zoho.com'))return Response.json({api_domain:'https://www.zohoapis.com',access_token:'mock'});
    if(url.includes('graph.facebook.com')){
      events++;
      payload=JSON.parse(init.body).data[0];
      return Response.json({events_received:1});
    }
    if(init.method==='POST') {
      if(mode==='down')throw Error();
      if(mode==='ok'){
        const body=JSON.parse(init.body);
        assert.deepEqual(body.trigger,[]);
        saved=body.data[0];
        return Response.json({data:[{status:'success',code:'SUCCESS',details:{id:'123456789012345'}}]});
      }
      return Response.json({data:[{code:'DUPLICATE_DATA',details:{id:'123456789012345'}}]},{status:400});
    }
    return Response.json({data:[saved]});
  });
  const first=await post(lead);
  assert.equal(first.status,201);
  assert.equal(saved.Phone,'+13055550148');
  assert.equal(saved.Contact_Consent,true);
  assert.equal(saved.Lead_Source,'Facebook & instagram');
  assert.deepEqual(saved.Job_Type_Pick,['Kitchen']);
  assert.equal(events,0);
  mode='duplicate';
  assert.equal((await (await post(lead)).json()).lead_id,(await first.json()).lead_id);
  assert.equal((await post({...lead,name:'Other Example'})).status,409);
  mode='down';
  assert.equal((await post({...lead,measure:true})).status,503);
  assert.equal(events,0);
  mode='ok';
  const accepted=await (await post({...lead,measure:true})).json();
  assert.equal(events,1);
  assert.equal(payload.event_id,accepted.event_id);
  assert.equal(payload.user_data.ph[0].length,64);
  assert.ok(!JSON.stringify(payload).includes('3055550148'));
  mode='duplicate';
  assert.equal((await (await post({...lead,measure:true})).json()).track,false);
  assert.equal(events,1);
});
