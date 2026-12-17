# Stimpson Realty

[Stimpson Realty](https://stimpsonrealty.com/) is live with IDX Broker connected at search.stimpsonrealty.com. Preserve site/idx-wrapper.html, site/homes.html and its embedded logos, site/assets/ (especially idx-config.js, home-search.js and featured-listings.js), tools/ and netlify.toml. Changes can disrupt live search, featured listings and the shared header and footer.

## Site features
- Four approved Google review excerpts, with links to read more and submit reviews
- Contact, valuation, and market-update forms marked up for Netlify Forms, with real field names and confirmation page
- Buyer-guide Option B frontend and serverless backend prepared (see `DEPLOYMENT_CHECKLIST.md`)
- Privacy policy draft, SEO titles/descriptions, canonical links, sitemap, robots, favicon and social preview
- Header and footer logos, Navica links preserved

## Live services required
- Netlify Functions, Netlify Forms detection, email provider, domain DNS and HTTPS
- Secret `GUIDE_TOKEN_SECRET`, `RESEND_API_KEY`, `GUIDE_FROM_EMAIL`, and private R2 object-storage credentials
- Confirm Google URLs, compliance approval, actual email deliverability and mobile browser tests
- MLS/IDX authorized feed and real property-registration gate integration

See `DEPLOYMENT_CHECKLIST.md` for detailed testing.
