# Empirix Labs — ملخص المشروع وحالة العمل

> **آخر تحديث:** مايو 2026  
> **الغرض:** مرجع سريع عند فتح مشروع جديد أو متابعة لاحقة — كل ما تم تنفيذه + الخطوات المتبقية.

---

## معلومات أساسية

| البند | القيمة |
|--------|--------|
| **البراند** | Empirix Labs / إمبيريكس لابز |
| **الدومين** | https://empirixlabs.com |
| **الإيميل** | grow@empirixlabs.com |
| **التوجه الجغرافي** | الخليج (GCC) أولاً → أوروبا → أمريكا |
| **نوع المشروع** | موقع ثابت (HTML / CSS / JS + GSAP) |
| **المسار المحلي** | `D:\.cursor\projects\agency\Empirix` |

---

## GitHub

| البند | القيمة |
|--------|--------|
| **الريبو** | https://github.com/Umu-Slan/Empirix-Labs |
| **الفرع** | `main` |
| **الحالة** | الكود مرفوع (commit أولي + `.gitignore`) |

### أوامر يومية بعد أي تعديل

```powershell
cd "D:\.cursor\projects\agency\Empirix"
git add .
git commit -m "وصف التعديل"
git push
```

### Git على Windows

- تم تثبيت **Git 2.54** عبر `winget`.
- لو `git` مش معروف: أغلق PowerShell وافتحه جديد، أو:

```powershell
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
```

---

## النشر (Netlify) — لم يُربط بعد من المحادثة

1. [app.netlify.com](https://app.netlify.com) → **Import from Git** → `Umu-Slan/Empirix-Labs`
2. **Build command:** *(فاضي)* | **Publish directory:** `.`
3. ربط دومين `empirixlabs.com` + DNS عند Namecheap
4. الباقة **Free** كافية لموقع ثابت
5. ملف `_redirects` يوجّه `www` و `http` → `https://empirixlabs.com`

**بديل سريع بدون Git:** Netlify → Deploy manually → سحب المجلد.

---

## ما تم تنفيذه (ملخص)

### براند ومحتوى
- إعادة براند كامل → Empirix Labs
- إيميل: `grow@empirixlabs.com`
- حذف عنوان المقر من HTML و Schema
- توحيد EN/AR (5 testimonials في AR، sitemap مع hreflang)

### تصميم وتجربة
- نظام مسافات وخطوط (`--space-*`, typography)
- لوجو WebP/PNG، favicon، `--logo-height` في الهيدر
- إصلاح مساحة سوداء (hero + GSAP `anim-reveal`)
- **home-intro** بأسلوب Bento minimal
- **RTL عربي:** `ar/rtl.css`, Noto Kufi، إصلاح nav

### الخدمات (9 بطاقات — Expertise)
مطابقة لمرجع Dr. UMU SLAN: عنوان + وصف + تاغات أدوات.

| الخدمة (EN) | الرابط |
|-------------|--------|
| Digital Marketing & Growth Hacking | `services/performance-marketing.html` |
| Copywriting & Content Marketing | `services/ai-content-creation.html` |
| Social Media Design | `services/content-production.html` |
| Shopify Development | `services/web-development.html` |
| Conversion Rate Optimization (CRO) | `services/web-development.html` |
| SEO / Personal Branding / SaaS / Automation | `contact.html` |

**ملفات الشبكة:** `snippets/services-grid-en.html`, `snippets/services-grid-ar.html`  
**محدّث في:** `index.html`, `services.html`, `ar/index.html`, `ar/services.html`

### الفوتر — قسم الخدمات
- `snippets/footer-services-en.html`, `snippets/footer-services-ar.html`
- محدّث في ~22 ملف HTML (جذر، `ar/`, `services/`, `blog/`)

### شركاء
- إزالة أسماء البراندات من قسم الشركاء (EN + AR) — العنوان فقط

### نماذج
- `js/site-config.js` — brandName, siteUrl, formEmail, ogImage, social (فارغ)
- `js/forms.js` — **FormSubmit.co** → `grow@empirixlabs.com`  
  ⚠️ **أول إرسال يحتاج تفعيل من صندوق الإيميل**

### SEO
- `seo/site.json`, `seo/pages.json`
- `scripts/apply-seo.mjs`, `scripts/generate-sitemap.mjs`
- canonical, OG, Twitter, JSON-LD, breadcrumbs
- `robots.txt`, `llms.txt`, `site.webmanifest`, `_redirects`, `404.html`
- تفاصيل: `seo/README.md`

```bash
node scripts/apply-seo.mjs
node scripts/generate-sitemap.mjs
```

---

## هيكل ملفات مهم

```
Empirix/
├── index.html, services.html, about.html, contact.html
├── styles.css, animations.js, includes.js
├── js/site-config.js, js/forms.js
├── ar/                    # نسخة عربية + rtl.css
├── services/              # صفحات خدمات (6 صفحات فعلية)
├── blog/                  # مدونة EN (6 مقالات)
├── snippets/              # شبكات خدمات + فوتر
├── seo/                   # site.json, pages.json, README
├── scripts/               # apply-seo, generate-sitemap, optimize-logo
├── images/
├── sitemap.xml, robots.txt, _redirects, 404.html
└── PROJECT-HANDOFF.md     # هذا الملف
```

---

## لم يُنفَّذ بعد (اختياري / لاحقاً)

- [ ] ربط **Netlify** + DNS على Namecheap
- [ ] تفعيل **FormSubmit** من `grow@empirixlabs.com`
- [ ] **Google Search Console** + Bing + إرسال sitemap
- [ ] صورة OG **1200×630** (`images/og-share.jpg`) في `seo/site.json`
- [ ] روابط السوشيال في `js/site-config.js` → `social`
- [ ] **GA4 / Meta Pixel**
- [ ] مدونة عربية `/ar/blog/`
- [ ] تحديث **dropdown الخدمة** في نماذج التواصل (9 خدمات)
- [ ] تحديث **ItemList في Schema** داخل `apply-seo.mjs` للخدمات التسعة
- [ ] مقالات المدونة ما زالت مصر/MENA في النص — الموقع التسويقي GCC-first
- [ ] privacy policy، واتساب

---

## أوامر مفيدة

```bash
# سيرفر محلي
npx serve .

# SEO بعد تعديل seo/*.json
node scripts/apply-seo.mjs
node scripts/generate-sitemap.mjs
```

---

## عند فتح محادثة جديدة في Cursor

قل للمساعد مثلاً:

> اقرأ `PROJECT-HANDOFF.md` في مشروع Empirix وكمل من حالة النشر / [المهمة الجديدة].

أو اربط المجلع: `D:\.cursor\projects\agency\Empirix`

---

## سجل Git (آخر commits)

- `bf5143d` — Initial Empirix Labs website  
- `9cb365f` — first commit  
- `db110bc` — Add .gitignore  

---

*تم إنشاء هذا الملف لحفظ سياق الجلسة قبل التبديل لمشروع آخر.*
