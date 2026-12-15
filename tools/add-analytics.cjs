// Netlify build only. Keep tracking out of IDX wrappers and confirmation pages.
const fs = require('node:fs');
const pages = 'index about buy contact financing guide homes privacy resources reviews sell'.split(' ');
const tag = `<script id="sr-ga4">
(function () {
  if (!['stimpsonrealty.com', 'www.stimpsonrealty.com'].includes(location.hostname) ||
      location.search || window.top !== window || navigator.globalPrivacyControl) return;
  const page = location.pathname.replace(/^\\//, '').replace(/\\/$/, '').replace(/\\.html$/, '') || 'index';
  if (!${JSON.stringify(pages)}.includes(page)) return;
  const id = 'G-1KS0X1TX0B';
  const origin = 'https://stimpsonrealty.com/';
  let source = '';
  try { source = new URL(document.referrer).origin + '/'; } catch {}
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', id, {
    page_location: origin + (page === 'index' ? '' : page + '.html'),
    page_title: 'Stimpson Realty | ' + page,
    page_referrer: source,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    allow_enhanced_conversions: false
  });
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
