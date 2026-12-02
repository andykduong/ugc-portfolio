# 02 — Design Spec: UGC Creator Portfolio

> **Input:** `01-brainstorm.md` (content strategy). This spec covers the look, the layout, and the behavior.
> **Stack:** static site on GitHub Pages. Plain HTML + one CSS file + one vanilla JS file. No build step, no frameworks.
> **Reader:** the developer. Every value here is meant to be copied directly. If something is not specified, pick the simplest option that matches the tokens in section 2–4.

---

## 0. The one-paragraph brief

**"The page is cut like a 60-second ad."** Hook, proof, offer, CTA, in that order, and it looks like it came out of a creator's camera roll, not a template shop. The visual language borrows from the tools a UGC creator actually uses: the red **REC** dot, viewfinder corner brackets, timecodes, and TikTok-style caption boxes. That language is laid over a warm, editorial "paper" base with big expressive type. The result should feel **modern, warm, creator-native, premium but approachable**: a creative person with taste and a professional who ships on time.

---

## 1. Brand direction

### 1.1 Personality

| Trait | What it means visually | What to avoid |
|---|---|---|
| **Creator-native** | REC dot, timecodes, caption-box highlights, phone frames, a scrubber-style scroll progress bar | Corporate stock layouts, generic hero + 3 icon columns |
| **Warm** | Cream paper background, tomato-red and butter-yellow accents, a handwritten annotation font used sparingly | Cold blues and greys, pure white `#FFF` everywhere |
| **Premium** | Large confident display type, generous whitespace, strict grid, few colors, crisp 1px rules, dark "studio" bands for video | Gradients on everything, drop shadows on everything, emoji soup |
| **Approachable** | Rounded phone-shaped cards, slightly tilted "sticker" chips, first-person copy, a friendly photo | Brutalism taken too far, ironic or edgy tone |
| **Performance-minded** | Metrics set in huge numbers, a "beat bar" that maps hook → problem → demo → proof → CTA | Vanity-only numbers, fluff paragraphs |

### 1.2 Signature motifs (use these consistently; they make the site feel like nobody else's)

1. **Timecode eyebrows.** Every section heading has a small eyebrow formatted like a timecode, so the page reads as a 60-second ad:
   `00:03 · Hooks` → `00:05 · The work` → `00:15 · Results` → … → `01:00 · Let's talk`.
2. **REC dot.** A small pulsing red dot used for the availability badge ("● Booking for [Month]"), the wordmark, and the hero video label ("● REC").
3. **Marker swipe.** One phrase per major headline is highlighted with a butter-yellow marker stroke that "draws in" when revealed.
4. **Caption boxes.** White rounded boxes with bold ink text, exactly like TikTok/Reels on-screen captions. Used for hook examples and placeholder videos.
5. **Viewfinder brackets.** Four L-shaped corners framing the hero video.
6. **Scrubber progress bar.** A 2px tomato line under the sticky nav that fills as you scroll, like a video progress bar.
7. **Sticker chips.** Niche tags and badges sit at small rotations (−3° to +3°) with a hard 2px ink offset shadow, like stickers on a laptop.

Use each motif with restraint: no section should have more than two of them at once.

### 1.3 Theme decision: light "paper" base + dark "studio" bands

- **Light is the default and only page theme for v1.** Brand managers open links in bright offices and on phones in daylight. A warm cream reads friendly and premium, suits the most common UGC niches (skincare, wellness, home, food), and keeps body text crisp.
- **Two dark "studio" bands** (Hooks reel; Contact + Footer) use the ink color as background. Video looks more cinematic on dark, and the bands create rhythm on a long single page. The final CTA on dark also gives the page a strong ending.
- **No theme toggle in v1** (it costs effort and adds little for this audience). All colors are tokens, so a `[data-theme="dark"]` set can be added later. Suggested dark values are in 2.5.

---

## 2. Color system

### 2.1 Core tokens

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#F6F1EA` | Page background (warm cream) |
| `--sand` | `#EDE4D8` | Alternate section background (Results, About, Process) |
| `--surface` | `#FFFDF9` | Cards, form card, lightbox info panel |
| `--ink` | `#17120E` | Primary text, dark bands, primary outlines |
| `--ink-2` | `#2A221C` | Raised surfaces on dark bands (cards on ink) |
| `--muted` | `#6B6259` | Secondary text on light backgrounds |
| `--muted-on-ink` | `#B9AEA2` | Secondary text on dark bands |
| `--border` | `#E4DACD` | Decorative hairlines, card borders (non-essential) |
| `--border-strong` | `#8C8178` | Form field borders, any border that must be visible (≥3:1) |
| `--accent` | `#D43B22` | **"Rec Red"**: primary buttons, REC dot, key icons, progress bar |
| `--accent-hover` | `#B0301B` | Primary button hover; also the color for small accent **text** on light bg |
| `--accent-active` | `#93271A` | Primary button pressed |
| `--accent-bright` | `#FF6A4D` | Accent on dark bands (buttons with ink text, links, icons) |
| `--accent-bright-hover` | `#FF8466` | Hover for `--accent-bright` |
| `--accent-tint` | `#FBE3DC` | Icon circle backgrounds, subtle accent fills |
| `--butter` | `#F5C842` | **Secondary accent**: marker swipe, "Most popular" badge, focus ring on dark |
| `--butter-hover` | `#E9B92A` | Butter hover |
| `--butter-tint` | `#FCEFC2` | Placeholder text highlight, light fills |
| `--success` | `#1F7A4D` | Form success, availability dot text |
| `--live` | `#22A45D` | Availability dot (decorative, always paired with text) |
| `--error` | `#B42318` | Form errors (always paired with an icon + text) |

**Placeholder gradient palette** (used only for placeholder video tiles and avatar monograms; see 8.4):

| Token | Value |
|---|---|
| `--grad-1` "Sunset" | `linear-gradient(160deg, #FF8A5B 0%, #D43B22 55%, #7A1F3D 100%)` |
| `--grad-2` "Butter" | `linear-gradient(160deg, #FFE38A 0%, #F5C842 45%, #E07A2E 100%)` |
| `--grad-3` "Dusk" | `linear-gradient(160deg, #FF8A5B 0%, #B0466B 50%, #3B1F4A 100%)` |
| `--grad-4` "Sage" | `linear-gradient(160deg, #DCE8D2 0%, #8DB596 50%, #2F5D50 100%)` |
| `--grad-5` "Sky" | `linear-gradient(160deg, #D7E6FF 0%, #7FA7E8 50%, #2B3F8C 100%)` |
| `--grad-6` "Studio" | `radial-gradient(120% 80% at 30% 20%, #6B3A2A 0%, #2A221C 55%, #17120E 100%)` |

### 2.2 Contrast check (WCAG 2.1, calculated relative luminance)

| Foreground | Background | Ratio | Result |
|---|---|---|---|
| `--ink` text | `--paper` | **16.6:1** | AAA |
| `--ink` text | `--surface` | **18.3:1** | AAA |
| `--muted` text | `--paper` | **5.3:1** | AA body text |
| `--muted` text | `--sand` | **4.75:1** | AA body text |
| `--muted` text | `--surface` | **5.9:1** | AA body text |
| White `#FFF` on `--accent` (primary button) | | **4.7:1** | AA body text |
| White on `--accent-hover` | | **6.4:1** | AA |
| `--accent` text | `--paper` | 4.2:1 | **Large text only** (≥24px, or ≥18.66px bold). Use `--accent-hover` for small accent text. |
| `--accent-hover` text | `--paper` | **5.7:1** | AA body text |
| `--paper` text | `--ink` | **16.6:1** | AAA |
| `--muted-on-ink` text | `--ink` | **8.5:1** | AAA |
| `--ink` text on `--accent-bright` (button on dark) | | **6.6:1** | AA |
| `--accent-bright` text | `--ink` | **6.6:1** | AA |
| `--ink` text on `--butter` (badge, marker) | | **11.7:1** | AAA |
| `--success` text | `--paper` | **4.7:1** | AA |
| `--error` text | `--paper` / `--surface` | **5.9:1 / 6.5:1** | AA |
| `--border-strong` (input border) | `--surface` | **3.8:1** | Meets 3:1 non-text |

Rules that follow from the table:
- Never set small text in `--accent` on light backgrounds. Use `--accent-hover`.
- On dark bands, accent elements use `--accent-bright`, and buttons put **ink text** on it, not white.
- Text over video/posters always sits on a scrim (see 5.5) so it keeps ≥4.5:1 regardless of the frame.

### 2.3 CSS custom properties (paste into `:root`)

```css
:root {
  /* Base */
  --paper: #F6F1EA;
  --sand: #EDE4D8;
  --surface: #FFFDF9;
  --ink: #17120E;
  --ink-2: #2A221C;
  --muted: #6B6259;
  --muted-on-ink: #B9AEA2;
  --border: #E4DACD;
  --border-strong: #8C8178;
  --border-on-ink: rgba(246, 241, 234, 0.16);

  /* Accents */
  --accent: #D43B22;
  --accent-hover: #B0301B;
  --accent-active: #93271A;
  --accent-bright: #FF6A4D;
  --accent-bright-hover: #FF8466;
  --accent-tint: #FBE3DC;
  --butter: #F5C842;
  --butter-hover: #E9B92A;
  --butter-tint: #FCEFC2;

  /* Status */
  --success: #1F7A4D;
  --live: #22A45D;
  --error: #B42318;

  /* Semantic aliases (components use these, so dark bands can re-map them) */
  --bg: var(--paper);
  --text: var(--ink);
  --text-muted: var(--muted);
  --link: var(--ink);
  --link-underline: var(--accent);
  --focus: var(--ink);
  --btn-primary-bg: var(--accent);
  --btn-primary-bg-hover: var(--accent-hover);
  --btn-primary-bg-active: var(--accent-active);
  --btn-primary-text: #FFFFFF;
  --btn-outline: var(--ink);

  /* Scrims for text on video */
  --scrim-bottom: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.78) 100%);
  --scrim-top: linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 100%);

  /* Placeholder gradients */
  --grad-1: linear-gradient(160deg, #FF8A5B 0%, #D43B22 55%, #7A1F3D 100%);
  --grad-2: linear-gradient(160deg, #FFE38A 0%, #F5C842 45%, #E07A2E 100%);
  --grad-3: linear-gradient(160deg, #FF8A5B 0%, #B0466B 50%, #3B1F4A 100%);
  --grad-4: linear-gradient(160deg, #DCE8D2 0%, #8DB596 50%, #2F5D50 100%);
  --grad-5: linear-gradient(160deg, #D7E6FF 0%, #7FA7E8 50%, #2B3F8C 100%);
  --grad-6: radial-gradient(120% 80% at 30% 20%, #6B3A2A 0%, #2A221C 55%, #17120E 100%);
}

/* Dark "studio" bands re-map the semantic aliases */
.band--ink {
  --bg: var(--ink);
  --text: var(--paper);
  --text-muted: var(--muted-on-ink);
  --link: var(--paper);
  --link-underline: var(--accent-bright);
  --focus: var(--butter);
  --border: var(--border-on-ink);
  --btn-primary-bg: var(--accent-bright);
  --btn-primary-bg-hover: var(--accent-bright-hover);
  --btn-primary-bg-active: var(--accent);
  --btn-primary-text: var(--ink);
  --btn-outline: var(--paper);
  background: var(--bg);
  color: var(--text);
}
.band--sand { --bg: var(--sand); background: var(--bg); }
```

### 2.4 Hover/active state summary

| Element | Default | Hover | Active/pressed |
|---|---|---|---|
| Primary button (light) | bg `--accent`, text white | bg `--accent-hover`, lift −2px | bg `--accent-active`, translateY(1px) |
| Primary button (on ink) | bg `--accent-bright`, text ink | bg `--accent-bright-hover` | bg `--accent` |
| Secondary button | 2px border `--btn-outline`, transparent bg | bg `--btn-outline`, text inverts | translateY(1px) |
| Ghost button / text link | ink text, 2px `--link-underline` underline | underline 3px, color `--accent-hover` | — |
| Filter chip (off) | bg `--surface`, 1px `--border-strong` | bg `--sand`, border ink | — |
| Filter chip (on) | bg `--ink`, text `--paper` | bg `--ink-2` | — |
| Card | `--surface`, 1px `--border` | lift −6px, `--shadow-pop` | — |

### 2.5 Optional future dark theme (not in v1)

`--bg #14100D · --surface #221B16 · --sand #1C1612 · --text #F6F1EA · --muted #B9AEA2 · --border rgba(246,241,234,.14) · accents switch to the "on ink" set`.

---

## 3. Typography

### 3.1 Families

| Role | Family | Weights | Why |
|---|---|---|---|
| **Display** (headlines, numbers, wordmark, prices) | **Bricolage Grotesque** (variable: `opsz` 12–96, `wdth` 75–100, `wght`) | 500, 700, 800 | Characterful grotesque with ink-trap quirks. It looks editorial and "made by a person", not like Inter-template SaaS. The optical-size axis keeps huge headlines tight and small labels readable. |
| **Body / UI** | **Figtree** | 400, 500, 600, 700 | Friendly, round, highly legible geometric sans at small sizes on phones. It pairs well with Bricolage without competing. |
| **Annotation** (3–5 uses max) | **Caveat** | 600 | Handwritten notes like "hook rate 42% →" next to the hero video and a "hi, I'm [Name]" sticker on the About photo. Adds human warmth. Never for body text or anything essential. |

Google Fonts embed (in `<head>`, after preconnects):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,500..800&family=Figtree:wght@400;500;600;700&family=Caveat:wght@600&display=swap">
```

```css
:root {
  --font-display: "Bricolage Grotesque", "Arial Narrow", system-ui, sans-serif;
  --font-body: "Figtree", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-hand: "Caveat", "Comic Sans MS", cursive;
}
```

### 3.2 Fluid type scale

Base: 16px on 360px screens → 17px on 1280px+. All sizes use `clamp()`.

```css
:root {
  --fs-2xs:  0.75rem;                                         /* 12px: timecodes, legal only */
  --fs-xs:   clamp(0.8125rem, 0.79rem + 0.10vw, 0.875rem);    /* 13–14: chips, captions, labels */
  --fs-sm:   clamp(0.875rem, 0.85rem + 0.15vw, 0.9375rem);    /* 14–15: card meta, nav links */
  --fs-base: clamp(1rem, 0.96rem + 0.20vw, 1.0625rem);        /* 16–17: body */
  --fs-md:   clamp(1.125rem, 1.06rem + 0.30vw, 1.25rem);      /* 18–20: lead text, FAQ questions */
  --fs-lg:   clamp(1.375rem, 1.23rem + 0.60vw, 1.75rem);      /* 22–28: h3, card titles, package names */
  --fs-xl:   clamp(1.875rem, 1.50rem + 1.60vw, 3rem);         /* 30–48: h2 section titles */
  --fs-2xl:  clamp(2.125rem, 1.55rem + 2.60vw, 4rem);         /* 34–64: hero h1 */
  --fs-3xl:  clamp(2.5rem, 1.70rem + 3.80vw, 5.25rem);        /* 40–84: stat numbers, prices, contact h2 */
  --fs-mega: clamp(4rem, 1rem + 15vw, 14rem);                 /* footer wordmark (decorative) */
}
```

### 3.3 Styles

| Style | Family | Size | Weight | Line height | Tracking | Extra |
|---|---|---|---|---|---|---|
| H1 (hero) | Display | `--fs-2xl` | 800 | 0.98 | −0.035em | `font-variation-settings: "wdth" 88, "opsz" 96;` `text-wrap: balance` |
| H2 (section) | Display | `--fs-xl` | 800 | 1.02 | −0.03em | `"wdth" 90`; `text-wrap: balance`; max 18ch |
| H3 (card title) | Display | `--fs-lg` | 700 | 1.1 | −0.015em | |
| Stat / price number | Display | `--fs-3xl` | 800 | 0.9 | −0.04em | `font-variant-numeric: tabular-nums lining-nums;` `"wdth" 85` |
| Eyebrow (timecode) | Body | `--fs-xs` | 700 | 1.2 | +0.12em | uppercase, `font-variant-numeric: tabular-nums`, color `--accent-hover` (light) / `--accent-bright` (ink) |
| Lead | Body | `--fs-md` | 400 | 1.5 | 0 | color `--text-muted`, max 52ch |
| Body | Body | `--fs-base` | 400 | 1.6 | 0 | max 65ch |
| UI label / button | Body | `--fs-sm`–`--fs-base` | 600 | 1.2 | 0.005em | |
| Chip | Body | `--fs-xs` | 600 | 1 | 0.01em | |
| Annotation | Hand | `clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem)` | 600 | 1.1 | 0 | rotate(−4deg), color `--accent-hover` |

Global: `body { font-family: var(--font-body); font-size: var(--fs-base); line-height: 1.6; color: var(--text); background: var(--bg); -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }`

**Marker swipe** (one phrase per headline, wrapped in `<span class="marker">`):

```css
.marker {
  background-image: linear-gradient(transparent 58%, var(--butter) 58%, var(--butter) 92%, transparent 92%);
  background-repeat: no-repeat;
  background-size: 0% 100%;
  box-decoration-break: clone; -webkit-box-decoration-break: clone;
  padding: 0 0.08em;
  transition: background-size 700ms var(--ease-out) 250ms;
}
.is-revealed .marker, .marker.is-revealed { background-size: 100% 100%; }
@media (prefers-reduced-motion: reduce) { .marker { background-size: 100% 100%; transition: none; } }
/* No JS: show it */
html:not(.js) .marker { background-size: 100% 100%; }
```

On ink bands the marker stays butter, and the highlighted text switches to ink: `.band--ink .marker { color: var(--ink); }`.

---

## 4. Layout, grid, spacing

### 4.1 Breakpoints (mobile-first, `min-width`)

| Name | Min width | Typical device |
|---|---|---|
| base | 0 | Phones (design target: 375–430px wide) |
| `sm` | 480px | Large phones / small landscape |
| `md` | 768px | Tablets portrait |
| `lg` | 1024px | Tablets landscape / small laptops |
| `xl` | 1280px | Desktops |

Extra: `@media (max-height: 720px) and (max-width: 767px)` for short phones (tightens the hero, see 5.2).
Hover-only behavior is gated by `@media (hover: hover) and (pointer: fine)`.

### 4.2 Containers and grid

```css
:root {
  --gutter: 16px;               /* md: 24px, lg: 32px */
  --container: 1200px;          /* most sections */
  --container-wide: 1320px;     /* video grid, hero */
  --container-narrow: 760px;    /* FAQ answers, long text */
  --nav-h: 60px;                /* lg+: 72px at top, 60px scrolled */
}
@media (min-width: 768px)  { :root { --gutter: 24px; } }
@media (min-width: 1024px) { :root { --gutter: 32px; } }

.container { width: min(100% - 2 * var(--gutter), var(--container)); margin-inline: auto; }
.container--wide { width: min(100% - 2 * var(--gutter), var(--container-wide)); margin-inline: auto; }
.container--narrow { width: min(100% - 2 * var(--gutter), var(--container-narrow)); margin-inline: auto; }

.grid-12 { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--s-4); }
@media (min-width: 768px)  { .grid-12 { grid-template-columns: repeat(8, 1fr); gap: var(--s-5); } }
@media (min-width: 1024px) { .grid-12 { grid-template-columns: repeat(12, 1fr); gap: var(--s-6); } }
```

Never allow horizontal page scroll: `html, body { overflow-x: clip; }`. Horizontal scrollers (chips, testimonials on mobile) scroll inside their own container.

### 4.3 Spacing scale (4px base)

```css
:root {
  --s-1: 4px;  --s-2: 8px;  --s-3: 12px; --s-4: 16px; --s-5: 24px;
  --s-6: 32px; --s-7: 48px; --s-8: 64px; --s-9: 96px; --s-10: 128px;
  --section-y: clamp(4rem, 2.8rem + 5vw, 8rem);       /* 64 → 128px section padding */
  --stack-heading: clamp(1.5rem, 1.2rem + 1.5vw, 3rem); /* heading block → content */
}
section { padding-block: var(--section-y); scroll-margin-top: calc(var(--nav-h) + 16px); }
```

### 4.4 Radii, shadows, z-index

```css
:root {
  --r-xs: 6px; --r-sm: 10px; --r-md: 14px; --r-lg: 22px; --r-xl: 32px; --r-pill: 999px;
  --r-video: 22px;          /* phone-shaped cards */
  --r-phone: 40px;          /* hero phone frame outer */

  --shadow-card: 0 1px 2px rgba(23,18,14,.06), 0 8px 24px -10px rgba(23,18,14,.18);
  --shadow-pop:  0 2px 4px rgba(23,18,14,.06), 0 28px 48px -18px rgba(23,18,14,.38);
  --shadow-sticker: 2px 2px 0 var(--ink);
  --shadow-phone: 0 40px 80px -30px rgba(23,18,14,.55), 0 12px 24px -12px rgba(23,18,14,.3);

  --z-base: 1; --z-sticky-chips: 50; --z-nav: 100; --z-menu: 110; --z-toast: 1100;
  /* Lightbox uses <dialog>.showModal(), which lives in the top layer */
}
```

### 4.5 Section heading block (reused everywhere)

```
00:05 · THE WORK                    ← eyebrow (timecode), accent-hover
Real ads. Real hooks.               ← H2, one phrase in .marker
Filter by the kind of video you need. ← lead, muted, max 52ch
```

Left-aligned by default (more editorial than centered). Centered only for the logo strip and the process total-timeline line. On `lg+` the heading block can sit in columns 1–7 with an optional right-aligned action (for example "Download media kit") in columns 9–12, bottom-aligned.

### 4.6 Page backgrounds in order

| # | Section | Background |
|---|---|---|
| 0 | Nav | transparent → `--paper` 82% + blur |
| 1 | Hero | `--paper` |
| 2 | Stats | `--paper` (ruled strip) |
| 3 | Logos | `--paper` |
| 4 | Hooks reel | **`.band--ink`** |
| 5 | Work (video grid) | `--paper` |
| 6 | Results | `.band--sand` |
| 7 | Testimonials | `--paper` |
| 8 | About | `.band--sand` |
| 9 | Services & packages | `--paper` |
| 10 | Process | `.band--sand` |
| 11 | FAQ | `--paper` |
| 12 | Contact | **`.band--ink`** |
| 13 | Footer | **`.band--ink`** (continuous with Contact, separated by a 1px `--border-on-ink` rule) |

---

## 5. Section-by-section layout

Every section below lists: **purpose → wireframe → desktop → mobile → component details**. Copy is in section 10.

### 5.0 Sticky nav

**Purpose:** "Work With Me" is always one tap away.

```
DESKTOP (≥1024), at top of page (72px, transparent)
┌──────────────────────────────────────────────────────────────────────────────┐
│ [Your Name]●     Work   Results   About   Services   FAQ     ● Booking Jan  [ Work With Me → ] │
└──────────────────────────────────────────────────────────────────────────────┘
 scrolled (>24px): height 60px, paper 82% + blur, 1px bottom border
 ▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔─────────────────────────────  ← 2px scrubber progress bar (accent)

MOBILE (<1024), always 60px
┌──────────────────────────────────────────┐
│ [Your Name]●          [Work With Me]  ☰  │
└──────────────────────────────────────────┘
```

- **Element:** `<header class="nav">` `position: sticky; top: 0; z-index: var(--z-nav);` Inner uses `.container--wide`, `display:flex; align-items:center; gap: var(--s-5)`.
- **Wordmark:** `[Your Name]` in Display 800, 20px (22px lg), `"wdth" 90`, lowercase optional. It is followed by a 7px `--accent` REC dot that pulses (see 6.6). It links to `#top`.
- **Links (lg+ only):** Work · Results · About · Services · FAQ. Figtree 500 `--fs-sm`, gap 28px. Hover: a 2px accent underline grows from the left (`transform: scaleX(0→1)`, 200ms). **Active section** (IntersectionObserver, see 6.5): ink text, underline stays at full width, `aria-current="true"`.
- **Availability badge (xl+ only):** `● Booking for [Month]`. Green `--live` dot, `--fs-xs` 600, pill with 1px `--border-strong`.
- **CTA:** Primary button, small size (40px tall, 16px horizontal padding): "Work With Me →". On mobile the arrow is hidden and the label stays "Work With Me". **It is never hidden at any width.** At <360px the label shortens to "Hire me" (use two spans, toggle with a media query).
- **Scroll states:**
  - `.nav` at top: `background: transparent; height: 72px` (lg+) / 60px (mobile).
  - `.nav.is-scrolled` (scrollY > 24): `background: rgba(246,241,234,.82); backdrop-filter: saturate(1.4) blur(14px); border-bottom: 1px solid var(--border); height: 60px`. Transition 220ms `--ease-out` on background, height, and border-color.
  - Fallback without `backdrop-filter` support: solid `--paper`.
- **Scrubber progress bar:** `::after` on `.nav`, 2px tall, `--accent`, `transform-origin: left`, `transform: scaleX(var(--progress))`. Use CSS scroll-driven animation where supported (`animation: grow linear; animation-timeline: scroll(root);`). Otherwise JS sets `--progress` on scroll inside requestAnimationFrame. Hidden when reduced motion is on? No: it is not motion-heavy, so keep it, but with no transition.
- **Mobile menu button:** 44×44, two 2px lines (20px wide, 6px apart) that morph into an × (rotate ±45°, 240ms). `aria-controls="mobile-menu" aria-expanded="false" aria-label="Open menu"`.
- **Mobile menu panel:**
  ```
  ┌──────────────────────────────┐ ← top: var(--nav-h); inset 0; bg --paper; z --z-menu
  │ 00:05                        │
  │ Work                         │ ← Display 700, 34px, each link 56px tall
  │ 00:15                        │
  │ Results                      │
  │ … About · Services · FAQ · Contact │
  │──────────────────────────────│
  │ hello@yourname.com           │
  │ [ Download media kit ]       │
  │ (TT) (IG) (YT) (in)          │
  └──────────────────────────────┘
  ```
  Opens with a fade and a 12px slide down (260ms `--ease-out`). Links stagger in 40ms apart. Body scroll locked (`html { overflow: hidden }`), focus trapped, Esc closes, a link click closes the panel and then smooth-scrolls. Focus returns to the toggle on close.

---

### 5.1 + 5.2 Hero

**Purpose:** who, what, what niche, a video playing, a CTA, all above the fold on a phone.

```
DESKTOP (≥1024)  .container--wide, grid 12 cols, min-height: min(calc(100svh - 72px), 880px), align-items: center
┌───────────────────────────────────────────────┬──────────────────────────────────┐
│ cols 1–7                                      │ cols 8–12                        │
│                                               │        ┌ ─              ─ ┐      │ ← viewfinder brackets
│ ● Booking projects for [Month]                │   ╱‾‾╲ ┌──────────────┐ ╱‾‾╲     │ ← two fanned poster cards
│ UGC CREATOR · [CITY, ST]                      │  │    ││ ● REC 00:03  ││    │    │    behind (−8°, +6°)
│                                               │  │    ││              ││    │    │
│ UGC ads for skincare & wellness               │  │    ││   9:16 HERO  ││    │    │
│ brands that ▓stop the scroll.▓                │  │    ││   VIDEO      ││    │    │
│                                               │   ╲__╱ │  autoplay    │ ╲__╱     │
│ 20s · Austin, TX · English & Spanish · Ships US │      │  muted loop  │          │
│                                               │ hook   │              │          │
│ (Skincare) (Wellness) (Home) (Pets)  ← stickers│ rate   │     [🔊 Watch with sound] │
│                                               │ 42% →  └──────────────┘          │ ← Caveat annotation
│ [ Work With Me → ]  [ See My Work ↓ ]         │        └ ─              ─ ┘      │
│ ↓ Download media kit (PDF, 1 page)            │                                  │
│ ✓ Trusted by 25+ brands · 150+ videos delivered │                                │
└───────────────────────────────────────────────┴──────────────────────────────────┘
```

**Desktop (≥1024):**
- Text column `grid-column: 1 / 8`. Media column `grid-column: 8 / 13`, `justify-self: center`.
- Vertical order in the text column, with gaps: availability badge → (12px) eyebrow → (16px) H1 → (20px) fit-signal line → (20px) niche sticker chips → (32px) CTA row → (16px) media-kit link → (24px) micro-proof line.
- H1 max width 14ch. Marker swipe on "stop the scroll."
- **Phone frame:** `height: clamp(520px, 72svh, 680px); aspect-ratio: 9/16; border-radius: var(--r-phone); border: 10px solid var(--ink); box-shadow: var(--shadow-phone); overflow: hidden; background: var(--ink);` Inner video `object-fit: cover; border-radius: 30px`. Dynamic-island pill: absolutely positioned, top 10px, centered, 28% wide × 22px, `--ink`, radius pill, z above video.
- **Fanned cards behind:** two `<img>` posters (from portfolio videos 2 and 3; gradient placeholders until real), each 88% of the phone's height, `aspect-ratio: 9/16; border-radius: var(--r-lg)`. Left: `rotate(-8deg) translateX(-34%)`. Right: `rotate(6deg) translateX(30%)`. Both `z-index: -1`, `filter: saturate(.9)`, `box-shadow: var(--shadow-card)`. They are decorative: `alt=""`, `aria-hidden`. On load they fan out from 0° (see 6.7).
- **Viewfinder brackets:** 4 L-corners (`::before`/`::after` on two wrapper divs), 28px arms, 2px `--ink`, placed 18px outside the phone frame.
- **REC label:** top-left inside the frame (below the island): `● REC 00:03`, white 12px 700 tabular-nums on `rgba(0,0,0,.35)` pill. The dot is `--accent` and pulses. The timecode is optional: JS updates it from `video.currentTime` every 250ms; with reduced motion it shows a static "REC".
- **"Watch with sound" button:** bottom-center inside the frame, 16px from the bottom. Pill, `rgba(255,255,255,.92)`, ink text 13px 600, speaker icon. It opens the lightbox with the full hero video, unmuted.
- **Annotation (lg+ only):** Caveat "hook rate 42% →" (placeholder), positioned left of the phone at about 62% height, rotate(−4deg), `--accent-hover`, with a hand-drawn SVG arrow (stroke 2px, `currentColor`). `aria-hidden="true"` (the same fact appears in Results).

**Tablet (768–1023):** same two columns but `grid-template-columns: 1.25fr 1fr`. Phone `height: clamp(440px, 60svh, 560px)`, bezel 8px. Only the right fanned card is shown. No annotation.

**Mobile (<768): video and text side by side at the top, then the headline.** This is the key decision. A centered 9:16 video stacked above the headline either pushes the CTA below the fold or becomes uselessly small. Instead:

```
MOBILE (390 × ~700 visible)
┌──────────────────────────────────────┐
│ nav 60px                             │
├──────────────────────────────────────┤ 16px
│ ┌───────────┐  ● Booking for Jan     │
│ │ ● REC     │                        │
│ │           │  (Skincare)            │ ← stickers stacked,
│ │   9:16    │      (Wellness)        │   alternating rotation
│ │   VIDEO   │  (Home)                │
│ │  ~172×306 │                        │
│ │           │  150+                  │ ← Display 800 40px
│ │      [🔊] │  videos delivered      │
│ └───────────┘                        │
│ 20px                                 │
│ UGC ads for skincare &               │ ← H1 34px, 4 lines max
│ wellness brands that                 │
│ ▓stop the scroll.▓                   │
│ 12px                                 │
│ 20s · Austin, TX · EN/ES · Ships US  │ ← one line, fs-xs (wraps to 2 at <360)
│ 20px                                 │
│ [ Work With Me ] [ See My Work ]     │ ← two equal buttons, 48px tall
├──────────────── fold ≈ 650px ────────┤
│ ↓ Download media kit (PDF)           │
│ ✓ Trusted by 25+ brands              │
└──────────────────────────────────────┘
```

- Top row: `display: grid; grid-template-columns: 44vw 1fr; gap: var(--s-4); align-items: center`.
- Video: `width: 44vw; max-width: 220px; aspect-ratio: 9/16; border-radius: var(--r-video)`. No bezel; the 22px radius and `--shadow-pop` are enough. Rotate it −2°, which makes it feel placed by hand. The REC label and sound button are scaled down (sound button becomes a 36px icon-only circle with `aria-label="Watch with sound"`).
- Right column: availability badge, three niche sticker chips stacked vertically and offset left/right by 8px, then the micro-stat ("150+ / videos delivered"). The full micro-proof line moves below the fold.
- H1 `--fs-2xl` (clamps to 34px at 390px). CTA row: `display: grid; grid-template-columns: 1fr 1fr; gap: var(--s-3)`.
- **Height budget at 390×700:** 60 nav + 16 + 306 video + 20 + 136 H1 + 12 + 20 fit line + 20 + 48 CTA = **638px**. The CTA is above the fold with margin.
- **Short phones** (`max-height: 720px`): video `width: 38vw`, H1 `font-size: 30px`, gaps reduced by 25%.
- **Very narrow (<360px):** video `40vw`, only 2 niche chips shown.

**Hero video element:**
```html
<video class="hero__video" autoplay muted loop playsinline preload="auto"
       poster="assets/posters/hero.webp" width="720" height="1280"
       aria-label="Preview: [Your Name] filming a skincare testimonial ad">
  <source src="assets/video/hero/hero-loop.webm" type="video/webm">
  <source src="assets/video/hero/hero-loop.mp4" type="video/mp4">
</video>
```
- It is the only video that loads immediately. Keep it ≤ 1.2 MB. Preload the poster: `<link rel="preload" as="image" href="assets/posters/hero.webp" fetchpriority="high">`.
- Under reduced motion or `Save-Data`, JS removes `autoplay`, pauses, and shows the poster with a large centered play button (tap opens the lightbox).

---

### 5.3 Stats bar

**Purpose:** credibility in 2 seconds.

```
DESKTOP: full container width, ruled strip
════════════════════════════════════════════════════════════════════════════════  ← 1px ink
  150+           │  30+            │  12M+            │  3.2×           │  5–7 days
  videos         │  brands         │  views on paid   │  best ROAS      │  turnaround after
  delivered      │  worked with    │  & organic       │  (brand-reported)│  product arrives
════════════════════════════════════════════════════════════════════════════════

MOBILE: 2-column grid, horizontal rules between rows, 5th item spans both columns
┌─────────────┬─────────────┐
│ 150+        │ 30+         │
│ videos      │ brands      │
├─────────────┼─────────────┤
│ 12M+        │ 3.2×        │
├─────────────┴─────────────┤
│ 5–7 days  turnaround      │ ← number and label inline on one row
└───────────────────────────┘
```

- `<section class="stats" aria-label="At a glance">` with `padding-block: var(--s-6)` (it is a strip, not a full section). Placed directly under the hero, inside the same `--paper` band.
- `<dl>` with 5 `<div class="stat">` items. `display: grid; grid-template-columns: repeat(5, 1fr)` at lg+. Items are separated by a 1px `--border-strong` vertical rule (`border-left` on items 2–5), and padded 0 24px. Top and bottom border: 1px `--ink`.
- Tablet: 3 + 2 (`repeat(6, 1fr)`; items 1–3 span 2, items 4–5 span 3).
- Number: `<dd class="stat__num">` Display 800 `--fs-3xl`, tabular-nums. The suffix (`+`, `×`, `M+`) is in `--accent`; this is fine for contrast because it is large text.
- Label: `<dt>` placed **below** visually (use `display:flex; flex-direction: column-reverse` on the item so the number reads first visually while the `dt` comes first in the source), Figtree 500 `--fs-sm`, `--muted`, max 18ch.
- Count-up on first view (6.3). The source HTML holds the **final** number, so no-JS and reduced-motion users see the correct value.
- If the creator is new, swap in honest metrics (see 10.3); the layout does not change.

---

### 5.4 Brand logo strip

**Purpose:** borrowed trust.

```
                     BRANDS I'VE CREATED FOR                 ← eyebrow, centered, muted
 ░░ [Logo] ░░  [Logo]   [Logo]   [Logo]   [Logo]   [Logo] ░░  ← marquee, fading edges
```

- `padding-block: var(--s-6) var(--s-8)`. Eyebrow centered, `--muted` (not accent), 12px.
- **Marquee:** `.marquee` with `overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)`. Inside, `.marquee__track` is `display: flex; gap: clamp(40px, 6vw, 72px); width: max-content; animation: marquee 40s linear infinite`. The logo list is rendered **twice**; the second copy has `aria-hidden="true"`. `@keyframes marquee { to { transform: translateX(-50%); } }`. Speed: about 35px/s. Scale the duration with logo count (5s per logo, min 30s).
- Logos: SVG, `height: 28px` mobile / 36px desktop, `width: auto`. Color: monochrome via `fill: currentColor` with `color: var(--muted)`, `opacity: .8`. For raster or color logos, use `filter: grayscale(1) contrast(1.1); opacity: .65`. On hover (pointer devices): full color and opacity 1, 200ms.
- Pause on `:hover` and `:focus-within` (`animation-play-state: paused`).
- **Reduced motion:** no animation; a centered `flex-wrap: wrap` row; the duplicate copy is hidden.
- **Fewer than 4 real brands:** do not render the marquee. Render instead a centered line: "Created for brands in **skincare**, **supplements** & **home goods**" with the categories as outline pills.
- Each logo `<img>` gets `alt="[Brand name]"`. If a brand is under NDA, show a text pill "Top-10 DTC skincare brand" in Display 600 instead of a logo.

---

### 5.5 Hooks reel (dark studio band)

**Purpose:** "Can they stop the scroll?"

```
DESKTOP (.band--ink)
┌───────────────────────────────────────┬────────────────────────────────────┐
│ cols 1–6                              │ cols 7–12                          │
│ 00:03 · HOOKS                         │      ┌────────────────┐            │
│ I write the ▓first 3 seconds▓ first.  │      │ HOOK 03 / 12   │            │
│                                       │      │                │            │
│ 12 hooks in 30 seconds. Every package │      │   9:16 HOOKS   │            │
│ includes [3] hook variations so you   │      │   REEL         │            │
│ can A/B test.                         │      │   autoplay     │            │
│                                       │      │   muted in view│            │
│  QUESTION                             │      │                │            │
│  ┌──────────────────────────────┐     │      │ [▶ Watch with sound]        │
│  │ Why is nobody talking about…?│     │      └────────────────┘            │
│  └──────────────────────────────┘     │                                    │
│      STOP-SCROLL                      │                                    │
│      ┌────────────────────────────┐   │                                    │
│      │ Stop scrolling if you have…│   │                                    │
│      └────────────────────────────┘   │                                    │
│  … 6 caption boxes, staggered indent  │                                    │
└───────────────────────────────────────┴────────────────────────────────────┘
```

- Grid: `grid-template-columns: 1fr 1fr; gap: var(--s-8); align-items: center` at lg+.
- **Caption-box list (`<ul class="hooks-list">`):** 6 items. Each item has a small label (`--fs-2xs` 700 uppercase tracking .12em `--muted-on-ink`) and a caption box under it: `background: #FFF; color: var(--ink); font: 700 var(--fs-md)/1.25 var(--font-body); padding: 8px 14px; border-radius: 10px; display: inline-block; box-shadow: 0 6px 18px -8px rgba(0,0,0,.6)`. Items alternate `margin-left: 0 / 32px / 12px / 44px…` and `rotate(-1.5deg / 1deg / -0.5deg …)` for a hand-placed look. They reveal with a 70ms stagger (6.1).
- **Video:** phone-shaped (no bezel on this band; ink bezel on ink would be invisible). Use `border-radius: var(--r-video); outline: 1px solid var(--border-on-ink); outline-offset: 6px;` `height: clamp(520px, 76svh, 720px); aspect-ratio: 9/16`.
- Behavior: lazy-attach `src` when within 300px of the viewport; autoplay muted when ≥50% visible; pause when <50% (6.4 video manager). It counts toward the max-3-playing limit.
- **Hook counter overlay (optional):** top-left "HOOK 03 / 12" pill, updated from a `cues` array of timestamps in the data file. Hide it if no cues are provided.
- **"Watch with sound":** bottom-center pill button (white, ink text), opens the lightbox with the full reel, unmuted.

**Mobile:** heading → lead → video (`width: min(78vw, 320px)`, centered) → caption boxes as a **horizontal scroll-snap row** (`overflow-x: auto; scroll-snap-type: x mandatory; gap: 12px; padding-inline: var(--gutter)`; boxes `white-space: nowrap`, no rotation, no indent). Show a "Swipe →" hint in `--muted-on-ink` at the end of the lead.

**Placeholder state (no reel yet):** the phone shows `--grad-6` with a caption box in the center that **cycles through the 6 hook lines** every 1.6s (CSS keyframes: opacity and translateY 8px, 300ms in, 1s hold, 300ms out). It is labeled "[PLACEHOLDER VIDEO: hooks-reel.mp4]" at the bottom. Reduced motion: a static single caption.

---

### 5.6 Video portfolio grid (the core)

**Purpose:** let the manager find a clip like the ad they need within seconds.

```
DESKTOP (≥1024)  .container--wide
00:05 · THE WORK
Real ads. ▓Real hooks.▓                                           [Niche: All ▾] (optional)
Filter by the kind of video you need. Tap any video for sound.

(All 14) (Testimonial 3) (Unboxing 2) (Demo 2) (GRWM 2) (Before/After 2) (Voiceover 2)

┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
│Testim.▪│ │Unbox  ▪│ │Demo   ▪│ │GRWM   ▪│   ← type chip TL, duration TR
│Skincare│ │        │ │        │ │        │   ← niche chip
│        │ │   ▶    │ │   ▶    │ │   ▶    │
│  9:16  │ │        │ │        │ │        │
│▒▒▒▒▒▒▒▒│ │▒▒▒▒▒▒▒▒│ │▒▒▒▒▒▒▒▒│ │▒▒▒▒▒▒▒▒│   ← scrim
│Vit C   │ │Glowbase│ │…       │ │…       │   ← title
│↗1.8M · Spark Ad  │ │        │ │        │   ← result line
└────────┘ └────────┘ └────────┘ └────────┘
┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
└────────┘ └────────┘ └────────┘ └────────┘
              [ Show all 14 videos ↓ ]
```

**Columns per breakpoint:**

| Width | Columns | Gap | Initially shown ("All" filter) |
|---|---|---|---|
| <480 | 2 | 10px | 6 |
| 480–767 | 2 | 14px | 6 |
| 768–1023 | 3 | 18px | 6 |
| 1024–1279 | 4 | 22px | 8 |
| ≥1280 | 4 | 24px | 8 |

`.vgrid { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); gap: var(--gap); }`

**Filter chips:**
- Built from the data: one chip per content type that has **≥2 videos**, plus "All". Each chip shows its count in a lighter weight: `Testimonial <span>3</span>`.
- Markup: `<div class="chips" role="group" aria-label="Filter videos by type">` with `<button class="chip" aria-pressed="true|false" data-filter="testimonial">`.
- Desktop: chips wrap on one or two lines, `gap: 8px`.
- Mobile: a single row with `overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none; mask-image` fade on the right edge. The chip row is **sticky** while inside the Work section: `position: sticky; top: var(--nav-h); z-index: var(--z-sticky-chips); background: rgba(246,241,234,.9); backdrop-filter: blur(10px); padding-block: 10px; margin-inline: calc(-1 * var(--gutter)); padding-inline: var(--gutter);`.
- **Filtering behavior:** clicking a chip sets `aria-pressed`, then cards that don't match fade out (opacity 0, scale .96, 150ms) and get `hidden`; matching cards fade in with a 40ms stagger (220ms each). A visually hidden `aria-live="polite"` region announces "Showing 3 testimonial videos". "All" respects the initial limit plus "Show more"; a specific type shows every match.
- **Deep links:** on load, read `?type=testimonial` and/or `#work` from the URL and pre-select the chip; on chip change, update the URL with `history.replaceState` (no page jump). This lets the creator send tailored links in cold pitches.
- Optional niche filter (phase 2): a native `<select>` styled as a chip on the right of the heading row ("Niche: All ▾"). It combines with the type filter using AND.

**Video card anatomy (`.vcard`):**
```html
<article class="vcard" data-type="testimonial" data-niche="skincare" data-index="0">
  <button class="vcard__open" aria-label="Play testimonial video for Vitamin C Serum, 24 seconds" data-video-id="v01">
    <div class="vcard__media">                          <!-- aspect-ratio 9/16, radius 22, overflow hidden -->
      <img class="vcard__poster" src="assets/posters/v01.webp" alt="" width="720" height="1280" loading="lazy" decoding="async">
      <video class="vcard__preview" muted loop playsinline preload="none" data-src="assets/video/previews/v01-preview.mp4" aria-hidden="true" tabindex="-1"></video>
      <span class="vcard__chips"><span class="tag tag--solid">Testimonial</span><span class="tag tag--glass">Skincare</span></span>
      <span class="vcard__dur">0:24</span>
      <span class="vcard__play" aria-hidden="true"><!-- svg triangle --></span>
      <span class="vcard__meta">
        <span class="vcard__title">Vitamin C Serum</span>
        <span class="vcard__result"><svg …trending-up/> 1.8M views · Spark Ad</span>
      </span>
      <span class="vcard__progress" aria-hidden="true"></span>
    </div>
  </button>
</article>
```

- `.vcard__media`: `position: relative; aspect-ratio: 9/16; border-radius: var(--r-video); overflow: hidden; background: var(--grad-N)` (the gradient shows while the poster loads and is the placeholder art). `isolation: isolate`.
- Poster and video: `position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover`. The video starts `opacity: 0`, becomes `opacity: 1` on the `playing` event (200ms fade).
- Scrims: `::before` top scrim (height 30%, `--scrim-top`), `::after` bottom scrim (height 55%, `--scrim-bottom`). Overlays sit above them.
- **Top-left chips** (`top: 10px; left: 10px; gap: 6px`):
  - `tag--solid`: `background: rgba(255,255,255,.92); color: var(--ink)`, 12px 700, padding 5px 9px, radius pill.
  - `tag--glass`: `background: rgba(23,18,14,.5); color: #fff; backdrop-filter: blur(6px)`.
  - **Spec badge** (when the video is spec work): `tag--butter` "Spec" with ink text, before the type chip.
  - Under 480px: hide the niche chip (it's still announced in the aria-label).
- **Duration (top-right):** 12px 700 tabular-nums, white on `rgba(0,0,0,.45)` pill.
- **Play icon (center):** 56px circle (44px under 480), `rgba(255,255,255,.9)`, ink triangle 18px offset +2px right. Hidden (opacity 0, scale .8) while the preview plays.
- **Bottom meta** (`left/right: 12px; bottom: 12px`): title Figtree 700 15px (13px under 480) white, 2-line clamp. Result line 12–13px 600, `--butter` icon, white text, 1-line ellipsis.
- **Progress bar:** 2px tall at the very bottom, `--accent-bright`, `transform: scaleX(currentTime/duration)` during preview. This feels feed-native.
- **Card hover (pointer devices only):** after 120ms of hover (intent delay), lazy-attach `src`, call `play()`, card `transform: translateY(-6px) rotate(var(--tilt))` where `--tilt` is −0.6deg on odd cards and 0.6deg on even. `box-shadow: var(--shadow-pop)`. 260ms `--ease-out`. On leave: pause, reset `currentTime = 0`, fade the video out (160ms), restore. Keyboard focus (`:focus-visible`) triggers the same preview (unless reduced motion), plus the focus ring on `.vcard__media`.
- **Touch devices:** no hover previews. Tap opens the lightbox. **Optional enhancement** (`CONFIG.mobileAutoPreview = true` by default): at most **one** card autoplays its muted preview, the one most centered in the viewport (IntersectionObserver with thresholds `[0, .6, 1]`; pick the highest ratio ≥ .6). It is disabled under reduced motion and `Save-Data`.
- **Click/tap:** opens the lightbox at this video (5.6b).
- **"Show more" button:** secondary button, centered, 32px below the grid: "Show all 14 videos ↓". It reveals the hidden cards with a staggered reveal, then the button changes to "Show fewer ↑" (scrolls back to the section top).
- **No-JS fallback:** all cards render in HTML; posters are visible; `.vcard__open` is wrapped in an `<a href="assets/video/full/v01.mp4">` so the full video still opens.

**Rendering:** cards are generated by JS from `assets/data/videos.js` (see 8.3) so the creator edits one list. A `<noscript>` block contains a simple list of links to the full videos.

#### 5.6b Lightbox

```
DESKTOP
┌──────────────────────────── backdrop: rgba(23,18,14,.88) + blur(6px) ───────────────────────────┐
│                                                                                        (×)  │
│        (‹)   ┌──────────────────┐ ┌───────────────────────────────┐   (›)                    │
│              │                  │ │ (Testimonial) (Skincare)      │                          │
│              │  9:16 VIDEO      │ │ Vitamin C Serum               │ ← H3                     │
│              │  sound ON        │ │ Paid · Spark Ad · 0:24        │                          │
│              │  native controls │ │───────────────────────────────│                          │
│              │  captions track  │ │ GOAL   Drive trial of new SKU │ ← dl                     │
│              │                  │ │ ANGLE  Problem → solution     │                          │
│              │ h: min(88svh,    │ │ HOOK   "My skin was so dull…" │                          │
│              │     860px)       │ │ MADE   1 video + 3 hooks      │                          │
│              │                  │ │───────────────────────────────│                          │
│              │                  │ │ 1.8M     38%       1.9%       │ ← metrics row            │
│              │                  │ │ views    hook rate CTR        │                          │
│              │                  │ │ Source: brand-reported        │                          │
│              │                  │ │ [ Want something like this? → ]│ ← primary, full width   │
│              │                  │ │ View on TikTok ↗              │                          │
│              └──────────────────┘ └───────────────────────────────┘                          │
│                                          3 / 14                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘

MOBILE: full screen
┌──────────────────────────────┐
│ (×)        3 / 14    (‹)(›)  │ ← 56px top bar, ink
│                              │
│      VIDEO (object-fit:      │ ← height: calc(100svh - 56px - 72px)
│      contain, black bg)      │
│                              │
├──────────────────────────────┤
│ Vitamin C Serum      Details▴│ ← bottom sheet peek (72px): title + toggle
│ [ Want something like this? ]│ ← visible when expanded (and in peek on ≥ 700px tall)
└──────────────────────────────┘
```

- Built with `<dialog class="lightbox" aria-labelledby="lb-title">` + `showModal()`. This gives the top layer, Esc to close, and the inert background for free. Add a manual focus trap only for older Safari if needed.
- Desktop grid: `grid-template-columns: auto minmax(320px, 380px); gap: 20px; align-items: stretch`. Stage: `height: min(88svh, 860px); aspect-ratio: 9/16; border-radius: var(--r-video); background: #000; overflow: hidden`. Info panel: `--surface`, `--r-lg`, padding 28px, `overflow-y: auto`.
- Video: `<video controls playsinline autoplay preload="metadata" poster>` with `<track kind="captions" srclang="en" label="English" src="….vtt">` when available. It plays **with sound** (allowed because the user just tapped).
- Controls: close (44px circle, `rgba(255,255,255,.12)`, white ×) top-right of the viewport. Prev/next 52px circles vertically centered on either side of the stage (desktop); hidden at the first/last item, or wrap around (choose wrap). The counter sits below the stage, `--muted-on-ink` 13px.
- Keyboard: ←/→ prev/next, Esc closes, Space toggles play (native). Prev/next swaps the source without closing; the info panel crossfades (150ms).
- Mobile: dialog `width: 100vw; height: 100svh; max-width: none; max-height: none; margin: 0; border-radius: 0`. The bottom sheet starts collapsed at 72px (title + "Details ▴" button, `aria-expanded`). Expanded: up to 70svh, `overflow-y: auto`, slides up 280ms. Horizontal swipe on the stage (pointer events, |dx| > 60px and |dx| > |dy|) goes prev/next.
- **"Want something like this?"** closes the lightbox, smooth-scrolls to `#contact`, and prefills the message textarea with `Re: [video title] — I'd like something similar for [product].` (only if the textarea is empty), then focuses the Name field.
- On close: pause the video, `removeAttribute('src')` + `load()` (frees memory), return focus to the card that opened it.
- Body scroll lock while open: `html { overflow: hidden; scrollbar-gutter: stable; }`.
- **Placeholder item:** the stage shows the card gradient with a caption box "Video coming soon" and the label "[PLACEHOLDER VIDEO: video-03.mp4]". The info panel still renders its placeholder copy.

---

### 5.7 Results / case studies

**Purpose:** "Does it perform?" Most portfolios skip this, so it is our differentiator.

```
DESKTOP (.band--sand)  3 columns
00:15 · RESULTS
Content that ▓moves numbers.▓
Brand-reported results from recent campaigns.

┌──────────────────────────┐ ┌──────────────────────────┐ ┌──────────────────────────┐
│ CASE 01      Brand-reported│                             │                          │
│ ┌────┐ DTC supplement brand│                             │                          │
│ │9:16│ (Testimonial)(TikTok)│                            │                          │
│ │ ▶  │                    │                             │                          │
│ └────┘                    │                             │                          │
│ 2.4×                      │ ← Display 800 fs-3xl, accent-hover                     │
│ ROAS                      │                             │                          │
│ ┌──────────┬────────────┐ │                             │                          │
│ │ 1.9% CTR │ −32% CPA   │ │ ← secondary metrics         │                          │
│ │ vs 0.8%  │            │ │                             │                          │
│ └──────────┴────────────┘ │                             │                          │
│ ▇▇▇|▇▇▇▇▇|▇▇▇▇▇▇|▇▇▇|▇▇   │ ← beat bar                 │                          │
│ Hook Problem Demo Proof CTA│                            │                          │
│ BRIEF  Launch a gummy SKU…│                             │                          │
│ MADE   3 videos × 5 hooks │                             │                          │
│ [ Watch the ad ▶ ]        │                             │                          │
└──────────────────────────┘ └──────────────────────────┘ └──────────────────────────┘
```

- Grid: 1 col (<768), 2 cols (768–1023; the third card spans both columns and uses a horizontal layout), 3 cols (≥1024). Gap `var(--s-5)`.
- Card: `--surface`, `--r-lg`, 1px `--border`, padding 24px (28px lg), `--shadow-card`. Hover (pointer devices): lift −4px.
- **Header row:** eyebrow "CASE 01" (`--fs-2xs` 700 tracking .12em) + source tag on the right ("Brand-reported" / "Organic" / "Creative approach"), outline pill 11px.
- **Thumbnail + title:** 9:16 thumbnail 84×150, radius 14, with a small play circle; it is a button that opens the lightbox. Next to it: the H3 brand/category (`--fs-lg`) and tags (type, platform).
- **Hero metric:** number Display 800 `--fs-3xl` in `--accent-hover`, label Figtree 600 `--fs-sm` uppercase tracking .08em below it.
- **Secondary metrics:** 2-column mini-grid, top border 1px `--border`. Number Display 700 28px ink, label 13px muted. Comparisons ("vs 0.8% account avg") in 12px muted.
- **Beat bar** (the "why it works" differentiator): `<ol class="beats">` displayed as a flex row, 10px tall, radius pill, 2px gaps. Segment widths are proportional to their seconds (`flex: <seconds>`). Colors in order: `--accent`, `#E07A2E`, `--butter`, `#8DB596`, `--ink`. Labels below each segment, 11px 600 muted, with timestamps on hover/focus (`title` + visually hidden text). Screen readers get: "Structure: Hook 0–3s, Problem 3–8s, Demo 8–18s, Proof 18–24s, CTA 24–27s."
- **Brief / Made:** `<dl>` with 2 rows, 64px label column (11px 700 uppercase muted), 15px body.
- **Optional quote:** italic-free, 15px with a 3px `--butter` left border.
- **Footer:** ghost button "Watch the ad ▶" (opens the lightbox) + optional "Full case study →".
- **"Creative approach" variant** (no metrics yet): replace the hero metric with the label "Creative approach" and make the beat bar 16px tall, each segment with a one-line explanation below it as a numbered list. Source tag reads "Spec / concept" if applicable.
- Below the grid: a centered 13px muted note: "Metrics are brand-reported or from TikTok/Meta Ads Manager. Screenshots available on request."

---

### 5.8 Testimonials

**Purpose:** reliable, fast, easy to work with.

```
DESKTOP  3 columns, middle column offset down 40px
00:20 · KIND WORDS
What brands ▓say after the files land.▓

┌──────────────────────┐                          ┌──────────────────────┐
│ (AV) Name Surname    │ via email                │ (AV) Name …   via Slack│
│      Growth Lead,    │ ┌──────────────────────┐ │                      │
│      DTC Skincare    │ │ (AV) …               │ │ "…"                  │
│ ──────────────────── │ │                      │ │                      │
│ "Delivered ahead of  │ │ "…"                  │ │ Project: 5 UGC ads   │
│ schedule and ▓the    │ │                      │ └──────────────────────┘
│ hooks outperformed▓  │ │ Project: …           │
│ our in-house creative."│ └──────────────────────┘
│ Project: 3 testimonial│
│ ads + hooks          │
└──────────────────────┘

MOBILE: horizontal scroll-snap carousel, cards 86% wide, next card peeks
```

- Card styled as a **message**, not a quote block: `--surface`, `--r-lg`, padding 24px, 1px `--border`, `--shadow-card`.
  - Header: avatar 44px circle (headshot, brand logo on white, or **initials monogram** on a `--grad-N` background with white Display 700 initials) + name (600 16px) + role and company (14px muted). Top-right: channel tag "via email" / "via Slack" / "via DM" (11px 600, `--sand` pill). It frames the quote as a real message, which builds trust.
  - Quote: Display 500 `clamp(1.125rem, 1rem + .5vw, 1.375rem)`, line-height 1.35, `"wdth" 95`. The key phrase is wrapped in `<mark>`, styled like the marker (static, no animation).
  - Footer: "Project: …" 13px muted, top border 1px `--border`, padding-top 12px.
- Desktop: `grid-template-columns: repeat(3, 1fr)`, `.tcard:nth-child(3n+2) { transform: translateY(40px); }` (add 40px bottom padding to the section to compensate). With 2 testimonials, use 2 columns and offset the second one. With 4, use 2×2 with no offset.
- Mobile: `display: grid; grid-auto-flow: column; grid-auto-columns: 86%; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; padding-inline: var(--gutter); scroll-padding-inline: var(--gutter)`. Cards `scroll-snap-align: start`. Add a small "1 / 3" counter or a "Swipe →" hint (static text) below. Hide the scrollbar.
- **Screenshot variant:** for real DM/email screenshots, use the same card with the image (`loading="lazy"`, radius 12, 1px border) in place of the quote text, plus `alt` text that **contains the full quote**.

---

### 5.9 About

**Purpose:** "Do they match our customer?" and "Do I like them?"

```
DESKTOP (.band--sand)
┌──────────────────────────────┬─────────────────────────────────────────────┐
│ cols 1–5                     │ cols 6–12                                   │
│  ┌──────────────────┐        │ 00:25 · ABOUT                               │
│  │                  │ hi, I'm│ Your customer's ▓honest friend,▓ on camera. │
│  │   HEADSHOT 4:5   │ [Name]!│                                             │
│  │                  │  ↙     │ Bio, 3–5 sentences, max 60ch.               │
│  │                  │        │                                             │
│  │           ┌──────┴──┐     │ ┌─────────────────┬─────────────────┐       │
│  └───────────│ SETUP   │     │ │ ◎ Age range     │ ◎ Location      │       │
│              │ 1:1     │     │ │   25–34         │   Austin, TX    │       │
│              │ polaroid│     │ ├─────────────────┼─────────────────┤       │
│              └─────────┘     │ │ ◎ Languages     │ ◎ Niches        │       │
│                              │ │ ◎ Lifestyle     │ ◎ On-camera     │       │
│                              │ │ ◎ Settings      │ ◎ Ships to      │       │
│                              │ └─────────────────┴─────────────────┘       │
│                              │ SETUP  (iPhone 16 Pro) (Ring light) (Lav mic) (CapCut) │
│                              │ FUN FACTS  (sticker) (sticker)              │
└──────────────────────────────┴─────────────────────────────────────────────┘
```

- Grid: 12 cols at lg+, `align-items: center`, gap `var(--s-8)`. Photo column `1 / 6`, text column `6 / 13`.
- **Headshot:** `aspect-ratio: 4/5; border-radius: var(--r-xl); object-fit: cover; width: 100%; max-width: 460px; box-shadow: var(--shadow-pop)`. Rotate −1.5°.
- **Setup polaroid:** 1:1, 42% of the headshot's width, white 8px border (10px bottom), `rotate(5deg)`, positioned `bottom: -24px; right: -16px`, `--shadow-card`.
- **Caveat sticker:** "hi, I'm [Name]!" top-right of the headshot, rotated −6°, ink text on `--butter` with an irregular radius (`border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px`) and padding 6px 14px, `--shadow-sticker`. It is decorative; the H2/bio carries the name.
- **Quick facts:** `<dl class="facts">` 2 columns (1 column <480). Each row: 20px icon in `--accent` inside a 36px `--accent-tint` circle; label 12px 700 uppercase muted; value 16px 500 ink. Rows separated by 1px `--border`, 14px vertical padding.
- **Setup row:** label "SETUP" eyebrow + outline chips with tiny icons.
- **Fun facts:** 1–2 sticker chips (`.chip--sticker`, rotated ±2°).
- Mobile: photo first (headshot width 78%, polaroid overlapping right at 40%), 40px gap, then text. Facts go to 1 column under 480px.

---

### 5.10 Services & packages

**Purpose:** what can be bought, and roughly for how much.

```
00:30 · SERVICES
Everything you need to ▓test and scale.▓

┌ services grid: 3 cols desktop / 2 tablet / 1 mobile ┐
│ (◎) UGC videos         (◎) Hook variations   (◎) Raw footage   │
│     15–60s, ad-ready…      Alt first 3s…         Unedited…     │
│ (◎) Photo content      (◎) Scripting         (◎) Voiceover     │
│ (◎) Paid usage rights  (◎) Whitelisting      (◎) Editing-only  │
└────────────────────────────────────────────────┘

PACKAGES
┌──────────────────┐ ┌══════════════════┐ ┌──────────────────┐
│ Starter          │ ║ Growth  [MOST POPULAR] (butter sticker, −3°)
│ Test one idea    │ ║ For A/B testing  ║ │ Scale            │
│ Starting at      │ ║ Starting at      ║ │ Retainers & bulk │
│ $XXX             │ ║ $XXX             ║ │ Let's talk       │
│ ─────────────    │ ║ ─────────────    ║ │ ─────────────    │
│ ✓ 1 video        │ ║ ✓ 3 videos       ║ │ ✓ 5+ videos/mo   │
│ ✓ 1 hook         │ ║ ✓ 3 hooks each   ║ │ ✓ Scripting      │
│ ✓ 1 revision     │ ║ ✓ Raw footage    ║ │ ✓ Usage rights   │
│ ✓ 30-day organic │ ║ ✓ 2 revisions    ║ │ ✓ Priority slots │
│ ⏱ 5–7 days       │ ║ ⏱ 5–7 days       ║ │ ⏱ Custom         │
│ [ Choose Starter ]│ ║ [ Choose Growth ]║ │ [ Let's talk ]   │
└──────────────────┘ └══════════════════┘ └──────────────────┘
       ↑ Growth card: ink background, raised 16px, scale 1.02

ADD-ONS   (+ Extra hook · from $XX) (+ Raw footage · from $XX) (+ Rush 48–72h · +XX%) (+ Usage rights) (+ Whitelisting)

┌ notes strip (3 items, icon + line) ──────────────────────────────────────┐
│ ◎ Custom quotes for usage rights,  ◎ Product shipped to me, or I     ◎ 50% upfront via invoice │
│   whitelisting & retainers           buy it and you reimburse          or PayPal               │
└──────────────────────────────────────────────────────────────────────────┘
                       Get the full rate card →
```

- **Services grid:** `grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 28px 32px`. Item: flex row, 44px icon circle (`--accent-tint` bg, `--accent` icon 22px), then title (Figtree 700 17px) and one line (15px muted). No card borders: it is a clean list, so the packages stand out. On mobile, items are compact rows with 16px vertical spacing.
- **Packages:** `grid-template-columns: repeat(3, 1fr); gap: var(--s-5); align-items: stretch` at lg+. Tablet: 3 columns still work at 768 if the card padding is 20px; otherwise use 1 column with max-width 520px centered. **Use 1 column below 900px.**
  - Card: `--surface`, `--r-xl`, 1px `--border`, padding 32px (24px mobile), flex column, the CTA is pushed to the bottom with `margin-top: auto`.
  - Name: Display 700 `--fs-lg`. Who-it's-for line: 15px muted.
  - Price: "Starting at" 12px 700 uppercase muted, then the price Display 800 `--fs-3xl` with tabular-nums. "Let's talk" uses the same style at `--fs-xl`.
  - Includes list: 16px, 10px row gap, check icon 18px in `--accent` (butter on the Growth card).
  - Meta rows (turnaround ⏱, revisions ↻, rights ©): 14px, icon 16px muted, top border 1px.
  - CTA: full-width button. Starter = secondary, Growth = primary (bright variant, ink text), Scale = secondary. Each CTA links to `#contact` and preselects the matching option in the form's "Package" hint (sets `?package=growth` in JS → prefills the message: "Interested in: Growth package").
  - **Growth card:** `.band--ink` tokens applied to the card (ink bg, paper text), `transform: translateY(-16px) scale(1.02)` on lg+, `box-shadow: var(--shadow-pop)`. "Most popular" badge: `--butter` bg, ink text, 12px 800 uppercase tracking .08em, padding 6px 12px, radius pill, `rotate(-3deg)`, `--shadow-sticker`, positioned `top: -14px; right: 20px`.
  - Mobile: stacked, **Growth first** (`order: -1` below 900px), no translate/scale.
- **Add-ons:** "ADD-ONS" eyebrow + wrapping row of outline pills (`+ Extra hook · from $XX`), 14px 600.
- **Notes strip:** 3 columns (1 on mobile), `--sand` bg, `--r-lg`, padding 20px 24px, each with an icon and 15px text.
- **Rate card link:** centered ghost link "Get the full rate card →" (`mailto:` with subject "Rate card request" or the media kit PDF).

---

### 5.11 Process

**Purpose:** "What happens after I reach out?"

```
DESKTOP (.band--sand)  6 steps in a row
00:45 · PROCESS
From brief to ▓files in your inbox.▓

  (1)─────────(2)─────────(3)─────────(4)─────────(5)─────────(6)
  DAY 0       DAY 1–2     DAY 2–5     +2–4 DAYS   +1–2 DAYS   DONE
  Inquiry &   Concept &   Product     Filming &   Review &    Delivery
  brief       script      delivery    editing     revisions
  You share…  I send…     You ship…   Ad-native…  1–2 rounds… Drive/Frame.io…

            ┌─────────────────────────────────────────────────────┐
            │ ⏱ Typically 7–10 days from product arrival to final files. │  ← centered pill
            └─────────────────────────────────────────────────────┘

MOBILE: vertical timeline
 (1)  DAY 0
  │   Inquiry & brief
  │   You share…
 (2)  DAY 1–2
  │   …
```

- `<ol class="steps">`. Desktop: `grid-template-columns: repeat(6, 1fr); gap: 20px`. The connecting line is a `::before` on the `<ol>`: 2px tall, `top: 24px` (the circle center), dashed (`background: repeating-linear-gradient(90deg, var(--ink) 0 8px, transparent 8px 14px)`, opacity .35). It draws in with `scaleX(0→1)` over 900ms when revealed.
- Step circle: 48px, `--paper` bg, 2px `--ink` border, number Display 800 20px. The final step's circle is filled `--accent` with white text (the "delivery" moment).
- Day label: eyebrow style (`--accent-hover`). Title: Figtree 700 17px. Line: 15px muted, max 24ch.
- Tablet (768–1023): 3 × 2 grid with no connector line.
- Mobile: single column; the line is `::before` vertical at `left: 23px`, steps padded left 68px, 28px between steps.
- Total-timeline pill: centered, `--surface`, 1px `--border-strong`, radius pill, padding 12px 22px, clock icon in `--accent`, 16px 600.

---

### 5.12 FAQ

```
DESKTOP
┌──────────────────────────────┬─────────────────────────────────────────────┐
│ cols 1–4 (sticky top: 100px) │ cols 5–12                                   │
│ 00:55 · FAQ                  │ What's included in a video?            (+)  │
│ Quick ▓answers.▓             │ ──────────────────────────────────────────  │
│                              │ Do you offer usage rights and…?        (×)  │
│ Still curious?               │   Answer text, 1–3 sentences, muted.        │
│ hello@yourname.com           │ ──────────────────────────────────────────  │
│ [ Work With Me ]             │ How many revisions are included?       (+)  │
└──────────────────────────────┴─────────────────────────────────────────────┘
```

- Native `<details class="faq"><summary>…</summary><div class="faq__a">…</div></details>`. Multiple items can be open.
- Summary: `list-style: none` (and `::-webkit-details-marker { display: none }`), flex space-between, padding 22px 0, Figtree 600 `--fs-md`, min-height 56px. Icon: 32px circle, 1.5px `--border-strong` border, a "+" made of two 2px bars. Open state: the circle fills `--ink`, bars turn `--paper`, rotates 45° to ×, 220ms.
- Divider: `border-bottom: 1px solid var(--border-strong)` per item; `border-top` on the first.
- Answer: 16px muted, line-height 1.65, max 62ch, padding-bottom 22px.
- **Open/close animation:** where supported use `interpolate-size: allow-keywords` with `details::details-content { transition: height 260ms var(--ease-out), content-visibility 260ms allow-discrete; height: 0; overflow: clip } details[open]::details-content { height: auto; }`. Otherwise it opens instantly (acceptable; no JS needed).
- Mobile: single column; the left block becomes the heading block above the list.
- Add `FAQPage` JSON-LD in `<head>` generated from the same content (SEO bonus).

---

### 5.13 Contact (dark studio band) + 5.14 Footer

```
DESKTOP (.band--ink)
┌─────────────────────────────────────┬────────────────────────────────────────────┐
│ cols 1–5                            │ cols 6–12  FORM CARD (--surface, radius 28)│
│ 01:00 · LET'S TALK                  │ ┌────────────────────────────────────────┐ │
│                                     │ │ Name*            │ Email*              │ │
│ Let's make content                  │ │ Brand / company* │ Website/product link│ │
│ your customers                      │ │ Budget ▾         │ Timeline ▾          │ │
│ ▓stop scrolling for.▓               │ │ Content needed                          │ │
│ (Display 800, fs-3xl)               │ │ (Videos)(Hooks)(Photos)(Usage)(Whitelist)│ │
│                                     │ │ Message                                 │ │
│ Tell me about your product.         │ │ ┌──────────────────────────────────┐   │ │
│ I reply within 24 hours.            │ │ └──────────────────────────────────┘   │ │
│                                     │ │ [ Send inquiry → ] (full width, lg)    │ │
│ ● Booking projects for [Month]      │ │ I'll only use your details to reply.   │ │
│                                     │ └────────────────────────────────────────┘ │
│ PREFER EMAIL?                       │                                            │
│ hello@yourname.com  [⧉ Copy]        │                                            │
│                                     │                                            │
│ [ Book a 15-min call ↗ ]            │                                            │
│ [ ↓ Media kit (PDF) ]               │                                            │
│ (TT) (IG) (YT) (in)                 │                                            │
└─────────────────────────────────────┴────────────────────────────────────────────┘
```

**Contact layout:**
- Grid 12 at lg+: left `1 / 6`, form `6 / 13`, `gap: var(--s-8)`, `align-items: start`. Left column is `position: sticky; top: 100px` on lg+.
- Headline: Display 800 `--fs-3xl`, line-height .95, max 12ch, marker swipe (ink text on butter).
- Lead: `--fs-md`, `--muted-on-ink`.
- **Email block:** eyebrow "PREFER EMAIL?" then the email as a link in Display 700 `clamp(1.375rem, 1.1rem + 1.2vw, 2rem)` with a `--accent-bright` 2px underline. Next to it a 40px **copy button** (icon only, `aria-label="Copy email address"`). On click: `navigator.clipboard.writeText`, the icon swaps to a check for 1.6s, and a toast "Email copied" appears (bottom-center, ink-2 bg, 14px, `role="status"`).
- Booking: secondary-on-ink button "Book a 15-min call ↗" (`target="_blank" rel="noopener"`).
- Media kit: secondary-on-ink button with download icon, `href="assets/docs/media-kit.pdf" download`, with the label "Media kit (PDF, 1 page)".
- Socials: 44px circle icon links, 1px `--border-on-ink`, hover bg `--paper` and icon `--ink`. Each has an `aria-label` ("TikTok").
- **Form card:** `background: var(--surface); color: var(--ink); border-radius: 28px; padding: clamp(20px, 3vw, 36px)`. Inside the card, re-apply light tokens (`--focus: var(--ink)`, primary = `--accent` with white text).
  - 2-column field grid at ≥640px (`grid-template-columns: 1fr 1fr; gap: 16px 18px`); message, content-needed, and submit span both columns.
  - Fields (see 7.5): Name*, Email*, Brand / company*, Website or product link (`type="url"`, placeholder "https://"), Budget (select: Under $500 / $500–1k / $1k–3k / $3k+ / Not sure yet), Timeline (select: ASAP (rush) / Within 2 weeks / This month / Flexible), Content needed (checkbox chips: Videos, Hook variations, Photos, Usage rights, Whitelisting / Spark Ads, Raw footage), Message (textarea, 5 rows).
  - Honeypot: `<input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="visually-hidden">`.
  - Submit: primary lg full width "Send inquiry →". Under it, 13px muted: "I'll only use your details to reply. Prefer email? hello@yourname.com".
  - `action="https://formspree.io/f/[PLACEHOLDER_FORM_ID]" method="POST"`. JS intercepts with `fetch` (`Accept: application/json`). No-JS still posts natively.
  - **States:** idle → validating (on blur + on submit) → submitting (button disabled, spinner, "Sending…") → success: the form is replaced (crossfade 300ms, height animates) with a panel: 56px `--success` check circle that draws in (stroke-dashoffset, 500ms), H3 "Thanks! I'll reply within 24 hours.", text "In the meantime, watch my hooks reel →" linking to `#hooks`. On error: an `role="alert"` banner above the submit button (`--error` icon + "Something went wrong. Email me directly at hello@yourname.com"), and the form keeps its values.
- **Mobile order:** eyebrow → headline → lead → availability → email block → form → booking + media kit (full-width stacked buttons) → socials.

**Footer (continues the ink band):**

```
──────────────────────────────────────────────────────────────── 1px border-on-ink
[Your Name]●     Work · Results · About · Services · FAQ        (TT)(IG)(YT)(in)
hello@yourname.com · Media kit (PDF) · ● Booking for [Month]

Y O U R   N A M E                  ← mega wordmark, fs-mega, Display 800, wdth 80,
                                      color rgba(246,241,234,.08), aria-hidden, bleeds edge
© 2026 [Your Name] · UGC creator · Form handled by Formspree.          Back to top ↑
```

- Padding `var(--s-8) 0 var(--s-5)`. Top row: flex wrap, space-between, 24px gap. Links 15px `--muted-on-ink`, hover `--paper`.
- Mega wordmark: `font-size: var(--fs-mega); line-height: .8; letter-spacing: -0.05em; white-space: nowrap; overflow: hidden; margin-block: var(--s-7) var(--s-5)`. Decorative only.
- Bottom row: 13px `--muted-on-ink`. "Back to top ↑" is a link to `#top`.

---

## 6. Animations and micro-interactions

### 6.0 Motion tokens

```css
:root {
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);      /* default for entrances */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);   /* layout changes */
  --ease-in: cubic-bezier(0.55, 0, 1, 0.45);       /* exits */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);/* sticker pops, badges */
  --dur-1: 120ms;  /* press, color */
  --dur-2: 200ms;  /* hover, chips, nav */
  --dur-3: 320ms;  /* lightbox, menus */
  --dur-4: 600ms;  /* scroll reveals */
  --dur-5: 900ms;  /* line draws */
}
```

**Global reduced-motion rule** (in addition to the per-feature notes below):

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

JS also checks `matchMedia('(prefers-reduced-motion: reduce)')` (and listens for changes) to skip autoplay, count-ups, and marquee duplication.

### 6.1 Scroll reveal

- JS adds `html.js` on load. Only then do reveal elements start hidden, so no-JS users see everything.
- `[data-reveal]` elements: `opacity: 0; transform: translateY(24px);` → `.is-revealed { opacity: 1; transform: none; transition: opacity var(--dur-4) var(--ease-out), transform var(--dur-4) var(--ease-out); }`.
- Variants: `data-reveal="fade"` (opacity only), `data-reveal="scale"` (scale .96 → 1), `data-reveal="tilt"` (stickers: rotate from 0 to their final angle with `--ease-spring`, 500ms).
- Stagger: children of `[data-reveal-stagger]` get `transition-delay: calc(var(--i) * 60ms)` (JS sets `--i`; cap at 8 items so delays stay ≤ 480ms).
- IntersectionObserver: `threshold: 0.15`, `rootMargin: "0px 0px -10% 0px"`, unobserve after reveal (it happens once).
- What to reveal: section heading blocks, cards, stat items, steps, FAQ list, the form card. **Do not** reveal the hero (it must be visible instantly; only its decorative fanned cards and stickers animate, see 6.7).

### 6.2 Marker swipe

Covered in 3.3: background-size 0 → 100%, 700ms `--ease-out`, 250ms delay after its heading reveals.

### 6.3 Count-up stats

- Trigger: the stats strip is 40% visible, once.
- Parse `data-count="150" data-prefix="" data-suffix="+" data-decimals="0"`. Items without `data-count` (for example "5–7 days") don't animate.
- Duration 1400ms, easing easeOutExpo: `t => t === 1 ? 1 : 1 - Math.pow(2, -10 * t)`. Update with `requestAnimationFrame`. Items stagger by 120ms.
- Numbers use `tabular-nums` and a fixed `min-width` per item (set from the final value's width) so the layout doesn't jitter.
- Screen readers: the `dd` keeps the final value in an `aria-label`; the animated text node is `aria-hidden`.
- Reduced motion: skip and show the final value.

### 6.4 Video manager (performance-critical)

One small module controls every muted preview:
- `MAX_PLAYING = 3` (hero + hooks reel + 1 card in practice). Starting a new preview pauses the oldest if the limit is reached.
- Lazy src: `IntersectionObserver` with `rootMargin: "300px 0px"` copies `data-src` to `src` when a video is near the viewport (hooks reel, mobile auto-preview). Grid hover previews attach `src` on first hover.
- Auto-pause: any playing preview that leaves the viewport (`intersectionRatio < 0.5`) pauses.
- `document.visibilitychange` → pause all when the tab is hidden; resume the hero when visible.
- Disabled when: reduced motion, `navigator.connection?.saveData === true`, or `(prefers-reduced-data: reduce)`. In those cases posters show with play buttons.
- `play()` returns a promise; catch and ignore `NotAllowedError` (show the poster and play icon).

### 6.5 Nav on scroll

- `.is-scrolled` toggled when `scrollY > 24` (rAF-throttled scroll listener, or an IntersectionObserver on a 1px sentinel at the top of the page, which is better). Transition 220ms `--ease-out` on background, height, and border.
- Active link: IntersectionObserver on each section with `rootMargin: "-45% 0px -50% 0px"`. The section crossing the middle of the viewport is active. The underline moves with a 200ms transition.
- Scrubber progress bar: see 5.0.
- Smooth scrolling: `html { scroll-behavior: smooth; }` (disabled under reduced motion).

### 6.6 Small loops

- **REC dot pulse:** `@keyframes rec { 0%,100% { opacity: 1 } 50% { opacity: .35 } }`, 1.6s `ease-in-out` infinite. Also a soft ring: `box-shadow: 0 0 0 0 rgba(212,59,34,.45)` → `0 0 0 6px rgba(212,59,34,0)`, same duration. Reduced motion: static.
- **Availability dot:** the same pulse in `--live`.

### 6.7 Hero entrance (the only on-load animation)

- The text is visible immediately (no hide). The marker swipe on the H1 runs after 300ms.
- Fanned poster cards: start at `rotate(0) translateX(0)` behind the phone, animate to their final positions over 700ms `--ease-spring`, 200ms delay.
- Sticker chips: `scale(.6) rotate(0)` → final, `--ease-spring` 450ms, staggered 70ms, 350ms delay.
- Annotation: SVG arrow stroke draws in (stroke-dashoffset) 600ms at 900ms delay.
- Reduced motion: everything is in its final state.

### 6.8 Hover and press

| Element | Hover (pointer devices only) | Press | Duration / easing |
|---|---|---|---|
| Primary button | bg darkens, `translateY(-2px)`, shadow `0 6px 16px -6px rgba(212,59,34,.55)`; the arrow icon slides 3px right | `translateY(1px)`, shadow none | 160ms `--ease-out` / 80ms on press |
| Secondary button | fills with `--btn-outline`, text inverts | `translateY(1px)` | 160ms |
| Ghost/text link | underline 2 → 3px, color `--accent-hover` | — | 160ms |
| Video card | lift −6px, ±0.6° tilt, `--shadow-pop`, preview plays; the play icon fades out | — | 260ms `--ease-out` |
| Case / package / testimonial card | lift −4px, `--shadow-pop` | — | 240ms |
| Filter chip | bg `--sand`, ink border | `scale(.97)` | 120ms |
| Sticker chip | `rotate(0) scale(1.05)` | — | 200ms `--ease-spring` |
| Logo (marquee) | grayscale off, opacity 1 | — | 200ms |
| Social icon | bg fill, icon invert | — | 160ms |

### 6.9 Lightbox transitions

- Open: `dialog::backdrop` opacity 0 → 1, 240ms `--ease-out`. Stage: `opacity 0, scale(.94), translateY(12px)` → none, 320ms `--ease-out`. Info panel: `opacity 0, translateX(24px)` → none, 360ms `--ease-out`, 60ms delay. (Use `@starting-style` where supported; otherwise add an `.is-open` class one frame after `showModal()`.)
- Close: reverse in 200ms `--ease-in`, then `dialog.close()` on `transitionend`.
- Prev/next: the stage crossfades (opacity 150ms) while the source swaps.
- Mobile bottom sheet: `translateY(calc(100% - 72px))` → 0, 280ms `--ease-out`.
- Reduced motion: opacity only, 120ms.

### 6.10 Filter transitions

Covered in 5.6: exit 150ms `--ease-in` (opacity, scale .96), enter 220ms `--ease-out` with a 40ms stagger (cap 8). Reduced motion: instant.

---

## 7. Component inventory

### 7.1 Buttons

Base:
```css
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  min-height: 48px; padding: 0 22px; border-radius: var(--r-pill);
  font: 600 var(--fs-base)/1 var(--font-body); letter-spacing: .005em;
  border: 2px solid transparent; cursor: pointer; text-decoration: none;
  transition: background-color var(--dur-2) var(--ease-out), color var(--dur-2) var(--ease-out),
              transform var(--dur-2) var(--ease-out), box-shadow var(--dur-2) var(--ease-out);
}
.btn--sm { min-height: 40px; padding: 0 16px; font-size: var(--fs-sm); }
.btn--lg { min-height: 56px; padding: 0 28px; font-size: var(--fs-md); }
.btn--block { width: 100%; }
```

| Variant | Default | Hover | Focus-visible | Active | Disabled | Loading |
|---|---|---|---|---|---|---|
| **Primary** | bg `--btn-primary-bg`, text `--btn-primary-text` | bg `--btn-primary-bg-hover`, −2px, accent glow | 3px `--focus` outline, 3px offset | bg `--btn-primary-bg-active`, +1px | opacity .45, `cursor: not-allowed`, no hover | label → "Sending…", 16px spinner (border-top spin 700ms linear), `aria-busy="true"`, disabled |
| **Secondary** | transparent, 2px `--btn-outline` border, text `--btn-outline` | bg `--btn-outline`, text `--bg` | same | +1px | same | same |
| **Ghost** | no border/bg, text `--link`, 2px `--link-underline` underline, offset 4px, `min-height: 44px; padding: 0 4px` | underline 3px, color `--accent-hover` (on ink: `--accent-bright`) | same | — | same | — |
| **Icon** | 44px circle, 1px `--border-strong` (on ink `--border-on-ink`) | bg `--text`, icon `--bg` | same | scale .95 | same | — |
| **Pill on video** | `rgba(255,255,255,.92)`, ink text, 13px 600, 36px tall | bg `#fff`, scale 1.03 | 3px `--butter` outline | scale .97 | — | — |

Icons in buttons: 18px, `stroke-width: 2`, `currentColor`. A trailing arrow moves 3px on hover.

### 7.2 Chips and tags

| Type | Look | States |
|---|---|---|
| **Filter chip** (`button.chip`) | 40px tall (44px touch target via padding), padding 0 16px, radius pill, `--surface` bg, 1px `--border-strong`, 14px 600 ink, count in 400 muted | hover: `--sand` bg, ink border · `aria-pressed="true"`: `--ink` bg, `--paper` text, count `--muted-on-ink` · focus-visible: 3px `--focus` ring · press: scale .97 |
| **Tag** (static label) | 24px tall, padding 0 9px, 12px 700, radius pill. Variants: `tag--solid` (white/92 + ink), `tag--glass` (ink/50 + white, blur), `tag--outline` (1px `--border-strong`, ink), `tag--butter` (butter + ink) | none (not interactive) |
| **Sticker chip** (hero niches, fun facts) | 36px tall, padding 0 14px, 14px 700, ink text, bg one of `--surface` / `--butter-tint` / `--accent-tint` (rotate through), 1.5px ink border, `--shadow-sticker`, rotate `--rot` (−3°, 2°, −1°, 3° in sequence) | hover: rotate 0, scale 1.05 (decorative, not links) |
| **Checkbox chip** (form "Content needed") | visually a filter chip; a real `<input type="checkbox">` that is visually hidden inside a `<label>` | checked: ink bg + paper text + check icon 14px · focus-visible on input → ring on label (`:has(:focus-visible)`) |

### 7.3 Badges

| Badge | Spec |
|---|---|
| **Availability** | Pill, 32px tall, 1px `--border-strong` (on ink: `--border-on-ink`), 13px 600; 8px `--live` dot with pulse; text "Booking projects for [Month]". |
| **REC** | 12px 700 tabular-nums white, bg `rgba(0,0,0,.35)`, 8px `--accent` dot pulsing, padding 4px 10px. |
| **Most popular** | See 5.10. |
| **Spec / concept** | `tag--butter` "Spec"; in the lightbox, a fuller note: "Spec / concept: made for a product I bought, not a paid client project." |
| **Source** | `tag--outline` 11px: "Brand-reported", "Organic", "Creative approach". |
| **Placeholder tape** | See 8.4. |

### 7.4 Cards

| Card | Background | Radius | Border | Shadow | Hover |
|---|---|---|---|---|---|
| Video card | gradient/poster | 22px | none | none → `--shadow-pop` | lift, tilt, preview |
| Case card | `--surface` | 22px | 1px `--border` | `--shadow-card` | lift −4px |
| Testimonial card | `--surface` | 22px | 1px `--border` | `--shadow-card` | lift −4px (desktop only) |
| Package card | `--surface` (Growth: `--ink`) | 32px | 1px `--border` (Growth: none) | `--shadow-card` (Growth: `--shadow-pop`) | lift −4px |
| Form card | `--surface` | 28px | none | `0 30px 60px -30px rgba(0,0,0,.6)` on ink | — |
| Notes strip | `--sand` | 22px | none | none | — |

### 7.5 Form fields

```css
.field { display: grid; gap: 6px; }
.field__label { font: 600 14px/1.3 var(--font-body); color: var(--ink); }
.field__label .req { color: var(--accent-hover); margin-left: 2px; }      /* "*" + visually hidden "(required)" */
.field__hint { font-size: 13px; color: var(--muted); }
.input, .select, .textarea {
  width: 100%; min-height: 48px; padding: 12px 14px;
  font: 400 16px/1.4 var(--font-body);      /* 16px prevents iOS zoom */
  color: var(--ink); background: #FFFFFF;
  border: 1.5px solid var(--border-strong); border-radius: var(--r-md);
  transition: border-color var(--dur-2), box-shadow var(--dur-2);
}
.textarea { min-height: 132px; resize: vertical; }
.select { appearance: none; padding-right: 40px; background-image: url("data:image/svg+xml,…chevron…"); background-repeat: no-repeat; background-position: right 14px center; }
```

| State | Style |
|---|---|
| Default | 1.5px `--border-strong`, white bg |
| Hover | border `--ink` |
| Focus | border `--ink`, `box-shadow: 0 0 0 4px rgba(245,200,66,.55)` (butter halo) and `outline: none` (the halo is the visible focus indicator, ≥3:1 combined with the ink border) |
| Filled | same as default; label stays above (no floating labels; they hurt scanning) |
| Invalid (after blur or submit) | border `--error`, bg `#FFF6F5`, error text below: 13px 600 `--error` with a 14px alert icon, linked via `aria-describedby`; `aria-invalid="true"` |
| Valid (after an invalid state is fixed) | border `--success` for 1.2s, then default |
| Disabled | bg `--sand`, text `--muted`, `cursor: not-allowed` |
| Placeholder text | `--muted` (5.9:1 on white); examples only, never instructions |

Validation messages: "Please add your name.", "Please enter a valid email, like name@brand.com.", "Which brand is this for?". On submit with errors: focus the first invalid field and show a summary line above the button: "Please fix 2 fields above."

### 7.6 Other components

- **Accordion item:** see 5.12.
- **Toast:** fixed, bottom 24px, centered, `--ink-2` bg, `--paper` text, 14px 600, radius pill, padding 10px 18px, `role="status"`, enters with translateY(12px) + opacity over 200ms, auto-hides after 1.8s.
- **Section heading block:** see 4.5.
- **Icon set:** inline SVG sprite (`assets/icons/sprite.svg`, `<use href="#i-play">`) drawn in the style of Lucide (24px grid, 2px stroke, round caps). Needed: play, pause, volume-2, x, chevron-left/right/down, arrow-right, arrow-down, arrow-up-right, download, copy, check, clock, refresh (revisions), shield/© (rights), trending-up, mail, calendar, map-pin, user, languages, sparkles, camera, mic, sun (ring light), home, menu. Social glyphs (TikTok, Instagram, YouTube, LinkedIn) from Simple Icons (CC0) as single-path SVGs. No icon fonts.

---

## 8. Asset plan

### 8.1 Folder structure

```
/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js                      (one file, ES module, defer; ~10–15 KB)
├── assets/
│   ├── data/
│   │   └── videos.js                (window.VIDEOS = [...]; the single list the creator edits)
│   ├── video/
│   │   ├── hero/      hero-loop.mp4, hero-loop.webm, hero-full.mp4
│   │   ├── hooks/     hooks-reel.mp4 (full, with audio), hooks-reel-preview.mp4 (muted loop)
│   │   ├── previews/  v01-preview.mp4 … v15-preview.mp4
│   │   ├── full/      v01.mp4 … v15.mp4   (or hosted on Bunny/Cloudinary/Vimeo later)
│   │   └── captions/  v01.vtt …
│   ├── posters/       hero.webp, hooks.webp, v01.webp … (+ .jpg fallbacks only if needed)
│   ├── img/
│   │   ├── creator/   headshot.webp (1200×1500), headshot-800.webp, setup.webp (800×800)
│   │   ├── logos/     brand-01.svg … brand-12.svg
│   │   ├── testimonials/ avatar-01.webp (160×160) …, dm-01.webp (screenshots)
│   │   └── og/        og-image.jpg (1200×630)
│   ├── icons/         sprite.svg
│   └── docs/          media-kit.pdf (≤ 2–3 MB)
├── favicon.svg, favicon.ico (32), apple-touch-icon.png (180)
├── site.webmanifest (optional)
└── CNAME (custom domain, later)
```

Naming: lowercase, hyphenated, a two-digit index (`v07`) that matches the `id` in `videos.js`.

### 8.2 Media specs

| Asset | Spec | Target size |
|---|---|---|
| **Hero loop** | 9:16, 720×1280, H.264 High, 30fps, **no audio**, 4–6s, seamless loop, the first frame is a face/hook | **≤ 1.2 MB** |
| **Grid preview** | 9:16, 720×1280 (540×960 acceptable), H.264, no audio, 3–6s (the hook only) | **≤ 1–1.5 MB** (aim for 800 KB) |
| **Full video** | 9:16, 720×1280 (1080×1920 max), H.264, 1.5–2.5 Mbps, AAC 128 kbps, `+faststart`, burned-in captions | ≤ 8–10 MB |
| **Hooks reel** | Full: as above, 20–40s. Preview: muted 6–8s cut. | ≤ 10 MB / ≤ 1.5 MB |
| **Optional WebM** | VP9 or AV1, listed first in `<source>`, MP4 as fallback | ~30–40% smaller |
| **Poster** | WebP, 720×1280, quality ~75–80, taken from the hook frame (face + product + on-screen text) | 50–100 KB |
| **Headshot** | WebP, 1200×1500 + 800×1000 (`srcset`), quality 80 | ≤ 180 KB |
| **Logos** | SVG, single color, `viewBox` cropped tight, no fixed width/height | ≤ 5 KB each |
| **Avatars** | WebP 160×160 | ≤ 15 KB |
| **OG image** | JPG 1200×630: `--paper` background, headshot on the left, name in Display 800, "UGC creator for [niche] brands", phone frame with a poster on the right | ≤ 200 KB |
| **Captions** | WebVTT for full videos (lightbox) | — |

**ffmpeg recipes** (include these in the README for the creator):

```bash
# Grid preview: first 5s, muted, 720x1280, ~800KB
ffmpeg -ss 0 -i input.mp4 -t 5 -an \
  -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,fps=30" \
  -c:v libx264 -profile:v high -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart \
  assets/video/previews/v01-preview.mp4

# Full video with audio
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

### 8.3 The video data file (`assets/data/videos.js`)

```js
// EDIT THIS LIST. Order = display order. Only types with 2+ videos get a filter chip.
window.VIDEOS = [
  {
    id: "v01",
    placeholder: true,                     // set to false once real files exist
    gradient: 1,                           // 1–6, placeholder art + loading background
    type: "testimonial",                   // testimonial | unboxing | tutorial | demo | grwm | before-after | voiceover | hooks
    niche: "skincare",
    title: "[PLACEHOLDER: Vitamin C Serum]",
    brand: "[PLACEHOLDER BRAND: Glowbase Skin]",
    duration: "0:24",
    result: "[PLACEHOLDER: 1.8M views · Spark Ad]",   // optional, "" to hide
    spec: false,                           // true = shows "Spec" badge
    hookLine: "My skin was SO dull until…",           // used on placeholder art + lightbox
    preview: "assets/video/previews/v01-preview.mp4",
    full: "assets/video/full/v01.mp4",
    poster: "assets/posters/v01.webp",
    captions: "assets/video/captions/v01.vtt",       // optional
    brief: { goal: "…", angle: "…", hook: "…", made: "…" },
    metrics: [ { value: "38%", label: "hook rate" }, { value: "1.9%", label: "CTR" } ],
    source: "Brand-reported",
    link: ""                                 // optional "View on TikTok" URL
  }
];
```

Type labels for chips: `testimonial` → "Testimonial", `unboxing` → "Unboxing", `tutorial` → "Tutorial", `demo` → "Product demo", `grwm` → "GRWM", `before-after` → "Before / After", `voiceover` → "Voiceover", `hooks` → "Hooks".

Everything else (hero, stats, packages, FAQ, …) lives directly in `index.html`, inside clearly commented blocks: `<!-- ===== EDIT: STATS ===== -->`. This is better for SEO and works without JS.

### 8.4 Placeholders that still look good

The site must look finished and attractive with zero real media, and every placeholder must be **obvious** so none ship by accident.

**Placeholder video tile** (`.vcard[data-placeholder]`, also used in the hero, hooks reel, and case thumbnails):

```
┌──────────────────┐
│(Testimonial) 0:24│   ← real chips/duration (from data)
│                  │
│ ┌──────────────┐ │   ← dashed inset frame: 1.5px dashed rgba(255,255,255,.55), inset 10px, radius 16px
│ │              │ │
│ │ ┌──────────┐ │ │   ← caption box (white, ink 700 15px), the hookLine from data,
│ │ │My skin was│ │◯│     at 36% from the top, rotate(-2deg)
│ │ │SO dull…   │ │◯│   ← faux TikTok side rail: 3 circles 28px, white/35, right 14px, bottom 30%
│ │ └──────────┘ │◯│
│ │      ▶       │ │   ← standard play icon
│ │ PLACEHOLDER  │ │   ← 10px 700 tracking .14em white/80 + file name "video-01.mp4" 10px mono
│ └──────────────┘ │
│ Vitamin C Serum  │   ← real meta
└──────────────────┘
 background: var(--grad-N) with background-size: 200% 200%
```

- On hover, the gradient's `background-position` shifts from `0% 0%` to `100% 100%` over 3s (a fake "preview"), the play icon pulses, and the progress bar runs over 4s. This keeps the interaction demo-able before real media exists.
- Cycle `gradient` 1–6 through the list so the grid looks varied but on-palette.
- A thin film-grain is **not** used (performance).

**Placeholder images:**
- Headshot: `--sand` → `#DCCFBE` vertical gradient, a centered 96px line-art "user" icon in `--muted`, and a label "[PLACEHOLDER IMAGE: headshot, 4:5, 1200×1500]" in 12px 700 on a `--butter-tint` tape strip rotated −2°.
- Setup polaroid: same treatment with a camera icon.
- Logos: 140×40 boxes, 1.5px dashed `--border-strong`, radius 8, text "[Brand Logo 1]" 12px 600 muted. Or the fictional name in Display 700 ("Glowbase Skin") with a tiny "PLACEHOLDER" superscript.
- Avatars: initials monogram on `--grad-N`.

**Placeholder text:** every placeholder string is wrapped in `<span class="ph">…</span>`:

```css
.ph {
  background: var(--butter-tint);
  outline: 1px dashed #B58900;
  outline-offset: 1px;
  border-radius: 4px;
  padding: 0 .2em;
  color: inherit;
}
.band--ink .ph { background: rgba(245,200,66,.18); outline-color: var(--butter); }
```

**Launch check:** `main.js` logs `console.warn("[Portfolio] N placeholders left")` counting `.ph, [data-placeholder]` (and `placeholder: true` in `VIDEOS`). Before launch, the creator searches the project for `PLACEHOLDER` and `class="ph"`; the count must reach 0.

### 8.5 Favicon and OG

- `favicon.svg`: a 32×32 rounded square in `--ink` with a centered 12px `--accent` REC dot (and the creator's initial in `--paper` beside it if desired). Same design for the 180px apple-touch icon on a `--paper` background.
- `<meta property="og:image" content="https://[domain]/assets/img/og/og-image.jpg">` plus `og:title` "[Your Name] — UGC Creator for [Niche] Brands", `og:description`, `twitter:card="summary_large_image"`, `<meta name="theme-color" content="#F6F1EA">`.

---

## 9. Accessibility and performance

### 9.1 Accessibility checklist

- **Structure:** `<header>`, `<nav aria-label="Main">`, `<main id="main">`, `<section aria-labelledby>` per section, `<footer>`. One `<h1>` (hero). H2 per section, H3 for cards. Eyebrows are `<p>`, not headings.
- **Skip link:** first element in `<body>`: "Skip to content" → `#main`, visible on focus (top-left, ink bg, paper text).
- **Focus:** a visible `:focus-visible` ring on everything: `outline: 3px solid var(--focus); outline-offset: 3px;` (ink on light, butter on ink bands). Never `outline: none` without a replacement.
- **Targets:** all interactive targets ≥ 44×44px (chips get the extra height through padding or a pseudo-element hit area).
- **Contrast:** see 2.2. Text on video always sits on a scrim. Don't put text on the placeholder gradients without the white caption box or a scrim.
- **Video:**
  - Muted previews are decorative (`aria-hidden="true"`, `tabindex="-1"`); the surrounding button has a descriptive `aria-label` ("Play testimonial video for Vitamin C Serum, 24 seconds").
  - The hero video has an `aria-label`; the user can pause it: add a small pause/play toggle (32px, bottom-left inside the frame), required by WCAG 2.2.2 for auto-playing content longer than 5 seconds.
  - Full videos have native controls and a WebVTT captions track. Captions are also burned in.
- **Lightbox:** `<dialog>` with `aria-labelledby` pointing to the video title, focus moves to the close button on open, focus is trapped, Esc closes, focus returns to the trigger. Prev/next buttons have `aria-label`s ("Next video").
- **Filters:** `role="group"` + `aria-pressed` buttons; results count announced via `aria-live="polite"`.
- **Mobile menu:** `aria-expanded`, `aria-controls`, focus trap, Esc closes, `inert` on `<main>` while open.
- **Accordion:** native `<details>/<summary>`.
- **Forms:** real `<label for>`, required fields marked with "*" plus visually hidden "(required)" and the `required` attribute, `autocomplete` (`name`, `email`, `organization`, `url`), errors linked with `aria-describedby`, `aria-invalid`, status messages in `role="status"` / `role="alert"`.
- **Motion:** all of section 6 respects `prefers-reduced-motion`. The marquee pauses on hover/focus; with reduced motion it's static.
- **Images:** meaningful `alt` text (headshot: "[Your Name] smiling in her bathroom filming setup"); decorative images `alt=""`.
- **Language:** `<html lang="en">`.
- **Color is never the only signal:** errors have icons and text; active filters change fill and text color; the "Most popular" state has a text badge.

### 9.2 Performance budget and rules

| Metric | Target |
|---|---|
| Lighthouse mobile performance | ≥ 90 |
| LCP (hero poster) | < 2.5s on 4G |
| CLS | < 0.05 |
| Initial transfer (excluding the hero video) | < 400 KB (HTML ~25 KB, CSS ~30 KB, JS ~15 KB, fonts ~150 KB, hero poster ~80 KB, headshot lazy) |
| Hero video | ≤ 1.2 MB, starts after the poster paints |
| Videos playing at once | ≤ 3 |

Rules:
1. **Only the hero video loads on page open.** Every other `<video>` has `preload="none"` and no `src` until needed (`data-src`).
2. **Poster first:** preload the hero poster with `fetchpriority="high"`. All other images use `loading="lazy" decoding="async"` with explicit `width`/`height` (or `aspect-ratio`) to prevent layout shift.
3. **Fonts:** preconnect, `display=swap`, only the listed weights. Caveat is small and used decoratively; optionally load it with `&text=` containing only the annotation characters. Add fallback metric overrides (`size-adjust`) if CLS from fonts appears.
4. **CSS:** one file, render-blocking is fine at ~30 KB. No CSS frameworks.
5. **JS:** one `defer` file, no dependencies. All observers are shared (one IntersectionObserver per purpose, not per element).
6. **Respect data saver:** `navigator.connection.saveData` or `prefers-reduced-data` → no autoplay anywhere.
7. **Pause everything** off-screen and when the tab is hidden.
8. **Third parties:** none on load. The booking link is a plain link (no embedded calendar). Analytics, if added, is a single lightweight script (Plausible/GoatCounter/Cloudflare) with `defer`.
9. **Video hosting:** start self-hosted in the repo (keep the repo < ~500 MB). Move `full/` videos to a CDN (Bunny/Cloudinary/R2) when the library grows; only the URLs in `videos.js` change.
10. **Caching:** GitHub Pages sets a 10-minute cache; version asset URLs when files change (`v01-preview.mp4?v=2`) so updates show up.

---

## 10. Placeholder content (drop-in copy)

Everything in `[brackets]` is a placeholder and gets `class="ph"`. Sample copy follows the brainstorm's skincare/wellness example; adapt it to the real niche. **Fictional brand names are labeled and must be replaced or removed before launch.**

### 10.1 Meta

- `<title>`: `[Your Name] — UGC Creator for [Skincare & Wellness] Brands`
- Meta description: `[Your Name] makes scroll-stopping UGC ads for [skincare & wellness] brands: testimonials, unboxings, demos and hook variations. [150+] videos delivered. Booking for [Month].`

### 10.2 Nav and Hero

- Wordmark: `[Your Name]`
- Nav CTA: **Work With Me**
- Availability: `Booking projects for [January]`
- Eyebrow: `UGC CREATOR · [AUSTIN, TX]`
- H1: `UGC ads for [skincare & wellness] brands that <span class="marker">stop the scroll.</span>`
- Fit line: `[20s] · [Based in Austin, TX] · [English & Spanish] · [Ships US-wide]`
- Niche stickers: `[Skincare]` `[Wellness]` `[Home]` `[Pets]`
- CTAs: **Work With Me →** / **See My Work ↓**
- Media kit link: `Download media kit (PDF, 1 page)`
- Micro-proof: `✓ Trusted by [25+] brands · [150+] videos delivered`
- Mobile micro-stat: `[150+]` / `videos delivered`
- Annotation: `hook rate [42%] →`
- Hero video aria-label: `Preview: [Your Name] filming a [skincare] testimonial ad`

### 10.3 Stats

| Number | Label |
|---|---|
| `[150+]` | videos delivered |
| `[30+]` | brands worked with |
| `[12M+]` | views on paid & organic |
| `[3.2×]` | best ROAS (brand-reported) |
| `[5–7 days]` | turnaround after product arrives |

New-creator alternative: `[24h]` reply time · `[3]` hook variations in every package · `[5–7 days]` turnaround · `[4]` niches · `[100%]` captioned & ad-ready.

### 10.4 Logos

- Eyebrow: `Brands I've created for`
- Placeholders: `[PLACEHOLDER BRAND: Glowbase Skin]`, `[PLACEHOLDER BRAND: Oat & Ember]`, `[PLACEHOLDER BRAND: Pawsome Pantry]`, `[PLACEHOLDER BRAND: Lumen Home]`, `[PLACEHOLDER BRAND: Greenday Gummies]`, `[PLACEHOLDER BRAND: Tidepool Bath]`, `[Brand Logo 7]`, `[Brand Logo 8]`
- Fallback line (<4 brands): `Created for brands in [skincare], [supplements] & [home goods].`

### 10.5 Hooks reel

- Eyebrow: `00:03 · Hooks`
- H2: `I write the <span class="marker">first 3 seconds</span> first.`
- Lead: `[12] hooks in [30] seconds. Every package includes [3] hook variations so you can A/B test what stops your audience.`
- Caption boxes (label / line):
  - QUESTION / `Why is nobody talking about this serum?`
  - STOP-SCROLL / `Stop scrolling if your skin looks tired by 3pm.`
  - PROBLEM / `I wasted $200 on moisturizers before this.`
  - REACTION / `Okay… I did NOT expect that.`
  - ASMR / `*the satisfying click of the pump*`
  - PATTERN INTERRUPT / `Don't buy this. Unless…`
- Button: `Watch with sound`
- Placeholder label: `[PLACEHOLDER VIDEO: hooks-reel.mp4]`

### 10.6 Work

- Eyebrow: `00:05 · The work`
- H2: `Real ads. <span class="marker">Real hooks.</span>`
- Lead: `Filter by the kind of video you need. Tap any video to watch with sound.`
- Show more: `Show all [14] videos` / `Show fewer`
- Lightbox CTA: `Want something like this? →` · secondary `View on TikTok ↗`
- Sample `videos.js` entries (all `placeholder: true`):

| id | type | niche | title | hookLine | result |
|---|---|---|---|---|---|
| v01 | testimonial | skincare | `[Vitamin C Serum]` | My skin was SO dull until… | `[1.8M views · Spark Ad]` |
| v02 | unboxing | wellness | `[Greens Powder Starter Kit]` | POV: your gut-health era starts today | `[Hook rate 42%]` |
| v03 | demo | home | `[Cordless Mini Vacuum]` | This thing ate my couch crumbs in 4 seconds | `[CTR 2.3%]` |
| v04 | grwm | skincare | `[SPF Tinted Moisturizer]` | GRWM for a 7am call with zero effort | `[640K views · organic]` |
| v05 | before-after | skincare | `[Overnight Lip Mask]` | Day 1 vs Day 7. No filter. | `[Spec / concept]` (spec: true) |
| v06 | voiceover | pets | `[Slow-Feeder Dog Bowl]` | My dog used to inhale his food… | `[CPA −28%]` |
| v07 | testimonial | wellness | `[Magnesium Sleep Gummies]` | I've slept 8 hours for 14 nights straight | `[2.1x ROAS]` |
| v08 | tutorial | skincare | `[Retinol Night Routine]` | The 3-step routine my derm approved | `[Hook rate 39%]` |
| v09 | unboxing | home | `[Linen Bedding Set]` | Unboxing the sheets everyone's arguing about | `` |
| v10 | demo | pets | `[Self-Cleaning Litter Box]` | I haven't scooped in 3 weeks | `[1.1M views · Spark Ad]` |
| v11 | grwm | wellness | `[Electrolyte Drink Mix]` | GRWM: gym, then 4 meetings | `` |
| v12 | before-after | home | `[Grout Cleaning Pen]` | 20 seconds per tile. Watch. | `[Spec / concept]` |
| v13 | voiceover | wellness | `[Daily Greens Capsules]` | Here's what nobody tells you about greens | `` |
| v14 | testimonial | pets | `[Calming Dog Chews]` | Fireworks night, and he slept through it | `[CTR 1.9%]` |

### 10.7 Results

- Eyebrow: `00:15 · Results`
- H2: `Content that <span class="marker">moves numbers.</span>`
- Lead: `A few campaigns, the brief, what I made, and what happened.`
- Case 01: `[DTC supplement brand]` · Brief: `[Launch a new gummy SKU to women 25–40 on TikTok.]` · Made: `[3 testimonial videos × 5 hooks + raw footage]` · Hero metric `[2.4×]` ROAS · `[1.9%]` CTR vs `[0.8%]` account avg · `[−32%]` CPA · Beats: Hook 0–3s, Problem 3–8s, Demo 8–18s, Proof 18–24s, CTA 24–27s · Source: `Brand-reported`
- Case 02: `[Clean skincare brand]` · Brief: `[Drive trial of a vitamin C serum on Meta + TikTok.]` · Made: `[2 GRWM + 1 before/after, 3 hooks each]` · `[38%]` hook rate · `[1.2M]` views via Spark Ads · `[2.1%]` CTR · Source: `TikTok Ads Manager`
- Case 03 (creative-approach variant): `[Pet wellness brand · Spec]` · Brief: `[Show a calming chew working on a real anxious dog.]` · Beat explanations: `1. Hook: dog hiding under the bed on fireworks night. 2. Problem: "We tried everything." 3. Demo: chew + 20-minute time-lapse. 4. Proof: calm dog, ingredient callout. 5. CTA: "Link's in the comments."` · Source: `Spec / concept`
- Footnote: `Metrics are brand-reported or from TikTok/Meta Ads Manager. Screenshots available on request.`

### 10.8 Testimonials

- Eyebrow: `00:20 · Kind words`
- H2: `What brands say <span class="marker">after the files land.</span>`
- T1 (via email): `"Delivered ahead of schedule and <mark>the hooks outperformed our in-house creative</mark> in the first week."` — `[Name Surname]`, `[Growth Lead, DTC Skincare Brand]` · Project: `[3 testimonial ads + 9 hooks]`
- T2 (via Slack): `"[Your Name] nailed the brief on the first pass. <mark>Zero revisions</mark>, and the raw footage was a gift for our editors."` — `[Name]`, `[Creator Partnerships Manager, Wellness Brand]` · Project: `[5 UGC videos]`
- T3 (via DM): `"Fast replies, clear timelines, and content that actually sounds like our customers. <mark>Already booked her again.</mark>"` — `[Name]`, `[Founder, Pet Brand]` · Project: `[Monthly retainer]`
- Note to creator (HTML comment): real testimonials only, with permission.

### 10.9 About

- Eyebrow: `00:25 · About`
- H2: `Your customer's <span class="marker">honest friend,</span> on camera.`
- Sticker: `hi, I'm [Name]!`
- Bio: `Hi, I'm [Name]! I'm a [20-something skincare nerd and dog mom] in [Austin, TX]. I've made [150+] videos for [skincare, wellness and home] brands, and I make content that feels like a recommendation from a friend, not an ad. I script around one clear problem, film in real spaces, and edit for the first 3 seconds.`
- Quick facts:
  - Age range: `[25–34]`
  - Location: `[Austin, TX] · ships [US-wide]`
  - Languages: `[English (native), Spanish (fluent)]`
  - Niches: `[Skincare, wellness, home, pets]`
  - Lifestyle: `[Dog owner · gym-goer · homeowner]`
  - On camera: `[Face-to-camera, voiceover, hands-only, ASMR]`
  - Settings: `[Bathroom, kitchen, home office, gym, car, outdoors]`
- Setup chips: `[iPhone 16 Pro · 4K]` `[Ring light + softbox]` `[Lav mic]` `[CapCut / Premiere]`
- Fun facts: `[Has tested 60+ sunscreens]` `[Dog co-star: Biscuit]`

### 10.10 Services & packages

- Eyebrow: `00:30 · Services`
- H2: `Everything you need to <span class="marker">test and scale.</span>`
- Services (title / line):
  - UGC videos / `15–60s, ad-ready, captioned, with music or trending audio on request.`
  - Hook variations / `Alternative first 3 seconds for A/B testing.`
  - Raw footage / `Unedited clips for your editors.`
  - Photo content / `Lifestyle product shots and unboxing stills.`
  - Scripting & strategy / `Concepts and scripts written by me.`
  - Voiceover / faceless / `Hands-only, product-only, or VO content.`
  - Paid usage rights / `Run content as ads: 30, 60, 90 days or perpetual.`
  - Whitelisting / Spark Ads / `Run ads through my account. Priced by duration.`
  - Editing only / `Send me your footage, get ad-ready cuts back.`
- Packages:
  - **Starter**: `Test one idea` · Starting at `[$XXX]` · 1 video · 1 hook · 1 round of revisions · 30-day organic rights · ⏱ `[5–7 business days]` after product arrives · CTA `Choose Starter`
  - **Growth** (Most popular): `For brands A/B testing creative` · Starting at `[$XXX]` · 3 videos · 3 hooks each · Raw footage · 2 rounds of revisions · ⏱ `[5–7 business days]` · CTA `Choose Growth`
  - **Scale / Custom**: `Retainers & bulk orders` · `Let's talk` · 5+ videos per month · Scripting & strategy · Usage rights & whitelisting · Priority booking · ⏱ Custom · CTA `Let's talk`
- Add-ons: `+ Extra hook · from [$XX]` · `+ Raw footage · from [$XX]` · `+ Rush delivery (48–72h) · [+XX%]` · `+ Usage rights extension` · `+ Whitelisting / Spark Ads`
- Notes: `Custom quotes for usage rights, whitelisting & retainers.` · `Product shipped to me, or I buy it and you reimburse.` · `[50% upfront via invoice or PayPal.]`
- Link: `Get the full rate card →`

### 10.11 Process

- Eyebrow: `00:45 · Process`
- H2: `From brief to <span class="marker">files in your inbox.</span>`
- Steps (day / title / line):
  1. `Day 0` / Inquiry & brief / `You share the product, goals, audience and must-say points. Or I send you a short brief form.`
  2. `Day 1–2` / Concept & script / `I send hook ideas and a script outline for approval within [48h].`
  3. `Day 2–5` / Product delivery / `You ship the product, or I buy it and you reimburse.`
  4. `+2–4 days` / Filming & editing / `Ad-native edit with captions and hook variations.`
  5. `+1–2 days` / Review & revisions / `[1–2] rounds included.`
  6. `Done` / Delivery / `Final files via Google Drive or Frame.io in 9:16 (plus 1:1 and 4:5 on request).`
- Total: `Typically [7–10] days from product arrival to final files.`

### 10.12 FAQ

- Eyebrow: `00:55 · FAQ` · H2: `Quick <span class="marker">answers.</span>` · Side: `Still curious? [hello@yourname.com]`
- Q/A:
  1. **What's included in a video?** `A [15–60s] ad-ready edit in 9:16 with captions, music or trending audio if you want it, and the number of hooks in your package.`
  2. **Do you offer usage rights and whitelisting?** `Yes. Organic use is included for [30 days]. Paid usage (30/60/90 days or perpetual) and whitelisting/Spark Ads are quoted per project.`
  3. **How many revisions are included?** `[1] round on Starter, [2] on Growth. Extra rounds are available at a small fee.`
  4. **What's your turnaround? Do you offer rush?** `[5–7 business days] after the product arrives. Rush delivery in [48–72h] is available for [+XX%].`
  5. **Do I need to send the product?** `Usually, yes. If it's easier, I can buy it and you reimburse me with the first invoice.`
  6. **Do you write the scripts?** `I can write them, or I can work from yours. Either way, you approve the concept before I film.`
  7. **Can you film in a specific setting, or with a partner, kids, or a pet?** `[Bathroom, kitchen, gym, car and outdoors are all available. My dog is very available.] Ask about anything else.`
  8. **Do you post on your own accounts?** `No. UGC is delivered to you to post or run as ads. Posting to my audience is a separate influencer fee.`
  9. **What file formats do you deliver?** `MP4 (H.264) in 9:16, plus 1:1, 4:5 or 16:9 on request, with raw footage if it's included.`
  10. **Do you sign NDAs or exclusivity agreements?** `Yes to NDAs. Exclusivity is possible and priced by category and duration.`
  11. **What are your payment terms?** `[50% upfront, 50% on delivery, via invoice or PayPal.]`

### 10.13 Contact and footer

- Eyebrow: `01:00 · Let's talk`
- H2: `Let's make content your customers <span class="marker">stop scrolling for.</span>`
- Lead: `Tell me about your product. I reply within 24 hours.`
- Email: `[hello@yourname.com]` · Copy toast: `Email copied`
- Booking: `Book a 15-min call ↗` → `[PLACEHOLDER: Cal.com URL]`
- Media kit: `Media kit (PDF, 1 page)` → `assets/docs/media-kit.pdf`
- Socials: `[TikTok URL]` `[Instagram URL]` `[YouTube URL]` `[LinkedIn URL]`
- Form endpoint: `https://formspree.io/f/[PLACEHOLDER_FORM_ID]`
- Form labels: `Name` · `Email` · `Brand / company` · `Website or product link` · `Budget` · `Timeline` · `Content needed` · `Message` (placeholder: `Product, goal, audience, any must-say points…`)
- Submit: `Send inquiry →` · Privacy line: `I'll only use your details to reply.`
- Success: `Thanks! I'll reply within 24 hours.` / `In the meantime, watch my hooks reel →`
- Error: `Something went wrong. Email me directly at [hello@yourname.com].`
- Footer: `© 2026 [Your Name] · UGC creator · Form submissions handled by Formspree.` · `Booking for [Month]` · `Back to top ↑`

---

## 11. Build notes for the developer (quick reference)

1. Build mobile-first at 390px, then check 768, 1024, 1280, and 1440.
2. Verify above the fold on a 390×664 viewport (iPhone with Safari bars): hero video, H1, and both CTAs visible; nav CTA visible.
3. With JS disabled, the page must still show all content (posters, final stat values, marker highlights, the native form post).
4. With `prefers-reduced-motion: reduce`, no video autoplays, nothing slides, and the marquee is static.
5. Never more than 3 videos playing; check in DevTools by scrolling quickly through the page.
6. The placeholder counter in the console must show 0 before launch.
7. Run Lighthouse mobile; fix anything under 90 in performance or accessibility before shipping.
