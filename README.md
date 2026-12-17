# HookBanao — Urdu Reel Hook & Caption Maker

Live domain: https://hookbanao.com (registered 17 December 2026 on Porkbun,
expires 17 December 2027). GitHub Pages custom domain via the `CNAME` file.

Free, no-login web tool for TikTok, Instagram Reels and YouTube Shorts creators.
Enter a topic, pick category, language (Roman Urdu, Urdu script, English),
platform and tone — get 10 ready-to-copy hooks, 5 captions (with character
count) and 3 hashtag sets (max 5 hashtags each). Shuffle for fresh combinations.

- Single static page (`index.html`), inline CSS/JS, no external APIs,
  trackers or ads. Everything runs in the browser.
- Template-based generation; no AI API, no data leaves the device.
- SEO: meta description/keywords, Open Graph, JSON-LD, FAQ section.
- Disclaimer on page: no guarantee of views or virality.

Made by [Mkayzee](https://www.instagram.com/mkayzee__/).

## AdSense-ready pages

`privacy.html`, `about.html`, `contact.html`, `terms.html`, plus footer links
to them in `index.html`, prepared for a future Google AdSense application
(not yet applied for). Contact route shown on the pages is Instagram
@mkayzee__ (no personal email published).

## Publish (GitHub Pages)

1. Create an empty public repository named `urdu-reel-hook-maker`
   (do not tick "Add a README").
2. Push `index.html` and `README.md` to `main`.
3. Repo Settings → Pages → Branch: `main`, `/ (root)` → Save.
4. Site goes live at
   https://kashaanzafar400-blip.github.io/urdu-reel-hook-maker/
5. Custom domain: `CNAME` file contains `hookbanao.com`; Porkbun DNS needs
   GitHub Pages A records (185.199.108.153, 185.199.109.153, 185.199.110.153,
   185.199.111.153) for the apex and a `www` CNAME to
   `kashaanzafar400-blip.github.io`, then Settings → Pages → Custom domain
   `hookbanao.com` → Save, and Enforce HTTPS once the certificate is ready.
