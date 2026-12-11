#!/usr/bin/env python3
"""Regenerates site/idx-wrapper.html from site/homes.html.

IDX Broker fetches the wrapper from its public URL and serves its own pages
(search results, map, listing details) between the idxStart/idxStop markers.
Because the result is served from IDX Broker's domain, every URL in the wrapper
must be absolute, and the page should stay light (no base64 images).

Run after changing the shared header/footer, or when the site's public address
changes:  python3 tools/build-idx-wrapper.py [https://stimpsonrealty.com]
"""
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = (sys.argv[1] if len(sys.argv) > 1 else "https://stimpsonrealty.com").rstrip("/")
src = (ROOT / "site/homes.html").read_text()

styles = "".join(re.findall(r"<style[^>]*>.*?</style>", src, re.S))
header = re.search(r"<header class=\"nav\">.*?</header>", src, re.S).group(0)
footer = re.search(r"<footer>.*?</footer>", src, re.S).group(0)
mobile = re.search(r"<div class=\"mobile-actions\">.*?</div>", src, re.S).group(0)

chrome = header + "\n@@IDX@@\n" + footer + mobile
# Embedded base64 logos -> hosted files (header and footer artwork differ).
import base64, hashlib
def extract(m):
    ext = {"jpeg": "jpg", "svg+xml": "svg"}.get(m.group(1), m.group(1))
    data = base64.b64decode(m.group(2))
    name = "logo-%s.%s" % (hashlib.sha1(data).hexdigest()[:8], ext)  # same artwork -> one file
    (ROOT / "site/assets" / name).write_bytes(data)
    return 'src="%s/assets/%s"' % (BASE, name)
chrome, n = re.subn(r'src="data:image/([a-z+]+);base64,([^"]+)"', extract, chrome)
assert n == 2, "expected nav + footer logo, found %d" % n
# Relative links and assets -> absolute.
chrome = re.sub(r'(href|src)="(?!https?:|//|#|mailto:|tel:|data:)([^"]*)"', lambda m: '%s="%s/%s"' % (m.group(1), BASE, m.group(2)), chrome)
styles = re.sub(r"url\((['\"]?)(assets/)", lambda m: "url(%s%s/%s" % (m.group(1), BASE, m.group(2)), styles)
chrome = chrome.replace('class="active" href', 'class="active" aria-current="location" href', 1)

idx_css = """<style id="idx-wrapper-scope">
/* IDX Broker's pages read these colour settings; this is what makes them match the site. */
html:root{--idx-primary-color:#8a6410;--idx-button-color:#111;--idx-button-text-color:#fff;--idx-secondary-color:#625d54;--idx-secondary-button-color:#625d54;--idx-darkest-gray:#171717;--idx-lightest-gray:#f3f0e8;--idx-stroke-gray:#d9d4c8;--idx-font-family:Arial,Helvetica,sans-serif;--swiper-theme-color:#d6a52d}
/* Keeps the site's display typography from blowing up IDX Broker's own markup. */
.idx-shell{background:#fff;color:#171717;padding:36px 4.5vw 70px;min-height:60vh}
.idx-shell h1,.idx-shell h2,.idx-shell h3,.idx-shell h4{font-size:revert;line-height:1.25;letter-spacing:normal;margin:revert}
.idx-shell h1::after{content:none}
.idx-shell img{transition:none}
.idx-shell button,.idx-shell .btn,.idx-shell a:hover{box-shadow:none;transform:none}
.idx-shell #IDX-main,.idx-shell #IDX-main input,.idx-shell #IDX-main select,.idx-shell #IDX-main textarea,.idx-shell #IDX-main button{font-family:Arial,Helvetica,sans-serif}
/* Buttons: square corners and the site's gold on hover. */
.idx-shell #IDX-main .IDX-btn,.idx-shell #IDX-main .IDX-btn--rounded,.idx-shell #IDX-main #IDX-formSubmit,.idx-shell #IDX-main #IDX-submitBtn{border-radius:0}
.idx-shell #IDX-main.IDX-wrapper-standard .IDX-btn.IDX-btn__PL:hover,.idx-shell #IDX-main #IDX-formSubmit:hover,.idx-shell #IDX-main #IDX-submitBtn:hover{background-color:#d6a52d;border-color:#d6a52d;color:#111}
.idx-shell .idx-pagination li.IDX-active,.idx-shell .idx-pagination li.IDX-active a{color:#fff}
.idx-shell #IDX-detailsTopNav a,.idx-shell #IDX-detailsHeaderActions a,.idx-shell #IDX-leadToolsBar a{color:#fff}
/* Map search page: tabs and result-count pill are not covered by the colour settings. */
.idx-shell #IDX-main .idx-nav-button{background-color:#111;border-color:#111;color:#fff;border-radius:0}
.idx-shell #IDX-main .idx-nav-button.idx-nav-button__active,.idx-shell #IDX-main .idx-nav-button:hover{background-color:#d6a52d;border-color:#d6a52d;color:#111;opacity:1}
.idx-shell #IDX-main #listing-results-count__chip{background-color:#111;color:#fff}
/* Sign-up and login pages use an older template with its own blue links and notice box. */
.idx-shell #IDX-main.IDX-category-user a,.idx-shell #IDX-main.IDX-category-user a span,.idx-shell #IDX-main.IDX-category-user a i{color:#8a6410}
.idx-shell #IDX-main .IDX-alert-info,.idx-shell #IDX-main .IDX-alert-info p{background-color:#f3f0e8;border-color:#d9d4c8;color:#171717}
/* Contact page: the agent details column was narrower than its text and clipped it. */
.idx-shell #IDX-contactInformation{flex:0 0 250px;min-width:250px;justify-content:start;overflow:visible}
.idx-shell #IDX-contactInfo{overflow-wrap:anywhere}
/* Registration pop-up (IDX Broker adds it to the page body, outside .idx-shell). */
.ui-widget-overlay{background:#000!important;opacity:.75!important}
.ui-dialog.IDX-registrationModal{font-family:Arial,Helvetica,sans-serif;border:0;border-radius:0;padding:0;background:#fff;box-shadow:0 30px 80px rgba(0,0,0,.6);max-width:calc(100vw - 32px)}
.IDX-registrationModal .ui-dialog-titlebar{background:#111;border:0;border-radius:0;padding:18px 24px;border-bottom:3px solid #d6a52d}
.IDX-registrationModal .ui-dialog-title{float:none;margin:0;font-size:16px;font-weight:900;letter-spacing:.12em;text-transform:uppercase;color:#fff}
.IDX-registrationModal .ui-dialog-titlebar-close{top:50%;right:18px;margin-top:-10px;opacity:.8;filter:invert(1)}
.IDX-registrationModal #IDX-registration{padding:22px 24px;color:#171717;font-size:14px;line-height:1.5;background:#fff}
.IDX-registrationModal label{font-size:11px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:#625d54}
.IDX-registrationModal input[type=text],.IDX-registrationModal input[type=email],.IDX-registrationModal input[type=tel],.IDX-registrationModal input[type=password]{width:100%;box-sizing:border-box;padding:11px 12px;margin-top:4px;border:1px solid #d9d4c8;border-radius:0;font-size:15px;font-family:inherit;background:#fff;color:#171717}
.IDX-registrationModal #IDX-submitBtn,.IDX-registrationModal .IDX-btn-primary{display:block;width:100%;background:#111;color:#fff;border:1px solid #111;border-radius:0;padding:15px;margin-top:6px;font-size:12px;font-weight:900;letter-spacing:.14em;text-transform:uppercase;font-family:inherit;cursor:pointer}
.IDX-registrationModal #IDX-submitBtn:hover,.IDX-registrationModal .IDX-btn-primary:hover{background:#d6a52d;border-color:#d6a52d;color:#111}
.IDX-registrationModal a{color:#8a6410}
@media(max-width:760px){.idx-shell{padding:24px 16px 56px}.idx-shell #IDX-contactInformation{flex:1 1 auto;min-width:0}}
</style>"""

body = chrome.replace("@@IDX@@", '<main class="idx-shell">\n<div id="idxStart"></div>\n<div id="idxStop"></div>\n</main>')
menu_js = """<script>document.querySelectorAll('.menu').forEach(m=>{
  const nav=m.parentElement.querySelector('nav');
  if(!nav)return;
  nav.id=nav.id||'sr-site-navigation';
  m.setAttribute('aria-controls',nav.id);
  const show=open=>{
    nav.classList.toggle('open',open);
    m.setAttribute('aria-expanded',String(open));
  };
  show(false);
  m.addEventListener('click',()=>show(!nav.classList.contains('open')));
  m.parentElement.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&nav.classList.contains('open')){show(false);m.focus();}
  });
});</script>"""

assets = ROOT / "tools"
round_css = (assets / "idx-round10.css").read_text(encoding="utf-8")
round_css += "\n" + (assets / "idx-approved.css").read_text(encoding="utf-8")
round_css += "\n" + (assets / "idx-layout.css").read_text(encoding="utf-8")
round_js = (assets / "idx-round10.js").read_text(encoding="utf-8")
round_js += "\n" + (assets / "idx-layout.js").read_text(encoding="utf-8")
registration_css = (assets / "idx-registration.css").read_text(encoding="utf-8")
registration_js = (assets / "idx-registration.js").read_text(encoding="utf-8")
out = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"/><meta content="width=device-width,initial-scale=1" name="viewport"/>
<title>Property Search | Stimpson Realty</title>
<meta name="robots" content="noindex"/>
<link rel="icon" type="image/png" href="{BASE}/assets/favicon.png"/>
{styles}
{idx_css}
<style>{round_css}</style>
<style>{registration_css}</style>
</head><body>
{body}
{menu_js}
<script>{round_js}</script>
<script>{registration_js}</script>
</body></html>
"""
assert "base64," not in out and 'href="homes.html' not in out
(ROOT / "site/idx-wrapper.html").write_text(out)
print("wrote site/idx-wrapper.html (%d KB), base %s" % (len(out) // 1024, BASE))
