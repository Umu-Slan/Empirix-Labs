(function () {
  const cfg = window.EMPIRIX || {};
  const email = cfg.formEmail || 'grow@empirixlabs.com';
  const endpoint = 'https://formsubmit.co/ajax/' + encodeURIComponent(email);

  const messages = {
    en: {
      sending: 'Sending…',
      contactOk: 'Thanks — we received your message and will reply within 24 hours.',
      newsletterOk: 'You’re subscribed. Welcome aboard.',
      error: 'Something went wrong. Please email us at ' + email + '.',
    },
    ar: {
      sending: 'جاري الإرسال…',
      contactOk: 'شكراً — استلمنا رسالتك وسنرد خلال 24 ساعة.',
      newsletterOk: 'تم الاشتراك. أهلاً بك.',
      error: 'حدث خطأ. راسلنا على ' + email,
    },
  };

  function lang() {
    return document.documentElement.lang === 'ar' ? 'ar' : 'en';
  }

  function t(key) {
    return messages[lang()][key];
  }

  function statusEl(form) {
    var el = form.querySelector('.form-status');
    if (!el) {
      el = document.createElement('p');
      el.className = 'form-status';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.hidden = true;
      form.appendChild(el);
    }
    return el;
  }

  function showStatus(form, text, type) {
    var el = statusEl(form);
    el.textContent = text;
    el.hidden = false;
    el.classList.remove('is-success', 'is-error');
    if (type) el.classList.add(type);
  }

  function honeypot(form) {
    var field = form.querySelector('input[name="_gotcha"]');
    if (!field) {
      field = document.createElement('input');
      field.type = 'text';
      field.name = '_gotcha';
      field.tabIndex = -1;
      field.autocomplete = 'off';
      field.setAttribute('aria-hidden', 'true');
      field.hidden = true;
      form.appendChild(field);
    }
    return field;
  }

  async function submitForm(form) {
    if (honeypot(form).value) return;

    var btn = form.querySelector('[type="submit"]');
    var prevLabel = btn ? btn.textContent : '';
    if (btn) {
      btn.disabled = true;
      btn.textContent = t('sending');
    }
    showStatus(form, t('sending'), '');

    var data = new FormData(form);
    var isNewsletter = form.classList.contains('newsletter-form');
    data.append('_subject', isNewsletter ? 'Empirix Labs Newsletter' : 'Empirix Labs Contact');
    data.append('_captcha', 'false');
    data.append('_template', 'table');

    try {
      var res = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('submit failed');
      showStatus(form, isNewsletter ? t('newsletterOk') : t('contactOk'), 'is-success');
      form.reset();
    } catch (err) {
      showStatus(form, t('error'), 'is-error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = prevLabel;
      }
    }
  }

  function initForms() {
    document.querySelectorAll('.contact-form, .newsletter-form').forEach(function (form) {
      form.classList.add('empirix-form');
      form.setAttribute('action', '');
      form.setAttribute('method', 'post');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        submitForm(form);
      });
      var emailInput = form.querySelector('input[type="email"]');
      if (emailInput && !emailInput.name) emailInput.name = 'email';
    });
  }

  function initSocial() {
    var social = cfg.social || {};
    document.querySelectorAll('[data-social]').forEach(function (link) {
      var key = link.getAttribute('data-social');
      var url = social[key];
      if (url) {
        link.href = url;
        link.removeAttribute('aria-disabled');
        link.classList.remove('is-disabled');
      } else {
        link.removeAttribute('href');
        link.classList.add('is-disabled');
        link.setAttribute('aria-disabled', 'true');
      }
    });
    var sameAs = Object.values(social).filter(Boolean);
    if (sameAs.length) {
      document.querySelectorAll('script[type="application/ld+json"]').forEach(function (node) {
        try {
          var json = JSON.parse(node.textContent);
          if (json['@type'] === 'Organization' && Array.isArray(json.sameAs)) {
            json.sameAs = sameAs;
            node.textContent = JSON.stringify(json);
          }
        } catch (e) { /* ignore */ }
      });
    }
  }

  function initOgMeta() {
    var base = (cfg.siteUrl || '').replace(/\/$/, '');
    var img = base + (cfg.ogImagePath || '/images/empirix-logo.png');
    [['og:image', img], ['twitter:image', img]].forEach(function (pair) {
      var name = pair[0];
      var content = pair[1];
      var el =
        document.querySelector('meta[property="' + name + '"]') ||
        document.querySelector('meta[name="' + name + '"]');
      if (!el) {
        el = document.createElement('meta');
        if (name.indexOf('og:') === 0) {
          el.setAttribute('property', name);
        } else {
          el.setAttribute('name', name);
        }
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initForms();
      initSocial();
      initOgMeta();
    });
  } else {
    initForms();
    initSocial();
    initOgMeta();
  }
})();
