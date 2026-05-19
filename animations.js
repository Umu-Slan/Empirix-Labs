/**
 * Empirix - Acquisition Site Animations
 * GSAP + ScrollTrigger for scroll-driven reveals, counters, and parallax
 */

(function () {
  'use strict';

  const root = document.documentElement;

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    root.classList.add('no-gsap');
    return;
  }

  root.classList.add('has-gsap');
  gsap.registerPlugin(ScrollTrigger);

  const DURATION = 0.8;
  const EASE = 'power3.out';
  const STAGGER = 0.1;

  /* ----- Hero entrance ----- */
  function initHero() {
    const hero = document.querySelector('.hero');
    const heroTagline = document.querySelector('.hero-tagline');
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroCta = document.querySelector('.hero .cta-btn');
    const trustBar = document.querySelector('.trust-bar');
    const heroSvgs = document.querySelectorAll('.hero-bg-svg');

    if (!heroTitle) return;

    const tl = gsap.timeline({ defaults: { ease: EASE } });

    if (heroSvgs.length) {
      tl.fromTo(heroSvgs, { opacity: 0, scale: 0.95 }, { opacity: 0.4, scale: 1, duration: 1.2, stagger: 0.15 });
    }
    if (heroTagline) tl.fromTo(heroTagline, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: DURATION }, 0.2);
    tl.fromTo(heroTitle, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: DURATION }, 0.35);
    if (heroSubtitle) tl.fromTo(heroSubtitle, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: DURATION }, 0.5);
    if (heroCta) tl.fromTo(heroCta, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: DURATION }, 0.65);
    if (trustBar) tl.fromTo(trustBar, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: DURATION }, 0.8);
  }

  /* ----- Parallax on hero background (homepage with layered SVGs) ----- */
  function initHeroParallax() {
    const hero = document.querySelector('.hero');
    const heroSvgs = document.querySelectorAll('.hero-bg-svg');
    if (!hero || heroSvgs.length < 2) return; /* Skip for funnel pages with single bg image */
    heroSvgs.forEach((svg, i) => {
      const speed = 0.3 + (i * 0.1);
      gsap.to(svg, {
        yPercent: 15 * (i % 2 === 0 ? 1 : -1),
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    });
  }

  /* ----- Reveal on scroll ----- */
  function initReveals() {
    const reveals = document.querySelectorAll(
      '.anim-reveal:not(.hero .anim-reveal):not(.trust-bar):not(.home-intro):not(.home-intro *)'
    );

    reveals.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: DURATION,
          ease: EASE,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });
  }

  /* ----- Stats counters ----- */
  function initCounters() {
    const statCards = document.querySelectorAll('.stat-card.anim-counter');

    statCards.forEach((card) => {
      const target = parseInt(card.dataset.target, 10) || 0;
      const numEl = card.querySelector('.stat-number');
      if (!numEl) return;

      const obj = { value: 0 };
      gsap.to(obj, {
        value: target,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        onUpdate: function () {
          numEl.textContent = Math.round(obj.value);
        },
      });
    });

    /* Milestone counters */
    const milestones = document.querySelectorAll('.milestone .anim-counter');

    milestones.forEach((el) => {
      const target = parseFloat(el.dataset.target, 10) || 0;
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const decimals = parseInt(el.dataset.decimals, 10) || 0;

      const obj = { value: 0 };
      gsap.to(obj, {
        value: target,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el.closest('.milestone'),
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        onUpdate: function () {
          const val = decimals > 0 ? obj.value.toFixed(decimals) : Math.round(obj.value);
          el.textContent = prefix + val + suffix;
        },
      });
    });
  }

  /* ----- Service cards stagger ----- */
  function initServiceCards() {
    const cards = document.querySelectorAll('.service-card');

    gsap.fromTo(
      cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: DURATION,
        stagger: 0.12,
        ease: EASE,
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    cards.forEach((card) => {
      card.addEventListener('mouseenter', function () {
        gsap.to(card, { y: -6, duration: 0.3, ease: 'power2.out' });
      });
      card.addEventListener('mouseleave', function () {
        gsap.to(card, { y: 0, duration: 0.3, ease: 'power2.out' });
      });
    });
  }

  /* ----- Testimonials horizontal scroll enhancement ----- */
  function initTestimonials() {
    const track = document.querySelector('.testimonial-track');
    const testimonials = document.querySelectorAll('.testimonial');

    if (!track) return;

    gsap.fromTo(
      testimonials,
      { opacity: 0, x: 40 },
      {
        opacity: 1,
        x: 0,
        duration: DURATION,
        stagger: 0.08,
        ease: EASE,
        scrollTrigger: {
          trigger: '.testimonials',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }

  /* ----- Process phases ----- */
  function initProcessPhases() {
    const phases = document.querySelectorAll('.phase');

    gsap.fromTo(
      phases,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: DURATION,
        stagger: 0.15,
        ease: EASE,
        scrollTrigger: {
          trigger: '.process-phases',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }

  /* ----- Form section ----- */
  function initFormSection() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    gsap.fromTo(
      form,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: DURATION,
        ease: EASE,
        scrollTrigger: {
          trigger: form,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }

  /* ----- Header scroll behavior ----- */
  function initHeader() {
    const header = document.querySelector('.header');
    let lastScroll = 0;

    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const scroll = self.scroll();
        if (scroll > 100) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
        lastScroll = scroll;
      },
    });
  }

  /* ----- Mobile nav toggle ----- */
  function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');

    if (!toggle || !links) return;

    toggle.addEventListener('click', function () {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      links.classList.toggle('open');
      document.body.classList.toggle('nav-open', !expanded);
    });
  }

  /* ----- Sticky CTA bar ----- */
  function initStickyCta() {
    const cta = document.getElementById('sticky-cta');
    if (!cta) return;

    let lastScroll = 0;
    const threshold = 400;

    window.addEventListener('scroll', function () {
      const scroll = window.scrollY || document.documentElement.scrollTop;
      cta.classList.toggle('visible', scroll > threshold);
      lastScroll = scroll;
    }, { passive: true });
  }

  /* ----- Init ----- */
  function init() {
    initHero();
    initHeroParallax();
    initReveals();
    initCounters();
    initServiceCards();
    initTestimonials();
    initProcessPhases();
    initFormSection();
    initHeader();
    initMobileNav();
    initStickyCta();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
