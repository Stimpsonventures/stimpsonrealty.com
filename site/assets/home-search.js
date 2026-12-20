// One search interface. The standalone link also works without JS or if the embed fails.
(() => {
  const idx = window.StimpsonIDX;
  const frame = document.getElementById('fullSearch');
  const link = document.getElementById('advancedFallback');
  const status = document.getElementById('searchMessage');
  if (!frame || !link || !status || !idx?.live) return;

  const city = new URLSearchParams(location.search).get('city')?.trim();
  if (city && idx.cityId(city)) {
    location.replace(idx.resultsUrl({city}));
    return;
  }
  const origin = new URL(link.href).origin;
  status.textContent = 'Loading property search…';
  link.hidden = true;
  const fallback = setTimeout(() => {
    status.textContent = '';
    link.hidden = false;
  }, 8000);
  // IDX sends height notifications only to the canonical site. Other hosts
  // need a scrollable frame once loaded, including local and Netlify previews.
  if (location.origin !== 'https://stimpsonrealty.com') {
    frame.addEventListener('load', () => {
      if (frame.style.visibility === 'visible' || !frame.src) return;
      clearTimeout(fallback);
      status.textContent = '';
      frame.style.height = '560px';
      frame.style.visibility = 'visible';
      link.hidden = false;
    }, {once:true});
  }
  window.addEventListener('message', event => {
    if (event.origin !== origin || event.source !== frame.contentWindow) return;
    const height = event.data?.searchHeight;
    if (!Number.isInteger(height) || height <= 0) return;
    clearTimeout(fallback);
    status.textContent = '';
    link.hidden = true;
    frame.style.height = height + 'px';
    frame.style.visibility = 'visible';
  });
  frame.src = link.href + '#home-search';
})();
