import crypto from 'node:crypto';
import { open } from 'node:fs/promises';
import { Readable } from 'node:stream';
import tokens from './_guide-token.js';
const hmac=(key,msg)=>crypto.createHmac('sha256',key).update(msg).digest();
const hash=msg=>crypto.createHash('sha256').update(msg).digest('hex');
const encode=s=>encodeURIComponent(s).replace(/[!'()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());
function signedUrl(){
  const account=process.env.R2_ACCOUNT_ID,bucket=process.env.R2_BUCKET,id=process.env.R2_ACCESS_KEY_ID,secret=process.env.R2_SECRET_ACCESS_KEY;
  const key=process.env.R2_OBJECT_KEY||'Stimpson_Realty_Buyer_Guide.pdf';
  if(!account||!bucket||!id||!secret)throw Error('Private guide storage not configured');
  const host=account+'.r2.cloudflarestorage.com',region='auto',service='s3';
  const now=new Date(),date=now.toISOString().replace(/[-:]|\.\d{3}/g,'').slice(0,15)+'Z',day=date.slice(0,8);
  const scope=day+'/'+region+'/'+service+'/aws4_request';
  const path='/'+[bucket,...key.split('/')].map(encode).join('/');
  const params=new URLSearchParams({'X-Amz-Algorithm':'AWS4-HMAC-SHA256','X-Amz-Credential':id+'/'+scope,'X-Amz-Date':date,'X-Amz-Expires':'600','X-Amz-SignedHeaders':'host'});
  const query=[...params.entries()].sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>encode(k)+'='+encode(v)).join('&');
  const request=['GET',path,query,'host:'+host+'\n','host','UNSIGNED-PAYLOAD'].join('\n');
  const string=['AWS4-HMAC-SHA256',date,scope,hash(request)].join('\n');
  const keySig=hmac(hmac(hmac(hmac('AWS4'+secret,day),region),service),'aws4_request');
  return 'https://'+host+path+'?'+query+'&X-Amz-Signature='+crypto.createHmac('sha256',keySig).update(string).digest('hex');
}
export default async function download(request) {
  const headers = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' };
  if (request.method !== 'GET') return new Response('Method not allowed', { status: 405, headers });
  if (!tokens.verify(new URL(request.url).searchParams.get('token'))) {
    return new Response('This guide link is invalid or expired. Please register again.', { status: 403, headers });
  }
  if (process.env.R2_ACCOUNT_ID && process.env.R2_BUCKET && process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY) {
    return new Response(null, { status: 302, headers: { ...headers, Location: signedUrl() } });
  }
  try {
    const pdf = await open('private/Stimpson_Realty_Buyer_Guide.pdf');
    return new Response(Readable.toWeb(pdf.createReadStream()), {
      headers: { ...headers, 'Content-Type': 'application/pdf', 'Content-Disposition': 'attachment; filename="Stimpson_Realty_Buyer_Guide.pdf"' }
    });
  } catch {
    return new Response('Guide temporarily unavailable. Please contact Stimpson Realty.', { status: 503, headers });
  }
}
