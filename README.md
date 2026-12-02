# UGC Creator Portfolio

A one-page portfolio site for a UGC (user-generated content) ad creator. It is built to turn a brand manager's 60-second visit into an inquiry. The page reads like a 60-second ad: hook (hero video), proof (stats, logos, hooks reel, video grid, results, testimonials), offer (about, services, packages, process, FAQ), CTA (contact).

- Plain HTML + CSS + vanilla JS. No build step, no frameworks, no dependencies.
- Built for GitHub Pages (served from the repo root of `main`).
- All paths are relative, so it works at `https://<user>.github.io/<repo>/` and on a custom domain.
- Design spec: `docs/planning/02-design.md`. Content strategy: `docs/planning/01-brainstorm.md`.

```
index.html               the whole page (copy lives here in <!-- ===== EDIT: … ===== --> blocks)
css/styles.css           all styles (tokens at the top)
js/main.js               all behavior
assets/data/videos.js    THE video list (hero, hooks reel, portfolio grid)
assets/video/            hero/ hooks/ previews/ full/ captions/
assets/posters/          poster images (.webp)
assets/img/              creator/ logos/ testimonials/ og/
assets/docs/             media-kit.pdf
favicon.svg
.nojekyll                tells GitHub Pages to serve files as-is
```

---

## Preview locally

From the project folder:

```bash
python -m http.server 8000
```

Then open http://localhost:8000. (Opening `index.html` directly also works, but a local server is closer to how GitHub Pages behaves.)

Open the browser console: the site logs `[Portfolio] N placeholders left`. That number must reach **0** before launch.

---

## Replace the placeholders (launch checklist)

Every placeholder is visible on the page with a yellow dashed highlight (`<span class="ph">`) or a "Placeholder" label (`data-placeholder`). Search the project for `PLACEHOLDER`, `class="ph"`, `data-placeholder` and `[` to find them all. When you replace a text placeholder, remove the `<span class="ph">…</span>` wrapper and the brackets.

- [ ] **Name / wordmark**: `[Your Name]` in the nav, footer, hero, About sticker, testimonial 2, footer mega wordmark.
- [ ] **Meta**: `<title>`, meta description, `og:title`, `og:description`, `og:image` (must be an absolute URL, e.g. `https://yourname.com/assets/img/og/og-image.jpg`, 1200×630 JPG).
- [ ] **Availability month**: "Booking for [January]" in the nav, hero, contact and footer. Keep it current.
- [ ] **Hero**: niche in the headline, location eyebrow, fit line (age, city, languages, shipping), 3–4 niche stickers, micro-proof numbers, the "hook rate 42%" annotation.
- [ ] **Stats**: only numbers you can back up. Update both the visible number and the `visually-hidden` text, plus `data-count` / `data-decimals`. New creator? See the honest alternatives in the design spec (section 10.3).
- [ ] **Brand logos**: real brands only, with permission. Replace each `<li>` with `<li><img src="assets/img/logos/brand-01.svg" alt="Brand name" height="36"></li>`. Fewer than 4 real brands? Delete the marquee and un-comment the fallback line under it.
- [ ] **Hooks reel**: lead numbers ([12] hooks, [30] seconds, [3] variations) and the 6 example hook lines.
- [ ] **Videos**: see "Add videos" below.
- [ ] **Case studies**: brand/category, brief, what you made, metrics, beat-bar timings (`flex:` = seconds), source tag. `data-video-id` sets which video the thumbnail opens.
- [ ] **Testimonials**: **real quotes only, with permission. Never invent them.** Replace or delete the 3 sample cards (and their "Sample quote" tape).
- [ ] **About**: headshot + setup photo (`assets/img/creator/`, see the comment above the About section for the `<img>` markup), bio, quick facts, setup, fun facts.
- [ ] **Packages**: starting prices `[$XXX]`, add-on prices, turnaround, payment terms.
- [ ] **Process / FAQ**: timings and answers. Also update the FAQ JSON-LD in `<head>`.
- [ ] **Email**: replace `hello@yourname.com` everywhere (mailto links, copy button `data-email`, form `data-fallback-email`, rate-card link).
- [ ] **Contact form endpoint**: see below.
- [ ] **Booking link**: replace `href="#"` on "Book a 15-min call" with your Cal.com/Calendly URL and remove the `[Cal.com URL]` label and `data-placeholder`.
- [ ] **Social links**: TikTok, Instagram, YouTube, LinkedIn (3 places: mobile menu, contact, footer). Replace `href="#"`, change the `aria-label` to just the network name, remove `data-placeholder`.
- [ ] **Media kit**: add `assets/docs/media-kit.pdf` (one page, ≤ 2–3 MB).
- [ ] **Hero poster preload**: once `assets/posters/hero.webp` exists, un-comment the `<link rel="preload">` in `<head>`.
- [ ] Console shows `[Portfolio] 0 placeholders left` (no warning at all).

---

## Add videos

Everything video-related lives in **`assets/data/videos.js`**. You never touch the HTML for videos.

### 1. Compress the files (ffmpeg)

Install [ffmpeg](https://ffmpeg.org/), then for each video:

```bash
# Grid preview: first 5s, muted, 720x1280, ~800KB
ffmpeg -ss 0 -i input.mp4 -t 5 -an \
  -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,fps=30" \
  -c:v libx264 -profile:v high -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart \
  assets/video/previews/v01-preview.mp4

# Full video with audio (opens in the lightbox)
ffmpeg -i input.mp4 \
  -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280" \
  -c:v libx264 -profile:v high -preset slow -crf 23 -maxrate 2.5M -bufsize 5M -pix_fmt yuv420p \
  -c:a aac -b:a 128k -movflags +faststart \
  assets/video/full/v01.mp4

# Poster from the hook frame (0.5s in), WebP
ffmpeg -ss 0.5 -i input.mp4 -frames:v 1 \
  -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280" \
  -c:v libwebp -quality 78 assets/posters/v01.webp
```

Size targets: hero loop ≤ 1.2 MB (4–6 s, no audio), grid previews ≤ 1–1.5 MB (aim for 800 KB), full videos ≤ 8–10 MB, posters 50–100 KB. Burn captions into the videos so they work on mute; trim dead air so the hook is in the first second. Optional: add a WebVTT captions file in `assets/video/captions/v01.vtt`.

GitHub limits: files over 50 MB warn, over 100 MB are blocked; keep the repo under ~500 MB. When the library grows, host `full/` videos on a CDN (Bunny, Cloudinary, R2) and just change the `full:` URLs.

### 2. Add an entry to `window.VIDEOS`

Order in the list = order on the page. Only content types with **2 or more** videos get a filter chip.

```js
{
  id: "v15",                    // matches the file names: v15-preview.mp4, v15.mp4, v15.webp
  placeholder: false,           // true = draw the placeholder tile and never load files
  gradient: 3,                  // 1–6: background while the poster loads
  type: "testimonial",          // testimonial | unboxing | tutorial | demo | grwm | before-after | voiceover | hooks
  niche: "skincare",
  title: "Vitamin C Serum",
  brand: "Glowbase Skin",       // or "DTC skincare brand" under NDA
  duration: "0:24",
  result: "1.8M views · Spark Ad",   // "" to hide
  spec: false,                  // true = "Spec" badge (made for a product you bought, not a client)
  hookLine: "My skin was SO dull until…",
  preview: "assets/video/previews/v15-preview.mp4",
  full: "assets/video/full/v15.mp4",
  poster: "assets/posters/v15.webp",
  captions: "assets/video/captions/v15.vtt",   // optional, "" if none
  brief: { goal: "Drive trial of a new SKU", angle: "Problem → solution", hook: "My skin was SO dull until…", made: "1 video + 3 hooks" },
  metrics: [ { value: "38%", label: "hook rate" }, { value: "1.9%", label: "CTR" } ],
  source: "Brand-reported",
  link: ""                      // optional "View on TikTok" URL
}
```

Text in `[square brackets]` is shown as a highlighted placeholder, so remove the brackets once the text is real. If `placeholder` is `false` but a file is missing, the card falls back to the placeholder art automatically.

**Hero video and hooks reel** are set in `window.FEATURED` in the same file (`hero.loopMp4`, optional `hero.loopWebm`, `hero.full`, `hooks.preview`, `hooks.full`, optional `hooks.cues` for the "HOOK 03 / 12" counter). Set their `placeholder` to `false` once the files exist.

**Settings** (`window.CONFIG`): `maxPlaying` (never more than 3 muted previews at once), `mobileAutoPreview`, and how many cards show before "Show all".

**Updating a file that already shipped**: GitHub Pages caches for ~10 minutes. Add a version to the path (`v01-preview.mp4?v=2`) so visitors get the new one.

**Tailored links for pitches**: `?type=testimonial` pre-selects a filter, e.g. `https://yourname.com/?type=unboxing#work`. `?package=growth` pre-fills the contact message.

---

## Set up the contact form

The form posts to [Formspree](https://formspree.io) (free tier works; no backend needed).

1. Create a Formspree account and a new form. Copy its ID (the part after `/f/`, e.g. `xyzabcd`).
2. In `index.html`, find `action="https://formspree.io/f/[PLACEHOLDER_FORM_ID]"` and replace `[PLACEHOLDER_FORM_ID]` with your ID.
3. Replace `data-fallback-email="hello@yourname.com"` on the same `<form>` with your email.
4. Submit a test inquiry from the live site and confirm it in Formspree (the first submission may ask you to verify).

How it behaves:
- JavaScript validates name, email and brand, then sends the form with `fetch` and shows the success panel in place. Without JavaScript the form posts normally.
- Spam: a hidden `_gotcha` honeypot field is included (Formspree uses it automatically).
- **Until the endpoint is set**, submitting opens the visitor's email app with the form contents pre-filled (`mailto:` fallback), and a notice explains why.
- If Formspree is down, an error banner shows your email address. The email is also always visible next to the form with a copy button.

Another form service (Web3Forms, Basin, Getform) works the same way: change the `action` URL; the service must accept a `POST` with `Accept: application/json`.

---

## Deploy with GitHub Pages

1. Push the repo to GitHub with `index.html` at the root of the `main` branch.
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
3. Wait a minute, then open `https://<user>.github.io/<repo>/`.
4. Optional custom domain: Settings → Pages → Custom domain (this creates a `CNAME` file), then add the DNS records GitHub shows and tick **Enforce HTTPS**. Update `og:image` to the new absolute URL.

`.nojekyll` is already in the root so GitHub serves every file as-is.

---

## Before launch

- [ ] Placeholder count in the console is 0.
- [ ] Check the page at 390, 768, 1024, 1280 and 1440 px wide. On a phone, the hero video, headline and both buttons fit on the first screen.
- [ ] With "Reduce motion" turned on in the OS, nothing autoplays or slides.
- [ ] Lighthouse (mobile): performance and accessibility ≥ 90.
- [ ] Share the link in Slack/iMessage to check the preview card.
