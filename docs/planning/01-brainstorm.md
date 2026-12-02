# 01 — Brainstorm: UGC Creator Portfolio (Content & Section Strategy)

> **Audience:** brand managers, creator/influencer marketing managers, agency talent leads.
> **Their reality:** they review dozens of portfolios a day, often on a phone, between other tasks. They decide in **~5 seconds** whether to keep scrolling and in **~60 seconds** whether to reach out.
> **Goal of the site:** get an inquiry (email / form / booked call) from a qualified brand.
> **Platform:** static site on GitHub Pages (no server, no database).

All personal details below are **placeholders**, marked like `[PLACEHOLDER: ...]`. The creator replaces them before launch. Do **not** use real brand names or logos unless the creator has actually worked with that brand and has permission to show it.

---

## 1. How a hiring manager reads a UGC portfolio

What they scan for, in order:

1. **"Can this person make content that works for my brand?"** They answer this by watching 1–3 seconds of 2–3 videos. **Video is the product.** Show it before anything else.
2. **"Are they in my niche and target demo?"** Niche tags (skincare, fitness, pets, tech...), age range, location, look and voice.
3. **"Do they understand paid ads?"** Hooks, ad-native editing, results (CTR, ROAS, hook rate), whitelisting / Spark Ads experience. This separates a UGC *ad* creator from someone who posts content.
4. **"Can I trust them?"** Brands worked with, testimonials, clear process, turnaround times.
5. **"What does it cost, and how easy is it to start?"** A price signal, a package overview, and a contact path with one click.

Design rule that follows from this: **every screen should answer one of these questions, and a contact button should never be more than one thumb-scroll away.**

---

## 2. Recommended page order (single-page site)

A one-page scrolling site with a sticky nav suits this audience: nothing to click through, easy to share as one link, fast on GitHub Pages. Optional sub-pages (case studies) can come later.

| # | Section | Priority | Main question it answers |
|---|---------|----------|--------------------------|
| 0 | Sticky header / nav | Must | "How do I contact them?" (always visible) |
| 1 | Hero (above the fold) | Must | "Who is this and is it relevant to me?" |
| 2 | Quick stats bar | Must | "Are they experienced?" |
| 3 | Brand logo strip | Must (if any brands) | "Who trusts them?" |
| 4 | Hooks reel | Strongly recommended | "Can they stop the scroll?" |
| 5 | Video portfolio (filterable) | Must | "Can they make *my* kind of content?" |
| 6 | Results / case studies | Must (at least 1–2) | "Does their content perform?" |
| 7 | Testimonials | Must (at least 2) | "Are they easy to work with?" |
| 8 | About me | Must | "Do they fit my audience and brand voice?" |
| 9 | Services & packages | Must | "What can I buy, and roughly for how much?" |
| 10 | Process | Must | "What happens after I reach out?" |
| 11 | FAQ | Recommended | "Rights, revisions, shipping, timelines?" |
| 12 | Final CTA + contact | Must | "How do I start?" |
| 13 | Footer | Must | Socials, media kit, email again |

---

## 3. Section-by-section detail

### 0. Sticky header / nav
- **Purpose:** contact is always one tap away.
- **Content:**
  - Creator name or logo-type: `[PLACEHOLDER: Creator Name]`
  - Anchor links (desktop): Work · Results · About · Services · Contact
  - **Primary button, always visible (also on mobile):** "Work With Me" / "Get a Quote", scrolls to contact.
- **Mobile:** collapse links into a menu, but **keep the CTA button visible** outside the menu.

### 1. Hero (first 5 seconds, above the fold)
- **Purpose:** in one glance, say who, what niche, what kind of content, and how to reach them.
- **Must be visible without scrolling (on phone and desktop):**
  1. **A video playing.** One vertical 9:16 clip (or a 2–3 clip loop / collage) with autoplay, muted, loop, `playsinline`. Use the strongest hook, ideally with a face on camera in the first frame.
  2. **Headline that says exactly what they do:**
     `[PLACEHOLDER: "UGC creator making scroll-stopping ads for skincare & wellness brands"]`
     Formula: *UGC creator + content type + niche + outcome.* Avoid vague lines like "Creating magic for brands."
  3. **Sub-line with fit signals:** `[PLACEHOLDER: 20s · Based in Austin, TX · English & Spanish · Ships US-wide]`
  4. **Niche tags / chips:** `[Skincare] [Wellness] [Home] [Pets]` (3–5 maximum).
  5. **Two CTAs:** Primary "Work With Me" (to contact). Secondary "See My Work" (to portfolio). Optionally a small "Download Media Kit (PDF)" text link.
  6. **Micro-proof line (optional but strong):** `[PLACEHOLDER: "Trusted by 25+ brands · 150+ videos delivered"]`
- **Layout idea:** desktop uses a two-column layout with the text on the left and a phone-frame video on the right. Mobile shows the video first (shorter height so the headline and CTA still fit), then the headline and CTA.
- **Photo:** a friendly, well-lit face is important. Brands are hiring a person. If the hero video doesn't show the creator's face, add a headshot nearby.

### 2. Quick stats bar
- **Purpose:** show credibility in 2 seconds with numbers, not paragraphs.
- **Content (3–5 items, big numbers with short labels):**
  - `[PLACEHOLDER: 150+]` videos delivered
  - `[PLACEHOLDER: 30+]` brands worked with
  - `[PLACEHOLDER: 12M+]` views generated on paid & organic
  - `[PLACEHOLDER: 3.2x]` best ROAS / `[PLACEHOLDER: 2.1%]` average CTR
  - `[PLACEHOLDER: 5–7 day]` turnaround
- **Rule:** only use numbers the creator can back up. If the creator is new, use honest metrics instead (turnaround time, number of niches, "Unlimited hook variations in packages", "Fast replies, within 24 hours").

### 3. Brand logo strip ("Brands I've worked with")
- **Purpose:** borrow trust. Managers recognize logos faster than they read text.
- **Content:** 6–12 logos, grayscale or single-tone for visual consistency, with optional color on hover.
  - Placeholders: `[Brand Logo 1]` … `[Brand Logo 8]` (gray boxes in the mockup).
- **Rules:**
  - Only real collaborations, and only with permission (some contracts forbid naming the brand). Under NDA, use a category instead: "a top-10 DTC skincare brand".
  - If there are fewer than 4 brands, skip the strip and use a line such as "Created for brands in skincare, supplements, and home goods" instead. A thin logo strip looks weaker than no strip.
  - Fictional placeholder names for the mockup should be obviously fake and labeled: e.g., `[PLACEHOLDER BRAND: "Glowbase Skin"]`.

### 4. Hooks reel (a strong differentiator)
- **Purpose:** buyers of UGC ads care most about the first 1–3 seconds. A montage of 8–15 different hooks, 1–2 seconds each, in a 20–40 second video proves range and ad skills right away.
- **Content:**
  - One vertical video: a fast cut of hook openings across niches (question hooks, "stop scrolling if...", problem/agitate, reaction, ASMR/sound hook, visual pattern interrupt).
  - On-screen captions as in real ads.
  - Caption below: "Every package includes `[PLACEHOLDER: 3]` hook variations so you can A/B test."
- **Placement:** directly after the logo strip, or as the hero video itself if it is strong enough.

### 5. Video portfolio (the core)
- **Purpose:** let the manager find a clip that looks like the ad they need within a few seconds.
- **How many:** **9–15 videos total** on the page. Show 6 at first with a "Show more" button (or a horizontal scroll per category). More than ~20 dilutes quality. Show only the best work.
- **Format:** all **vertical 9:16**, displayed in phone-shaped cards (rounded corners). Keep card sizes consistent: 3–4 columns on desktop, 2 columns (or a 1-column swipe carousel) on mobile.
- **Filter by content type (chips/tabs at the top):**
  - All
  - Testimonial / Review
  - Unboxing
  - Tutorial / How-to
  - Product Demo
  - GRWM (Get Ready With Me)
  - Before / After
  - Voiceover / Faceless
  - Hooks
  - (Optional second filter by niche: Beauty · Wellness · Food · Tech · Home · Pets · Fashion)
  - Show only the categories that have at least 2 videos.
- **Each video card shows:**
  - A **poster image (thumbnail) taken from the hook frame**, with a face, product, and on-screen text, not a blurry transition frame.
  - Label chips: content type and niche: `[Testimonial] [Skincare]`
  - Brand or product category: `[PLACEHOLDER: Brand Name or "Vitamin C Serum"]`
  - Optional single result line: `[PLACEHOLDER: "1.8M views · Spark Ad"]` or `"Hook rate 42%"`
- **Playback behavior:**
  - **Grid:** autoplay muted **preview only when the card is in the viewport** (IntersectionObserver), pause when off-screen. Alternative for lighter pages: play on hover (desktop) / tap (mobile). **Never autoplay more than 2–3 videos at once**, because it hurts performance and battery.
  - **Tap/click opens a lightbox/modal** with sound on, controls, the full video, a caption explaining the brief ("Goal: drive trial for a new SKU; angle: problem/solution"), and a "Want something like this? → Contact" button.
  - Ensure the **hook is visible in the first second** of each file: trim any dead air at the start, and burn captions into the video so it makes sense on mute.
  - Use `muted`, `playsinline`, `loop`, and `preload="none"` or `"metadata"` with a `poster` image.
- **Mix to aim for:** 2–3 testimonials, 2 unboxings, 2 demos/tutorials, 1–2 GRWM, 1 before/after, 1 voiceover/faceless, plus the hooks reel. Adjust to the creator's niche.

### 6. Results / case studies
- **Purpose:** show that the content *performs*. Performance marketers decide based on this, and most UGC portfolios leave it out.
- **Format:** 2–3 compact **case study cards**. Each one includes:
  - Video thumbnail (opens the video)
  - **Brand / category:** `[PLACEHOLDER: "DTC supplement brand"]`
  - **Brief:** 1 line: "Launch a new gummy SKU to women 25–40 on TikTok."
  - **What I made:** "3 testimonial-style videos with 5 hook variations each, plus raw footage."
  - **Results (2–3 metrics, large):**
    - `[PLACEHOLDER: 2.4x ROAS]`
    - `[PLACEHOLDER: CTR 1.9% vs 0.8% account avg]`
    - `[PLACEHOLDER: CPA down 32%]`
    - `[PLACEHOLDER: 1.2M views via Spark Ads / whitelisting]`
    - `[PLACEHOLDER: Thumb-stop / hook rate 38%]`
  - Optional: a short quote from the brand.
- **Honesty notes:** state where the numbers came from ("brand-reported", "TikTok Ads Manager screenshot available on request"). If the creator has no metrics yet, use **"Organic results"** (views/likes on own posts) or **"Creative approach"** breakdowns that explain *why* the video was built that way (hook, then problem, then demo, then social proof, then CTA). That still shows strategic thinking.
- **Optional expansion:** a "Read full case study" link to a separate page with a beat-by-beat breakdown and screenshots.

### 7. Testimonials
- **Purpose:** reassure the buyer that the creator is reliable, easy to work with, and quick.
- **Content:** 2–4 short quotes (1–3 sentences each), with name, role, company (or "Marketing Manager, DTC Skincare Brand"), and a headshot or logo if permitted.
  - `[PLACEHOLDER: "Delivered ahead of schedule and the hooks outperformed our in-house creative." — Name, Growth Lead, Brand]`
- **What the best testimonials mention:** performance, turnaround speed, how well the creator followed the brief, communication, and willingness to revise.
- **Format:** cards or a slow carousel. Screenshots of real DMs or emails (with permission and personal details blurred) can feel more authentic than polished quotes.
- If the creator has none yet, ask past clients or do 1–2 discounted or gifted projects to get them. **Never fabricate.**

### 8. About me
- **Purpose:** help the manager decide whether the creator matches their customer, and make them like the creator.
- **Content:**
  - **Photo** (natural, friendly, on-brand). One or two candid shots of the filming setup are a bonus.
  - **Short bio (3–5 sentences, first person, conversational):**
    `[PLACEHOLDER: "Hi, I'm [Name]! I'm a [age range] [mom / fitness lover / skincare nerd] in [City] who has made [X] videos for [type] brands. I make content that feels like a recommendation from a friend, not an ad."]`
  - **"Quick facts" list (easy to scan, works well as icon rows):**
    - Age range: `[PLACEHOLDER: 25–34]`
    - Location: `[PLACEHOLDER: City, Country]`, and where they can ship products to
    - Languages: `[PLACEHOLDER: English (native), Spanish (fluent)]`
    - Niches: `[PLACEHOLDER: skincare, wellness, home, pets]`
    - Lifestyle details useful for casting: `[PLACEHOLDER: mom of 2 · dog owner · gym-goer · homeowner · student]` (only what the creator is comfortable sharing)
    - On-camera styles: face-to-camera, voiceover, faceless/hands-only, ASMR
    - Setting options: `[PLACEHOLDER: bathroom, kitchen, home office, gym, car, outdoors]`
  - **Equipment / setup (short):** `[PLACEHOLDER: iPhone 16 Pro (4K), ring light + softbox, lav mic, CapCut/Premiere]`. This reassures the buyer about quality. Keep it to one line or a small icon row.
  - **Personality touch:** 1–2 fun facts. People hire people.
- **Keep it short.** A long life story is one of the most common mistakes.

### 9. Services & packages
- **Purpose:** show exactly what can be bought, and set price expectations so that leads are already qualified.
- **Services list (icon + one line each):**
  - **UGC videos** (15–60s, ad-ready, captioned, with music or trending audio if requested)
  - **Hook variations** (alternative first 3 seconds for A/B tests)
  - **Raw footage** (unedited clips for the brand's editors)
  - **Photo content** (product lifestyle shots, unboxing stills)
  - **Scripting / creative strategy** (concepts and scripts written by the creator)
  - **Voiceover / faceless content**
  - **Paid usage rights** (for running content as ads, priced by duration: 30 / 60 / 90 days or perpetual)
  - **Whitelisting / Spark Ads** (brand runs ads through the creator's account; priced separately and by duration)
  - **Editing-only** (optional)
- **Package cards (3 tiers is standard):**
  - **Starter**: 1 video, 1 hook, 1 round of revisions, 30-day organic rights. `[PLACEHOLDER: from $XXX]`
  - **Growth (highlighted as "Most popular")**: 3 videos, 3 hooks each, raw footage, 2 revisions. `[PLACEHOLDER: from $XXX]`
  - **Scale / Custom**: 5+ videos, monthly retainer, scripting, usage rights. "Let's talk."
  - Add-ons row: extra hooks, raw footage, rush delivery (48–72h), usage rights extensions, whitelisting.
  - Under each package: **turnaround** (`[PLACEHOLDER: 5–7 business days after product arrives]`) and **revisions** included.
- **Rates recommendation: show "starting at" prices, not a full rate card.**
  - *Why show something:* managers are filtering by budget. A "from $X" price pre-qualifies leads, cuts down on back-and-forth, and makes the creator look professional and confident. "DM for rates" adds friction, and busy managers often move on.
  - *Why not a full rate card:* usage rights, whitelisting, and bundles vary widely per deal. Publishing everything takes away room to negotiate and dates quickly.
  - **Recommended approach:** 3 package cards with "Starting at $XXX" + "Custom quotes for usage rights, whitelisting & retainers" + "Get the full rate card" (sent by email or included in the media kit). If the creator strongly prefers not to show prices, the fallback is "Packages from $XXX" in one line instead of no price signal at all.
- **Also mention:** "Product shipped to me / I can purchase and you reimburse" and payment terms (`[PLACEHOLDER: 50% upfront, via invoice/PayPal]`). These remove friction.

### 10. Process ("How it works")
- **Purpose:** remove uncertainty. The buyer should be able to picture working with the creator.
- **Content:** 5–6 numbered steps in a horizontal row (desktop) or vertical timeline (mobile), with one line each:
  1. **Inquiry & brief:** you share product, goals, audience, and must-say points (or I send you a short brief form).
  2. **Concept & script:** I send hook ideas and a script/outline for approval within `[PLACEHOLDER: 48h]`.
  3. **Product delivery:** you ship the product (or I purchase it).
  4. **Filming & editing:** ad-native edit with captions and hook variations.
  5. **Review & revisions:** `[PLACEHOLDER: 1–2]` rounds included.
  6. **Delivery:** final files via Google Drive / Frame.io in 9:16 (plus 1:1 / 4:5 on request) with raw footage if included.
- Show the **total timeline** clearly: "Typically `[PLACEHOLDER: 7–10]` days from product arrival to final delivery."

### 11. FAQ
- **Purpose:** answer objections before they turn into emails (or before the manager leaves).
- **Suggested questions (accordion format):**
  - What's included in a video? (length, captions, music, formats)
  - Do you offer usage rights and whitelisting? How is it priced?
  - How many revisions are included?
  - What's your turnaround? Do you offer rush delivery?
  - Do I need to send the product? Can you buy it and get reimbursed?
  - Do you write the scripts or do I provide them?
  - Can you film in a specific setting / with a partner / kids / pet?
  - Do you post on your own social accounts? (Clarify: UGC is delivered to the brand; posting is a separate influencer fee.)
  - What file formats and aspect ratios do you deliver?
  - Do you sign NDAs / exclusivity agreements?
  - What are your payment terms?
- Keep 6–10 questions with answers of 1–3 sentences each.

### 12. Final CTA + contact
- **Purpose:** convert. This is where the scroll ends, so it should make starting easy.
- **Content:**
  - Large headline: `[PLACEHOLDER: "Let's make content your customers stop scrolling for."]`
  - One line: "Tell me about your product. I reply within 24 hours."
  - **Contact form** with few fields: Name, Email, Brand/Company, Website or product link, Budget range (dropdown: <$500 / $500–1k / $1k–3k / $3k+), Content needed (checkboxes: videos / hooks / photos / usage rights / whitelisting), Timeline, Message. Name, email, and brand required; everything else optional.
  - **Direct email** shown as text and a `mailto:` link: `[PLACEHOLDER: hello@creatorname.com]`. Many managers prefer to email from their own client. Use a professional domain email if possible.
  - **Optional booking link:** "Book a 15-min call" (Calendly / Cal.com).
  - **Media kit download:** a one-page PDF with stats, rates, and contact information that the manager can forward to their team. This is important because managers often have to get approval from someone else.
  - Social links: TikTok, Instagram, YouTube, LinkedIn (agencies often use LinkedIn).
  - Success message after the form is submitted: "Thanks! I'll reply within 24 hours. In the meantime, check out my hooks reel."

### 13. Footer
- Name, email (again), social icons, media kit link, "Available for projects starting `[PLACEHOLDER: Month]`" (availability creates gentle urgency), copyright, simple privacy note if using a form service.

---

## 4. Differentiators that make great UGC portfolios stand out

- **Hooks reel**: most portfolios don't have one, and it is what ad buyers look for first.
- **Results metrics next to videos**: "1.2M views · Spark Ad" on the card itself.
- **Mini case study breakdowns** that explain *why* a video works (hook, problem, demo, proof, CTA). This shows strategic thinking, not just filming.
- **"Before/after the edit" or "Raw vs. Final" comparison**: shows editing skills.
- **Availability badge** in hero or nav: "Booking for `[Month]`" with a green dot.
- **Response time promise**: "I reply within 24h."
- **Niche-specific landing anchors** (later): e.g., `/#skincare` deep-links that pre-filter the portfolio, so the creator can send tailored links in cold pitches.
- **Downloadable media kit (PDF)**: makes internal sharing easy.
- **Platform-native presentation**: videos inside phone frames with TikTok/Reels-style captions, so the buyer can imagine them in the feed.
- **Multiple aspect ratios available** mentioned (9:16, 4:5, 1:1, 16:9) for buyers running Meta + TikTok + YouTube.
- **Spec / "brand concept" videos clearly labeled**: new creators can show spec ads for products they bought themselves. Label them honestly as "Spec / concept" so they don't look like paid client work.

---

## 5. Things to AVOID

- **Slow-loading video.** Large uncompressed MP4s, many autoplaying at once, or the full portfolio loading on page open. This is the #1 risk on a static site.
- **No video above the fold.** A text-only hero wastes the first five seconds.
- **Too much text.** Long bios, paragraphs about passion. Managers scan, so use bullets, numbers, and chips.
- **Hidden or hard-to-find contact.** Contact only in the footer, contact only via DMs, Instagram DMs as the main channel, or a contact form with no visible email fallback.
- **Horizontal (16:9) UGC or letterboxed vertical video.** It signals inexperience with the format.
- **Videos without captions** or that need sound to make sense (most previews are muted).
- **Weak first frames**: black screens, logos, or slow intros as the thumbnail.
- **Fake or unverifiable claims**: invented metrics, logos of brands never worked with, fabricated testimonials. Managers check, and it ends the relationship.
- **Too many niches** ("I do everything"). Pick 2–5 core niches and lead with them.
- **Showing every video ever made.** Curate: 9–15 best clips.
- **Outdated info**: old rates, "booking for March" in November, broken links.
- **Generic templates / stock photos** with no personality.
- **Heavy animations, splash screens, auto-playing music**, pop-ups on load.
- **Desktop-only design.** Many managers look at portfolios on their phones (often from a DM or email link).
- **Confusing "UGC" with "influencer"**: be clear whether posting to the creator's audience is included or extra.

---

## 6. Practical constraints for a static GitHub Pages site

### Hosting & structure
- Plain HTML/CSS/JS (or a static generator like Astro/Eleventy/Jekyll building to static files). No server-side code.
- Keep all editable content (name, stats, video list, packages, testimonials, FAQ) in **one easy-to-edit place**, such as a `content.json` / `_data/*.yml` file or clearly commented HTML blocks, so the creator can update it without a designer.
- Custom domain (e.g., `creatorname.com`) via GitHub Pages CNAME is strongly recommended. It looks more professional than `username.github.io`. HTTPS is free.

### Contact form (no backend)
- **Option A (recommended):** a form service such as **Formspree, Basin, Getform, Web3Forms, or Netlify Forms (not on GH Pages)**. Formspree/Web3Forms work with a plain HTML `<form action="...">` and have free tiers. Add the honeypot / built-in spam protection.
- **Option B:** embedded **Tally** or **Google Form** (zero setup, slightly less polished).
- **Always also show a plain `mailto:` email link** as a fallback. Some managers prefer it, and forms occasionally fail.
- **Booking:** Calendly / Cal.com link or inline embed (embed loads extra scripts, so a link is lighter).

### Video hosting (the main technical decision)
GitHub Pages limits: files >50 MB trigger warnings, >100 MB are blocked, repos should stay under ~1 GB, and there is a soft bandwidth limit of ~100 GB/month. Video can hit these quickly.

| Option | Pros | Cons | Use for |
|--------|------|------|---------|
| **Self-hosted compressed MP4 in repo** | Fastest, cleanest UI, full control of autoplay/loop/poster, no third-party branding | Repo size and bandwidth limits; must compress carefully | Hero clip, hooks reel, short grid previews |
| **Cloudflare R2 / Bunny.net / Cloudinary (CDN)** | Scales, fast, keeps repo small; Bunny/Cloudinary offer adaptive streaming | Small setup, may cost a few dollars per month | Full-length portfolio videos once the library grows |
| **Vimeo (paid plan, background/unbranded embed)** | Clean player, adaptive streaming | Paid plan needed for clean look; iframe overhead | Lightbox full videos |
| **YouTube Shorts embed** | Free, unlimited | YouTube branding, suggested videos, heavy iframe, poor autoplay control | Fallback only |
| **TikTok / Instagram embed** | Shows real platform proof (views, comments) | Very heavy scripts, slow, inconsistent layout, can break | Link out ("See it on TikTok") rather than embed |

**Recommendation:** self-host short, compressed **preview loops** (hook only, 3–6 seconds, no audio) for the grid and hero. Open the **full video in a lightbox** from either self-hosted MP4 (if the total stays small) or a CDN/Vimeo. Avoid TikTok/IG embeds in the grid. Use plain "View on TikTok" links instead.

**Video encoding targets:**
- Previews: 9:16, **720×1280 or 540×960**, H.264 MP4, no audio track, 3–6s, aim for **under 1–1.5 MB each**.
- Full videos: 720×1280 (1080×1920 at most), H.264, ~1.5–2.5 Mbps, AAC audio, `-movflags +faststart` so playback starts before the file is fully downloaded. Aim for **under 8–10 MB per video**.
- Optional: an additional WebM/AV1 source for smaller files, with MP4 as fallback.
- Every video gets a **poster image** (WebP/JPG, ~50–100 KB, taken from the hook frame).

**Loading behavior:**
- `preload="none"` (or `"metadata"`) on all non-hero videos; `poster` always set.
- **Lazy load** video sources with IntersectionObserver: attach the `src` only when the card is near the viewport, and pause videos that scroll out of view.
- Only the hero video loads immediately, and it should be the smallest file.
- `autoplay muted loop playsinline` is required for iOS Safari autoplay.
- Respect `prefers-reduced-motion`: show posters with play buttons instead of autoplay.
- Lazy-load images (`loading="lazy"`), use WebP/AVIF, and use SVG for logos.

### Performance, SEO & sharing
- Target: Lighthouse performance 90+ on mobile; first screen should load in under ~2.5s on 4G.
- **Open Graph / Twitter card tags** with a good preview image (creator photo + name + niche). The link is often shared in Slack/email, and the preview card is a first impression too.
- Page `<title>` and meta description: `[Name] — UGC Creator for [Niche] Brands`.
- Favicon, accessible alt text on images, captions on videos, sufficient color contrast, keyboard-accessible lightbox.
- Optional privacy-friendly analytics (Plausible, GoatCounter, Cloudflare Web Analytics) to see which videos get clicked and whether the media kit gets downloaded.

### Media kit PDF
- Store as a static file (e.g., `/assets/media-kit.pdf`, under ~2–3 MB). Link with the `download` attribute. Keep it consistent with the site (same stats and packages), and update it whenever rates change.

---

## 7. Placeholder content checklist (for the creator to replace)

| Item | Placeholder |
|------|-------------|
| Name / logo | `[PLACEHOLDER: Creator Name]` |
| Headline | `[PLACEHOLDER: UGC creator for {niche} brands]` |
| Niches (3–5) | `[PLACEHOLDER: Niche 1, Niche 2, Niche 3]` |
| Demographics | `[PLACEHOLDER: age range, city/country, languages, lifestyle tags]` |
| Headshot + 1–2 lifestyle/setup photos | `[PLACEHOLDER IMAGE]` |
| Hero video | `[PLACEHOLDER VIDEO: hero-loop.mp4]` |
| Hooks reel | `[PLACEHOLDER VIDEO: hooks-reel.mp4]` |
| 9–15 portfolio videos + posters + tags | `[PLACEHOLDER VIDEO: video-01.mp4 …]` |
| Brand logos | `[Brand Logo 1–8]` (real only with permission) |
| Stats | `[PLACEHOLDER: videos delivered, brands, views, CTR/ROAS, turnaround]` |
| Case studies (2–3) | `[PLACEHOLDER: brief, deliverables, metrics, source]` |
| Testimonials (2–4) | `[PLACEHOLDER: quote, name, role, company]` |
| Packages + starting prices | `[PLACEHOLDER: from $XXX]` |
| Turnaround / revisions | `[PLACEHOLDER: X days, X rounds]` |
| Email | `[PLACEHOLDER: hello@domain.com]` |
| Form endpoint | `[PLACEHOLDER: Formspree form ID]` |
| Booking link | `[PLACEHOLDER: Calendly/Cal.com URL]` |
| Social links | `[PLACEHOLDER: TikTok, Instagram, YouTube, LinkedIn URLs]` |
| Media kit PDF | `[PLACEHOLDER: media-kit.pdf]` |
| Availability | `[PLACEHOLDER: Booking for {Month}]` |

Placeholders should be **visually obvious in the build** (e.g., dashed borders, gray boxes, bracketed text) so none ship by accident.

---

## 8. Must-haves vs. nice-to-haves

### Must-haves (launch blockers)
1. **Hero with a vertical video playing**, a clear "UGC creator for [niche]" headline, fit signals, and a "Work With Me" CTA, all above the fold on mobile.
2. **Sticky contact CTA** visible at all times.
3. **Curated vertical video portfolio** (9–15 clips) with content-type filters, strong poster frames, captions, and a lightbox.
4. **Proof:** stats bar, plus logos (if 4 or more real brands) and/or 2+ testimonials.
5. **At least 1–2 results/case study cards** (or "creative approach" breakdowns if no metrics yet).
6. **Short About section** with photo, demographics, niches, languages, and setup.
7. **Services & packages** with "starting at" prices, turnaround, revisions, and usage rights/whitelisting mentioned.
8. **Process steps** (brief through delivery).
9. **Contact section:** short form (Formspree-style) + visible `mailto:` email + social links.
10. **Fast mobile performance:** compressed MP4s, posters, lazy loading, no more than 2–3 videos autoplaying at once.
11. **Open Graph preview tags** and a proper page title.

### Nice-to-haves (phase 2)
- Hooks reel (strongly recommended; promote to must-have once filmed)
- FAQ accordion
- Downloadable media kit PDF (very valuable; move to must-have if the creator has one)
- Booking link / embedded calendar
- Availability badge ("Booking for [Month]")
- Full case study sub-pages
- Niche filter + shareable niche deep links (`/#skincare`)
- Raw vs. final edit comparison
- Results overlay on video cards
- Privacy-friendly analytics
- Custom domain + professional email
- Light/dark theme, subtle motion (respecting reduced-motion)

---

## 9. One-line summary for the designer

**Lead with video, prove it performs, make the creator feel like a fit, give a price signal, and keep "Work With Me" one tap away, while keeping every video tiny and lazy-loaded so the page stays fast on a phone.**
