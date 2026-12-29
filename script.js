// Year (guarded — landing page has no #year)
var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

var quotes = [
  { text: '\u201CSIMPLICITY IS A PREREQUISITE FOR RELIABILITY.\u201D', cite: '\u2014 EDSGER W. DIJKSTRA' },
  { text: '\u201CTHE BEST CODE IS NO CODE AT ALL.\u201D', cite: '\u2014 JEFF ATWOOD' },
  { text: '\u201CMAKE IT WORK, MAKE IT RIGHT, MAKE IT FAST.\u201D', cite: '\u2014 KENT BECK' },
  { text: '\u201CSECURITY IS NOT A PRODUCT, BUT A PROCESS.\u201D', cite: '\u2014 BRUCE SCHNEIER' }
];
var q = quotes[Math.floor(Math.random() * quotes.length)];
var qt = document.getElementById('quoteText');
var qc = document.getElementById('quoteCite');
if (qt && qc) { qt.textContent = q.text; qc.textContent = q.cite; }

// Dark mode — toggle injected on every page, preference saved
(function () {
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');
  var stored = null;
  try { stored = localStorage.getItem('grahana-theme'); } catch (e) {}
  var dark = stored === 'dark';

  var btn = document.createElement('button');
  btn.id = 'themeToggle';
  btn.className = 'theme-toggle';
  btn.type = 'button';

  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function render() {
    if (dark) root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    btn.innerHTML = dark ? SUN : MOON;
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    if (meta) meta.setAttribute('content', dark ? '#212121' : '#ffffff');
  }
  btn.addEventListener('click', function () {
    dark = !dark;
    try { localStorage.setItem('grahana-theme', dark ? 'dark' : 'light'); } catch (e) {}
    render();
  });
  render();
  document.body.appendChild(btn);
})();

// Collapsible blog post — hide the "continue reading" label once expanded
(function () {
  var post = document.querySelector('details.post-body');
  if (!post) return;
  var summary = post.querySelector('summary');
  if (!summary) return;
  function sync() {
    summary.style.display = post.open ? 'none' : '';
  }
  post.addEventListener('toggle', sync);
  sync();
})();
