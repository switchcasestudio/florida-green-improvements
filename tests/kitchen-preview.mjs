// Loopback only. Production variables are ignored.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {page, handle} from '../src/lib/estimate/server.mjs';
import {path} from '../src/lib/estimate/delivery.mjs';

const env={FGI_KITCHEN_MODE:'preview',FGI_PREVIEW_PASSWORD:randomUUID()};
const auth='Basic '+Buffer.from('preview:'+env.FGI_PREVIEW_PASSWORD).toString('base64');
const types={css:'text/css',mjs:'text/javascript',woff:'font/woff',png:'image/png',svg:'image/svg+xml'};
const origin='http://127.0.0.1:4179';
createServer(async(req,res)=>{
  try {
    const url=new URL(req.url,origin);
    if (url.origin!==origin || req.headers.host!=='127.0.0.1:4179') throw Error();
    const file=url.pathname;
    if (/^\/kitchen-r2\/[a-z-]+\.(css|mjs|woff|png|svg)$/.test(file)) {
      const data=await readFile(new URL('../public'+file, import.meta.url));
      res.writeHead(200,{'Content-Type':types[file.split('.').pop()]});
      res.end(data);
      return;
    }
    const request=new Request(url,{
      method:req.method,headers:{...req.headers,authorization:auth},
      ...(req.method==='POST'?{body:req,duplex:'half'}:{})
    });
    let response;
    if (file===path || file===path+'/') response=page(request,env);
    else if (file==='/api/estimate' || file==='/api/estimate/zip') {
      response=await handle(request,file.endsWith('/zip')?'zip':'lead',env);
    } else throw Error();
    res.writeHead(response.status,Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch {res.writeHead(404);res.end();}
}).listen(4179,'127.0.0.1',()=>console.log(origin+path));
