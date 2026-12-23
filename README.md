# Vikas Dimaniya

The website at https://vikasdimaniya.com. It is plain HTML and CSS with no build step and no JavaScript.

- `public/index.html` is the whole page. Its styles are at the top of the file.
- `www-redirect/` is a small Cloudflare Worker. It sends http and www addresses to the plain https domain for this site, Aqlio, Kreylo and Follow Uppers. Publish it with `npx wrangler deploy` from inside that folder.
- `public/og.png` is the picture people see when the link is shared.
- `public/llms.txt` is a short summary for AI search tools.

After a text change, also update the matching text in the `application/ld+json` line of `index.html` and the date in `sitemap.xml`.

## Preview

    npx wrangler dev

## Publish

    npx wrangler deploy

This puts the site on Cloudflare at vikasdimaniya.com. The settings are in `wrangler.jsonc`.

The font is Saira, under the SIL Open Font License (`public/fonts/OFL.txt`).
