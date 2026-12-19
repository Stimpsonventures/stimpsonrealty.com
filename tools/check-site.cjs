// Run with node tools/check-site.cjs from the repository root. No writes or web requests.
const fs = require('node:fs');
const verify = (ok, msg) => { if (!ok) throw Error(msg); };
const read = path => fs.readFileSync(path, 'utf8');
const origin = 'https://stimpsonrealty.com';
// Build an allowlisted sitemap. Never infer public routes from private files.
const routes = 'index buy sell homes financing resources reviews about contact guide privacy'.split(' ');
const paths = routes.map(page => page==='index' ? '/' : '/'+page);
const xml = ['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths.map(path=>'<url><loc>'+origin+path+'</loc></url>'),'</urlset>'].join('\n')+'\n';
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
verify(urls.length === routes.length && new Set(urls).size === 11,'Unexpected sitemap entries');
const titles = new Set(), descriptions = new Set();
for (const url of urls) {
  verify(url.startsWith(origin+'/') && !url.endsWith('.html'), 'Unexpected sitemap URL '+url);
  const html = read('site/'+(url.slice(origin.length+1)||'index')+'.html');
  for(const link of html.matchAll(/<a\b[^>]*?\shref=["']([^"']+)["']/gi)){
    const target=link[1].split(/[?#]/)[0];
    if(!target || target.startsWith('//') || /^[a-z]+:/i.test(target) && !target.startsWith(origin+'/')) continue;
    const path='/'+target.replace(/^https:\/\/stimpsonrealty\.com\//,'').replace(/^\//,'').replace(/\.html$/,'').replace(/^index$/,'');
    verify(paths.includes(path),'Unexpected internal page '+target+' on '+url);
  }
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
verify(Object.keys(output).length===routes.length+1,'Unexpected page count');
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
for(const [href,kind] of [['https://search.stimpsonrealty.com/idx/results/listings?city=PRIVATE','listing_search'],['mailto:stimpsonventures@gmail.com','email_click']]){
  const page=visit('resources');
  page.handlers.click({target:{closest:selector=>selector==='a[href]'?{href}:null}});
  verify(page.events.at(-1)[1]===kind&&!JSON.stringify(page.events).includes('PRIVATE'),'Outbound tracking '+kind);
}
for(const page of [visit('guide','',true),visit('guide-thank-you','?token=PRIVATE'),visit('guide','',false,'preview.invalid'),visit('sell','?address=PRIVATE')])
  verify(!page.events.length,'Tracking exclusion failed');
if(process.argv.includes('--generate')) fs.writeFileSync('site/sitemap.xml',xml);
else verify(read('site/sitemap.xml').trim()===xml.trim(),'Sitemap out of date');
console.log('Passed sitemap, metadata, build, lead event and privacy checks.');

// Exercise both contexts without publishing or writing to disk.
const generateGuides=new Function('require','process',read('tools/preview-cities.cjs'));
for(const CONTEXT of ['production','deploy-preview']){
  const files={'site/sitemap.xml':xml};
  const mock={readFileSync:path=>files[path]??read(path),writeFileSync:(path,value)=>{files[path]=value;},existsSync:path=>Object.hasOwn(files,path)};
  const modules=name=>{verify(name==='node:fs','Unexpected guide dependency');return mock;};
  generateGuides(modules,{env:{CONTEXT}});
  const guides=Object.keys(files).filter(path=>path.endsWith('.html')&&path!=='site/resources.html');
  verify(guides.length===39,'Guide count');
  const allowed=new Set([...paths,...guides.map(path=>path.slice(4,-5))]);
  const names=new Set(titles),summaries=new Set(descriptions);
  build(modules);
  for(const path of guides){
    const route=path.slice(4,-5), html=files[path], url=origin+route;
    const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    verify(schema.url===url&&html.includes('rel="canonical" href="'+url+'"'),'Guide canonical '+path);
    verify(schema.name&&schema.description&&!names.has(schema.name)&&!summaries.has(schema.description),'Guide metadata '+path);
    names.add(schema.name);summaries.add(schema.description);
    verify(html.split('id="sr-ga4"').length===2&&html.match(/<h1[ >]/g)?.length===1,'Guide markup '+path);
    verify(html.includes('noindex')===(CONTEXT==='deploy-preview'),'Robots '+path);
    verify(files['site/sitemap.xml'].includes('<loc>'+url+'</loc>')===(CONTEXT==='production'),'Sitemap '+path);
    verify(files['site/resources.html'].includes('href="'+route+'"'),'Orphan '+path);
    for(const m of html.matchAll(/<a\b[^>]*href="(\/[^"?#]*)/g))verify(allowed.has(m[1].replace(/\.html$/,'').replace(/^\/index$/,'/')),'Invalid link '+m[1]);
  }
}
console.log('Validated 39 guides in production and preview builds.');
