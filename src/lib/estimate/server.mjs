import {timingSafeEqual} from 'node:crypto';
import {template} from './template.mjs';
import {validate,phone} from '../../../public/kitchen-r2/model.mjs';
import {site,deliver,sendEvent} from './delivery.mjs';

const headers = {'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow, noarchive',
  'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
const json = (status,body={error:'Request unavailable'})=>Response.json(body,{status,headers});
const buckets = new Map();

// Per-instance throttle. Also require a shared edge limit before enabling production.
function limited(req,kind) {
  const key = kind+':'+(req.headers.get('x-nf-client-connection-ip') || 'unknown');
  const now = Date.now();
  if (buckets.size >= 5000) {
    for (const [id,item] of buckets) if (item.until <= now) buckets.delete(id);
    if (buckets.size >= 5000 && !buckets.has(key)) return true;
  }
  if (!buckets.has(key) || buckets.get(key).until <= now) buckets.set(key,{count:0,until:now+60000});
  return ++buckets.get(key).count > (kind === 'zip' ? 40 : 8);
}

function settings(req, env) {
  const url = new URL(req.url);
  if (env.FGI_KITCHEN_MODE === 'preview' && url.origin !== site &&
      env.FGI_PREVIEW_PASSWORD?.length >= 16 &&
      (url.protocol === 'https:' || url.hostname === '127.0.0.1')) {
    const expected = Buffer.from('Basic '+Buffer.from('preview:'+env.FGI_PREVIEW_PASSWORD).toString('base64'));
    const auth = Buffer.from(req.headers.get('authorization') || '');
    if (auth.length !== expected.length || !timingSafeEqual(auth,expected)) {
      return new Response(null,{status:401,headers:{...headers,'WWW-Authenticate':'Basic realm="Kitchen preview"'}});
    }
    return {demo:true,zips:['33133','33301','33432']};
  }
  const zips = (env.FGI_KITCHEN_ZIPS || '').split(',').map(z=>z.trim());
  if (env.FGI_KITCHEN_MODE !== 'live' || url.origin !== site ||
      env.FGI_PRIVACY_VERIFIED !== 'yes' || env.FGI_EDGE_LIMIT_VERIFIED !== 'yes' ||
      !zips.every(z=>/^\d{5}$/.test(z)) || !env.ZOHO_CLIENT_ID || !env.ZOHO_CLIENT_SECRET ||
      !env.ZOHO_REFRESH_TOKEN || !(env.FGI_RECEIPT_KEY?.length >= 32)) return json(404);
  const pixel = /^\d{8,24}$/.test(env.FGI_PIXEL) && env.FGI_CAPI_TOKEN &&
      /^v\d{1,3}\.\d$/.test(env.FGI_GRAPH_VERSION) && req.headers.get('sec-gpc') !== '1' ? env.FGI_PIXEL : '';
  return {demo:false,zips,pixel};
}

export function page(req, env=process.env) {
  const config = settings(req,env);
  if (config instanceof Response) return config;
  const {demo,pixel} = config;
  const html = template.replace('<!--mode-->',demo?'<div id="demo">Private test · Sample details only · No leads or tracking</div>':'')
    .replace('<!--policy-->',demo?'':'<a href="/privacy-policy/">Privacy policy</a>')
    .replace('<body>',pixel?'<body data-pixel="'+pixel+'">':'<body>');
  const meta = pixel?' https://connect.facebook.net https://www.facebook.com':'';
  const csp = "default-src 'none'; style-src 'self'; font-src 'self'; img-src 'self'"+meta+
    "; script-src 'self'"+meta+"; connect-src 'self'"+meta+"; frame-ancestors 'none'; base-uri 'none'; form-action 'none'";
  return new Response(html,{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':csp}});
}

async function input(req) {
  const reader = req.body.getReader();
  const parts = [];
  let size = 0;
  for (;;) {
    const {done,value} = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 8192) {await reader.cancel(); throw Error('Too large');}
    parts.push(value);
  }
  return JSON.parse(Buffer.concat(parts).toString('utf8'));
}

export async function handle(req,kind,env=process.env) {
  const config = settings(req,env);
  if (config instanceof Response) return config;
  if (req.method !== 'POST' || req.headers.get('origin') !== new URL(req.url).origin) return json(403);
  if (req.headers.get('content-type')?.split(';')[0] !== 'application/json') return json(415);
  if (limited(req,kind)) return json(429);
  let v;
  try { v = await input(req); } catch {return json(400);}
  if (typeof v?.zip !== 'string' || !/^\d{5}$/.test(v.zip)) return json(400);
  const covered = config.zips.includes(v.zip);
  if (kind === 'zip') return json(200,{status:covered?'in':'outside'});
  const key = req.headers.get('idempotency-key') || '';
  if (!covered || validate(v)!=='ok' || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(key)) return json(400);
  if (config.demo) {
    if (v.name !== 'Alex Example' || phone(v.phone)!=='+13055550148' || v.measure) return json(400);
    return json(200,{result:'confirmed',lead_id:key,event_id:key,track:false,preview:true});
  }
  if (v.measure && !config.pixel) return json(400);
  let receipt;
  try {receipt=await deliver(v,key,env);} catch {return json(503);}
  if (!receipt) return json(409);
  const {fresh,id} = receipt;
  if (fresh && v.measure) {
    const sent = await sendEvent(v,id,env).catch(()=>false);
    if (!sent) console.warn('Estimate measurement unavailable');
  }
  return json(fresh?201:200,{result:'confirmed',lead_id:id,event_id:id,track:!!(fresh && v.measure)});
}
