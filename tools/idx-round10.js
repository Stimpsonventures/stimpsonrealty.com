(() => {
  const root = document.querySelector('.idx-shell #IDX-main');
  if (!root || root.dataset.srReady) return;
  root.dataset.srReady = 'true';
  const find = selector => root.querySelector(selector);
  function heading(kicker, title, description) {
    const box = document.createElement('div');
    box.className = 'sr-heading';
    for (const [tag, text] of [['small',kicker],['h2',title],['p',description]]) {
      if (!text) continue;
      const item = document.createElement(tag);
      item.textContent = text;
      box.append(item);
    }
    return box;
  }
  if (root.matches('.IDX-category-details')) {
    // IDX supplies these URLs only when there is a search context.
    const steps = document.createElement('nav');
    steps.className = 'sr-steps';
    steps.setAttribute('aria-label', 'Listings in this search');
    for (const [side, label] of [['Prev','← Previous listing'], ['Next','Next listing →']]) {
      const original = find('#IDX-detailsTopNav' + side);
      if (!original?.getAttribute('href') || original.href === location.href || original.matches('[aria-disabled=true]')) continue;
      const link = document.createElement('a');
      link.href = original.href;
      link.textContent = label;
      link.className = 'sr-' + side;
      steps.append(link);
      original.classList.add('sr-has-step');
    }
    const header = find('#IDX-detailsHeader');
    if (header) {
      if (steps.childElementCount) header.before(steps);
      const id = find('.IDX-field-listingID .IDX-text')?.textContent.trim();
      const label = document.createElement('div');
      label.className = 'sr-detail-label';
      label.textContent = id ? 'Property details / MLS #' + id : 'Property details';
      header.prepend(label);
      // Use only facts supplied for this listing. Keep the MLS panels intact.
      const facts = document.createElement('dl');
      facts.className = 'sr-facts';
      for (const [key,title] of [['bedrooms','Bedrooms'],['totalBaths','Bathrooms'],['sqFt','Square feet'],
        ['acres','Acres'],['yearBuilt','Year built'],['propStatus','Status']]) {
        const value = find('#IDX-detailsBasicInfo .IDX-field-'+key+' .IDX-text')?.textContent.trim();
        if (!value) continue;
        const pair=document.createElement('div'),term=document.createElement('dt'),amount=document.createElement('dd');
        term.textContent=title;
        amount.textContent=value;
        pair.append(term,amount);
        facts.append(pair);
      }
      if (facts.children.length) header.after(facts);
    } else {
      root.querySelectorAll('.sr-has-step').forEach(el => el.classList.remove('sr-has-step'));
    }
    return;
  }
  if (!root.matches('.IDX-category-search,.IDX-category-map,.IDX-category-results,.IDX-category-user') &&
      !location.pathname.startsWith('/idx/results/')) return;
  const bar = document.createElement('nav');
  bar.className = 'sr-search-bar';
  bar.setAttribute('aria-label','Property searches and saved items');
  for (const [label,path,active] of [
    ['Advanced Search','search/advanced','.IDX-page-advanced'],
    ['Listing ID','search/listingid','.IDX-page-listingid'],
    ['Address','search/address','.IDX-page-address'],
    ['Map Search','map/mapsearch','.IDX-page-mapsearch'],
    ['Saved','myaccount','.IDX-category-user']
  ]) {
    const link = document.createElement('a');
    link.href = 'https://search.stimpsonrealty.com/idx/' + path;
    link.textContent = label;
    if (root.matches(active)) link.setAttribute('aria-current','page');
    bar.append(link);
  }
  root.before(bar);
  if (root.matches('.IDX-category-results')) {
    // Use IDX's own switch so its map controls, markers and resizing stay in sync.
    const startWithListings=()=>{
      const toggle=find('#idx-results-map-toggle');
      if (toggle?.offsetWidth && toggle.textContent.trim().toLowerCase()==='hide map' &&
          !find('#idx-results-content')?.classList.contains('idx-map--toggle') &&
          window.performance?.getEntriesByType('navigation')[0]?.type!=='back_forward') toggle.click();
    };
    if(document.readyState==='complete')startWithListings();
    else window.addEventListener('load',startWithListings,{once:true});
  }
  if (root.matches('.IDX-page-myaccount')) {
    const tabs = document.createElement('nav');
    tabs.className = 'sr-library';
    tabs.setAttribute('aria-label','Saved items');
    for (const [title,hash] of [['Saved properties','#/saved-properties'],['Saved searches','#/saved-searches']]) {
      const link = document.createElement('a');
      link.href = hash;
      link.textContent = title;
      link.addEventListener('click',event=>{
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const native = find('a.mlm-bar__link[href="'+hash+'"]') || find('.mlm-navbar a[href="'+hash+'"]');
        if (!native) return;
        event.preventDefault();
        native.click();
      });
      tabs.append(link);
    }
    bar.after(tabs);
    const selectTab = () => {
      const hash = location.hash === '#/searches' ? '#/saved-searches' : location.hash;
      for (const link of tabs.children) {
        if (hash === link.hash) link.setAttribute('aria-current','page');
        else link.removeAttribute('aria-current');
      }
    };
    selectTab();
    window.addEventListener('hashchange',selectTab);
    window.addEventListener('popstate',selectTab);
    // Only correct a Listing ID editor when the saved criteria prove a different mode.
    const fixEditors = () => {
      selectTab();
      for (const menu of root.querySelectorAll('.mlm-nav')) {
        const edit = menu.querySelector('a[href*="/idx/search/"][href*="edit=true"]');
        const results = menu.querySelector('a[href*="/idx/results/listings?"]');
        if (!edit || !results) continue;
        const target = new URL(edit.href);
        const criteria = new URL(results.href).searchParams;
        if (target.origin !== location.origin || target.searchParams.get('edit') !== 'true' ||
            !target.searchParams.has('ssid') || criteria.has('csv_listingID') || criteria.has('listingID')) continue;
        if (target.pathname === '/idx/search/listingid') {
          if (criteria.has('aw_address')) target.pathname = '/idx/search/address';
          else if (['pt','ccz','lp','hp','bd','tb','amin_yearBuilt'].some(key=>criteria.has(key))) {
            target.pathname = '/idx/search/advanced';
          } else continue;
        }
        // Saved-search edit responses can omit array values. Carry only these
        // public, non-identifying filters from the corresponding results URL.
        if (target.pathname === '/idx/search/advanced') {
          const unbounded = ['lp','hp'].filter(key=>!criteria.get(key));
          if (unbounded.length) target.searchParams.set('srUnbounded',unbounded.join(','));
          else target.searchParams.delete('srUnbounded');
          for (const key of ['amin_yearBuilt','a_basement','a_garageNumStallsType']) {
            const values = [...criteria].filter(([k])=>k.replace(/\[\d*\]$/,'')===key).map(([,v])=>v);
            const name = key === 'amin_yearBuilt' ? key : key+'[]';
            if (!values.length) continue;
            target.searchParams.delete(name);
            for (const value of values) target.searchParams.append(name,value);
          }
        }
        if (edit.href !== target.href) edit.href = target.href;
      }
    };
    fixEditors();
    new MutationObserver(fixEditors).observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
  }
  root.querySelectorAll('.IDX-searchNavItem:is(.IDX-nav-advanced,.IDX-nav-listingid,.IDX-nav-address,.IDX-nav-mapsearch)')
    .forEach(item => item.classList.add('sr-omit'));
  const oldBar = find('.IDX-precision-navbar');
  if (oldBar?.querySelector('.sr-omit') &&
      [...oldBar.querySelectorAll('a,button,input,select')].every(el => el.closest('.sr-omit'))) {
    oldBar.classList.add('sr-omit');
  }
  const form = find('#IDX-searchForm');
  if (!form) return;
  // IDX can leave a hidden "y" after a refinement chip disappears. Only
  // clear choices we saw selected, preserving untouched legacy search values.
  const refinements = find('#IDX-searchRefinement');
  if (refinements) {
    const seen = new Set();
    const syncRefinements = () => {
      for (const {value,selected} of refinements.options) {
        if (!['amin_photocount','wvt','woh','wvoh','fl'].includes(value)) continue;
        if (selected) seen.add(value);
        else if (seen.has(value)) {
          const input = form.querySelector('input[name="'+value+'"]');
          if (input) input.value = '';
        }
      }
    };
    syncRefinements();
    refinements.addEventListener('change',syncRefinements);
    const bind = () => {
      syncRefinements();
      if (window.idx?.fn?.on) window.idx(refinements).on('change.srRefinements',syncRefinements);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',bind,{once:true});
    else bind();
    form.addEventListener('click',syncRefinements,true);
    form.addEventListener('submit',syncRefinements,true);
  }
  if (root.matches('.IDX-page-advanced')) {
    form.prepend(heading('Property search','Search Properties'));
    installResidentialFields(form);
    return;
  }
  const address = root.matches('.IDX-page-address');
  if (!address && !root.matches('.IDX-page-listingid')) return;
  const note = document.createElement('aside');
  note.className = 'sr-search-note';
  form.prepend(address
    ? heading('Find a particular property','Search by address.','Start with the street number and name.')
    : heading('Search by MLS number','Know the MLS number?','Enter one or more MLS listing numbers.'));
  note.append(address
    ? heading('Address lookup','Spotted a home for sale?','Enter the house number and street name from the sign or listing. Add the city or ZIP code to narrow your search.')
    : heading('Quick lookup','Found an MLS number somewhere else?','Paste a number from a yard sign, listing flyer or property link. Separate multiple numbers with commas or spaces.'));
  form.after(note);
  if (address) {
    const streetLabel = find('label[for="IDX-address"]');
    if (streetLabel && streetLabel.textContent.trim() === 'Location') streetLabel.textContent = 'Street address';
    // Avoid a hidden Residential restriction. Keep existing refinements visible on modified searches.
    const type = find('#IDX-pt');
    const extras = find('#IDX-searchRefinement');
    const fresh = !new URLSearchParams(location.search).has('modifySearch') &&
      !new URLSearchParams(location.search).has('pt') && !find('#IDX-modifySearchData')?.textContent.trim();
    if (type && (fresh || !type.value) && extras && !extras.selectedOptions.length &&
        !find('input:is([name=amin_photocount],[name=wvt],[name=woh],[name=wvoh],[name=fl]):not([value=""])')) {
      type.value = '';
      if (type.selectedIndex >= 0) {
        for (const option of type.options) option.defaultSelected = option.value === '';
        find('#IDX-pt-group')?.classList.add('sr-omit');
        find('#IDX-searchRefinement-group')?.classList.add('sr-omit');
      }
    }
    return;
  }
  const input = find('#IDX-listingID');
  const add = find('#IDX-addListingID');
  const selected = find('#selected-listingIDs');
  if (!input || !add || !selected) return;
  const normalize = () => {
    const existing = new Set(selected.value.split(',').filter(Boolean));
    const ids = [...new Set(input.value.trim().split(/[,\s]+/).filter(Boolean))]
      .filter(id => !existing.has(id));
    const message = ids.some(id => !/^[a-z0-9-]+$/i.test(id)) ? 'Check the listing numbers.' :
      existing.size + ids.length > 25 ? 'Enter up to 25 listing numbers.' :
      !existing.size && !ids.length ? 'Enter a listing number.' : '';
    input.setCustomValidity(message);
    if (message) { input.reportValidity(); return false; }
    input.value = ids.join(',');
    return true;
  };
  input.addEventListener('input',()=>input.setCustomValidity(''));
  input.addEventListener('paste',event=>{
    const text = event.clipboardData.getData('text');
    if (!/[\r\n\t]/.test(text)) return;
    event.preventDefault();
    input.setRangeText(text.replace(/\s+/g,','),input.selectionStart,input.selectionEnd,'end');
    input.setCustomValidity('');
  });
  form.addEventListener('click',event=>{
    if (!event.target.closest('#IDX-addListingID,#IDX-formSubmit')) return;
    if (!normalize()) { event.preventDefault(); event.stopImmediatePropagation(); }
  },true);
  input.addEventListener('keydown',event=>{
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    find('#IDX-formSubmit')?.click();
  },true);

  function installResidentialFields(form) {
    const type = find('#IDX-pt');
    const advanced = find('#IDX-advancedSearchFields');
    if (!type || !advanced || find('#IDX-idxID')?.value !== 'b370') return;
    const read = id => {
      try { return JSON.parse(find(id)?.textContent || '{}').queryArray || {}; }
      catch { return {}; }
    };
    const prior = {...read('#IDX-pageSettings'), ...read('#IDX-modifySearchData')};
    const params = new URLSearchParams(location.search);
    // IDX applies fresh-search defaults even when a saved query had no price bounds.
    // Only clear limits explicitly absent from that search. Never alter fresh defaults.
    const original = read('#IDX-modifySearchData');
    const unbounded = params.get('edit') === 'true'
      ? (params.get('srUnbounded') || '').split(',')
      : params.get('modifySearch') === 'true' && Object.keys(original).length
        ? ['lp','hp'].filter(key=>!original[key]) : [];
    const restorePrices = () => {
      for (const key of ['lp','hp']) {
        if (!unbounded.includes(key)) continue;
        const select = find('#IDX-'+key);
        if (!select) continue;
        select.value = '';
        if (window.idx?.fn?.select2) window.idx(select).trigger('change');
        else select.dispatchEvent(new Event('change',{bubbles:true}));
      }
    };
    if (window.idx?.fn?.ready) window.idx(restorePrices);
    else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',restorePrices,{once:true});
    else restorePrices();
    const nativeHeading = find('.IDX-advanced-fields__header');
    if (nativeHeading) {
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'sr-more';
      toggle.setAttribute('aria-controls',advanced.id);
      const expand = open => {
        toggle.setAttribute('aria-expanded',String(open));
        toggle.textContent = (open ? '−' : '+') + ' Advanced settings';
        advanced.classList.toggle('sr-omit',!open);
      };
      toggle.onclick = () => expand(toggle.getAttribute('aria-expanded') !== 'true');
      nativeHeading.before(toggle);
      expand(params.has('modifySearch') || params.has('edit') ||
        [...params.keys(),...Object.keys(original)].some(key=>!['page','stp','srReview'].includes(key)));
      form.addEventListener('invalid',event=>{ if (advanced.contains(event.target)) expand(true); },true);
    }
    const group = document.createElement('div');
    group.className = 'sr-residential';
    (find('.sr-more') || advanced).before(group);
    const definitions = [
      ['Year built (minimum)','amin_yearBuilt',null],
      ['Basement','a_basement',['Finished','Unfinished','Full','Partial','None']],
      ['Garage / shop','a_garageNumStallsType',['1 Stall','2 Stalls','3 Stalls','4 Stalls','Attached','Detached','Shop','None']]
    ];
    const controls = definitions.map(([title,key,options]) => {
      const name = key + (options ? '[]' : '');
      const supplied = [...params].filter(([k])=>k.replace(/\[\d*\]$/,'')===key).map(([,v])=>v);
      const stored = prior[key] ?? prior[name] ?? [];
      const values = (supplied.length ? supplied : typeof stored === 'object' ? Object.values(stored) : [stored]).map(String).filter(Boolean);
      const field = document.createElement('div');
      const label = document.createElement('label');
      label.textContent = title;
      label.id = 'sr-label-' + key;
      field.append(label);
      if (!options) {
        const year = document.createElement('input');
        Object.assign(year,{type:'number',name,id:'sr-year',min:'1000',max:'9999',placeholder:'Any year',defaultValue:values[0] || ''});
        label.htmlFor = year.id;
        field.append(year);
      } else {
        const picker = document.createElement('details');
        const summary = document.createElement('summary');
        const list = document.createElement('div');
        list.setAttribute('role','group');
        list.setAttribute('aria-labelledby',label.id);
        summary.id = 'sr-choice-' + key;
        summary.setAttribute('aria-labelledby',label.id+' '+summary.id);
        picker.append(summary,list);
        for (const choice of new Set([...options,...values])) {
          const row = document.createElement('label');
          const box = document.createElement('input');
          Object.assign(box,{type:'checkbox',name,value:choice,defaultChecked:values.includes(choice)});
          row.append(box,document.createTextNode(choice));
          list.append(row);
        }
        const update = () => {
          const chosen = [...list.querySelectorAll(':checked')].map(el => el.value);
          summary.textContent = chosen.join(', ') || 'Any';
          summary.title = summary.textContent;
        };
        list.addEventListener('change',update);
        form.addEventListener('reset',()=>queueMicrotask(update));
        update();
        field.append(picker);
      }
      group.append(field);
      return {field,name,key};
    });
    function sync() {
      for (const {field,name,key} of controls) {
        const native = [...form.querySelectorAll('[name="'+name+'"],[name="'+key+'"]')].some(el=>!group.contains(el));
        const hidden = type.value !== '1' || native;
        if (field.hidden !== hidden) field.hidden = hidden;
        for (const el of field.querySelectorAll('input')) {
          if (hidden) el.removeAttribute('name');
          else el.name = name;
          el.disabled = hidden;
        }
      }
      group.hidden = controls.every(({field})=>field.hidden);
    }
    sync();
    type.addEventListener('change',sync);
    form.addEventListener('reset',()=>queueMicrotask(sync));
    window.addEventListener('pageshow',sync);
    // Select2 can change the selected type through jQuery without a DOM change event.
    const observer = new MutationObserver(sync);
    observer.observe(advanced,{childList:true,subtree:true});
    // Keep the MLS values intact when polishing labels in dynamically loaded fields.
    const polish = () => {
      for (const el of advanced.querySelectorAll('label,option,.IDX-title--PL,.select2-selection__choice')) {
        for (const node of el.childNodes) {
          if (node.nodeType !== 3) continue;
          const text = node.data.replace(/Above Grade SqFt/gi,'Above-Grade Sq. Ft.').replace(/Aw Johnson59el/gi,'A. W. Johnson 59EL');
          if (text !== node.data) {
            if (el.tagName === 'OPTION' && !el.hasAttribute('value')) el.value = el.textContent;
            node.data = text;
          }
        }
      }
    };
    polish();
    new MutationObserver(polish).observe(advanced,{childList:true,subtree:true});
    observer.observe(type.closest('#IDX-pt-group') || type,{childList:true,subtree:true});
    document.addEventListener('click',event=>{
      for (const picker of group.querySelectorAll('details[open]')) {
        if (!picker.contains(event.target)) picker.open = false;
      }
    },true);
    group.addEventListener('keydown',event=>{
      if (event.key !== 'Escape') return;
      const picker = event.target.closest('details[open]');
      if (picker) { picker.open=false; picker.querySelector('summary').focus(); }
    });
    group.addEventListener('focusout',event=>{
      const picker = event.target.closest('details[open]');
      if (picker && !picker.contains(event.relatedTarget)) picker.open=false;
    });
  }
})();
