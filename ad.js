(function () {
  var URL = 'https://polymarket.com?via=sreehari-s';
  var KEY = 'sh_ad_last';
  var HOURS = 24; // show again only after this many hours

  try {
    var last = +localStorage.getItem(KEY) || 0;
    if (Date.now() - last < HOURS * 3600 * 1000) return;
  } catch (e) {}

  document.addEventListener('click', function () {
    try { localStorage.setItem(KEY, Date.now()); } catch (e) {}
    window.open(URL, '_blank', 'noopener');
  }, { capture: true, once: true });
})();
