/**
 * Brand name parsing utility for typographic Brands Wall
 * Extracts clean display names from URLs; uses fallback map for edge cases
 */

/** @type {Record<string, string>} Manual overrides: host -> display name (UPPERCASE or preserved) */
var BRAND_FALLBACK = {
  'harikawear.com': 'HARIKA WEAR',
  'easystudytr.net': 'EASY STUDY',
  'horizons-edu.com': 'NEW HORIZONS',
  'instagram.com': 'MISK',
  'freeadmission.net': 'FREE ADMISSION',
  'uzman-tek.com': 'UZMAN TEK',
  'albursa.com': 'ALBURSA',
  'saidbadran.com': 'DR SAID BADRAN',
  'aureumclinics.com': 'AUREUM CLINICS',
  'facebook.com': 'DR EMAD ALBOUSI',
  'vayuclinics.com': 'VAYU CLINICS',
};

/**
 * Extract host from URL (remove www, paths, params)
 */
function extractHost(str) {
  if (!str || typeof str !== 'string') return '';
  try {
    var normalized = str.indexOf('http') === 0 ? str : 'https://' + str;
    var url = new URL(normalized);
    return url.hostname.replace(/^www\./i, '');
  } catch (e) {
    return str.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('/')[0].split('?')[0] || '';
  }
}

/**
 * Normalize a brand URL into a display name.
 * Removes www, TLD; splits on hyphen/underscore; joins with space; uppercases.
 * Use BRAND_FALLBACK for edge cases.
 * @param {string} url - Brand website or social URL
 * @returns {string} Display name (UPPERCASE or preserved stylized punctuation)
 */
function normalizeBrandName(url) {
  if (!url || typeof url !== 'string') return '';
  var host = extractHost(url);
  if (BRAND_FALLBACK[host]) return BRAND_FALLBACK[host];

  var namePart = host.split('.')[0] || host;
  namePart = namePart.replace(/[_-]/g, ' ').replace(/\s+/g, ' ').trim();
  return namePart ? namePart.toUpperCase() : host.toUpperCase();
}

/** @deprecated Use normalizeBrandName */
function urlToBrandName(urlOrHost) {
  return normalizeBrandName(urlOrHost);
}

/**
 * Get brands list for display (uses fallback map for current Empirix brands)
 * @param {string[]} urls - Array of brand URLs
 * @returns {{ url: string, name: string }[]}
 */
function getBrandsForWall(urls) {
  return urls.map(function (url) {
    var u = url.trim();
    return { url: u, name: normalizeBrandName(u) };
  }).filter(function (b) {
    return b.url && b.name;
  });
}

// Empirix current brand URLs (can be replaced when user provides new list)
const EMPIRIX_BRANDS = [
  'https://harikawear.com/',
  'https://easystudytr.net/',
  'https://horizons-edu.com/',
  'https://www.instagram.com/miskturkiye/',
  'https://freeadmission.net/en/',
  'https://uzman-tek.com/',
  'https://albursa.com/',
  'https://saidbadran.com/',
  'https://aureumclinics.com/',
  'https://www.facebook.com/dremadboshi/',
  'https://vayuclinics.com/',
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { normalizeBrandName, urlToBrandName, getBrandsForWall, BRAND_FALLBACK, EMPIRIX_BRANDS };
}
