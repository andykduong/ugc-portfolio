/* ==========================================================================
   VIDEO DATA: the single list the creator edits.
   --------------------------------------------------------------------------
   - Order in VIDEOS = display order in the grid.
   - Only content types with 2+ videos get a filter chip.
   - Leave `placeholder: true` until the real files exist. While it is true,
     the site draws a designed placeholder tile and never requests the files
     (so there are no 404s). Set it to false once the files are in place.
   - If `placeholder` is false but a file is missing, the card falls back to
     the placeholder art automatically.
   - Text in [square brackets] is shown highlighted as a placeholder.
     Remove the brackets once the text is real.
   - Paths are RELATIVE (no leading "/") so the site works at
     https://<user>.github.io/<repo>/.
   - Changed a file but the old one still shows? Add ?v=2 to its path.
   ========================================================================== */

/* Site-level options */
window.CONFIG = {
  maxPlaying: 3,            // never more than this many muted previews at once
  mobileAutoPreview: true,  // touch devices: autoplay the single most-centered card
  initialCountMobile: 6,    // cards shown before "Show all" (< 1024px)
  initialCountDesktop: 8    // cards shown before "Show all" (>= 1024px)
};

/* Hero video (top of page) and hooks reel. Same fields as a VIDEOS entry. */
window.FEATURED = {
  hero: {
    id: "hero",
    placeholder: true,
    gradient: 1,
    type: "testimonial",
    niche: "skincare",
    title: "[PLACEHOLDER: Hero reel]",
    duration: "",
    hookLine: "My skin was SO dull until…",
    loopMp4: "assets/video/hero/hero-loop.mp4",    // muted loop, <= 1.2 MB
    loopWebm: "assets/video/hero/hero-loop.webm",  // optional, "" to skip
    full: "assets/video/hero/hero-full.mp4",        // opens in the lightbox with sound
    poster: "assets/posters/hero.webp",
    captions: "",
    brief: { goal: "[PLACEHOLDER: Show my on-camera style in 5 seconds]", angle: "", hook: "", made: "" },
    metrics: [],
    source: "",
    link: ""
  },
  hooks: {
    id: "hooks",
    placeholder: true,
    gradient: 6,
    type: "hooks",
    niche: "",
    title: "Hooks reel",
    duration: "[0:30]",
    hookLine: "12 hooks in 30 seconds",
    preview: "assets/video/hooks/hooks-reel-preview.mp4", // muted 6–8s loop
    full: "assets/video/hooks/hooks-reel.mp4",            // full reel with audio
    poster: "assets/posters/hooks.webp",
    captions: "",
    cues: [],               // optional: seconds where each hook starts, e.g. [0, 2.4, 4.9, …] shows "HOOK 03 / 12"
    brief: { goal: "[PLACEHOLDER: Show hook range across niches]", angle: "Question, stop-scroll, problem, reaction, ASMR, pattern interrupt", hook: "", made: "[12] hooks in [30] seconds" },
    metrics: [],
    source: "",
    link: ""
  }
};

/* Portfolio grid.
   type: testimonial | unboxing | tutorial | demo | grwm | before-after | voiceover | hooks
   gradient: 1–6 (placeholder art + loading background) */
window.VIDEOS = [
  {
    id: "v01", placeholder: true, gradient: 1,
    type: "testimonial", niche: "skincare",
    title: "[PLACEHOLDER: Vitamin C Serum]",
    brand: "[PLACEHOLDER BRAND: Glowbase Skin]",
    duration: "0:24",
    result: "[PLACEHOLDER: 1.8M views · Spark Ad]",
    spec: false,
    hookLine: "My skin was SO dull until…",
    preview: "assets/video/previews/v01-preview.mp4",
    full: "assets/video/full/v01.mp4",
    poster: "assets/posters/v01.webp",
    captions: "assets/video/captions/v01.vtt",
    brief: { goal: "[Drive trial of a new SKU]", angle: "[Problem → solution]", hook: "My skin was SO dull until…", made: "[1 video + 3 hooks]" },
    metrics: [ { value: "[1.8M]", label: "views" }, { value: "[38%]", label: "hook rate" }, { value: "[1.9%]", label: "CTR" } ],
    source: "Brand-reported",
    link: ""
  },
  {
    id: "v02", placeholder: true, gradient: 2,
    type: "unboxing", niche: "wellness",
    title: "[PLACEHOLDER: Greens Powder Starter Kit]",
    brand: "[PLACEHOLDER BRAND: Oat & Ember]",
    duration: "0:31",
    result: "[PLACEHOLDER: Hook rate 42%]",
    spec: false,
    hookLine: "POV: your gut-health era starts today",
    preview: "assets/video/previews/v02-preview.mp4",
    full: "assets/video/full/v02.mp4",
    poster: "assets/posters/v02.webp",
    captions: "",
    brief: { goal: "[Launch awareness for a starter kit]", angle: "[Unboxing + first taste]", hook: "POV: your gut-health era starts today", made: "[1 video + 3 hooks + raw footage]" },
    metrics: [ { value: "[42%]", label: "hook rate" } ],
    source: "Brand-reported",
    link: ""
  },
  {
    id: "v03", placeholder: true, gradient: 3,
    type: "demo", niche: "home",
    title: "[PLACEHOLDER: Cordless Mini Vacuum]",
    brand: "[PLACEHOLDER BRAND: Lumen Home]",
    duration: "0:19",
    result: "[PLACEHOLDER: CTR 2.3%]",
    spec: false,
    hookLine: "This thing ate my couch crumbs in 4 seconds",
    preview: "assets/video/previews/v03-preview.mp4",
    full: "assets/video/full/v03.mp4",
    poster: "assets/posters/v03.webp",
    captions: "",
    brief: { goal: "[Show suction power fast]", angle: "[Demo-first, no intro]", hook: "This thing ate my couch crumbs in 4 seconds", made: "[1 video + 2 hooks]" },
    metrics: [ { value: "[2.3%]", label: "CTR" } ],
    source: "Brand-reported",
    link: ""
  },
  {
    id: "v04", placeholder: true, gradient: 4,
    type: "grwm", niche: "skincare",
    title: "[PLACEHOLDER: SPF Tinted Moisturizer]",
    brand: "[PLACEHOLDER BRAND: Glowbase Skin]",
    duration: "0:42",
    result: "[PLACEHOLDER: 640K views · organic]",
    spec: false,
    hookLine: "GRWM for a 7am call with zero effort",
    preview: "assets/video/previews/v04-preview.mp4",
    full: "assets/video/full/v04.mp4",
    poster: "assets/posters/v04.webp",
    captions: "",
    brief: { goal: "[Position SPF as a 1-step routine]", angle: "[GRWM, real morning]", hook: "GRWM for a 7am call with zero effort", made: "[1 video]" },
    metrics: [ { value: "[640K]", label: "views" } ],
    source: "Organic",
    link: ""
  },
  {
    id: "v05", placeholder: true, gradient: 5,
    type: "before-after", niche: "skincare",
    title: "[PLACEHOLDER: Overnight Lip Mask]",
    brand: "[PLACEHOLDER: Spec / concept]",
    duration: "0:15",
    result: "[PLACEHOLDER: Spec / concept]",
    spec: true,
    hookLine: "Day 1 vs Day 7. No filter.",
    preview: "assets/video/previews/v05-preview.mp4",
    full: "assets/video/full/v05.mp4",
    poster: "assets/posters/v05.webp",
    captions: "",
    brief: { goal: "[Show visible results]", angle: "[Before / after, same light]", hook: "Day 1 vs Day 7. No filter.", made: "[1 spec video]" },
    metrics: [],
    source: "Spec / concept",
    link: ""
  },
  {
    id: "v06", placeholder: true, gradient: 6,
    type: "voiceover", niche: "pets",
    title: "[PLACEHOLDER: Slow-Feeder Dog Bowl]",
    brand: "[PLACEHOLDER BRAND: Pawsome Pantry]",
    duration: "0:27",
    result: "[PLACEHOLDER: CPA −28%]",
    spec: false,
    hookLine: "My dog used to inhale his food…",
    preview: "assets/video/previews/v06-preview.mp4",
    full: "assets/video/full/v06.mp4",
    poster: "assets/posters/v06.webp",
    captions: "",
    brief: { goal: "[Lower CPA on Meta]", angle: "[Voiceover story, faceless]", hook: "My dog used to inhale his food…", made: "[1 video + 3 hooks]" },
    metrics: [ { value: "[−28%]", label: "CPA" } ],
    source: "Brand-reported",
    link: ""
  },
  {
    id: "v07", placeholder: true, gradient: 1,
    type: "testimonial", niche: "wellness",
    title: "[PLACEHOLDER: Magnesium Sleep Gummies]",
    brand: "[PLACEHOLDER BRAND: Greenday Gummies]",
    duration: "0:27",
    result: "[PLACEHOLDER: 2.1x ROAS]",
    spec: false,
    hookLine: "I've slept 8 hours for 14 nights straight",
    preview: "assets/video/previews/v07-preview.mp4",
    full: "assets/video/full/v07.mp4",
    poster: "assets/posters/v07.webp",
    captions: "",
    brief: { goal: "[Launch a new gummy SKU to women 25–40 on TikTok]", angle: "[Testimonial, sleep problem → solution]", hook: "I've slept 8 hours for 14 nights straight", made: "[3 testimonial videos × 5 hooks + raw footage]" },
    metrics: [ { value: "[2.4×]", label: "ROAS" }, { value: "[1.9%]", label: "CTR" }, { value: "[−32%]", label: "CPA" } ],
    source: "Brand-reported",
    link: ""
  },
  {
    id: "v08", placeholder: true, gradient: 2,
    type: "tutorial", niche: "skincare",
    title: "[PLACEHOLDER: Retinol Night Routine]",
    brand: "[PLACEHOLDER BRAND: Glowbase Skin]",
    duration: "0:38",
    result: "[PLACEHOLDER: Hook rate 39%]",
    spec: false,
    hookLine: "The 3-step routine my derm approved",
    preview: "assets/video/previews/v08-preview.mp4",
    full: "assets/video/full/v08.mp4",
    poster: "assets/posters/v08.webp",
    captions: "",
    brief: { goal: "[Educate first-time retinol users]", angle: "[Step-by-step tutorial]", hook: "The 3-step routine my derm approved", made: "[1 video + 2 hooks]" },
    metrics: [ { value: "[39%]", label: "hook rate" } ],
    source: "Brand-reported",
    link: ""
  },
  {
    id: "v09", placeholder: true, gradient: 3,
    type: "unboxing", niche: "home",
    title: "[PLACEHOLDER: Linen Bedding Set]",
    brand: "[PLACEHOLDER BRAND: Lumen Home]",
    duration: "0:34",
    result: "",
    spec: false,
    hookLine: "Unboxing the sheets everyone's arguing about",
    preview: "assets/video/previews/v09-preview.mp4",
    full: "assets/video/full/v09.mp4",
    poster: "assets/posters/v09.webp",
    captions: "",
    brief: { goal: "[Premium unboxing for paid social]", angle: "[ASMR unboxing]", hook: "Unboxing the sheets everyone's arguing about", made: "[1 video]" },
    metrics: [],
    source: "",
    link: ""
  },
  {
    id: "v10", placeholder: true, gradient: 4,
    type: "demo", niche: "pets",
    title: "[PLACEHOLDER: Self-Cleaning Litter Box]",
    brand: "[PLACEHOLDER BRAND: Pawsome Pantry]",
    duration: "0:29",
    result: "[PLACEHOLDER: 1.1M views · Spark Ad]",
    spec: false,
    hookLine: "I haven't scooped in 3 weeks",
    preview: "assets/video/previews/v10-preview.mp4",
    full: "assets/video/full/v10.mp4",
    poster: "assets/posters/v10.webp",
    captions: "",
    brief: { goal: "[Scale a hero product via Spark Ads]", angle: "[Demo + relief moment]", hook: "I haven't scooped in 3 weeks", made: "[1 video + 3 hooks]" },
    metrics: [ { value: "[1.1M]", label: "views" } ],
    source: "Brand-reported",
    link: ""
  },
  {
    id: "v11", placeholder: true, gradient: 5,
    type: "grwm", niche: "wellness",
    title: "[PLACEHOLDER: Electrolyte Drink Mix]",
    brand: "[PLACEHOLDER BRAND: Tidepool Bath]",
    duration: "0:36",
    result: "",
    spec: false,
    hookLine: "GRWM: gym, then 4 meetings",
    preview: "assets/video/previews/v11-preview.mp4",
    full: "assets/video/full/v11.mp4",
    poster: "assets/posters/v11.webp",
    captions: "",
    brief: { goal: "[Show the drink in a busy routine]", angle: "[GRWM day-in-the-life]", hook: "GRWM: gym, then 4 meetings", made: "[1 video]" },
    metrics: [],
    source: "",
    link: ""
  },
  {
    id: "v12", placeholder: true, gradient: 6,
    type: "before-after", niche: "home",
    title: "[PLACEHOLDER: Grout Cleaning Pen]",
    brand: "[PLACEHOLDER: Spec / concept]",
    duration: "0:20",
    result: "[PLACEHOLDER: Spec / concept]",
    spec: true,
    hookLine: "20 seconds per tile. Watch.",
    preview: "assets/video/previews/v12-preview.mp4",
    full: "assets/video/full/v12.mp4",
    poster: "assets/posters/v12.webp",
    captions: "",
    brief: { goal: "[Satisfying transformation]", angle: "[Before / after, split screen]", hook: "20 seconds per tile. Watch.", made: "[1 spec video]" },
    metrics: [],
    source: "Spec / concept",
    link: ""
  },
  {
    id: "v13", placeholder: true, gradient: 1,
    type: "voiceover", niche: "wellness",
    title: "[PLACEHOLDER: Daily Greens Capsules]",
    brand: "[PLACEHOLDER BRAND: Oat & Ember]",
    duration: "0:25",
    result: "",
    spec: false,
    hookLine: "Here's what nobody tells you about greens",
    preview: "assets/video/previews/v13-preview.mp4",
    full: "assets/video/full/v13.mp4",
    poster: "assets/posters/v13.webp",
    captions: "",
    brief: { goal: "[Myth-busting education]", angle: "[Voiceover, hands-only]", hook: "Here's what nobody tells you about greens", made: "[1 video + 2 hooks]" },
    metrics: [],
    source: "",
    link: ""
  },
  {
    id: "v14", placeholder: true, gradient: 2,
    type: "testimonial", niche: "pets",
    title: "[PLACEHOLDER: Calming Dog Chews]",
    brand: "[PLACEHOLDER BRAND: Pawsome Pantry]",
    duration: "0:27",
    result: "[PLACEHOLDER: CTR 1.9%]",
    spec: false,
    hookLine: "Fireworks night, and he slept through it",
    preview: "assets/video/previews/v14-preview.mp4",
    full: "assets/video/full/v14.mp4",
    poster: "assets/posters/v14.webp",
    captions: "",
    brief: { goal: "[Show a calming chew working on a real anxious dog]", angle: "[Story: problem → demo → proof]", hook: "Fireworks night, and he slept through it", made: "[1 video + 3 hooks]" },
    metrics: [ { value: "[1.9%]", label: "CTR" } ],
    source: "Brand-reported",
    link: ""
  }
];
