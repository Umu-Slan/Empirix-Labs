/**
 * Brands Wall — Hive-style typographic wordmarks
 * Deterministic style assignment via hash + STYLE_PRESETS
 * Scroll reveal + stagger + hover. Respects prefers-reduced-motion.
 */
(function () {
  'use strict';

  /* Manual overrides for specific brand names (optional) */
  var BRAND_OVERRIDES = {
    /* 'HARIKA WEAR': 0, 'MISK': 3, ... */
  };

  /* Service card presets: match original SUITSHOP, Arzum, DALYDRESS, JIMMY KEY, PENCILIGHT, #PREMODA fonts */
  var SERVICE_PRESETS = [
    { ff: "'Manrope', sans-serif", fw: 700, fs: 1.1, ls: '0.02em', tt: 'none', op: 1, style: 'normal' },      /* 0: SUITSHOP → StudyVerse (bold sans, keep case) */
    { ff: "'Italiana', serif", fw: 400, fs: 1.15, ls: '0.06em', tt: 'uppercase', op: 1, style: 'normal' },   /* 1: Arzum → VERONA (cursive/script) */
    { ff: "'DM Sans', sans-serif", fw: 300, fs: 0.98, ls: '0.22em', tt: 'uppercase', op: 1, style: 'normal' },/* 2: DALYDRESS → SHINE+10 (thin) */
    { ff: "'Manrope', sans-serif", fw: 700, fs: 1.05, ls: '0.04em', tt: 'uppercase', op: 1, style: 'normal' },/* 3: JIMMY KEY → UCA (bold) */
    { ff: "'Sora', sans-serif", fw: 600, fs: 1.02, ls: '0.08em', tt: 'uppercase', op: 1, style: 'normal' },   /* 4: PENCILIGHT → VIVA (modern) */
    { ff: "'Space Grotesk', sans-serif", fw: 600, fs: 1.05, ls: '0.06em', tt: 'uppercase', op: 1, style: 'normal' } /* 5: #PREMODA → IL PHARMACY (bold) */
  ];

  /* 14 presets: for brands wall */
  var STYLE_PRESETS = [
    { ff: "'DM Sans', sans-serif", fw: 400, fs: 1, ls: '0.16em', tt: 'uppercase', op: 0.42, style: 'normal' },
    { ff: "'Space Grotesk', sans-serif", fw: 600, fs: 1.02, ls: '0.08em', tt: 'uppercase', op: 0.5, style: 'normal' },
    { ff: "'Playfair Display', serif", fw: 600, fs: 0.98, ls: '0.04em', tt: 'uppercase', op: 0.45, style: 'normal' },
    { ff: "'Cormorant Garamond', serif", fw: 600, fs: 1.05, ls: '0.06em', tt: 'uppercase', op: 0.48, style: 'italic' },
    { ff: "'Sora', sans-serif", fw: 500, fs: 1, ls: '0.12em', tt: 'uppercase', op: 0.44, style: 'normal' },
    { ff: "'Italiana', serif", fw: 400, fs: 1.1, ls: '0.1em', tt: 'uppercase', op: 0.46, style: 'normal' },
    { ff: "'DM Sans', sans-serif", fw: 300, fs: 0.95, ls: '0.2em', tt: 'uppercase', op: 0.4, style: 'normal' },
    { ff: "'Space Grotesk', sans-serif", fw: 400, fs: 1, ls: '0.14em', tt: 'uppercase', op: 0.45, style: 'normal' },
    { ff: "'Cormorant Garamond', serif", fw: 400, fs: 1.08, ls: '0.05em', tt: 'uppercase', op: 0.47, style: 'normal' },
    { ff: "'Playfair Display', serif", fw: 400, fs: 0.96, ls: '0.03em', tt: 'uppercase', op: 0.43, style: 'italic' },
    { ff: "'Sora', sans-serif", fw: 600, fs: 1.02, ls: '0.06em', tt: 'uppercase', op: 0.5, style: 'normal' },
    { ff: "'Italiana', serif", fw: 400, fs: 1.04, ls: '0.12em', tt: 'uppercase', op: 0.44, style: 'normal' },
    { ff: "'DM Sans', sans-serif", fw: 600, fs: 1, ls: '0.1em', tt: 'uppercase', op: 0.48, style: 'normal' },
    { ff: "'Space Grotesk', sans-serif", fw: 500, fs: 0.97, ls: '0.18em', tt: 'uppercase', op: 0.42, style: 'normal' }
  ];

  var N = STYLE_PRESETS.length;

  function hash(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) {
      h = ((h << 5) - h) + str.charCodeAt(i);
      h = h & h;
    }
    return Math.abs(h);
  }

  function getPresetIndex(brandName) {
    var override = BRAND_OVERRIDES[brandName];
    if (override !== undefined) return override % N;
    return hash(brandName) % N;
  }

  function applyPreset(el, brandName) {
    var idx = getPresetIndex(brandName);
    var p = STYLE_PRESETS[idx];
    el.style.setProperty('--ff', p.ff);
    el.style.setProperty('--fw', String(p.fw));
    el.style.setProperty('--fs', String(p.fs));
    el.style.setProperty('--ls', p.ls);
    el.style.setProperty('--tt', p.tt);
    el.style.setProperty('--op', String(p.op));
    el.style.setProperty('--style', p.style);
  }

  function init() {
    var sections = document.querySelectorAll('[data-reveal="brands"]');
    var STAGGER_MS = 55;
    var INITIAL_DELAY_MS = 180;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!sections.length) return;

    for (var s = 0; s < sections.length; s++) {
      initSection(sections[s], STAGGER_MS, INITIAL_DELAY_MS, reduceMotion);
    }
  }

  function initSection(section, STAGGER_MS, INITIAL_DELAY_MS, reduceMotion) {
    var headline = section.querySelector('.brands-wall-headline.reveal');
    var grid = section.querySelector('.brands-wall');
    var items = section.querySelectorAll('.brand-item');
    if (!items.length) return;

    /* Apply deterministic preset to each item */
    for (var i = 0; i < items.length; i++) {
      var name = (items[i].textContent || '').trim();
      applyPreset(items[i], name);
      items[i].classList.remove('is-visible');
    }

    function reveal() {
      section.classList.add('is-visible');
      if (headline) headline.classList.add('is-visible');
      if (grid) grid.classList.add('is-visible');
      for (var j = 0; j < items.length; j++) {
        if (!reduceMotion) {
          items[j].style.transitionDelay = (INITIAL_DELAY_MS + j * STAGGER_MS) + 'ms';
        }
        items[j].classList.add('is-visible');
      }
      observer.unobserve(section);
    }

    var observer = new IntersectionObserver(
      function (entries) {
        for (var e = 0; e < entries.length; e++) {
          if (entries[e].isIntersecting) {
            reveal();
            return;
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    );

    observer.observe(section);
  }

  function initServiceBrands() {
    var serviceBrands = document.querySelectorAll('.service-brand.brand-item');
    for (var i = 0; i < serviceBrands.length; i++) {
      var el = serviceBrands[i];
      var presetIdx = el.getAttribute('data-preset');
      var idx = parseInt(presetIdx, 10);
      if (!isNaN(idx) && idx >= 0 && idx < SERVICE_PRESETS.length) {
        var p = SERVICE_PRESETS[idx];
        el.style.setProperty('--ff', p.ff);
        el.style.setProperty('--fw', String(p.fw));
        el.style.setProperty('--fs', String(p.fs));
        el.style.setProperty('--ls', p.ls);
        el.style.setProperty('--tt', p.tt);
        el.style.setProperty('--op', String(p.op));
        el.style.setProperty('--style', p.style);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      init();
      initServiceBrands();
    });
  } else {
    init();
    initServiceBrands();
  }
})();
