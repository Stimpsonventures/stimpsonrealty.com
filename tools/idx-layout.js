// Round 10 presentation. Keep IDX's form, validation, gallery, favorites and history.
(() => {
  const root=document.querySelector('.idx-shell #IDX-main');
  if(!root || root.dataset.layout) return;
  const q=(s,p=root)=>p.querySelector(s), all=(s,p=root)=>Array.from(p.querySelectorAll(s));
  const el=(tag,cls,text)=>{
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(text!=null)n.textContent=text;
    return n;
  };
  const button=(cls,text,fn)=>{const n=el('button',cls,text);n.type='button';n.onclick=fn;return n};
  const link=(cls,text,url)=>{const n=el('a',cls,text);n.href=url;return n};
  const text=s=>q(s)?.textContent.trim()||'';
  const shell=root.closest('.idx-shell');
  const bar=q('.sr-search-bar',shell);
  const params=new URLSearchParams(location.search);
  const heading=(k,title)=>{const h=el('div','r-title');h.append(el('div','eyebrow',k),el('h2','',title));return h};
  function setup(){
    root.dataset.layout='round10';
    shell.classList.add('r-stage');
    if(bar){
      for(const [i,a] of [...bar.children].entries()){
        if(i===0||i===3){const full=el('span','r-full',a.textContent);a.replaceChildren(full,el('span','r-short',i?'Map':'Advanced'))}
      }
    }
    if(root.matches('.IDX-page-advanced,.IDX-page-address,.IDX-page-listingid')) search();
    if(root.matches('.IDX-category-results')) results();
    if(root.matches('.IDX-category-details')) detail();
    if(root.matches('.IDX-page-mapsearch')) mapPage();
    if(root.matches('.IDX-category-user')) account();
  }
  function search(){
    const form=q('#IDX-searchForm'),core=q('#IDX-coreSearchFields'),submit=q('#IDX-formSubmit');
    if(!form||!submit)return;
    const advanced=root.matches('.IDX-page-advanced'),address=root.matches('.IDX-page-address');
    form.classList.add('r-form');
    if (advanced && window.parent !== window && location.hash === '#home-search') {
      form.target = '_top';
      // Keep IDX's live MLS controls and validation, without nesting the site chrome.
      for (let node = form.parentElement; node; node = node.parentElement) {
        node.classList.add('home-search-frame');
      }
      const style = el('style', '', `
        html.home-search-frame body.home-search-frame,
        html.home-search-frame body .home-search-frame {
          display:block!important; margin:0!important; padding:0!important;
          width:100%!important; height:auto!important; min-height:0!important;
        }
        .home-search-frame > :not(.home-search-frame,head,#IDX-searchForm,.select2-container) {display:none!important}
        .home-search-frame #IDX-main #IDX-searchForm {margin:0 auto!important;box-shadow:none!important}
        .home-search-frame #IDX-searchForm .sr-heading {display:none!important}
      `);
      document.head.append(style);
      new ResizeObserver(() => {
        parent.postMessage({searchHeight: Math.ceil(form.getBoundingClientRect().height)}, 'https://stimpsonrealty.com');
      }).observe(form);
    }
    const title=q('.sr-heading',form);
    if(title&&!advanced)q('p',title).textContent=address?'Looking for a property you already know? Start with its street address.':'Enter one or more MLS listing numbers.';
    const note=q('.sr-search-note');
    if(note){
      note.append(el('div','r-symbol',address?'⌂':'#'));
      if(!address)q('p',note).textContent='Paste the number from a yard sign, listing flyer, or property link to pull up the matching property.';
    }
    if(!params.has('edit'))submit.textContent=advanced?'Show Properties  →':address?'Search Address  →':'Find Listing  →';
    const label=(s,t)=>{const n=q(s);if(n)n.textContent=t};
    label('label[for="IDX-ccz-select"]',address?'City, County or ZIP':'Location');
    if(address&&q('#IDX-address'))q('#IDX-address').placeholder='Street number and name';
    if(root.matches('.IDX-page-listingid')){
      label('label[for="IDX-listingID"]','MLS Listing ID');
      label('#IDX-addListingID','+ Add Another Number');
      label('#IDX-listingID-group .IDX-help-block','Search up to 25 IDs. Separate numbers with commas or add them one at a time.');
    }
    if(!advanced||!core)return;
    const lower=q('#IDX-advancedSearchFields'),toggle=q('.sr-more'),lo=q('#IDX-minPrice-group'),hi=q('#IDX-maxPrice-group');
    if(!lower||!toggle||!lo||!hi)return;
    const price=el('div','r-price');
    lo.before(price);price.append(el('span','r-label','Price Range'),lo,hi);
    label('label[for="IDX-sqft"]','Square Footage');
    label('label[for="IDX-bd"]','Bedrooms');label('label[for="IDX-tb"]','Bathrooms');
    label('label[for="IDX-pt"]','Property Type');
    const more=el('div','r-more'),grid=el('div','r-grid');
    more.id='r-more';more.append(el('div','r-caption','Additional MLS search criteria'),grid);
    lower.before(more);
    for(const id of ['acres','propSubType','propStatus','reduced','add','searchRefinement','per','srt']){
      const group=q('#IDX-'+id+'-group');if(group)grid.append(group);
    }
    const extra=q('.sr-residential');if(extra)grid.append(extra);
    grid.append(lower);
    toggle.setAttribute('aria-controls',more.id);
    const sync=()=>{
      const open=toggle.getAttribute('aria-expanded')==='true';
      more.hidden=!open;
      toggle.replaceChildren(el('span','r-plus',open?'−':'+'),document.createTextNode('Advanced Settings'),el('span','r-chevron'));
    };
    new MutationObserver(sync).observe(toggle,{attributes:true,attributeFilter:['aria-expanded']});sync();
    form.addEventListener('invalid',e=>{if(more.hidden&&more.contains(e.target))toggle.click()},true);
    const order=['acres-group','propSubType-group','propStatus-group','reduced-group','add-group','advanced_subdivision','advanced_elementarySchool','advanced_middleSchool','advanced_highSchool','advanced_abvGradeSqft','advanced_style','advanced_interiorFeatures','advanced_exteriorFeatures'];
    function arrange(){
      for(const [i,id] of order.entries()){const n=q('#IDX-'+id);if(n)n.style.order=i}
      for(const [i,n] of [...extra?.children||[]].entries())n.style.order=13+i;
    }
    arrange();new MutationObserver(arrange).observe(lower,{childList:true,subtree:true});
    // Select2 owns dynamic price suggestions. Clear the example limits only on a new search.
    if(!location.search && performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
      for(const id of ['lp','hp']){
        const input=q('#IDX-'+id);
        if(!input||!['200000','800000'].includes(input.value))continue;
        input.value='';if(window.idx?.fn?.select2)window.idx(input).trigger('change');else input.dispatchEvent(new Event('change',{bubbles:true}));
      }
    }
    const hints={ccz:'City, county or ZIP',lp:'Min',hp:'Max',sqft:'Any size'};
    function placeholders(){
      for(const [id,hint] of Object.entries(hints)){
        const parent=q(id==='ccz'?'#IDX-ccz-group':'#IDX-'+id)?.parentElement;
        if(!parent)continue;
        const empty=q('.select2-selection__placeholder',parent);
        if(empty&&empty.textContent!==hint)empty.textContent=hint;
        const input=q('.select2-search__field',parent);
        if(input&&input.placeholder&&input.placeholder!==hint)input.placeholder=hint;
      }
    }
    placeholders();new MutationObserver(placeholders).observe(core,{childList:true,subtree:true});
    core.classList.add('r-core');
  }
  const clean=k=>k.replace(/\[\d*\]$/,'');
  function navigate(next){
    for(const k of ['start','stp','page','offset'])next.delete(k);
    const url=new URL(location.href);url.search=next;url.hash='';location.assign(url);
  }
  function results(){
    const host=q('.idx-results'),content=q('#idx-results-content'),list=q('.idx-results__listings');
    if(!host||!content||!list)return;
    host.classList.add('r-results');
    const top=el('div','r-results-head'),actions=el('div','r-actions');
    top.append(heading('Property search','Search Results'),actions);
    const panel=el('aside','r-side'),chips=el('div','r-chips'),map=q('#IDX-map',content);
    panel.id='r-filters';panel.append(el('h3','','Refine Search'));
    const filters=button('r-outline r-mobile','☷ Filters',()=>{
      const open=panel.classList.toggle('r-open');filters.setAttribute('aria-expanded',String(open));
      if(open&&host.classList.contains('r-map'))switchMap(false);
    });
    filters.setAttribute('aria-expanded','false');filters.setAttribute('aria-controls',panel.id);actions.append(filters);
    const mapBtn=button('r-outline','⌖ Map View',()=>switchMap(!host.classList.contains('r-map')));
    function switchMap(show){
      host.classList.toggle('r-map',show);
      mapBtn.textContent=show?'☷ List View':'⌖ Map View';mapBtn.setAttribute('aria-pressed',String(show));
      if(show)requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));
    }
    if(map)actions.append(mapBtn);
    host.prepend(top);content.before(chips);content.prepend(panel);
    for(const node of all('.IDX-topAction,.IDX-top-action__group--no-refinement',host)){
      if(node.parentElement===host)actions.append(node);
    }
    const more=link('r-edit','All search options →',q('.IDX-modifySearch')?.href||'/idx/search/advanced');
    panel.append(more);
    const count=q('.idx-results__total'),toolbar=el('div','r-toolbar');
    if(count)toolbar.append(count);list.prepend(toolbar);
    if(params.has('srMap'))switchMap(true);
    // Use the current public MLS option lists. Never submit scraped hidden fields or a second lead form.
    const source=new URL('/idx/search/advanced',location.origin);
    if(location.hostname==='127.0.0.1')source.pathname='/rehearsal/advanced.html';
    fetch(source,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('Search unavailable');return r.text()})
      .then(body=>{
        const doc=new DOMParser().parseFromString(body,'text/html');
        if(!q('#IDX-pt',doc))return;
        buildFilters(doc,panel,chips,toolbar,more);
      }).catch(()=>{more.textContent='Modify this search →'});
  }
  function buildFilters(doc,panel,chips,toolbar,more){
    const form=el('form','r-refine'),extra=el('div','r-extra'),bindings=[];
    const values=k=>[...params].filter(([name])=>clean(name)===k).map(([,v])=>v);
    const remove=(p,k)=>{for(const name of [...p.keys()])if(clean(name)===k)p.delete(name)};
    const options=id=>Array.from(q('#IDX-'+id,doc)?.options||[]).filter(o=>o.value).map(o=>[o.value,o.textContent.trim()]);
    const names={},labels=new Map();
    const locations=Array.from(q('#IDX-ccz-select',doc)?.options||[]).map(o=>{
      const kind=o.dataset.type||o.parentElement.dataset.type;
      return [kind+':'+o.value,o.textContent.trim()+(kind==='county'?' County':'')];
    });
    const locKeys=['city','county','zipcode'];
    const choices=(title,items,selected,multiple)=>{
      const box=el('details','r-picker'),summary=el('summary'),menu=el('div','r-menu');
      const selectedSet=new Set(selected),lookup=new Map(items);
      const update=()=>{summary.textContent=[...selectedSet].map(v=>lookup.get(v)||v).join(', ')||'Any';summary.setAttribute('aria-label',title+': '+summary.textContent)};
      if(items.length>12){
        const search=el('input');search.type='search';search.placeholder='Find '+title.toLowerCase();search.setAttribute('aria-label',search.placeholder);
        search.oninput=()=>{for(const row of all('label',menu))row.hidden=!row.textContent.toLowerCase().includes(search.value.toLowerCase())};
        menu.append(search);
      }
      for(const [v,t] of items){
        const row=el('label'),input=el('input');input.type='checkbox';input.checked=selectedSet.has(v);
        input.onchange=()=>{
          if(!multiple){selectedSet.clear();for(const other of all('input[type=checkbox]',menu))if(other!==input)other.checked=false}
          if(input.checked)selectedSet.add(v);else selectedSet.delete(v);update();
          if(!multiple){box.open=false;summary.focus()}
        };
        row.append(input,document.createTextNode(t));menu.append(row);
      }
      update();box.append(summary,menu);
      box.addEventListener('keydown',e=>{if(e.key==='Escape'){box.open=false;summary.focus()}});
      box.addEventListener('focusout',e=>{if(!box.contains(e.relatedTarget))box.open=false});
      return [box,()=>[...selectedSet]];
    };
    document.addEventListener('click',e=>all('.r-picker[open]',form).forEach(n=>{if(!n.contains(e.target))n.open=false}),true);
    function field(parent,k,title,items,placeholder,multiple=false){
      names[k]=title;
      const wrap=el('div','r-field'),caption=el('span','r-label',title);
      wrap.append(caption);parent.append(wrap);
      const selected=k==='location'?locKeys.flatMap(kind=>values(kind).map(v=>kind+':'+v)):values(k);
      let control,read;
      if(items){
        for(const [v,t] of items)labels.set(k+':'+v,t);
        [control,read]=choices(title,items,selected,multiple);
      }else{
        control=el('input');control.type=k==='aw_address'?'text':'number';
        if(control.type==='number')control.dataset.preset=k;
        if(control.type==='number'){control.min='0';control.step=k==='acres'?'any':'1'}
        control.placeholder=placeholder||'Any';control.value=selected[0]||'';control.setAttribute('aria-label',title);
        read=()=>control.value.trim()?[control.value.trim()]:[];
      }
      wrap.append(control);
      if(k==='pt'&&!selected.length)q('summary',control).textContent='All property types';
      bindings.push([k,read,multiple,selected]);
    }
    field(form,'aw_address','Street Address',null,'Street number and name');
    field(form,'location','Location',locations,null,true);
    const price=el('div','r-range');form.append(price);
    field(price,'lp','Min Price',null,'Min');field(price,'hp','Max Price',null,'Max');
    field(form,'pt','Property Type',options('pt'));
    field(form,'sqft','Square Footage',null,'Any size');
    field(form,'bd','Bedrooms',options('bd'));field(form,'tb','Bathrooms',options('tb'));
    field(extra,'acres','Acreage');field(extra,'a_propSubType','Property Subtype',options('propSubType'),null,true);
    field(extra,'a_propStatus','Listing Status',options('propStatus'),null,true);
    field(extra,'reduced','Price Reduction',options('reduced'));field(extra,'add','Days Listed');
    field(extra,'amin_yearBuilt','Year Built',null,'Earliest year');
    field(extra,'amin_abvGradeSqft','Above-Grade Sq. Ft.');
    for(const [key,title] of [['subdivision','Subdivision'],['elementarySchool','Elementary School'],['middleSchool','Middle School'],['highSchool','High School'],['style','Style'],['interiorFeatures','Interior Features'],['exteriorFeatures','Exterior Features'],['basement','Basement'],['garageNumStallsType','Garage / Shop Type']]){
      const opts=key==='basement'?['Finished','Unfinished','Full','Partial','None']:key==='garageNumStallsType'?['1 Stall','2 Stalls','3 Stalls','4 Stalls','Attached','Detached','Shop','None']:[];
      const items=opts.length?opts.map(x=>[x,x]):options('a_'+key);
      if(items.length)field(extra,'a_'+key,title,items,null,true);
    }
    extra.hidden=true;
    const expand=button('r-expand','＋ More Filters  ﹀',()=>{extra.hidden=!extra.hidden;expand.setAttribute('aria-expanded',String(!extra.hidden));expand.textContent=extra.hidden?'＋ More Filters  ﹀':'− Fewer Filters  ⌃'});
    expand.setAttribute('aria-expanded','false');
    const submit=el('button','r-gold','Update Results  →');submit.type='submit';
    form.append(expand,extra,submit);more.before(form);
    form.onsubmit=e=>{
      e.preventDefault();const next=new URLSearchParams(params);
      for(const [k,read,multi,original] of bindings){
        const vs=read();if(JSON.stringify(vs)===JSON.stringify(original))continue;
        if(k==='location'){
          for(const key of [...locKeys,'ccz'])remove(next,key);
          const kinds=new Set();
          for(const v of vs){const [kind,id]=v.split(':');next.append(kind+'[]',id);kinds.add(kind)}
          if(kinds.size)next.set('ccz',[...kinds].join(','));
        }else{remove(next,k);for(const v of vs)next.append(k+(multi?'[]':''),v)}
      }
      if(next.get('pt')&&next.get('pt')!=='1'){
        for(const k of Object.keys(names))if(k.startsWith('a_')||k.startsWith('amin_'))remove(next,k);
      }
      navigate(next);
    };
    for(const [key,v] of params){
      const k=clean(key),loc=locKeys.includes(k);
      if(!v||(!loc&&!Object.hasOwn(names,k)&&!['csv_listingID','aw_remarksConcat','amax_abvGradeSqft'].includes(k)))continue;
      const title=loc?'Location':names[k]||({csv_listingID:'MLS',aw_remarksConcat:'Remarks',amax_abvGradeSqft:'Max above-grade area'})[k];
      const value=labels.get(loc?'location:'+k+':'+v:k+':'+v)||(['lp','hp'].includes(k)?'$'+Number(v).toLocaleString('en-US'):v);
      const chip=button('r-chip',title+' · '+value+'  ×',()=>{
        const next=new URLSearchParams(params);next.delete(key,v);
        if(loc){const kinds=locKeys.filter(n=>[...next.keys()].some(x=>clean(x)===n));if(kinds.length)next.set('ccz',kinds.join(','));else next.delete('ccz')}
        navigate(next);
      });chip.setAttribute('aria-label','Remove '+title+' '+value);chips.append(chip);
    }
    if(chips.childElementCount)chips.append(link('r-clear','Clear','/idx/results/listings?idxID=b370'));
    const label=el('label','r-sort','Sort '),sort=el('select');sort.add(new Option('Default',''));
    for(const [v,t] of options('srt'))sort.add(new Option(t,v));
    sort.value=params.get('srt')||'';sort.onchange=()=>{const next=new URLSearchParams(params);if(sort.value)next.set('srt',sort.value);else next.delete('srt');navigate(next)};
    label.append(sort);toolbar.append(label);
  }
  function detail(){
    const header=q('#IDX-detailsHeader'),region=q('#IDX-detailsAddressRegion'),actions=q('#IDX-detailsHeaderActions');
    if(!header||!actions)return;
    root.classList.add('r-detail');
    const fact=k=>text('#IDX-detailsBasicInfo .IDX-field-'+k+' .IDX-text');
    const price=fact('listingPrice')||[...region?.children||[]].find(n=>n.textContent.includes('$'))?.textContent.trim();
    if(price){
      const type=[fact('propType'),fact('propSubType')].filter(Boolean).join(' · ');
      actions.prepend(el('div','r-type',type),el('div','r-amount',price));
      for(const n of region?.querySelectorAll('.IDX-detailsAddress__divider,.IDX-detailsAddress__divider ~ span')||[])n.classList.add('r-duplicate');
    }
    const status=fact('propStatus');
    const gallery=q('#IDX-detailsSlidesActions .IDX-inline-buttons');
    const tools=q('.IDX-inline-buttons',actions);
    if(gallery&&tools){
      tools.classList.add('r-gallery-tools');
      gallery.append(tools);
    }
    if(status&&region)region.append(document.createTextNode('  ·  '+status+' Listing'));
    const contact=q('#IDX-detailsContact'),form=q('#IDX-detailscontactContactForm');
    const street=text('#IDX-detailsAddressStreet');
    function identity(){
      const block=el('div','r-identity'),photo=el('img','r-portrait'),name=el('div','r-person'),links=el('div','r-contact-links');
      photo.src='https://stimpsonrealty.com/assets/zach-stimpson-contact.jpg';photo.alt='Zach Stimpson';
      links.append(link('','☎ Call','tel:+17047753208'),link('','▤ Text','sms:+17047753208'),link('','✉ Email','mailto:stimpsonventures@gmail.com?subject='+encodeURIComponent('Property inquiry — '+street)));
      name.append(el('strong','','Zach Stimpson'),el('small','','Stimpson Realty'),links);
      block.append(photo,name);return block;
    }
    if(contact&&form){
      const intro=el('div','r-intro');intro.append(el('div','eyebrow','Have a question?'),el('h3','','Ask about this property.'));
      contact.prepend(identity(),intro);
      const jump=link('r-gold r-inquire','Request Information  →','#IDX-detailsContact');
      const facts=q('.sr-facts')||header;facts.after(jump);
      const mobile=identity();mobile.classList.add('r-mobile-identity');
      (q('#IDX-detailsSlidesActions')||q('#IDX-primaryPhoto'))?.after(mobile);
    }
    const desc=q('#IDX-detailsDescription');
    if(desc)desc.prepend(el('div','eyebrow','About this property'));
    const photo=q('#IDX-primaryPhoto .swiper'),photos=q('#IDX-detailsPhotoGalleryLink');
    if(photo&&photos){
      // Keep the native gallery URL, attribution, slide controls and photo count.
      const holder=photos.closest('.IDX-tooltip-wrapper')||photos;
      holder.classList.add('r-all-photos');
      photos.textContent='View all photos ↗';
      photo.append(holder);
    }
    if(gallery){
      const saved=link('r-view-saved','View saved','/idx/myaccount');
      gallery.prepend(saved);
      const id=fact('listingID');
      if(id)gallery.append(el('span','r-gallery-mls','MLS #'+id));
    }
    const share=q('#IDX-detailsShareThis');
    if(share){
      const disclosure=el('details','r-sharing');
      disclosure.append(el('summary','','Share listing'));
      share.before(disclosure);disclosure.append(share);
    }
    const similar=q('#IDX-detailsSimilar');
    if(similar){
      const update=()=>{similar.hidden=/No listings found/i.test(similar.textContent)&&!q('a[href*="/details/listing"]',similar)};
      new MutationObserver(update).observe(similar,{childList:true,subtree:true});update();
    }
  }
  function mapPage(){
    const wrap=q('#IDX-searchPageWrapper');if(!wrap)return;
    const head=heading('Browse by location','Explore East Idaho.');
    head.classList.add('r-map-heading');wrap.before(head);
    root.classList.add('r-map-page');
    wrap.addEventListener('click', event => {
      if(event.defaultPrevented || event.target.closest('a,button,input,[role="button"],.listing-card__favorite'))return;
      const card=event.target.closest('.listing-card__parent,.leaflet-popup-content');
      const listing=card?.querySelector('a[href*="/idx/details/listing/"]');
      if(listing && !window.getSelection()?.toString()){
        if(event.ctrlKey || event.metaKey)window.open(listing.href,'_blank','noopener');
        else location.assign(listing.href);
      }
    });
    const switchView=button('r-list-switch','List view',()=>{
      const listOnly=root.classList.toggle('r-list-only');
      switchView.textContent=listOnly?'Map view':'List view';
      switchView.setAttribute('aria-pressed',String(listOnly));
      requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));
    });
    switchView.setAttribute('aria-pressed','false');
    // Use the complete IDX filter form on both breakpoints. Its Apply action
    // preserves the map bounds, drawn shapes, markers and matching cards.
    function mount(){
      const toolbar=q('#prime-map-search--results--header');
      if(toolbar&&!toolbar.contains(switchView))toolbar.append(switchView);
      const bar=q('#prime-map-search--filter-bar'),native=q('.mls-filter-container-mobile');
      if(!bar||!native||!q('.sqft-filter-container input',native)||!q('.min-price-filter select',native))return;
      if(q('.r-map-toggle',bar))return;
      const footer=q('.mls-filter-container-mobile-footer',native);
      const apply=q('.idx-filter-apply-button:not(.idx-filter-apply-button-white)',footer||native);
      if(!footer||!apply)return;
      // Present the same native choices in compact selects. Let IDX own the
      // selection and mirror changes made by Clear All or restored map state.
      for(const [selector,label] of [['.min-beds-filter','Bedrooms'],['.min-baths-filter','Bathrooms']]){
        const group=q(selector,native),buttons=group&&all('.btn-group button',group);
        if(!buttons?.length)continue;
        const select=el('select','r-map-number');select.setAttribute('aria-label',label);
        buttons.forEach((n,i)=>select.add(new Option(n.textContent.trim(),String(i))));
        const sync=()=>{select.selectedIndex=Math.max(0,buttons.findIndex(n=>n.classList.contains('active')))};
        select.onchange=()=>buttons[select.selectedIndex]?.click();
        const caption=el('label','r-label',label);select.id='r-map-'+label;caption.htmlFor=select.id;
        group.append(caption,select);group.classList.add('r-number-group');sync();
        new MutationObserver(sync).observe(group,{subtree:true,attributes:true,attributeFilter:['class']});
      }
      const toggle=button('r-map-toggle','＋ Advanced Settings  ﹀',()=>{
        const expanded=bar.classList.toggle('r-expanded');
        toggle.setAttribute('aria-expanded',String(expanded));
        toggle.textContent=expanded?'− Advanced Settings  ⌃':'＋ Advanced Settings  ﹀';
      });
      toggle.setAttribute('aria-expanded','false');
      footer.before(toggle);
      const settings=el('section','r-map-criteria');
      settings.append(el('div','r-caption','Additional MLS search criteria'));
      for(const group of all('.property-status-filter-container,.more-filter-option:not(.sqft-filter-container)',native))settings.append(group);
      const status=settings.querySelector('.property-status-filter-container');
      if(status){
        const picker=el('details','r-picker approved-picker'),summary=el('summary'),menu=el('div','r-menu');
        const choices=Array.from(status.children);
        for(const row of choices){
          const input=q('input',row),label=q('label',row);
          if(!label||!input)continue;
          label.textContent=input.value==='any'?'Any':input.value;
          label.prepend(input);
          menu.append(label);
        }
        const sync=()=>{
          const checked=all('input:checked',menu).filter(input=>input.value!=='any');
          summary.textContent=checked.map(input=>input.value).join(', ')||'Any';
          summary.setAttribute('aria-label','Listing Status, '+summary.textContent);
        };
        picker.append(summary,menu);
        status.replaceChildren(el('div','r-label','Listing Status'),picker);
        status.addEventListener('change',()=>requestAnimationFrame(sync));
        picker.addEventListener('toggle',sync);
        footer.addEventListener('click',()=>requestAnimationFrame(sync));
        picker.addEventListener('keydown',event=>{if(event.key==='Escape'){picker.open=false;summary.focus()}});
        sync();
      }
      settings.append(link('r-map-all-settings','All MLS search options →','/idx/search/advanced'));
      footer.before(settings);
      for(const [s,label] of [['.min-price-filter select','Minimum price'],['.max-price-filter select','Maximum price'],['.property-type-filter-container select','Property type'],['.sqft-filter-container input','Square footage']]){
        q(s,native)?.setAttribute('aria-label',label);
      }
      for(const n of all('.mls-filter-container-mobile-footer .idx-filter-apply-button',native)){
        n.tabIndex=0;n.setAttribute('role','button');
        n.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();n.click()}};
      }
      apply.textContent='Update Results  →';
      bar.classList.add('r-map-grid');
      if(!q('.r-show-map-filters',head)){
        const show=button('r-outline r-show-map-filters','Filters',()=>{
          const open=wrap.classList.toggle('r-show-fields');
          show.setAttribute('aria-expanded',String(open));show.textContent=open?'Hide Filters':'Filters';
        });
        show.setAttribute('aria-expanded','false');head.append(show);
      }
    }
    mount();
    new MutationObserver(records=>{
      // IDX replaces its toolbar and filter controls. Tile and card updates
      // inside their own panes do not replace either control.
      if(records.some(record=>!record.target.closest?.('#prime-map-search--map,.listing-card__parent')))mount();
    }).observe(wrap,{childList:true,subtree:true});
  }
  function account(){
    root.classList.add('r-account');
    const tabs=q('.sr-library',shell);
    if(!tabs)return;
    const title=heading('My account','Saved Properties');tabs.after(title);
    const utility=el('nav','r-account-tools');title.append(utility);
    const browse=link('r-browse','Browse listings','/idx/map/mapsearch');
    title.append(browse);
    let initialized=false;
    const update=()=>{
      const native=q('.mlm-navbar a[href="#/saved-properties"]');
      if(native&&!initialized){
        initialized=true;
        if(!location.hash||location.hash==='#/')native.click();
      }
      if(!utility.children.length&&q('.mlm-navbar a[href*="logout"]')){
        for(const [label,selector] of [['Account settings','.mlm-navbar a[href="#/settings"]'],['Sign out','.mlm-navbar a[href*="logout"]']]){
          const original=q(selector);if(!original)continue;
          const a=link('',label,original.href);
          if(label==='Account settings')a.onclick=e=>{e.preventDefault();q(selector)?.click()};
          utility.append(a);
        }
      }
      const library=/^#\/(saved-properties|saved-searches|searches)\/?$/.test(location.hash);
      root.classList.toggle('r-library-view',library&&utility.children.length>0);
      title.hidden=!library;
      const searches=/searches/.test(location.hash);
      browse.textContent=searches?'New search':'Browse listings';
      browse.href=searches?'/idx/search/advanced':'/idx/map/mapsearch';
      const value=searches?'Saved Searches':'Saved Properties';
      if(q('h2',title).textContent!==value)q('h2',title).textContent=value;
      for(const a of tabs.children){
        if(a.hash===(searches?'#/saved-searches':'#/saved-properties'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
      }
    };
    update();window.addEventListener('hashchange',update);window.addEventListener('popstate',update);
    new MutationObserver(update).observe(root,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();

// Display the approved presets while leaving submission and dependent MLS fields with IDX.
(() => {
 const root=document.querySelector('.r-stage #IDX-main')||document.querySelector('.idx-shell #IDX-main');
 if(!root)return;
 const price=[50,100,150,200,250,300,350,400,450,500,550,600,650,750,850,950,1050,1150,1250,1500,1750,2000,2500].map(x=>x*1000);
 const area=[1000,1500,2000,3000,4000];
 const currentYear=new Date().getFullYear();
 const presets={lp:price,hp:price,sqft:area,amin_abvGradeSqft:area,amax_abvGradeSqft:area,acres:[.25,.5,1,2,5,10,20,40],add:[7,30],amin_yearBuilt:Array.from({length:currentYear-1798},(_,index)=>1800+index)};
 const hints={lp:'Min',hp:'Max',sqft:'Any size',acres:'Any acreage'};
 const fmt=(k,x)=>k==='amin_yearBuilt'?String(x):({lp:'$',hp:'$'})[k]?'$'+Number(x).toLocaleString('en-US'):Number(x).toLocaleString('en-US')+({sqft:'+ sq. ft.',amin_abvGradeSqft:'+ sq. ft.',amax_abvGradeSqft:' sq. ft.',acres:'+ acres',add:' days'})[k];
 const mounted=new WeakMap();
 function mount(s,k){
   if(mounted.has(s))return;
   const select=s.tagName==='SELECT',multi=!!s.multiple,nums=presets[k];
   if(!nums&&(!select||!Array.from(s.options).some(o=>o.value)))return;
   const title=s.labels?.[0]?.textContent.trim()||s.getAttribute('aria-label')||k;
   const box=document.createElement('details'),head=document.createElement('summary'),menu=document.createElement('div');
   box.className='r-picker approved-picker';menu.className='r-menu';box.append(head,menu);
   const mapNumber=!select && !!s.closest('.r-map-grid');
   const current=()=>select?[...s.selectedOptions].filter(o=>o.value).map(o=>o.value):s.value && !(mapNumber && Number(s.value)===0)?[s.value]:[];
   function choices(){
     const items=new Map((nums||[]).map(value=>[String(value),fmt(k,value)]));
     if(select){
       for(const option of s.options){
         if(option.value && !option.disabled)items.set(option.value,nums?fmt(k,option.value):option.text.trim().replace(/bank owned\s*\/\s*reo/ig,'Bank Owned/REO'));
       }
     }else for(const value of current())items.set(value,fmt(k,value));
     return nums?new Map([...items].sort(([a],[b])=>Number(a)-Number(b))):items;
   }
   function sync(){
     const opts=choices(),value=current().map(x=>opts.get(x)||x).join(', ')||hints[k]||'Any';
     if(head.textContent!==value)head.textContent=value;
     head.setAttribute('aria-label',title+', '+value);
   }
   function choose(value,on){
     if(select&&value&&![...s.options].some(o=>o.value===value))s.add(new Option(fmt(k,value),value));
     if(multi){for(const o of s.options)if(!value||!o.value||o.value===value)o.selected=!!value&&!!o.value&&on}
     else s.value=on&&value?value:(mapNumber?'0':'');
     s.dispatchEvent(new Event('input',{bubbles:true}));
     s.dispatchEvent(new Event('change',{bubbles:true}));
     sync();
     if(!multi||!value){box.open=false;head.focus()}
     else for(const c of menu.querySelectorAll('[type=checkbox]'))c.checked=current().includes(c.value);
   }
   function render(){
     menu.replaceChildren();
     const opts=choices(),active=current();
     if(!nums && opts.size>12){
       const entry=document.createElement('input');entry.type='search';entry.placeholder='Find '+title.toLowerCase();entry.setAttribute('aria-label',entry.placeholder);
       menu.append(entry);
       entry.oninput=()=>{
         for(const row of menu.querySelectorAll('label'))row.hidden=!row.textContent.toLowerCase().includes(entry.value.trim().toLowerCase());
       };
       entry.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()};
     }
     for(const [value,label] of [['',hints[k]||'Any'],...opts]){
       const row=document.createElement('label'),c=document.createElement('input');
       c.type='checkbox';c.value=value;c.checked=value?active.includes(value):!active.length;
       c.onchange=()=>choose(value,c.checked);row.append(c,document.createTextNode(label));menu.append(row);
     }
   }
   box.ontoggle=()=>{if(box.open){for(const other of root.querySelectorAll('.approved-picker[open]'))if(other!==box)other.open=false;render()}};
   box.onkeydown=e=>{if(e.key==='Escape'){box.open=false;head.focus()}};
   s.addEventListener('change',sync);mounted.set(s,sync);s.classList.add('approved-source');
   (s.nextElementSibling?.matches('.select2')?s.nextElementSibling:s).after(box);sync();
 }
 function scan(){
   const remarks=root.querySelector('#IDX-aw_remarksConcat');
   if(remarks){
     remarks.disabled=true;
     const group=remarks.closest('.IDX-advancedPair') || remarks.parentElement;
     group.hidden=true;
     group.style.display='none';
   }
   for(const source of root.querySelectorAll('#sr-year,.IDX-min-max__inputs input,.r-refine input[type=number]')){
     const key=source.name||source.dataset.preset;
     if(presets[key])mount(source,key);
   }
   for(const [selector,key] of [['.sqft-filter-container','sqft'],['.acres-filter-container','acres'],['.max-days-filter-container','add']]){
     const source=root.querySelector('.r-map-grid '+selector+' input');
     if(source){mount(source,key);mounted.get(source)?.()}
   }
   for(const s of root.querySelectorAll('#IDX-searchForm select:not(#IDX-ccz-select)')){
     if(!s.name||s.disabled)continue;
     mount(s,s.name);mounted.get(s)?.();
   }
   for(const s of root.querySelectorAll('.r-refine input[data-preset]')){mount(s,s.dataset.preset);mounted.get(s)?.()}
   const year=root.querySelector('#sr-year');if(year)year.placeholder='Earliest year';
   for(const fav of root.querySelectorAll('.listing-card__favorite')){
     const label=fav.querySelector('svg')?.getAttribute('alt');if(!label)continue;
     fav.tabIndex=0;fav.setAttribute('role','button');fav.setAttribute('aria-label',label);
     fav.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();fav.querySelector('svg')?.dispatchEvent(new MouseEvent('click',{bubbles:true}))}};
   }
 }
 let pending=false;
 // Select2 owns option selection. Mirror it in the same native checkbox
 // used by the other filters without adding another focus or click target.
 if(document.querySelector('#IDX-ccz-select')){
   let list;
   function syncLocationChecks(){
     for(const row of list.querySelectorAll('[role="option"][aria-selected]')){
       const box=row.querySelector('.IDX-checkbox__box');
       if(!box)continue;
       let check=box.nextElementSibling;
       if(!check?.matches('.r-location-check')){
         check=document.createElement('input');
         check.type='checkbox';
         check.className='r-location-check';
         check.tabIndex=-1;
         check.setAttribute('aria-hidden','true');
         box.after(check);
       }
       check.checked=row.getAttribute('aria-selected')==='true';
     }
   }
   const observer=new MutationObserver(syncLocationChecks);
   function watchLocationList(){
     const current=document.getElementById('select2-IDX-ccz-select-results');
     if(!current||current===list)return;
     observer.disconnect();
     list=current;
     observer.observe(list,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected']});
     syncLocationChecks();
   }
   for(const type of ['focusin','input','click','keydown'])document.addEventListener(type,event=>{
     if(event.target.closest('#IDX-ccz-select + .select2'))requestAnimationFrame(watchLocationList);
   });
 }
 new MutationObserver(records=>{
   if(pending||!records.some(r=>!r.target.closest?.('.leaflet-pane') &&
     (r.type==='attributes'||[...r.addedNodes].some(n=>n.nodeType===1&&!n.closest('.approved-picker')))))return;
   pending=true;requestAnimationFrame(()=>{pending=false;scan()});
 }).observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['alt']});
 for(const type of ['pointerdown','focusin'])document.addEventListener(type,e=>{for(const box of root.querySelectorAll('.approved-picker[open]'))if(!box.contains(e.target))box.open=false});
 window.addEventListener('pageshow',scan);root.addEventListener('reset',()=>requestAnimationFrame(scan));
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
})();
