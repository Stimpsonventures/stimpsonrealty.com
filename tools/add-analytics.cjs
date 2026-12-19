// Netlify build only. Keep tracking out of IDX wrappers and unverified confirmation visits.
const fs = require('node:fs');
const pages = 'index about buy contact financing guide homes privacy resources reviews sell submission-received'.split(' ');
for(const slug of 'idaho-falls ammon rigby rexburg blackfoot east-idaho-land east-idaho-homes-with-shops shelley sugar-city st-anthony pocatello island-park iona ucon ririe roberts menan lewisville swan-valley arco east-idaho-homes-with-acreage idaho-falls-new-construction east-idaho-horse-properties east-idaho-rv-parking east-idaho-investment-properties idaho-falls-homes-under-350000 east-idaho-luxury-homes east-idaho-waterfront east-idaho-cabins east-idaho-homes-with-suites east-idaho-farms-and-ranches cost-of-living-idaho-falls moving-to-idaho-falls idaho-falls-home-value selling-a-home-in-idaho first-time-homebuyer-idaho idaho-falls-vs-rexburg when-to-sell-east-idaho building-vs-buying-east-idaho'.split(' ')){
  if(fs.existsSync && fs.existsSync('site/'+slug+'.html')) pages.push(slug);
}
const tag = `<script id="sr-ga4">
(function () {
  if (!['stimpsonrealty.com', 'www.stimpsonrealty.com'].includes(location.hostname) ||
      window.top !== window || navigator.globalPrivacyControl) return;
  const page = location.pathname.replace(/^\\//, '').replace(/\\/$/, '').replace(/\\.html$/, '') || 'index';
  if (!${JSON.stringify(pages)}.includes(page)) return;
  const confirmation = page === 'submission-received';
  const key = 'sr-pending-form';
  const forms = {'contact-inquiry':'contact','seller-valuation':'valuation','market-updates':'market_updates'};
  let lead = '';
  // Keep addresses off analytics. Record only a short-lived category for Netlify's success page.
  if (confirmation) {
    try {
      const raw = sessionStorage.getItem(key);
      sessionStorage.removeItem(key);
      if (!raw || location.search || location.hash) return;
      const pending = JSON.parse(raw);
      const age = Date.now() - pending.time;
      if (age < 0 || !(age < 120000) || !Object.values(forms).includes(pending.type)) return;
      lead = pending.type;
    } catch { return; }
  } else {
    document.addEventListener('submit', function (event) {
      const form = event.target;
      if (!(form instanceof HTMLFormElement) || event.defaultPrevented ||
          !Object.prototype.hasOwnProperty.call(forms, form.name) ||
          form.method !== 'post' || form.querySelector('[name="bot-field"]')?.value) return;
      const target = new URL(form.action);
      if (target.origin !== location.origin || !['/submission-received','/submission-received.html'].includes(target.pathname)) return;
      try {
        sessionStorage.setItem(key, JSON.stringify({type:forms[form.name], time:Date.now()}));
      } catch {}
    });
    if (location.search) return;
  }
  const id = 'G-1KS0X1TX0B';
  const origin = 'https://stimpsonrealty.com/';
  let source = '';
  try { source = new URL(document.referrer).origin + '/'; } catch {}
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', id, {
    page_location: origin + (page === 'index' ? '' : page),
    page_title: 'Stimpson Realty | ' + page,
    page_referrer: confirmation ? origin : source,
    send_page_view: !confirmation,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    allow_enhanced_conversions: false
  });
  if (lead) {
    gtag('event', lead === 'market_updates' ? 'sign_up' : 'generate_lead', {form_type:lead});
  } else {
    if (page === 'guide') document.addEventListener('sr-guide-saved', function () {
      gtag('event','generate_lead',{form_type:'buyer_guide'});
    }, {once:true});
    document.addEventListener('click', function (event) {
      const destination = event.target.closest?.('a[href]')?.href;
      if (destination && destination.startsWith('https://search.stimpsonrealty.com/idx/results/'))
        gtag('event','listing_search',{guide_page:page});
      if (destination === 'mailto:stimpsonventures@gmail.com')
        gtag('event','email_click',{contact_type:'agent'});
      const link = event.target.closest?.('a[href^="tel:"]');
      if (link && link.href.replace(/[^0-9]/g,'').replace(/^1/,'') === '7047753208')
        gtag('event','phone_click',{contact_type:'agent'});
    });
  }
  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(script);
})();
</script>`;
for (const page of pages) {
  const path = 'site/' + page + '.html';
  const html = fs.readFileSync(path, 'utf8');
  if (html.includes('id="sr-ga4"')) continue;
  if (!html.includes('</head>')) throw Error('Missing head in ' + path);
  fs.writeFileSync(path, html.replace('</head>', () => tag + '\n</head>'));
}

// Defer placeholder photography until visitors approach the listing cards.
// Live IDX photos are inline custom properties and always take precedence.
const home = 'site/index.html';
const deferPhotos = `<style id="sr-listing-fallback">
html.sr-defer-photos #featured .v6-listing { --listing-photo: none; }
</style>
<script>
(function () {
  if (!('IntersectionObserver' in window)) return;
  const root = document.documentElement;
  function release() { root.classList.remove('sr-defer-photos'); }
  const observer = new IntersectionObserver(function (entries) {
    if (entries.some(function (e) { return e.isIntersecting; })) {
      release();
      observer.disconnect();
    }
  }, {rootMargin:'650px 0px'});
  document.addEventListener('DOMContentLoaded', function () {
    const section = document.getElementById('featured');
    if (section) observer.observe(section);
    else release();
  }, {once:true});
  root.classList.add('sr-defer-photos');
})();
</script>`;
const homepage = fs.readFileSync(home, 'utf8');
if (!homepage.includes('id="sr-listing-fallback"')) {
  fs.writeFileSync(home, homepage.replace('</head>', () => deferPhotos + '\n</head>'));
}
