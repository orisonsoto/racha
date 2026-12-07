(function (root) {
  'use strict';
  var TEMAS = ['oscuro', 'claro', 'aurora'];
  var CLAVE = 'racha.tema';

  function temaValido(t) { return TEMAS.indexOf(t) !== -1; }

  function leerTema(storage) {
    try {
      var t = storage.getItem(CLAVE);
      return temaValido(t) ? t : 'oscuro';
    } catch (e) { return 'oscuro'; }
  }

  function guardarTema(storage, t) {
    if (!temaValido(t)) return false;
    try { storage.setItem(CLAVE, t); return true; } catch (e) { return false; }
  }

  function aplicarTema(doc, t) { doc.documentElement.dataset.tema = t; }

  var api = { TEMAS: TEMAS, CLAVE: CLAVE, temaValido: temaValido, leerTema: leerTema, guardarTema: guardarTema, aplicarTema: aplicarTema };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.Temas = api;
    var almacen = null;
    try { almacen = root.localStorage; } catch (e) { almacen = null; }
    var inicial = leerTema(almacen);
    aplicarTema(root.document, inicial);
    root.document.addEventListener('DOMContentLoaded', function () {
      var sel = root.document.getElementById('tema');
      if (!sel) return;
      sel.value = inicial;
      sel.addEventListener('change', function () {
        if (!temaValido(sel.value)) return;
        aplicarTema(root.document, sel.value);
        guardarTema(almacen, sel.value);
      });
    });
  }
}(typeof window !== 'undefined' ? window : this));
