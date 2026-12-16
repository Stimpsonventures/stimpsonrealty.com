# Stimpson Realty: SEO fixes for Codex

**Site:** https://stimpsonrealty.com
**Repo:** `Stimpsonventures/stimpsonrealty.com`
**Based on:** SEO audit of December 15, 2026, checked against commit `4503f50`

## For Zach

Open the website repo in Codex and send:

> Pull the latest `main` and open `STIMPSON_SEO_FIXES_FOR_CODEX.md` in the repo root. Follow Part 1 on a new branch, run the checks, and show me a summary. Don't merge or deploy until I approve.

Codex can do everything in Part 1. Part 2 is a short list that needs your logins or a decision from you.

**Already done:** the draft note is off the Privacy Policy, Google Analytics is live, and `www.yourhouseidaho.com` now redirects without a security warning.

**The property search (IDX) is protected.** These instructions tell Codex not to touch it, and the check script fails if it does.

---

# Part 1: Instructions for Codex

## Ground rules

1. Pull the latest `main` and create a branch named `seo-fixes`. Do not push to `main`, merge or deploy until Zach approves.
2. Do only the tasks below. Do not redesign, reformat or minify pages, or rewrite other copy.
3. Find code by its content, not line number. Many pages are a few very long lines.
4. Preserve UTF-8 characters such as `®`, `’`, `→` and `☰`.
5. Use only facts in this document. Do not invent business hours, social profiles, coordinates, ratings or license numbers.
6. If a task conflicts with the IDX rules, skip it and report it.

## Do not break the IDX

IDX Broker runs the property search at `search.stimpsonrealty.com`. It loads its header, footer, styles and scripts from this repo, so small changes here can break it.

**Do not edit, rename, move or delete:**

- `site/idx-wrapper.html`
- `site/assets/idx-config.js`
- `site/assets/home-search.js`
- `site/assets/featured-listings.js`
- Anything in `tools/`
- `netlify.toml`
- Any existing file in `site/assets/`. IDX pages load several by exact URL. Adding new files is fine.

**`site/homes.html`: change only its canonical and `og:url` (Task 1).** Leave its embedded base64 logos alone. `tools/build-idx-wrapper.py` requires exactly two of them and fails without them.

**Also leave alone:**

- The `#featured` section and its two scripts in `site/index.html`. Live listings are inserted into that markup.
- The `homes.html?city=...` links on `site/about.html`.
- `noindex` on the IDX wrapper. It has been there since the first version and is staying.
- The value `stimpsonrealty.com/homes.html` in `idx-config.js`. IDX Broker matches it exactly, so do not shorten it to `/homes`.
- Every `<form>`, including field names and `data-netlify` attributes.
- Internal links ending in `.html`. Netlify shortens them when it deploys.

**Do not run** `tools/build-idx-wrapper.py` (it overwrites the wrapper) or `tools/add-analytics.cjs` (Netlify runs it on deploy, and its output should not be committed).

## Task 1: Match canonicals and the sitemap to the live URLs

Live menus link to `/buy`, but canonicals and the sitemap say `/buy.html`. Both load, which sends Google mixed signals.

For these 10 pages, remove `.html` from the URL in the canonical tag, and in `og:url` where the page has one:

`about`, `buy`, `contact`, `financing`, `guide`, `homes`, `privacy`, `resources`, `reviews`, `sell`

Example: `https://stimpsonrealty.com/buy.html` becomes `https://stimpsonrealty.com/buy`.

Make the same change to those 10 URLs in `site/sitemap.xml`. The homepage stays `https://stimpsonrealty.com/`.

## Task 2: Add structured data

Add this just before `</head>` in **both** `site/index.html` and `site/contact.html`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": "https://stimpsonrealty.com/#business",
  "name": "Stimpson Realty",
  "url": "https://stimpsonrealty.com/",
  "telephone": "+1-704-775-3208",
  "email": "stimpsonventures@gmail.com",
  "logo": "https://stimpsonrealty.com/assets/logo-72197d08.png",
  "image": "https://stimpsonrealty.com/assets/social-preview.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2002 Jennie Lee Dr",
    "addressLocality": "Idaho Falls",
    "addressRegion": "ID",
    "postalCode": "83404",
    "addressCountry": "US"
  },
  "areaServed": [
    "Idaho Falls, ID", "Rexburg, ID", "Rigby, ID", "Blackfoot, ID",
    "Ammon, ID", "Shelley, ID", "Pocatello, ID", "Island Park, ID",
    "Arco, ID", "Swan Valley, ID", "Malad City, ID", "St. Anthony, ID"
  ]
}
</script>
```

Add this just before `</head>` in `site/about.html`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://stimpsonrealty.com/about#zach-stimpson",
  "name": "Zach Stimpson",
  "jobTitle": "REALTOR®",
  "url": "https://stimpsonrealty.com/about",
  "image": "https://stimpsonrealty.com/assets/zach-stimpson-contact.jpg",
  "telephone": "+1-704-775-3208",
  "worksFor": {
    "@type": "RealEstateAgent",
    "@id": "https://stimpsonrealty.com/#business",
    "name": "Stimpson Realty",
    "url": "https://stimpsonrealty.com/"
  }
}
</script>
```

Do not add review or rating markup.

## Task 3: Make the pages lighter

The homepage HTML is 4.3 MB and the other main pages are over 1 MB each, mostly because images are embedded as base64.

Work on these 8 pages only: `index`, `about`, `buy`, `contact`, `financing`, `resources`, `reviews`, `sell`. **Skip `homes.html`.**

Decode the embedded images and save them as new WebP files:

| Embedded image | Where | New file | Width | Target size |
|---|---|---|---|---|
| Logo, header and footer | All 8 pages | `site/assets/logo-stimpson.webp` | 520px, keep transparency | Under 60 KB |
| Zach's portrait | `index`, `about` | `site/assets/zach-stimpson-portrait.webp` | Up to 1000px | Under 200 KB |
| Buyer's guide cover | `index` | `site/assets/buyers-guide-preview.webp` | 820px | Under 200 KB |

- Replace only the `src` values. Keep existing classes and alt text.
- Never upscale or crop. Keep the original proportions.
- Do not add `width` or `height` attributes. Some of the current CSS would stretch the image.
- Add `loading="lazy"` to the footer logo and guide cover, but not the header logo.

## Task 4: Mention Idaho Falls at the top of the homepage

In the `site/index.html` hero, change the small line above the headline:

- From: `EAST IDAHO REAL ESTATE`
- To: `IDAHO FALLS & EAST IDAHO REAL ESTATE` (write `&` as `&amp;`)

Keep the headline "Real estate, rooted in relationships." Make sure the line still looks right on a phone.

## Task 5: Add the address to the Contact page

In `site/contact.html`, directly after the email link in the paragraph that starts with **Phone:**, add:

```html
<br/><strong>Address:</strong> 2002 Jennie Lee Dr, Idaho Falls, ID 83404<br/><a href="https://www.google.com/maps/search/?api=1&amp;query=2002+Jennie+Lee+Dr%2C+Idaho+Falls%2C+ID+83404" target="_blank" rel="noopener noreferrer">Get directions</a>
```

## Task 6: Add a branded 404 page

Create `site/404.html` using the layout and styles of `site/submission-received.html`.

- Title: `Page Not Found | Stimpson Realty`
- Headline: `We couldn't find that page.`
- Text: `The page may have moved, or the link may be out of date.`
- Links: Home, Search Homes, Contact
- Include `<meta name="robots" content="noindex">`. Leave out the canonical tag.
- Start every link and asset path with `/` (for example `/homes.html`), because this page can appear at any address.
- Do not add it to the sitemap.

## Task 7: Finish the Privacy Policy wording

In `site/privacy.html`, keep the Google Analytics disclosure and make these two replacements.

**Replace:** `and a real estate CRM for managing inquiries when connected.`

**With:** `and a real estate CRM for managing inquiries. Property search is provided by IDX Broker. If you register, save a home or search, or send an inquiry there, IDX Broker processes the information you provide and shares it with us.`

**Replace:** `Property search functionality may use local browser storage for preferences and visit counts when implemented.`

**With:** `The property search may use cookies or local browser storage to remember preferences, saved homes and visits.`

Set "Last updated" to the date of the change. Tell Zach this wording needs brokerage approval before it goes live.

## Task 8: Small cleanup

1. Create `site/assets/apple-touch-icon.png` at 180 × 180 from `site/assets/favicon.png`. Add `<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">` to the 8 pages in Task 3, plus `guide` and `privacy`. On the 404 page, use `/assets/apple-touch-icon.png`.
2. Add `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image` and `twitter:card` to `site/privacy.html`, following the pattern in `site/guide.html`. Use `https://stimpsonrealty.com/privacy` for `og:url`.
3. Update `README.md`. It still calls this a staging package with MLS placeholders. Say that the site is live, the IDX is connected, and the IDX files above must be handled carefully.

## Task 9: City photos, only if Zach supplies them

The 12 city tiles on the About page load their photos from external websites, which is slow and can break without notice.

If Zach has supplied new photos, compress each to WebP (about 1000px wide, under 200 KB), save it in `site/assets/images/areas/`, and change only that tile's `background-image`. Keep every link and label.

**If he hasn't, leave the tiles as they are and list this as outstanding.** Do not copy the current photos into the repo or choose replacements yourself.

## Check the work

Save this outside the repo as `check-seo.cjs`, then run `node /path/to/check-seo.cjs` from the repo root. Every line must say `PASS`. Fix the site rather than the script.

```js
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 });
const base = git('merge-base', 'origin/main', 'HEAD').trim();
const norm = s => s.replace(/\r\n/g, '\n');
const now = f => fs.existsSync(f) ? norm(fs.readFileSync(f, 'utf8')) : '';
const old = f => norm(git('show', `${base}:${f}`));
let failed = 0;
const check = (name, ok) => { if (!ok) failed++; console.log((ok ? 'PASS  ' : 'FAIL  ') + name); };
const all = (s, re) => JSON.stringify(s.match(re) || []);

const light = 'index about buy contact financing resources reviews sell'.split(' ');
const inner = 'about buy contact financing guide homes privacy resources reviews sell'.split(' ');
const site = 'https://stimpsonrealty.com/';

// IDX protection
const locked = ['site/idx-wrapper.html', 'site/assets/idx-config.js', 'site/assets/home-search.js',
  'site/assets/featured-listings.js', 'tools', 'netlify.toml'];
check('IDX: protected files unchanged', !git('diff', '--name-only', base, '--', ...locked).trim());
check('IDX: no existing asset changed or removed',
  !git('diff', '--name-only', '--no-renames', '--diff-filter=MDT', base, '--', 'site/assets').trim());
check('IDX: homes.html changed only in canonical and og:url',
  now('site/homes.html') === old('site/homes.html').split(site + 'homes.html').join(site + 'homes'));
const featured = /<section[^>]*id="featured"[\s\S]*?<\/section>/g;
check('IDX: homepage listings section unchanged',
  all(now('site/index.html'), featured) === all(old('site/index.html'), featured));
check('IDX: homepage listing scripts present',
  ['assets/idx-config.js', 'assets/featured-listings.js'].every(s => now('site/index.html').includes(s)));
const city = /href="homes\.html\?city=[^"]*"/g;
check('IDX: city links unchanged', all(now('site/about.html'), city) === all(old('site/about.html'), city));

// Forms and analytics
const form = /<form[\s\S]*?<\/form>/g;
for (const p of ['contact', 'sell', 'resources', 'guide', 'index'])
  check(`Forms unchanged: ${p}`, all(now(`site/${p}.html`), form) === all(old(`site/${p}.html`), form));
check('Analytics build output not committed', light.every(p => !now(`site/${p}.html`).includes('id="sr-ga4"')));

// SEO fixes
const map = now('site/sitemap.xml');
for (const p of inner) {
  const h = now(`site/${p}.html`);
  const tag = (h.match(/<link[^>]*rel="canonical"[^>]*>/g) || []);
  const og = h.match(/<meta[^>]*property="og:url"[^>]*>/g) || [];
  check(`Canonical, og:url and sitemap: ${p}`, tag.length === 1 && tag[0].includes(`"${site}${p}"`) &&
    og.length === 1 && og[0].includes(`"${site}${p}"`) && map.includes(`<loc>${site}${p}</loc>`));
}
check('Sitemap has 11 URLs and no .html', (map.match(/<loc>/g) || []).length === 11 && !map.includes('.html'));
for (const [p, type] of [['index', 'RealEstateAgent'], ['contact', 'RealEstateAgent'], ['about', 'Person']]) {
  let ok = false;
  try {
    ok = JSON.parse(now(`site/${p}.html`).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@type'] === type;
  } catch {}
  check(`Structured data: ${p}`, ok);
}
for (const p of light) {
  const h = now(`site/${p}.html`);
  check(`No embedded images, under 150 KB: ${p}`, !h.includes(';base64,') && Buffer.byteLength(h) < 150000);
}
for (const [f, kb] of [['logo-stimpson.webp', 60], ['zach-stimpson-portrait.webp', 200],
  ['buyers-guide-preview.webp', 200], ['apple-touch-icon.png', 60]])
  check(`Asset: ${f}`, fs.existsSync(`site/assets/${f}`) && fs.statSync(`site/assets/${f}`).size <= kb * 1024);
const missing = [...light, 'guide', 'privacy', '404'].flatMap(p =>
  [...now(`site/${p}.html`).matchAll(/(?:src|href)="\/?(assets\/[^"?#]+)/g)]
    .filter(m => !fs.existsSync('site/' + m[1])).map(m => `${p}: ${m[1]}`));
check('Image and file references exist ' + missing.join(', '), !missing.length);
check('Homepage mentions Idaho Falls above headline', now('site/index.html').includes('IDAHO FALLS &amp; EAST IDAHO REAL ESTATE'));
check('Contact page has address and directions', now('site/contact.html').includes('<strong>Address:</strong> 2002 Jennie Lee Dr'));
const nf = now('site/404.html');
check('404 page', nf.includes('noindex') && !nf.includes('rel="canonical"') && !/(?:href|src)="(?!\/|https?:|tel:|mailto:)/.test(nf));
const pv = now('site/privacy.html');
check('Privacy wording', pv.includes('IDX Broker') && pv.includes('Google Analytics') && !/when (connected|implemented)/.test(pv));

console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
process.exit(failed ? 1 : 0);
```

Then look at the 8 lighter pages and the 404 page at phone and desktop widths. Compare the logos, portrait and guide cover with the live site.

**About preview links:** on a local or Netlify preview, the Search Homes page shows the simpler search form. That is expected, because the full form only appears on `stimpsonrealty.com`. It is not a bug to fix.

## Report back to Zach

Before asking for approval to go live, give him:

1. What changed, by task number
2. The check results
3. Anything skipped, and why
4. The outstanding items from Part 2

## After Zach approves and the site is live

Check on `https://stimpsonrealty.com`:

- [ ] Search Homes shows the full search form, and a search returns results
- [ ] A city tile on the About page opens listings for that city
- [ ] The homepage shows three live listings with photos and prices
- [ ] A listing page has the right header, footer, logo and photo of Zach
- [ ] The full map search opens
- [ ] A made-up address shows the new 404 page
- [ ] The page source of `/buy` shows the canonical `https://stimpsonrealty.com/buy`

If any property search check fails, revert the change first and investigate second.

---

# Part 2: For Zach

These need your accounts or your decision. Codex should not attempt them from the repo alone.

1. **Supply city photos** for the 12 About page tiles. Your own photos of each area are ideal. Hosting them on the site makes the page faster and more reliable.
2. **Get brokerage approval** on the Privacy Policy wording in Task 7.
3. **Set up Google Search Console**, if you haven't, and submit `https://stimpsonrealty.com/sitemap.xml`.

# Decided or saved for later

- **Listing pages stay out of Google.** The IDX pages keep `noindex`. The same MLS listings appear on many sites, so this is a reasonable default. It can be revisited for individual listing pages.
- **Business hours and social profiles** are left out for now.
- **City pages** for Idaho Falls, Rexburg, Rigby and Ammon are the best next step for local rankings. Each needs original local content, so they are a separate project.
- **The Search Homes page stays heavier** than the others. Slimming it means changing the IDX wrapper builder too.
