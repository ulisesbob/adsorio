/* Adsorio — formulario de contacto: arma el mensaje y abre WhatsApp.
   No guarda nada ni lo manda a ningún servidor: el texto sale del
   navegador directo a WhatsApp, y la persona decide si lo envía. */
(function () {
  'use strict';

  // Número de WhatsApp con código de país, sin "+" ni espacios.
  var WHATSAPP = '5493764125621';

  var T = {
    es: {
      hola: 'Hola Adsorio 👋 Quiero entrevistas con IA para mis postulantes.',
      nombre: 'Nombre', empresa: 'Empresa', puesto: 'Puesto', detalle: 'La búsqueda',
      pedido: '¿Me pasan una cotización?',
      ok: 'Listo: se abrió WhatsApp con tu mensaje. Solo falta tocar enviar.'
    },
    en: {
      hola: 'Hi Adsorio 👋 I want AI interviews for my applicants.',
      nombre: 'Name', empresa: 'Company', puesto: 'Role', detalle: 'The opening',
      pedido: 'Could you send me a quote?',
      ok: 'Done: WhatsApp is open with your message. Just hit send.'
    }
  };

  function t(k) { return T[document.documentElement.lang === 'en' ? 'en' : 'es'][k]; }

  var form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (k) { return (form.elements[k].value || '').trim(); };
    var status = form.querySelector('.form-status');
    form.elements.nombre.closest('.field').classList.toggle('is-error', !v('nombre'));
    form.elements.detalle.closest('.field').classList.toggle('is-error', !v('detalle'));
    if (!v('nombre')) { form.elements.nombre.focus(); return; }
    if (!v('detalle')) { form.elements.detalle.focus(); return; }

    var lineas = [t('hola'), '', '👤 *' + t('nombre') + ':* ' + v('nombre')];
    if (v('empresa')) lineas.push('🏢 *' + t('empresa') + ':* ' + v('empresa'));
    if (v('puesto')) lineas.push('💼 *' + t('puesto') + ':* ' + v('puesto'));
    lineas.push('', '📝 *' + t('detalle') + '*', v('detalle'), '', t('pedido'));

    var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lineas.join('\n'));
    var w = window.open(url, '_blank');
    if (w) w.opener = null; else location.href = url;
    status.className = 'form-status ok';
    status.textContent = t('ok');
  });

  // Al corregir un campo marcado en rojo, se saca la marca.
  form.addEventListener('input', function (e) {
    var f = e.target.closest('.field');
    if (f && e.target.value.trim()) f.classList.remove('is-error');
  });
})();
