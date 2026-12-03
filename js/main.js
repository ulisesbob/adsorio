/* ============================================================
   Adsorio — JS del sitio, sin dependencias.
   Módulos: idioma · tema · nav · reveal · profundidad 3D · varios
   El catálogo de automatizaciones vive aparte, en js/catalogo.js.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 1. IDIOMA (ES por defecto, EN vía data-en) ----------
     El HTML se escribe en español. Cada elemento traducible lleva:
       data-en="texto en inglés"                -> reemplaza el texto
       data-en-html="<b>html</b> en inglés"     -> reemplaza el HTML interno
       data-en-attr-placeholder="..."           -> reemplaza ese atributo
     Al pasar a inglés guardamos el original en una propiedad interna,
     así volver a español es instantáneo y no se pierde nada.
  ------------------------------------------------------------------ */
  var LANG_KEY = 'adsorio-lang';

  function applyLang(lang) {
    var toEn = lang === 'en';

    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (el._es === undefined) el._es = el.textContent;
      el.textContent = toEn ? el.getAttribute('data-en') : el._es;
    });

    document.querySelectorAll('[data-en-html]').forEach(function (el) {
      if (el._esHtml === undefined) el._esHtml = el.innerHTML;
      el.innerHTML = toEn ? el.getAttribute('data-en-html') : el._esHtml;
    });

    document.querySelectorAll('*').forEach(function (el) {
      for (var i = 0; i < el.attributes.length; i++) {
        var name = el.attributes[i].name;
        if (name.indexOf('data-en-attr-') !== 0) continue;
        var attr = name.replace('data-en-attr-', '');
        var store = '_es_' + attr;
        if (el[store] === undefined) el[store] = el.getAttribute(attr) || '';
        el.setAttribute(attr, toEn ? el.getAttribute(name) : el[store]);
      }
    });

    document.documentElement.lang = toEn ? 'en' : 'es';
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    // El catálogo se dibuja desde js/catalogo.js: se entera del cambio por acá.
    document.dispatchEvent(new CustomEvent('adsorio:lang', { detail: lang }));
  }

  function initLang() {
    var fromUrl = new URLSearchParams(location.search).get('lang');
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    applyLang(fromUrl === 'en' || fromUrl === 'es' ? fromUrl : (saved || 'es'));

    document.querySelectorAll('.lang button').forEach(function (btn) {
      btn.addEventListener('click', function () { applyLang(btn.dataset.lang); });
    });
  }

  /* ---------- 1b. TEMA CLARO / OSCURO ----------
     Arranca en claro. El botón del header cambia y se recuerda en el navegador.
     El <head> ya aplicó el tema guardado, así que acá sólo enganchamos el botón.
  ------------------------------------------------------------------ */
  var THEME_KEY = 'adsorio-theme';

  function applyTheme(theme) {
    var dark = theme === 'dark';
    if (dark) document.documentElement.dataset.theme = 'dark';
    else document.documentElement.removeAttribute('data-theme');

    document.querySelectorAll('.theme-toggle').forEach(function (b) {
      b.setAttribute('aria-pressed', String(dark));
      var es = dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
      var en = dark ? 'Switch to light mode' : 'Switch to dark mode';
      b.setAttribute('aria-label', document.documentElement.lang === 'en' ? en : es);
      b.setAttribute('data-en-attr-aria-label', en);
      b._es_arialabel = es;
    });
    try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch (e) {}
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    // sin preferencia guardada respetamos lo que ya venga en el HTML (por defecto, claro)
    var current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    applyTheme(saved === 'dark' || saved === 'light' ? saved : current);
    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
      });
    });
  }

  /* ---------- 2. NAV MOBILE ---------- */
  function initNav() {
    var nav = document.querySelector('.nav');
    var burger = document.querySelector('.burger');
    if (!nav || !burger) return;
    var links = nav.querySelector('.nav-links');

    // El CTA del header no entra al lado del logo en un celular, así que
    // en vez de esconderlo y perderlo, se clona dentro del desplegable.
    // Es un clon y no un move: al volver a escritorio el original sigue
    // en su lugar sin que haya que rehacer el DOM.
    var cta = nav.querySelector('.nav-actions .btn');
    if (cta && links && !links.querySelector('.nav-cta')) {
      var li = document.createElement('li');
      li.className = 'nav-cta';
      var clon = cta.cloneNode(true);
      // initLang() ya corrió cuando llegamos acá. Si la página arrancó en
      // inglés, el original está traducido y el clon copia ese texto —
      // pero cloneNode NO copia _es, así que al volver a español applyLang
      // tomaba el inglés como si fuera el original y el CTA del menú mobile
      // quedaba pegado en inglés para siempre. Le pasamos el español real.
      if (cta._es !== undefined) clon._es = cta._es;
      li.appendChild(clon);
      links.appendChild(li);
    }

    function setOpen(open) {
      nav.dataset.open = String(open);
      burger.setAttribute('aria-expanded', String(open));
      // Con el menú abierto la página de atrás no se mueve: si no, el
      // dedo scrollea el fondo y el panel queda flotando sobre la nada.
      document.body.classList.toggle('nav-open', open);
    }

    burger.addEventListener('click', function () {
      setOpen(nav.dataset.open !== 'true');
    });
    nav.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    // Tocar fuera del panel o apretar Escape lo cierra.
    document.addEventListener('click', function (e) {
      if (nav.dataset.open !== 'true') return;
      if (!nav.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.dataset.open === 'true') { setOpen(false); burger.focus(); }
    });
    // Si se gira el teléfono o se pasa a escritorio, el menú no queda
    // abierto y con el scroll del body bloqueado.
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1000 && nav.dataset.open === 'true') setOpen(false);
    });
  }

  /* ---------- 3. REVEAL AL HACER SCROLL ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms';
      io.observe(el);
    });
  }

  /* ---------- 4b. PROFUNDIDAD 3D ----------
     La tarjeta se inclina siguiendo al cursor y un reflejo lo acompaña.
     Se apaga en pantallas táctiles y si el sistema pide menos movimiento.
  ------------------------------------------------------------------ */
  function initTilt() {
    var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    var calm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (!fine || calm) return;

    document.querySelectorAll('[data-tilt]').forEach(function (el) {
      var max = parseFloat(el.dataset.tilt) || 7;
      var frame = null;

      el.addEventListener('pointermove', function (e) {
        if (frame) return;
        frame = requestAnimationFrame(function () {
          frame = null;
          var r = el.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width;
          var py = (e.clientY - r.top) / r.height;
          el.style.setProperty('--rx', ((0.5 - py) * max).toFixed(2) + 'deg');
          el.style.setProperty('--ry', ((px - 0.5) * max).toFixed(2) + 'deg');
          el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
          el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
          el.classList.add('is-tilting');
        });
      });

      el.addEventListener('pointerleave', function () {
        el.classList.remove('is-tilting');
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- 8. VARIOS ---------- */
  function initMisc() {
    var y = document.querySelector('[data-year]');
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- ARRANQUE ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    initLang();
    initTheme();
    initNav();
    initReveal();
    initTilt();
    initMisc();
  });
})();
