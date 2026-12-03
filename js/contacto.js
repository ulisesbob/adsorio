/* Adsorio — formulario de contacto: arma el mensaje y abre WhatsApp. */
(function () {
  'use strict';

  // Número de WhatsApp con código de país, sin "+" ni espacios.
  var WHATSAPP = '5493764125621';

  var T = {
    es: {
      hola: 'Hola Adsorio 👋 Quiero mi diagnóstico gratis.',
      nombre: 'Nombre', negocio: 'Negocio', usa: 'Herramientas que uso', tarea: 'Qué quiero automatizar',
      pedido: '¿Me pasan el link del asistente de voz?',
      ok: 'Listo: se abrió WhatsApp con tu mensaje. Solo falta tocar enviar.'
    },
    en: {
      hola: 'Hi Adsorio 👋 I want my free diagnosis.',
      nombre: 'Name', negocio: 'Business', usa: 'Tools I use', tarea: 'What I want to automate',
      pedido: 'Could you send me the voice assistant link?',
      ok: 'Done: WhatsApp is open with your message. Just hit send.'
    }
  };

  function t(k) { return T[document.documentElement.lang === 'en' ? 'en' : 'es'][k]; }

  // La versión anterior guardaba una selección del catálogo: ya no se usa.
  try { localStorage.removeItem('adsorio-seleccion'); } catch (e) {}

  var form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (k) { return (form.elements[k].value || '').trim(); };
    var status = form.querySelector('.form-status');
    form.elements.nombre.closest('.field').classList.toggle('is-error', !v('nombre'));
    form.elements.tarea.closest('.field').classList.toggle('is-error', !v('tarea'));
    if (!v('nombre')) { form.elements.nombre.focus(); return; }
    if (!v('tarea')) { form.elements.tarea.focus(); return; }

    var lineas = [t('hola'), '', '👤 *' + t('nombre') + ':* ' + v('nombre')];
    if (v('negocio')) lineas.push('🏷️ *' + t('negocio') + ':* ' + v('negocio'));
    if (v('herramientas')) lineas.push('🧰 *' + t('usa') + ':* ' + v('herramientas'));
    lineas.push('', '📝 *' + t('tarea') + '*', v('tarea'), '', t('pedido'));

    var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lineas.join('\n'));
    var w = window.open(url, '_blank');
    if (w) w.opener = null; else location.href = url;
    status.className = 'form-status ok';
    status.textContent = t('ok');
  });
})();
