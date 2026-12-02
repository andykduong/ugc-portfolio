/* ==========================================================================
   UGC Creator Portfolio — main.js
   Vanilla JS, no dependencies. Loaded with `defer` after assets/data/videos.js.
   Sections: utils · video manager · nav · menu · reveal · count-up · marquee ·
             hero · hooks reel · video grid · lightbox · contact form · misc
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Utils ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const html = document.documentElement;

  const CONFIG = Object.assign(
    { maxPlaying: 3, mobileAutoPreview: true, initialCountMobile: 6, initialCountDesktop: 8 },
    window.CONFIG || {}
  );
  const VIDEOS = Array.isArray(window.VIDEOS) ? window.VIDEOS : [];
  const FEATURED = window.FEATURED || {};

  const mq = (q) => (window.matchMedia ? window.matchMedia(q) : { matches: false, addEventListener() {} });
  const mqReduce = mq('(prefers-reduced-motion: reduce)');
  const mqReduceData = mq('(prefers-reduced-data: reduce)');
  const mqHover = mq('(hover: hover) and (pointer: fine)');
  const mqDesktop = mq('(min-width: 1024px)');
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  let reduceMotion = mqReduce.matches;
  const noAutoplay = () => reduceMotion || saveData || mqReduceData.matches;
  const hasIO = 'IntersectionObserver' in window;

  const TYPE_LABELS = {
    testimonial: 'Testimonial', unboxing: 'Unboxing', tutorial: 'Tutorial', demo: 'Product demo',
    grwm: 'GRWM', 'before-after': 'Before / After', voiceover: 'Voiceover', hooks: 'Hooks'
  };
  const typeLabel = (t) => TYPE_LABELS[t] || (t ? t.charAt(0).toUpperCase() + t.slice(1) : '');
  const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : '');

  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]);
  // "[PLACEHOLDER: Foo]" / "[PLACEHOLDER BRAND: Foo]" / "[Foo]"  ->  highlighted "Foo"
  const PH_RE = /\[(?:PLACEHOLDER(?: [A-Z]+)?:\s*)?([^\]]+)\]/g;
  const phHTML = (s) => esc(s).replace(PH_RE, '<span class="ph">$1</span>');
  const plain = (s) => String(s == null ? '' : s).replace(PH_RE, '$1');
  const fileName = (p) => String(p || '').split('?')[0].split('/').pop();
  const gradOf = (item, i) => {
    const n = Number(item.gradient) || ((i || 0) % 6) + 1;
    return 'var(--grad-' + (((n - 1) % 6 + 6) % 6 + 1) + ')';
  };
  function durWords(d) {
    const m = plain(d).match(/^(\d+):(\d{1,2})$/);
    if (!m) return '';
    const min = +m[1], sec = +m[2];
    const parts = [];
    if (min) parts.push(min + (min === 1 ? ' minute' : ' minutes'));
    if (sec || !min) parts.push(sec + (sec === 1 ? ' second' : ' seconds'));
    return parts.join(' ');
  }
  const icon = (id, cls) => '<svg class="icon' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>';

  function scrollToEl(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-visible'), 1800);
  }

  function focusables(root) {
    return $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select, textarea, video[controls], [tabindex]:not([tabindex="-1"])', root)
      .filter((el) => !el.hidden && el.offsetParent !== null && !el.closest('[hidden]') && el.getAttribute('aria-hidden') !== 'true');
  }
  function trapTab(e, root, extra) {
    if (e.key !== 'Tab') return;
    const f = (extra || []).concat(focusables(root));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  let lockCount = 0;
  const lockScroll = () => { lockCount++; html.classList.add('is-locked'); };
  const unlockScroll = () => { lockCount = Math.max(0, lockCount - 1); if (!lockCount) html.classList.remove('is-locked'); };

  /* ---------- Video manager (max concurrent muted previews) ---------- */
  const VM = {
    playing: [],
    play(video) {
      if (!video || noAutoplay()) return Promise.resolve(false);
      this.forget(video);
      while (this.playing.length >= CONFIG.maxPlaying) {
        const old = this.playing.shift();
        old.pause();
        old.dispatchEvent(new CustomEvent('vm:evicted'));
      }
      this.playing.push(video);
      let p;
      try { p = video.play(); } catch (err) { p = null; }
      if (!p || typeof p.then !== 'function') return Promise.resolve(true);
      return p.then(() => true).catch(() => { this.forget(video); return false; }); // NotAllowedError etc.
    },
    pause(video) { if (!video) return; video.pause(); this.forget(video); },
    forget(video) { this.playing = this.playing.filter((v) => v !== video); },
    pauseAll() { this.playing.slice().forEach((v) => v.pause()); this.playing = []; }
  };
  function attachSrc(video) {
    if (video && !video.getAttribute('src') && video.dataset.src) {
      video.src = video.dataset.src;
    }
  }

  // Autoplay-in-view registry (hero + hooks reel): play when >= 50% visible.
  const autoState = new Map(); // video -> { visible, userPaused }
  const autoIO = hasIO ? new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target._autoVideo;
      const st = v && autoState.get(v);
      if (!st) return;
      st.visible = e.intersectionRatio >= 0.5;
      if (st.visible && !st.userPaused && !noAutoplay() && !lightboxOpen()) { attachSrc(v); VM.play(v); }
      else if (!st.visible) VM.pause(v);
    });
  }, { threshold: [0, 0.5] }) : null;
  function registerAuto(video, target) {
    autoState.set(video, { visible: false, userPaused: false });
    target._autoVideo = video;
    if (autoIO) autoIO.observe(target);
  }
  function resumeAutos() {
    if (noAutoplay()) return;
    autoState.forEach((st, v) => { if (st.visible && !st.userPaused && v.isConnected) VM.play(v); });
  }
  // Lazy src: attach data-src when within 300px of the viewport
  const lazyIO = hasIO ? new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { attachSrc(e.target._lazyVideo || e.target); lazyIO.unobserve(e.target); }
    });
  }, { rootMargin: '300px 0px' }) : null;
  function lazy(video, target) {
    target._lazyVideo = video;
    if (lazyIO) lazyIO.observe(target); else attachSrc(video);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) VM.pauseAll();
    else if (!lightboxOpen()) resumeAutos();
  });
  if (mqReduce.addEventListener) {
    mqReduce.addEventListener('change', (e) => { reduceMotion = e.matches; if (reduceMotion) VM.pauseAll(); });
  }

  /* ---------- Nav: scrolled state, progress, active link ---------- */
  function initNav() {
    const nav = $('.nav');
    const sentinel = $('.top-sentinel');
    if (!nav) return;
    if (hasIO && sentinel) {
      new IntersectionObserver(([e]) => nav.classList.toggle('is-scrolled', !e.isIntersecting)).observe(sentinel);
    } else {
      const onS = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
      window.addEventListener('scroll', onS, { passive: true }); onS();
    }

    // Scrubber progress bar fallback when CSS scroll timelines are unsupported
    const cssTimeline = window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()');
    if (!cssTimeline) {
      let ticking = false;
      const update = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        nav.style.setProperty('--progress', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0);
        ticking = false;
      };
      window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
      window.addEventListener('resize', update);
      update();
    }

    // Active section link
    const links = $$('.nav__link');
    if (!hasIO || !links.length) return;
    const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        const a = byId.get(e.target.id);
        if (a) a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => io.observe(s));
    // Clear when in a section without a nav link
    const clear = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting && !byId.has(e.target.id)) links.forEach((a) => a.removeAttribute('aria-current')); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => clear.observe(s));
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    const toggle = $('#menu-toggle');
    const menu = $('#mobile-menu');
    const nav = $('.nav');
    if (!toggle || !menu) return;
    const outside = [$('#main'), $('.footer')].filter(Boolean);
    let open = false, hideTimer;

    $$('.mobile-menu__list li', menu).forEach((li, i) => li.style.setProperty('--i', i));

    function openMenu() {
      open = true;
      clearTimeout(hideTimer);
      menu.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      nav.classList.add('is-menu-open');
      outside.forEach((el) => { el.inert = true; });
      lockScroll();
      const first = $('a', menu);
      if (first) first.focus();
    }
    function closeMenu(returnFocus) {
      if (!open) return;
      open = false;
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      nav.classList.remove('is-menu-open');
      outside.forEach((el) => { el.inert = false; });
      unlockScroll();
      hideTimer = setTimeout(() => { menu.hidden = true; }, reduceMotion ? 0 : 260);
      if (returnFocus !== false) toggle.focus();
    }
    toggle.addEventListener('click', () => (open ? closeMenu() : openMenu()));
    document.addEventListener('keydown', (e) => {
      if (!open) return;
      if (e.key === 'Escape') { e.preventDefault(); closeMenu(); }
      else trapTab(e, menu, [toggle]);
    });
    menu.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const target = document.getElementById(a.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      closeMenu(false);
      requestAnimationFrame(() => {
        scrollToEl(target);
        history.replaceState(null, '', a.getAttribute('href'));
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      });
    });
    if (mqDesktop.addEventListener) mqDesktop.addEventListener('change', (e) => { if (e.matches) closeMenu(false); });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    $$('[data-reveal-stagger]').forEach((group) => {
      let i = 0;
      Array.from(group.children).forEach((child) => {
        if (child.hasAttribute('data-reveal')) child.style.setProperty('--i', Math.min(i++, 8));
      });
    });
    const els = $$('[data-reveal]');
    if (!hasIO || reduceMotion) {
      els.forEach((el) => el.classList.add('is-revealed'));
      $$('.hero__title .marker').forEach((m) => m.classList.add('is-revealed'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-revealed'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
    els.forEach((el) => io.observe(el));
    // Hero headline marker (the hero itself is never hidden)
    const heroMarker = $('.hero__title .marker');
    if (heroMarker) setTimeout(() => heroMarker.classList.add('is-revealed'), 300);
  }

  /* ---------- Count-up stats ---------- */
  function initCountUp() {
    const list = $('.stats__list');
    const vals = $$('.stat__val[data-count]');
    if (!list || !vals.length || reduceMotion || !hasIO) return;
    const ease = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      vals.forEach((el, idx) => {
        const end = parseFloat(el.dataset.count);
        const dec = parseInt(el.dataset.decimals || '0', 10);
        if (isNaN(end)) return;
        el.style.minWidth = el.getBoundingClientRect().width + 'px';
        el.textContent = (0).toFixed(dec);
        const start = performance.now() + idx * 120;
        const dur = 1400;
        const tick = (now) => {
          const t = Math.min(1, Math.max(0, (now - start) / dur));
          el.textContent = (end * ease(t)).toFixed(dec);
          if (t < 1) requestAnimationFrame(tick); else el.textContent = end.toFixed(dec);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    io.observe(list);
  }

  /* ---------- Marquee ---------- */
  function initMarquee() {
    const m = $('#marquee');
    if (!m || reduceMotion) return;
    const track = $('.marquee__track', m);
    const list = $('.marquee__list', m);
    if (!track || !list) return;
    const count = list.children.length;
    if (count < 4) return;
    const clone = list.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    $$('[data-placeholder]', clone).forEach((el) => el.removeAttribute('data-placeholder'));
    $$('a, button', clone).forEach((el) => el.setAttribute('tabindex', '-1'));
    track.appendChild(clone);
    m.style.setProperty('--marquee-dur', Math.max(30, count * 5) + 's');
    m.classList.add('is-animated');
  }

  /* ---------- Shared: build a muted preview <video> ---------- */
  function makeVideo(opts) {
    const v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('loop', '');
    v.preload = opts.preload || 'none';
    v.setAttribute('width', '720'); v.setAttribute('height', '1280');
    if (opts.poster) v.poster = opts.poster;
    if (opts.className) v.className = opts.className;
    if (opts.ariaHidden) { v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; }
    if (opts.label) v.setAttribute('aria-label', opts.label);
    if (opts.src) v.src = opts.src;
    if (opts.dataSrc) v.dataset.src = opts.dataSrc;
    return v;
  }

  /* ---------- Hero ---------- */
  function initHero() {
    const item = FEATURED.hero;
    const phone = $('#hero-phone');
    const screen = $('#hero-screen');
    const sound = $('#hero-sound');
    const pauseBtn = $('#hero-pause');
    const rec = $('#hero-rec-time');
    if (!phone) return;

    if (sound) sound.addEventListener('click', () => openLightbox([item || {}], 0, sound));
    if (!item || item.placeholder) return;

    const canWebm = item.loopWebm && document.createElement('video').canPlayType('video/webm; codecs="vp9"');
    const src = canWebm ? item.loopWebm : item.loopMp4;
    if (!src) return;

    const v = makeVideo({
      className: 'hero__video', poster: item.poster, preload: noAutoplay() ? 'none' : 'auto',
      label: 'Preview: ' + plain(item.title)
    });
    v.style.cssText = 'position:absolute;inset:0;z-index:1';
    v.src = src;
    screen.appendChild(v);
    phone.removeAttribute('data-placeholder');

    v.addEventListener('error', () => { // file missing: fall back to placeholder art
      VM.pause(v); autoState.delete(v); v.remove();
      phone.setAttribute('data-placeholder', '');
      if (pauseBtn) pauseBtn.hidden = true;
    });

    if (noAutoplay()) {
      const big = document.createElement('button');
      big.type = 'button'; big.className = 'phone__play-big';
      big.setAttribute('aria-label', 'Play hero video with sound');
      big.innerHTML = icon('play');
      big.addEventListener('click', () => openLightbox([item], 0, big));
      phone.appendChild(big);
      return;
    }

    registerAuto(v, phone);
    if (pauseBtn) {
      pauseBtn.hidden = false;
      const setBtn = () => {
        const paused = v.paused;
        pauseBtn.setAttribute('aria-label', paused ? 'Play preview' : 'Pause preview');
        $('use', pauseBtn).setAttribute('href', paused ? '#i-play' : '#i-pause');
      };
      v.addEventListener('play', setBtn); v.addEventListener('pause', setBtn);
      pauseBtn.addEventListener('click', () => {
        const st = autoState.get(v);
        if (v.paused) { st.userPaused = false; VM.play(v); } else { st.userPaused = true; VM.pause(v); }
      });
    }
    if (rec && !reduceMotion) {
      setInterval(() => {
        if (v.paused) return;
        const s = Math.floor(v.currentTime);
        rec.textContent = 'REC 00:' + String(s % 60).padStart(2, '0');
      }, 250);
    }
  }

  /* ---------- Hooks reel ---------- */
  function initHooks() {
    const item = FEATURED.hooks;
    const reel = $('#hooks-reel');
    const screen = $('#hooks-screen');
    const sound = $('#hooks-sound');
    if (!reel) return;
    if (sound) sound.addEventListener('click', () => openLightbox([item || {}], 0, sound));
    if (!item || item.placeholder || !item.preview) return;

    const v = makeVideo({ poster: item.poster, dataSrc: item.preview, ariaHidden: true });
    v.style.cssText = 'position:absolute;inset:0;z-index:1';
    screen.appendChild(v);
    reel.removeAttribute('data-placeholder');
    v.addEventListener('error', () => {
      VM.pause(v); autoState.delete(v); v.remove();
      reel.setAttribute('data-placeholder', '');
    });
    lazy(v, reel);
    registerAuto(v, reel);

    const cues = Array.isArray(item.cues) ? item.cues.filter((n) => typeof n === 'number') : [];
    const counter = $('#hooks-counter');
    if (cues.length && counter) {
      counter.hidden = false;
      $('#hooks-counter-total').textContent = String(cues.length).padStart(2, '0');
      const num = $('#hooks-counter-num');
      v.addEventListener('timeupdate', () => {
        let idx = 0;
        cues.forEach((c, i) => { if (v.currentTime >= c) idx = i; });
        num.textContent = String(idx + 1).padStart(2, '0');
      });
    }
  }

  /* ---------- Video grid ---------- */
  const grid = { cards: [], filter: 'all', expanded: false };

  function cardHTML(item, i) {
    const grad = gradOf(item, i);
    const label = typeLabel(item.type);
    const title = plain(item.title);
    const words = durWords(item.duration);
    const aria = 'Play ' + label.toLowerCase() + ' video for ' + title + (item.niche ? ' (' + item.niche + ')' : '') + (words ? ', ' + words : '');
    const real = !item.placeholder;
    const chips =
      (item.spec ? '<span class="tag tag--butter">Spec</span>' : '') +
      '<span class="tag tag--solid">' + esc(label) + '</span>' +
      (item.niche ? '<span class="tag tag--glass vcard__niche">' + esc(cap(item.niche)) + '</span>' : '');
    return (
      '<article class="vcard" data-type="' + esc(item.type) + '" data-niche="' + esc(item.niche || '') + '" data-index="' + i + '"' + (item.placeholder ? ' data-placeholder' : '') + '>' +
        '<button class="vcard__open" type="button" aria-label="' + esc(aria) + '" data-video-id="' + esc(item.id) + '">' +
          '<span class="vcard__media" style="background:' + grad + '">' +
            '<span class="ph-art" style="background:' + grad + '">' +
              '<span class="ph-art__frame"></span>' +
              (item.hookLine ? '<span class="ph-art__caption">' + esc(item.hookLine) + '</span>' : '') +
              '<span class="ph-art__rail"><i></i><i></i><i></i></span>' +
              '<span class="ph-art__label">' + (item.placeholder ? 'Placeholder' : 'Media missing') + '<br><code>' + esc(fileName(item.full) || item.id + '.mp4') + '</code></span>' +
            '</span>' +
            (real && item.poster ? '<img class="vcard__poster" src="' + esc(item.poster) + '" alt="" width="720" height="1280" loading="lazy" decoding="async">' : '') +
            (real && item.preview ? '<video class="vcard__preview" muted loop playsinline preload="none" data-src="' + esc(item.preview) + '" aria-hidden="true" tabindex="-1"></video>' : '') +
            '<span class="vcard__chips">' + chips + '</span>' +
            (item.duration ? '<span class="vcard__dur">' + esc(plain(item.duration)) + '</span>' : '') +
            '<span class="vcard__play" aria-hidden="true">' + icon('play') + '</span>' +
            '<span class="vcard__meta">' +
              '<span class="vcard__title">' + phHTML(item.title) + '</span>' +
              (item.result ? '<span class="vcard__result">' + icon('trending') + '<span>' + phHTML(item.result) + '</span></span>' : '') +
            '</span>' +
            '<span class="vcard__progress" aria-hidden="true"></span>' +
          '</span>' +
        '</button>' +
      '</article>'
    );
  }

  const initialCount = () => (mqDesktop.matches ? CONFIG.initialCountDesktop : CONFIG.initialCountMobile);

  function initGrid() {
    const gridEl = $('#work-grid');
    const chipsEl = $('#work-chips');
    const moreBtn = $('#work-more');
    const status = $('#work-status');
    if (!gridEl) return;

    gridEl.innerHTML = VIDEOS.map(cardHTML).join('');
    grid.cards = $$('.vcard', gridEl);

    // Media fallbacks
    grid.cards.forEach((card) => {
      const img = $('.vcard__poster', card);
      if (img) {
        const ok = () => card.classList.add('has-poster');
        const fail = () => img.remove();
        img.addEventListener('load', ok);
        img.addEventListener('error', fail);
        if (img.complete) (img.naturalWidth ? ok : fail)();
      }
      const v = $('.vcard__preview', card);
      if (v) {
        v.addEventListener('error', () => { VM.pause(v); v.remove(); card.classList.remove('is-previewing'); });
        v.addEventListener('playing', () => v.classList.add('is-playing'));
        v.addEventListener('vm:evicted', () => stopPreview(card));
        const bar = $('.vcard__progress', card);
        v.addEventListener('timeupdate', () => {
          if (v.duration) bar.style.transform = 'scaleX(' + (v.currentTime / v.duration).toFixed(3) + ')';
        });
      }
    });

    // Filter chips: "All" + every type with 2+ videos
    const counts = {};
    VIDEOS.forEach((v) => { counts[v.type] = (counts[v.type] || 0) + 1; });
    const types = Object.keys(counts).filter((t) => counts[t] >= 2);
    const chipBtn = (value, label, n) =>
      '<button class="chip" type="button" aria-pressed="false" data-filter="' + esc(value) + '">' + esc(label) + ' <span class="chip__count">' + n + '</span></button>';
    if (chipsEl) {
      chipsEl.innerHTML = chipBtn('all', 'All', VIDEOS.length) + types.map((t) => chipBtn(t, typeLabel(t), counts[t])).join('');
      if (types.length < 1) chipsEl.hidden = true;
      chipsEl.addEventListener('click', (e) => {
        const b = e.target.closest('.chip');
        if (!b) return;
        grid.expanded = false;
        applyFilter(b.dataset.filter, true, true);
      });
    }

    if (moreBtn) {
      moreBtn.addEventListener('click', () => {
        grid.expanded = !grid.expanded;
        applyFilter(grid.filter, true, false);
        if (!grid.expanded) scrollToEl($('#work'));
      });
    }

    function applyFilter(type, animate, announce) {
      if (type !== 'all' && !types.includes(type)) type = 'all';
      grid.filter = type;
      if (chipsEl) $$('.chip', chipsEl).forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === type)));

      const matches = grid.cards.filter((c) => type === 'all' || c.dataset.type === type);
      const limit = initialCount();
      const visible = type === 'all' && !grid.expanded ? matches.slice(0, limit) : matches;
      const show = new Set(visible);

      const doAnim = animate && !reduceMotion;
      const toHide = grid.cards.filter((c) => !c.hidden && !show.has(c));
      toHide.forEach((c) => { stopPreview(c); if (doAnim) c.classList.add('is-out'); });
      setTimeout(() => {
        toHide.forEach((c) => { c.hidden = true; c.classList.remove('is-out'); });
        let k = 0;
        grid.cards.forEach((c) => {
          if (!show.has(c)) return;
          if (c.hidden) {
            c.hidden = false;
            if (doAnim) {
              c.style.setProperty('--i', Math.min(k++, 8));
              c.classList.remove('is-in'); void c.offsetWidth; c.classList.add('is-in');
            }
          }
        });
        refreshMobileObserver();
      }, doAnim && toHide.length ? 150 : 0);

      if (moreBtn) {
        const needMore = type === 'all' && matches.length > limit;
        moreBtn.hidden = !needMore;
        $('#work-more-label').textContent = grid.expanded ? 'Show fewer' : 'Show all ' + matches.length + ' videos';
        $('use', moreBtn).setAttribute('href', grid.expanded ? '#i-arrow-up' : '#i-arrow-down');
      }
      if (announce && status) {
        status.textContent = type === 'all'
          ? 'Showing all ' + matches.length + ' videos'
          : 'Showing ' + matches.length + ' ' + typeLabel(type).toLowerCase() + ' video' + (matches.length === 1 ? '' : 's');
      }
      // Shareable deep link: ?type=testimonial
      try {
        const url = new URL(location.href);
        if (type === 'all') url.searchParams.delete('type'); else url.searchParams.set('type', type);
        history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (err) { /* file:// or old browser */ }
    }

    // Deep link on load
    let startType = 'all';
    try { startType = new URLSearchParams(location.search).get('type') || 'all'; } catch (err) { /* ignore */ }
    applyFilter(startType, false, false);
    if (mqDesktop.addEventListener) mqDesktop.addEventListener('change', () => applyFilter(grid.filter, false, false));

    // Open lightbox
    gridEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.vcard__open');
      if (!btn) return;
      const list = VIDEOS.filter((v) => grid.filter === 'all' || v.type === grid.filter);
      const idx = list.findIndex((v) => v.id === btn.dataset.videoId);
      openLightbox(list, Math.max(0, idx), btn);
    });

    // Hover / focus previews (pointer devices) with 120ms intent delay
    grid.cards.forEach((card) => {
      let t;
      card.addEventListener('mouseenter', () => { if (!mqHover.matches) return; clearTimeout(t); t = setTimeout(() => startPreview(card), 120); });
      card.addEventListener('mouseleave', () => { clearTimeout(t); stopPreview(card); });
      const btn = $('.vcard__open', card);
      btn.addEventListener('focus', () => { if (btn.matches(':focus-visible')) startPreview(card); });
      btn.addEventListener('blur', () => stopPreview(card));
    });

    initMobileAutoPreview();
  }

  function startPreview(card) {
    card.classList.add('is-hover');
    const v = $('.vcard__preview', card);
    if (!v || noAutoplay()) return;
    attachSrc(v);
    VM.play(v).then((ok) => { if (ok && card.classList.contains('is-hover')) card.classList.add('is-previewing'); else if (!card.classList.contains('is-hover')) VM.pause(v); });
  }
  function stopPreview(card) {
    card.classList.remove('is-hover', 'is-previewing');
    const v = $('.vcard__preview', card);
    if (!v) return;
    VM.pause(v);
    try { v.currentTime = 0; } catch (err) { /* not loaded */ }
    v.classList.remove('is-playing');
    const bar = $('.vcard__progress', card);
    if (bar) bar.style.transform = '';
  }

  // Touch devices: autoplay the single most-centered card (>= 60% visible)
  let mobileIO = null;
  const ratios = new Map();
  let mobileActive = null;
  function initMobileAutoPreview() {
    if (!hasIO || !CONFIG.mobileAutoPreview || mqHover.matches || noAutoplay()) return;
    mobileIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => ratios.set(e.target, e.intersectionRatio));
      let best = null, bestR = 0.6;
      ratios.forEach((r, card) => { if (r >= bestR && !card.hidden) { best = card; bestR = r; } });
      if (best === mobileActive) return;
      if (mobileActive) stopPreview(mobileActive);
      mobileActive = best;
      if (best) { const v = $('.vcard__preview', best); attachSrc(v); VM.play(v).then((ok) => ok && best.classList.add('is-previewing')); }
    }, { threshold: [0, 0.6, 1] });
    refreshMobileObserver();
  }
  function refreshMobileObserver() {
    if (!mobileIO) return;
    grid.cards.forEach((c) => {
      mobileIO.unobserve(c); ratios.delete(c);
      if (!c.hidden && $('.vcard__preview', c)) mobileIO.observe(c);
    });
  }

  /* ---------- Lightbox ---------- */
  const LB = { list: [], index: 0, trigger: null, video: null, returnFocus: true, closing: false };
  const lb = () => $('#lightbox');
  function lightboxOpen() { const d = lb(); return !!(d && d.open); }

  function placeholderStage(item, missing) {
    const grad = gradOf(item, 0);
    return '<div class="ph-art" style="background:' + grad + '" role="img" aria-label="' + (missing ? 'Video file not found' : 'Video coming soon') + '">' +
      '<span class="ph-art__frame"></span>' +
      '<span class="caption">' + (missing ? 'Video file not found' : 'Video coming soon') + '</span>' +
      '<span class="ph-art__label">' + (missing ? 'Check the path in videos.js' : 'Placeholder video') + '<br><code>' + esc(fileName(item.full) || 'video.mp4') + '</code></span>' +
    '</div>';
  }

  function renderLightbox() {
    const item = LB.list[LB.index] || {};
    const stage = $('#lb-stage');
    // Stop and free the previous video
    if (LB.video) { LB.video.pause(); LB.video.removeAttribute('src'); LB.video.load(); LB.video = null; }
    stage.innerHTML = '';
    if (!item.placeholder && item.full) {
      const v = document.createElement('video');
      v.controls = true; v.playsInline = true; v.setAttribute('playsinline', '');
      v.autoplay = true; v.preload = 'metadata';
      if (item.poster) v.poster = item.poster;
      v.setAttribute('aria-label', plain(item.title));
      v.src = item.full;
      if (item.captions) {
        const tr = document.createElement('track');
        tr.kind = 'captions'; tr.srclang = 'en'; tr.label = 'English'; tr.src = item.captions;
        v.appendChild(tr);
      }
      v.addEventListener('error', () => { if (LB.video === v) { LB.video = null; stage.innerHTML = placeholderStage(item, true); } });
      stage.appendChild(v);
      LB.video = v;
      const p = v.play(); if (p && p.catch) p.catch(() => {});
    } else {
      stage.innerHTML = placeholderStage(item, false);
    }

    $('#lb-title').innerHTML = phHTML(item.title || 'Video');
    $('#lb-tags').innerHTML =
      (item.spec ? '<span class="tag tag--butter">Spec</span>' : '') +
      (item.type ? '<span class="tag tag--solid">' + esc(typeLabel(item.type)) + '</span>' : '') +
      (item.niche ? '<span class="tag tag--outline">' + esc(cap(item.niche)) + '</span>' : '');
    const meta = [item.brand ? phHTML(item.brand) : '', item.duration ? phHTML(item.duration) : ''].filter(Boolean);
    $('#lb-meta').innerHTML = meta.join(' · ');
    $('#lb-meta').hidden = !meta.length;
    $('#lb-spec').hidden = !item.spec;

    const b = item.brief || {};
    const rows = [['Goal', b.goal], ['Angle', b.angle], ['Hook', b.hook ? '“' + b.hook + '”' : ''], ['Made', b.made]].filter((r) => r[1]);
    $('#lb-brief').innerHTML = rows.map((r) => '<div><dt>' + r[0] + '</dt><dd>' + phHTML(r[1]) + '</dd></div>').join('');
    const metrics = Array.isArray(item.metrics) ? item.metrics : [];
    $('#lb-metrics').innerHTML = metrics.map((m) => '<div><dt>' + esc(m.label) + '</dt><dd>' + phHTML(m.value) + '</dd></div>').join('');
    $('#lb-source').textContent = item.source ? 'Source: ' + item.source.charAt(0).toLowerCase() + item.source.slice(1) : '';
    const link = $('#lb-link');
    if (item.link) { link.href = item.link; link.hidden = false; } else { link.hidden = true; link.removeAttribute('href'); }

    const many = LB.list.length > 1;
    $('#lb-prev').hidden = !many; $('#lb-next').hidden = !many;
    $('#lb-counter').textContent = many ? (LB.index + 1) + ' / ' + LB.list.length : '';
  }

  function go(delta) {
    if (LB.list.length < 2) return;
    LB.index = (LB.index + delta + LB.list.length) % LB.list.length;
    const stage = $('#lb-stage'), info = $('#lb-info');
    if (reduceMotion) { renderLightbox(); return; }
    stage.classList.add('is-swapping'); info.classList.add('is-swapping');
    setTimeout(() => { renderLightbox(); stage.classList.remove('is-swapping'); info.classList.remove('is-swapping'); }, 150);
  }

  function openLightbox(list, index, trigger) {
    const d = lb();
    if (!d || typeof d.showModal !== 'function') {
      const item = list[index];
      if (item && !item.placeholder && item.full) window.open(item.full, '_blank', 'noopener');
      return;
    }
    LB.list = list; LB.index = index; LB.trigger = trigger || document.activeElement; LB.returnFocus = true;
    VM.pauseAll();
    renderLightbox();
    $('#lb-info').classList.remove('is-expanded');
    $('#lb-sheet-toggle').setAttribute('aria-expanded', 'false');
    if (!d.open) {
      d.showModal();
      lockScroll();
      requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('is-open')));
    }
    $('#lb-close').focus();
  }

  function closeLightbox() {
    const d = lb();
    if (!d || !d.open || LB.closing) return;
    LB.closing = true;
    d.classList.add('is-closing');
    d.classList.remove('is-open');
    setTimeout(() => { d.classList.remove('is-closing'); LB.closing = false; if (d.open) d.close(); }, reduceMotion ? 0 : 200);
  }

  function initLightbox() {
    const d = lb();
    if (!d) return;
    $('#lb-close').addEventListener('click', closeLightbox);
    $('#lb-prev').addEventListener('click', () => go(-1));
    $('#lb-next').addEventListener('click', () => go(1));
    d.addEventListener('cancel', (e) => { e.preventDefault(); closeLightbox(); }); // Esc
    d.addEventListener('close', () => {
      if (LB.video) { LB.video.pause(); LB.video.removeAttribute('src'); LB.video.load(); LB.video = null; }
      $('#lb-stage').innerHTML = '';
      d.classList.remove('is-open', 'is-closing');
      unlockScroll();
      if (LB.returnFocus && LB.trigger && LB.trigger.focus) LB.trigger.focus({ preventScroll: true });
      resumeAutos();
    });
    d.addEventListener('click', (e) => { if (e.target === d || e.target.classList.contains('lb')) closeLightbox(); });
    d.addEventListener('keydown', (e) => {
      const inVideo = e.target && e.target.tagName === 'VIDEO';
      if (e.key === 'ArrowRight' && !inVideo) { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft' && !inVideo) { e.preventDefault(); go(-1); }
      else trapTab(e, d);
    });

    // Mobile bottom sheet
    const toggle = $('#lb-sheet-toggle');
    toggle.addEventListener('click', () => {
      const info = $('#lb-info');
      const exp = !info.classList.contains('is-expanded');
      info.classList.toggle('is-expanded', exp);
      toggle.setAttribute('aria-expanded', String(exp));
    });

    // Swipe on the stage
    const stage = $('#lb-stage');
    let sx = 0, sy = 0, tracking = false;
    stage.addEventListener('pointerdown', (e) => { tracking = true; sx = e.clientX; sy = e.clientY; });
    stage.addEventListener('pointerup', (e) => {
      if (!tracking) return; tracking = false;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    });
    stage.addEventListener('pointercancel', () => { tracking = false; });

    // "Want something like this?"
    $('#lb-cta').addEventListener('click', () => {
      const item = LB.list[LB.index] || {};
      LB.returnFocus = false;
      closeLightbox();
      const msg = $('#f-message');
      if (msg && !msg.value.trim()) {
        msg.value = 'Re: ' + plain(item.title || 'your video') + " — I'd like something similar for [product].";
      }
      setTimeout(() => {
        scrollToEl($('#contact'));
        const name = $('#f-name');
        if (name) name.focus({ preventScroll: true });
      }, reduceMotion ? 0 : 220);
    });

    // Any [data-video-id] trigger outside the grid (case studies)
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-video-id]');
      if (!t || t.closest('#work-grid') || t.closest('#lightbox')) return;
      const idx = VIDEOS.findIndex((v) => v.id === t.dataset.videoId);
      if (idx < 0) return;
      e.preventDefault();
      openLightbox(VIDEOS, idx, t);
    });
  }

  /* ---------- Contact form ---------- */
  function initForm() {
    const form = $('#contact-form');
    if (!form) return;
    const submit = $('#form-submit');
    const summary = $('#form-summary');
    const errorBox = $('#form-error');
    const errorText = $('#form-error-text');
    const errorDefault = errorText ? errorText.innerHTML : '';
    const success = $('#form-success');
    const fallbackEmail = form.dataset.fallbackEmail || '';
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const rules = {
      'f-name': (v) => v.trim().length > 0,
      'f-email': (v) => EMAIL_RE.test(v.trim()),
      'f-brand': (v) => v.trim().length > 0,
      'f-url': (v, el) => !v.trim() || (el.validity ? !el.validity.typeMismatch : /^https?:\/\//i.test(v.trim()))
    };
    const touched = new Set();

    function validateField(el, show) {
      const rule = rules[el.id];
      if (!rule) return true;
      const ok = rule(el.value, el);
      const err = document.getElementById(el.id + '-err');
      const wasInvalid = el.getAttribute('aria-invalid') === 'true';
      if (show) {
        if (ok) {
          el.removeAttribute('aria-invalid');
          if (err) err.hidden = true;
          if (wasInvalid) { el.classList.add('is-valid'); setTimeout(() => el.classList.remove('is-valid'), 1200); }
        } else {
          el.setAttribute('aria-invalid', 'true');
          if (err) err.hidden = false;
        }
      }
      return ok;
    }
    Object.keys(rules).forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('blur', () => { if (el.value || touched.has(id)) { touched.add(id); validateField(el, true); } });
      el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validateField(el, true); });
    });

    function setLoading(on) {
      submit.disabled = on;
      submit.classList.toggle('is-loading', on);
      submit.setAttribute('aria-busy', String(on));
      $('.form__submit-label', submit).textContent = on ? 'Sending…' : 'Send inquiry';
    }
    function showSuccess() {
      form.hidden = true;
      success.hidden = false;
      success.focus();
    }
    function buildMailto() {
      const fd = new FormData(form);
      const lines = [
        'Name: ' + (fd.get('name') || ''),
        'Email: ' + (fd.get('email') || ''),
        'Brand: ' + (fd.get('brand') || ''),
        'Link: ' + (fd.get('website') || ''),
        'Budget: ' + (fd.get('budget') || ''),
        'Timeline: ' + (fd.get('timeline') || ''),
        'Content needed: ' + fd.getAll('content').join(', '),
        '',
        String(fd.get('message') || '')
      ];
      return 'mailto:' + fallbackEmail + '?subject=' + encodeURIComponent('Inquiry from ' + (fd.get('brand') || 'a brand')) + '&body=' + encodeURIComponent(lines.join('\n'));
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errorBox.hidden = true;
      if (errorText) errorText.innerHTML = errorDefault;
      const fields = Object.keys(rules).map((id) => document.getElementById(id)).filter(Boolean);
      const invalid = fields.filter((el) => { touched.add(el.id); return !validateField(el, true); });
      if (invalid.length) {
        summary.textContent = 'Please fix ' + invalid.length + ' field' + (invalid.length === 1 ? '' : 's') + ' above.';
        summary.hidden = false;
        invalid[0].focus();
        return;
      }
      summary.hidden = true;
      if (form.elements._gotcha && form.elements._gotcha.value) return; // bot

      const action = form.getAttribute('action') || '';
      if (/PLACEHOLDER/i.test(action) || !/^https?:/i.test(action)) {
        // Form endpoint not set up yet: fall back to the visitor's email app.
        if (errorText) {
          errorText.innerHTML = 'The form isn’t connected yet, so your email app is opening instead. If nothing happens, email me at <a href="mailto:' + esc(fallbackEmail) + '">' + esc(fallbackEmail) + '</a>.';
        }
        errorBox.hidden = false;
        window.location.href = buildMailto();
        return;
      }

      setLoading(true);
      fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then((res) => { if (!res.ok) throw new Error('HTTP ' + res.status); showSuccess(); form.reset(); })
        .catch(() => { errorBox.hidden = false; })
        .finally(() => setLoading(false));
    });

    // Package CTAs prefill the message
    $$('[data-package]').forEach((a) => {
      a.addEventListener('click', () => {
        const msg = $('#f-message');
        if (!msg) return;
        const line = 'Interested in: ' + a.dataset.package + ' package';
        if (!msg.value.trim() || /^Interested in: .* package$/m.test(msg.value)) {
          msg.value = msg.value.trim() && /^Interested in: .* package$/m.test(msg.value)
            ? msg.value.replace(/^Interested in: .* package$/m, line)
            : line;
        }
      });
    });
    // ?package=growth deep link
    try {
      const p = new URLSearchParams(location.search).get('package');
      const msg = $('#f-message');
      if (p && msg && !msg.value) msg.value = 'Interested in: ' + cap(p) + ' package';
    } catch (err) { /* ignore */ }
  }

  /* ---------- Copy email ---------- */
  function initCopyEmail() {
    const btn = $('#copy-email');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const email = btn.dataset.email || '';
      const done = () => {
        btn.classList.add('is-copied');
        toast('Email copied');
        setTimeout(() => btn.classList.remove('is-copied'), 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(() => toast(email));
      } else {
        toast(email);
      }
    });
  }

  /* ---------- Placeholder launch check ---------- */
  function countPlaceholders() {
    const n = $$('.ph, [data-placeholder]').length; // grid cards with placeholder: true carry data-placeholder
    if (n > 0 && window.console && console.warn) console.warn('[Portfolio] ' + n + ' placeholders left');
  }

  /* ---------- Boot ---------- */
  function boot() {
    const y = $('#footer-year');
    if (y) y.textContent = String(new Date().getFullYear());
    initNav();
    initMenu();
    initGrid();
    initHero();
    initHooks();
    initLightbox();
    initReveal();
    initCountUp();
    initMarquee();
    initForm();
    initCopyEmail();
    countPlaceholders();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
