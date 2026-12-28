import {createHash, createHmac} from 'node:crypto';
import {choices, version, permission, marketing, phone} from '../../../public/kitchen-r2/model.mjs';

export const site = 'https://www.floridagreenimprovements.com';
export const path = '/kitchen-remodeling-estimate';
const leads = 'https://www.zohoapis.com/crm/v8/Leads';
let cached;

async function request(url, init) {
  const response = await fetch(url, {
    ...init, cache:'no-store', redirect:'error', signal:AbortSignal.timeout(3500)
  });
  if (!response.ok && response.status !== 400) throw Error('Unavailable');
  return response.json();
}

async function token(env) {
  if (cached?.expires > Date.now()) return cached.value;
  const response = await request('https://accounts.zoho.com/oauth/v2/token', {
    method:'POST',
    body:new URLSearchParams({
      grant_type:'refresh_token', client_id:env.ZOHO_CLIENT_ID,
      client_secret:env.ZOHO_CLIENT_SECRET, refresh_token:env.ZOHO_REFRESH_TOKEN
    })
  });
  if (!response.access_token || response.api_domain !== 'https://www.zohoapis.com') throw Error('OAuth');
  cached = {value:response.access_token, expires:Date.now()+1000*(Number(response.expires_in)-90)};
  return cached.value;
}

export function record(v, id, now) {
  const full = v.name.trim().normalize('NFC').replace(/ +/g,' ');
  const words = full.split(' ');
  const last = words.pop();
  const source = Object.entries(v.source).sort().map(([k,value])=>k+'='+value);
  return {
    First_Name:words.join(' ').slice(0,40), Last_Name:last.slice(0,80),
    Phone:phone(v.phone), Zip_Code:v.zip,
    ...(v.source.utm_source ? {Lead_Source:'Facebook & instagram'} : {}),
    Campaign_Name:v.brief, Job_Type_Pick:['Kitchen'], Lead_Status:'New Lead',
    Contact_Consent:true, Consent_Source:site+path+' '+version,
    Consent_Time:now.toISOString().replace(/\.\d+Z$/,'+00:00'),
    Description:[
      'Estimate reference '+id, full, 'Full kitchen remodel',
      choices.timing[v.timing], choices.scope[v.scope], choices.role[v.role],
      'Number self-confirmed. '+permission, site+'/privacy-policy/',
      'Ad measurement: '+(v.measure ? marketing : 'declined'), ...source
    ].join('\n')
  };
}

// Insert only. A unique Phone conflict is not permission to modify an existing lead.
// A retry after a lost response must match our original reference on the CRM row.
export async function deliver(v, key, env) {
  const fingerprint = [key,v.name,phone(v.phone),v.zip,v.scope,v.timing,v.role,v.measure,Object.entries(v.source).sort()];
  const id = createHmac('sha256',env.FGI_RECEIPT_KEY).update(JSON.stringify(fingerprint)).digest('hex');
  const headers = {Authorization:'Zoho-oauthtoken '+await token(env),'Content-Type':'application/json'};
  const response = await request(leads,{
    method:'POST', headers, body:JSON.stringify({data:[record(v,id,new Date())],trigger:[]})
  });
  const row = response.data?.[0];
  if (row?.code === 'SUCCESS' && row.status === 'success' && row.details?.id) return {id,fresh:true};
  if (row?.code === 'DUPLICATE_DATA' && /^\d{10,25}$/.test(row.details?.id)) {
    const existing = await request(leads+'/'+row.details.id+'?fields=Description',{headers});
    if (existing.data?.[0]?.Description?.split(/\r?\n/)[0] === 'Estimate reference '+id) {
      return {id,fresh:false};
    }
    return null;
  }
  throw Error('No durable receipt');
}

export async function sendEvent(v, id, env) {
  const url = 'https://graph.facebook.com/'+env.FGI_GRAPH_VERSION+'/'+env.FGI_PIXEL+'/events';
  const event = {
    event_name:'Lead', event_id:id, event_time:Math.floor(Date.now()/1000),
    action_source:'website', event_source_url:site+path,
    user_data:{ph:[createHash('sha256').update(phone(v.phone).slice(1)).digest('hex')]}
  };
  const response = await request(url,{
    method:'POST', headers:{Authorization:'Bearer '+env.FGI_CAPI_TOKEN,'Content-Type':'application/json'},
    body:JSON.stringify({data:[event]})
  });
  return response.events_received === 1;
}
