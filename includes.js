/**
 * Shared path config for multi-page site
 * Used to resolve relative paths for CSS/JS from nested pages
 */
window.EMPIRIX_BASE = (function () {
  var path = window.location.pathname;
  if (path.endsWith('/') || path.endsWith('.html')) {
    path = path.substring(0, path.lastIndexOf('/') + 1);
  }
  var depth = (path.match(/\//g) || []).length;
  return depth <= 1 ? '' : '../'.repeat(depth - 1);
})();
