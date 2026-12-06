// ---------- 見た目の仕上げ（2026/12/5）：表の短い項目を折り返さない／スマホで帯をタップして全文 ----------
(function () {
  var DATE = /^\d{4}[-/]\d{1,2}[-/]\d{1,2}( \d{1,2}:\d{2})?$|^\d{1,2}\/\d{1,2}/;
  function mark(root) {
    (root || document).querySelectorAll('.y-table td:not(.u-ck)').forEach(function (td) {
      td.classList.add('u-ck');
      var t = (td.textContent || '').trim();
      if (!t) return;
      if (t.length <= 10 || DATE.test(t) || td.classList.contains('n')) td.classList.add('u-nw');
    });
    (root || document).querySelectorAll('.y-table:not(.u-wrapped)').forEach(function (tb) {
      tb.classList.add('u-wrapped');
      var p = tb.parentElement;
      if (p && !p.classList.contains('y-tablewrap') && getComputedStyle(p).overflowX === 'visible') {
        var w = document.createElement('div');
        w.className = 'y-tablewrap';
        p.insertBefore(w, tb);
        w.appendChild(tb);
      }
    });
  }
  function start() {
    mark();
    if (window.matchMedia && matchMedia('(max-width:760px)').matches) document.querySelectorAll('.y-nav details.u-more').forEach(function (d) { d.open = true; });
    var pend = false;
    new MutationObserver(function () {
      if (pend) return;
      pend = true;
      requestAnimationFrame(function () { pend = false; mark(); });
    }).observe(document.body, {childList: true, subtree: true});
    document.querySelectorAll('.y-snap').forEach(function (s) {
      s.setAttribute('title', 'タップで全文');
      s.addEventListener('click', function (e) { if (e.target.closest('a')) return; s.classList.toggle('u-open'); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
