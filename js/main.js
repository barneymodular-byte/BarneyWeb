/* Barney · interacción de la web */
(function () {
  'use strict';

  /* ---------- Menú móvil ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');

  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.classList.toggle('open', open);
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
    });
  }

  /* ---------- Pestañas de la demo (accesibles con teclado) ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));

  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });

  /* ---------- Registro de novedades ---------- */
  var TIPOS = { nuevo: 'Nuevo', mejora: 'Mejora', parche: 'Parche', bug: 'Bug' };
  var log = document.getElementById('log');
  var data = (window.NOVEDADES || []).filter(function (n) { return TIPOS[n.tipo]; });
  var fechaFmt = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function formatFecha(iso) {
    var d = new Date(iso + 'T12:00:00');
    return isNaN(d) ? iso : fechaFmt.format(d);
  }

  if (log) {
    log.textContent = '';
    data.forEach(function (n) {
      var art = el('article', 'entry');
      art.dataset.type = n.tipo;

      var side = el('div', 'side');
      side.appendChild(el('span', 'ver', n.version));
      var time = el('time', null, formatFecha(n.fecha));
      time.dateTime = n.fecha;
      side.appendChild(time);

      var body = el('div');
      body.appendChild(el('span', 'tag ' + n.tipo, TIPOS[n.tipo]));
      body.appendChild(el('h3', null, n.titulo));
      var ul = el('ul');
      (n.cambios || []).forEach(function (c) { ul.appendChild(el('li', null, c)); });
      body.appendChild(ul);

      art.appendChild(side);
      art.appendChild(body);
      log.appendChild(art);
    });

    var empty = el('p', 'empty', 'Todavía no hay entradas de este tipo.');
    empty.hidden = data.length > 0;
    log.appendChild(empty);

    // Filtros con contador
    var filters = Array.prototype.slice.call(document.querySelectorAll('#filters button'));
    filters.forEach(function (b) {
      var f = b.dataset.f;
      var count = f === 'todo' ? data.length : data.filter(function (n) { return n.tipo === f; }).length;
      b.appendChild(el('sup', null, String(count)));

      b.addEventListener('click', function () {
        filters.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        var visibles = 0;
        log.querySelectorAll('.entry').forEach(function (e) {
          var show = f === 'todo' || e.dataset.type === f;
          e.hidden = !show;
          if (show) visibles++;
        });
        empty.hidden = visibles > 0;
      });
    });

    // "Última novedad": se rellena sola con la entrada más reciente
    var latest = document.getElementById('latest');
    if (latest && data[0]) latest.textContent = data[0].version + ' · ' + data[0].titulo + ' →';
  }

  /* ---------- Botón de descarga (página Descargar) ---------- */
  var dlBtn = document.getElementById('dl-btn');
  var dl = window.DESCARGA || {};
  if (dlBtn && dl.archivo) {
    dlBtn.href = dl.archivo;
    dlBtn.setAttribute('download', '');
    dlBtn.removeAttribute('aria-disabled');
    dlBtn.querySelector('span').textContent = 'Descargar' + (dl.version ? ' ' + dl.version : '');
    var meta = document.getElementById('dl-meta');
    if (meta) meta.textContent = ['Aplicación de escritorio', 'Windows 11', dl.version, dl.tamano].filter(Boolean).join(' · ');
    var note = document.getElementById('dl-note');
    if (note) note.textContent = 'Al terminar la descarga, abre ' + dl.archivo.split('/').pop() + ' y sigue los pasos de instalación de abajo.';
  }

  /* ---------- Año del pie ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Aparición suave al hacer scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (r) { io.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add('in'); });
  }
})();
