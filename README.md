# PakTax Desk — static website (HTML / CSS / JS)

Plain static site (no PHP, database or build step). Open `index.html`, or upload the whole
folder to any web host.

## Pages
Home · Tax Calculator · WHT Rates · Notices · Tools · Links · **Disclaimer** · **Privacy Policy** · Contact us
(+ `404.html`). Tools open from `tools.html` as 18 standalone pages in `tools/`.

## Structure
```
*.html                 one file per page
images/                logo-mark.svg (header logo), favicon.svg
css/
  base.css             colours, fonts, typography
  layout.css           header/logo, menu, footer, print rules
  pages.css            Home, Links, Contact, Privacy/Disclaimer, calculator notes
  tax-calculator.css   wht-calculator.css   notices.css   tools.css
  tool-base.css        tool-topbar.css       (shared by the tool pages)
  tools/               one stylesheet per tool
js/
  config.js            ** the one file to edit: contact form + API keys **
  main.js              mobile menu, footer year
  tax-calculator.js    income tax calculator (slabs + section 4AB surcharge)
  wht-data.js          all WHT rates/slabs, Tax Years 2021-2027  (edit rates here)
  wht-calculator.js    WHT calculator logic
  notices-data.js      notice sections + draft replies           (add notices here)
  notices.js           search / filter / copy / print
  print-helper.js      "Print / Save as PDF" button under results
  tools-page.js        search box on the Tools page
  contact.js           contact form validation + sending
  tools/               one script per tool
_unused/               Word to PDF and Excel to PDF (not functional on a static host)
robots.txt
```

## Before you go live
1. **Brand name / logo** — "PakTax Desk" and `images/logo-mark.svg` are original placeholders.
   To rename, search & replace "PakTax Desk" (and the `<span>` split "Pak<span>Tax</span> Desk")
   in the `*.html` files, `css/tool-topbar.css` usage and `images/*.svg`.
   The logo is deliberately NOT the official FBR/IRIS emblem.
2. **Contact form** — in `js/config.js` set `formEndpoint` (Formspree, Getform, Web3Forms...);
   if empty, the form opens the visitor's email app addressed to `contactEmail`.
3. **Footer social icons** — Twitter, Instagram, YouTube, LinkedIn, WhatsApp have no URL yet
   (search `TODO`).
4. **Domain-specific files** — add `sitemap.xml` and the `Sitemap:` line in `robots.txt`.

## Google AdSense checklist
- Privacy Policy (with the required Google advertising/cookie disclosures), Disclaimer and
  Contact pages are included and linked from every page.
- After approval, add your AdSense script to the `<head>` of each page and upload `ads.txt`
  to the site root (`google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`).
- Visitors in the EEA/UK/Switzerland need a Google-certified consent banner (CMP) before
  personalised ads — add one when you enable ads.
- AdSense also looks for substantial original content: consider adding explanatory articles
  (e.g. "How salaried tax slabs work", "Understanding withholding tax sections").
- Once ads are live, the Privacy Policy statement "the Site itself sets no cookies" is still
  accurate for the site's own code, but keep section 4 in place.

## Known limitations
- Several tools load libraries from public CDNs, so they need an internet connection.
- Currency converter keys are visible in the browser (they came from your old plugin).
