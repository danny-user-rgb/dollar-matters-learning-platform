/* Language switch. English is the default. When Spanish is chosen in Settings, this loads the Spanish
   lessons and the Spanish interface layer before the rest of the site starts. */
(function () {
  var lang = 'en';
  try { lang = localStorage.getItem('dm_lang') === 'es' ? 'es' : 'en'; } catch (e) {}
  window.DM_LANG = lang;
  window.DM_SET_LANG = function (l) {
    try { localStorage.setItem('dm_lang', l === 'es' ? 'es' : 'en'); } catch (e) {}
    location.reload();
  };
  if (lang !== 'es') return;
  document.documentElement.lang = 'es';
  var q = '', me = document.currentScript;
  if (me && me.src.indexOf('?') > -1) q = me.src.slice(me.src.indexOf('?'));
  document.write('<script src="assets/lessons.es.js' + q + '"><\/script><script src="assets/ui.es.js' + q + '"><\/script>');
})();
