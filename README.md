# VepVo.com landing page

A responsive static website for Cloudflare Pages.

## Files
- `index.html` — page structure, SEO and Open Graph metadata
- `style.css` — responsive design
- `script.js` — small year/footer behavior
- `assets/` — logo, abstract V artwork, favicon and 1200x630 social preview image

## Confirmed outbound links
- BUY NOW: https://www.spaceship.com/s/buy/vepvo.com/H9MZj93hFT3bJ3ur
- MAKE AN OFFER: https://www.spaceship.com/domain-search/domains/?query=Vepvo.com

## Before publishing
The displayed Buy It Now price is set to `$3,300`, following the approved design reference. If the live Spaceship price differs, update the price text in `index.html` before publishing.

## Publish from Android
1. Extract this ZIP on your phone.
2. Create a GitHub repository and upload the contents of the `VEPVO` folder (upload the files and the `assets` folder, not the outer ZIP).
3. In Cloudflare, open **Workers & Pages → Create application → Pages → Connect to Git**.
4. Select the repository. Framework preset: **None**. Build command: leave blank. Build output directory: `/`.
5. Deploy. Then add `vepvo.com` as a custom domain in the Pages project and follow Cloudflare's DNS instructions.
6. Enable/confirm SSL/TLS in Cloudflare.

## Social preview
The page includes Open Graph and Twitter metadata pointing to `/assets/vepvo-og.png`. Social platforms and domain-search sites decide independently whether and when to fetch and display previews; appearance is not guaranteed.
