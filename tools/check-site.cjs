// Run with node tools/check-site.cjs from the repository root. No writes or web requests.
const fs = require('node:fs');
const verify = (ok, msg) => { if (!ok) throw Error(msg); };
const read = path => fs.readFileSync(path, 'utf8');
const origin = 'https://stimpsonrealty.com';
const urls = [...read('site/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
verify(urls.length === 11 && new Set(urls).size === 11,'Unexpected sitemap entries');
const titles = new Set(), descriptions = new Set();
for (const url of urls) {
  verify(url.startsWith(origin+'/') && !url.endsWith('.html'), 'Unexpected sitemap URL '+url);
  const html = read('site/'+(url.slice(origin.length+1)||'index')+'.html');
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
  const desc = html.match(/<meta[^>]*name="description"[^>]*>/i)?.[0].match(/content="([^"]+)"/)?.[1];
  verify(title && !titles.has(title) && desc && !descriptions.has(desc),'Missing or duplicate metadata '+url);
  titles.add(title);
  descriptions.add(desc);
  verify(html.match(/<link[^>]*rel="canonical"[^>]*>/i)?.[0].includes('href="'+url+'"'),'Canonical '+url);
  verify(!/<meta[^>]*noindex/i.test(html) && (html.match(/<h1[ >]/gi)||[]).length===1,'Indexability or h1 '+url);
  for (const schema of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(schema[1]);
}
const output = {};
const memory = {readFileSync:p=>output[p]||read(p),writeFileSync:(p,h)=>{output[p]=h;}};
const build = new Function('require',read('tools/add-analytics.cjs'));
for(let i=0;i<2;i++) build(name=>{verify(name==='node:fs','Unexpected dependency');return memory;});
verify(Object.keys(output).length===12,'Unexpected page count');
for(const [path,html] of Object.entries(output)) verify(html.split('id="sr-ga4"').length===2,'Tag count '+path);
const tag=output['site/index.html'].split('<script id="sr-ga4">')[1].split('</script>')[0];
const execute=new Function('document','window','location','sessionStorage','navigator','HTMLFormElement','URL',tag);
class Form {
  constructor(name){this.name=name;this.action=origin+'/submission-received.html';this.method='post';}
  querySelector(){return null;}
}
let value;
const storage={setItem:(k,v)=>{value=v;},getItem:()=>value,removeItem:()=>{value=null;}};
function visit(path, search='', privateMode=false, hostname='stimpsonrealty.com'){
  const handlers={}, win={}; win.top=win;
  const doc={referrer:origin+'/sell?address=PRIVATE',addEventListener:(n,fn)=>{handlers[n]=fn;},
    createElement:()=>({}),head:{appendChild(){}}};
  execute(doc,win,{hostname,origin,pathname:'/'+path,search}, storage,{globalPrivacyControl:privateMode},Form,URL);
  return {handlers, events:win.dataLayer||[]};
}
for(const [name,kind,path] of [['contact-inquiry','contact','contact'],['seller-valuation','valuation','sell'],['market-updates','market_updates','resources']]){
  verify(output['site/'+path+'.html'].includes('name="'+name+'"'),'Form name '+name);
  const page=visit(path,path==='sell'?'?address=PRIVATE':'');
  page.handlers.submit({target:new Form(name)});
  const success=visit('submission-received');
  const event=success.events.at(-1);
  verify(event[1]===(path==='resources'?'sign_up':'generate_lead') && event[2].form_type===kind,'Wrong event '+kind);
  verify(!JSON.stringify([page.events,success.events]).includes('PRIVATE'),'Address leak');
  verify(!visit('submission-received').events.length,'Duplicate conversion');
}
const guide=visit('guide');
guide.handlers['sr-guide-saved']();
verify(guide.events.at(-1)[2].form_type==='buyer_guide','Guide conversion');
guide.handlers.click({target:{closest:()=>({href:'tel:+17047753208'})}});
verify(guide.events.at(-1)[1]==='phone_click','Agent phone click');
for(const page of [visit('guide','',true),visit('guide-thank-you','?token=PRIVATE'),visit('guide','',false,'preview.invalid'),visit('sell','?address=PRIVATE')])
  verify(!page.events.length,'Tracking exclusion failed');
console.log('Passed sitemap, metadata, build, lead event and privacy checks.');
