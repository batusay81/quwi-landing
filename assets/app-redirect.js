// Redirección de quwi.pe/app a Google Play pasando la fuente como UTM.
// ?s=whatsapp&c=reactivacion → utm_source=whatsapp, utm_campaign=reactivacion.
(function () {
  var limpio = function (v) { return /^[a-z0-9_]{1,30}$/.test(v || '') ? v : null; };
  var q = new URLSearchParams(location.search);
  var utm = 'utm_source=' + (limpio(q.get('s')) || 'quwi_app') + '&utm_medium=enlace_corto';
  var c = limpio(q.get('c'));
  if (c) utm += '&utm_campaign=' + c;
  var url = 'https://play.google.com/store/apps/details?id=pe.cuyperuano.quwi&referrer=' + encodeURIComponent(utm);
  document.addEventListener('DOMContentLoaded', function () {
    var a = document.getElementById('ir');
    if (a) a.href = url;
  });
  location.replace(url);
})();
