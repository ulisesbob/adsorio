/* ============================================================
   Adsorio — catálogo de automatizaciones.
   Acá están los datos que más se editan: el número de WhatsApp,
   las automatizaciones (con precio y plazo) y los sistemas.
   Cada texto va en español (es) y en inglés (en).
   ============================================================ */
(function () {
  'use strict';

  /* ---------- CONFIGURACIÓN ---------- */
  // WhatsApp con código de país, sin "+" ni espacios.
  var WHATSAPP = '5493764125621';
  // Descuento de los sistemas contra comprar cada automatización suelta.
  var DESCUENTO_SISTEMAS = 0.15;

  /* ---------- ÁREAS ---------- */
  var AREAS = {
    anuncios: { es: 'Anuncios', en: 'Ads' },
    ventas: { es: 'Ventas y CRM', en: 'Sales & CRM' },
    ia: { es: 'Atención con IA', en: 'AI support' },
    ecom: { es: 'E-commerce', en: 'E-commerce' },
    admin: { es: 'Administración', en: 'Back office' }
  };

  /* ---------- CATÁLOGO ----------
     p = precio de implementación desde, en USD (pago único)
     d = plazo en días hábiles                                     */
  var ITEMS = [
    { id: 'meta-leads', a: 'anuncios', p: 120, d: 3, tools: ['Make', 'Zapier', 'n8n'],
      es: ['Leads de Meta Ads directo a tu CRM', 'Cada formulario de Facebook o Instagram llega en segundos a tu CRM o planilla y le avisa al vendedor por WhatsApp, con el anuncio y la campaña de origen.'],
      en: ['Meta Ads leads straight into your CRM', 'Every Facebook or Instagram lead form lands in your CRM or sheet within seconds and pings the sales rep on WhatsApp, with the source ad and campaign.'] },
    { id: 'ads-report', a: 'anuncios', p: 150, d: 4, tools: ['Make', 'n8n'],
      es: ['Reporte diario de anuncios', 'Gasto, resultados, costo por resultado y ROAS de Meta Ads y Google Ads en una planilla que se actualiza sola, con un resumen cada mañana.'],
      en: ['Daily ads report', 'Spend, results, cost per result and ROAS from Meta Ads and Google Ads in a sheet that updates itself, with a summary every morning.'] },
    { id: 'ads-alerts', a: 'anuncios', p: 120, d: 3, tools: ['Make', 'n8n'],
      es: ['Alertas de campañas', 'Te avisa cuando un anuncio gasta sin convertir, cuando el costo por resultado pasa tu límite o cuando Meta rechaza un anuncio.'],
      en: ['Campaign alerts', 'Get notified when an ad spends without converting, when cost per result goes over your limit or when Meta rejects an ad.'] },
    { id: 'audiences', a: 'anuncios', p: 140, d: 3, tools: ['Make', 'Zapier'],
      es: ['Audiencias que se actualizan solas', 'Tus clientes y leads se suben a públicos personalizados de Meta y Google para excluir a los que ya compraron o crear públicos similares.'],
      en: ['Self-updating audiences', 'Your customers and leads sync to Meta and Google custom audiences, so you can exclude buyers or build lookalikes.'] },
    { id: 'capi', a: 'anuncios', p: 180, d: 5, tools: ['Make', 'n8n'],
      es: ['Ventas cerradas de vuelta a Meta', 'Las ventas que cerrás por WhatsApp, teléfono o en el local se envían a la API de Conversiones para que las campañas optimicen por ventas reales.'],
      en: ['Closed sales sent back to Meta', 'Sales you close on WhatsApp, by phone or in store are sent to the Conversions API so campaigns optimise for real sales.'] },

    { id: 'followup', a: 'ventas', p: 110, d: 3, tools: ['Make', 'Zapier', 'n8n'],
      es: ['Seguimiento de leads sin respuesta', 'Si un lead no contestó en 24 horas le llega un recordatorio y el vendedor recibe un aviso. Nadie queda olvidado en el CRM.'],
      en: ['Follow-up for silent leads', 'If a lead hasn’t replied in 24 hours they get a reminder and the rep gets an alert. Nobody gets forgotten in the CRM.'] },
    { id: 'booking', a: 'ventas', p: 100, d: 2, tools: ['Zapier', 'Make'],
      es: ['Agenda de reuniones conectada', 'Cuando alguien reserva en Calendly o Cal.com se crea el contacto en el CRM, se manda la confirmación y un recordatorio por WhatsApp.'],
      en: ['Connected meeting booking', 'When someone books on Calendly or Cal.com, the contact is created in your CRM and gets a confirmation and a WhatsApp reminder.'] },
    { id: 'quotes', a: 'ventas', p: 160, d: 5, tools: ['Make', 'n8n'],
      es: ['Presupuestos en PDF automáticos', 'Al mover una oportunidad de etapa se genera el presupuesto en PDF con tus datos, se envía al cliente y queda registrado.'],
      en: ['Automatic PDF quotes', 'Moving a deal to the next stage generates a branded PDF quote, sends it to the client and logs it.'] },
    { id: 'crm-sync', a: 'ventas', p: 130, d: 4, tools: ['Zapier', 'Make'],
      es: ['CRM, planillas y email sincronizados', 'Los datos de cada cliente quedan iguales entre HubSpot, Pipedrive, Google Sheets y tu herramienta de email, sin copiar y pegar.'],
      en: ['CRM, sheets and email in sync', 'Customer data stays the same across HubSpot, Pipedrive, Google Sheets and your email tool, with no copy and paste.'] },

    { id: 'wa-bot', a: 'ia', p: 350, d: 7, tools: ['n8n', 'Make'],
      es: ['Asistente de WhatsApp con IA', 'Responde las preguntas frecuentes con tu información (precios, horarios, envíos, stock), toma los datos del cliente y deriva a una persona cuando hace falta.'],
      en: ['AI WhatsApp assistant', 'Answers common questions with your own information (prices, hours, shipping, stock), collects customer details and hands over to a person when needed.'] },
    { id: 'inbox', a: 'ia', p: 180, d: 4, tools: ['n8n', 'Make', 'Zapier'],
      es: ['Bandeja de entrada ordenada por IA', 'La IA lee cada email o mensaje que entra, lo etiqueta como venta, reclamo o soporte, redacta un borrador de respuesta y lo asigna a quien corresponde.'],
      en: ['AI-sorted inbox', 'AI reads every incoming email or message, tags it as sale, complaint or support, drafts a reply and assigns it to the right person.'] },
    { id: 'comments', a: 'ia', p: 160, d: 4, tools: ['Make', 'n8n'],
      es: ['Respuestas a comentarios de Instagram y Facebook', 'Contesta comentarios en publicaciones y anuncios, manda el link por mensaje directo cuando alguien pregunta el precio y oculta el spam.'],
      en: ['Instagram and Facebook comment replies', 'Replies to comments on posts and ads, DMs the link when someone asks for the price and hides spam.'] },
    { id: 'docs', a: 'ia', p: 200, d: 5, tools: ['n8n', 'Make'],
      es: ['Lectura automática de documentos', 'Facturas, comprobantes o formularios en PDF o foto: la IA extrae los datos y los carga en tu planilla o sistema. Vos solo revisás.'],
      en: ['Automatic document reading', 'Invoices, receipts or forms as PDF or photo: AI extracts the data and loads it into your sheet or system. You just review.'] },
    { id: 'calls', a: 'ia', p: 150, d: 4, tools: ['Zapier', 'Make', 'n8n'],
      es: ['Resumen de llamadas y reuniones', 'La grabación de cada reunión se transcribe y se resume, y los próximos pasos se cargan como tareas en tu CRM o en Notion.'],
      en: ['Call and meeting summaries', 'Each meeting recording is transcribed and summarised, and next steps are added as tasks in your CRM or Notion.'] },

    { id: 'orders', a: 'ecom', p: 100, d: 2, tools: ['Make', 'Zapier'],
      es: ['Pedidos a planilla y logística', 'Cada venta de Tiendanube, Shopify o WooCommerce se registra en una planilla y se avisa a quien prepara el envío, con dirección y productos.'],
      en: ['Orders to sheet and fulfilment', 'Every Tiendanube, Shopify or WooCommerce sale is logged in a sheet and whoever packs the order gets the address and items.'] },
    { id: 'carts', a: 'ecom', p: 140, d: 4, tools: ['Make', 'n8n'],
      es: ['Recupero de carritos abandonados', 'Si alguien deja el carrito, recibe un mensaje por WhatsApp o email en el momento justo con el link para terminar la compra.'],
      en: ['Abandoned cart recovery', 'When someone leaves their cart they get a WhatsApp or email message at the right time with a link to finish checkout.'] },
    { id: 'stock', a: 'ecom', p: 110, d: 3, tools: ['Make', 'Zapier'],
      es: ['Alertas de stock bajo', 'Cuando un producto baja del mínimo te avisa y, si querés, arma el pedido al proveedor con las cantidades sugeridas.'],
      en: ['Low stock alerts', 'When a product drops below the minimum you get an alert and, if you want, a draft purchase order for your supplier.'] },
    { id: 'reviews', a: 'ecom', p: 90, d: 2, tools: ['Zapier', 'Make'],
      es: ['Pedido de reseñas después de la entrega', 'Unos días después de la entrega le pide una reseña al cliente y te avisa si alguien deja una calificación baja para contactarlo antes.'],
      en: ['Post-delivery review requests', 'A few days after delivery it asks the customer for a review and alerts you to low ratings so you can reach out first.'] },

    { id: 'invoices', a: 'admin', p: 200, d: 5, tools: ['Make', 'n8n'],
      es: ['Facturación automática', 'Cada pago aprobado en Mercado Pago o Stripe genera la factura en tu sistema de facturación y se la envía al cliente por email.'],
      en: ['Automatic invoicing', 'Every approved Mercado Pago or Stripe payment creates the invoice in your billing system and emails it to the customer.'] },
    { id: 'collections', a: 'admin', p: 150, d: 4, tools: ['Make', 'Zapier'],
      es: ['Cobranzas y recordatorios de pago', 'Avisos antes y después del vencimiento por WhatsApp o email, y la planilla de cobros se marca sola cuando entra el pago.'],
      en: ['Collections and payment reminders', 'Reminders before and after the due date by WhatsApp or email, and your receivables sheet updates itself when payment lands.'] },
    { id: 'onboarding', a: 'admin', p: 120, d: 3, tools: ['Zapier', 'Make'],
      es: ['Alta de clientes nuevos', 'Cuando un cliente paga se crea su carpeta en Drive, recibe la bienvenida con los próximos pasos y se arman las tareas del equipo.'],
      en: ['New client onboarding', 'When a client pays, their Drive folder is created, they get a welcome with next steps and your team’s tasks are set up.'] },
    { id: 'dashboard', a: 'admin', p: 200, d: 5, tools: ['Make', 'n8n'],
      es: ['Tablero semanal del negocio', 'Ventas, leads, gasto en anuncios y cobros en un tablero de Google Sheets o Looker Studio que se actualiza solo, con un resumen cada lunes.'],
      en: ['Weekly business dashboard', 'Sales, leads, ad spend and collections in a Google Sheets or Looker Studio dashboard that updates itself, with a summary every Monday.'] }
  ];

  /* ---------- SISTEMAS ---------- */
  var SISTEMAS = [
    { items: ['meta-leads', 'followup', 'booking', 'capi'],
      es: ['Sistema de captación', 'Para negocios que pautan en Meta y pierden leads entre el formulario y la primera respuesta.'],
      en: ['Lead capture system', 'For businesses running Meta ads that lose leads between the form and the first reply.'] },
    { items: ['wa-bot', 'inbox', 'comments'],
      es: ['Sistema de atención con IA', 'Para equipos que contestan lo mismo todo el día por WhatsApp, Instagram y email.'],
      en: ['AI customer service system', 'For teams answering the same questions all day on WhatsApp, Instagram and email.'] },
    { items: ['orders', 'carts', 'stock', 'reviews'],
      es: ['Sistema e-commerce', 'Para tiendas online que todavía cargan pedidos y controlan el stock a mano.'],
      en: ['E-commerce system', 'For online stores still logging orders and tracking stock by hand.'] },
    { items: ['ads-report', 'ads-alerts', 'dashboard'],
      es: ['Sistema de control', 'Para dueños que quieren saber cada mañana cuánto se gastó, cuánto se vendió y qué anuncio no rinde.'],
      en: ['Control system', 'For owners who want to know every morning what was spent, what was sold and which ad isn’t working.'] }
  ];

  /* ---------- TEXTOS DE LA INTERFAZ ---------- */
  var T = {
    es: {
      todas: 'Todas', desde: 'desde', dias: 'días hábiles', agregar: 'Agregar', agregada: 'Agregada ✓',
      elegir: 'Elegir este sistema', elegido: 'Elegido ✓', pagoUnico: 'pago único',
      separado: 'por separado', una: 'automatización', varias: 'automatizaciones',
      vacio: 'Todavía no elegiste ninguna. Podés hacerlo desde el <a href="#catalogo">catálogo</a> o contarnos tu caso acá.',
      total: 'Total estimado', conDescuento: 'Con 15% de descuento por sistema:', errNombre: 'Escribí tu nombre para saber con quién hablamos.',
      errTarea: 'Contanos qué querés automatizar o elegí algo del catálogo.',
      ok: 'Listo: se abrió WhatsApp con tu mensaje. Solo falta tocar enviar.',
      hola: 'Hola Adsorio 👋 Quiero automatizar parte de mi negocio.', nombre: 'Nombre', negocio: 'Negocio',
      usa: 'Herramientas que uso', tarea: 'Qué quiero automatizar', eligio: 'Me interesan estas automatizaciones'
    },
    en: {
      todas: 'All', desde: 'from', dias: 'business days', agregar: 'Add', agregada: 'Added ✓',
      elegir: 'Choose this system', elegido: 'Chosen ✓', pagoUnico: 'one-time payment',
      separado: 'separately', una: 'automation', varias: 'automations',
      vacio: 'You haven’t picked any yet. Choose from the <a href="#catalogo">catalogue</a> or tell us about your case here.',
      total: 'Estimated total', conDescuento: '15% system discount applied:', errNombre: 'Tell us your name so we know who we’re talking to.',
      errTarea: 'Tell us what you want to automate or pick something from the catalogue.',
      ok: 'Done: WhatsApp is open with your message. Just hit send.',
      hola: 'Hi Adsorio 👋 I want to automate part of my business.', nombre: 'Name', negocio: 'Business',
      usa: 'Tools I use', tarea: 'What I want to automate', eligio: 'I’m interested in these automations'
    }
  };

  /* ---------- ESTADO ---------- */
  var byId = {};
  ITEMS.forEach(function (i) { byId[i.id] = i; });
  var KEY = 'adsorio-seleccion';
  var sel = [];
  try { sel = (JSON.parse(localStorage.getItem(KEY)) || []).filter(function (id) { return byId[id]; }); } catch (e) {}
  var area = 'todas';
  var query = '';

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'es'; }
  function t(k) { return T[lang()][k]; }
  function usd(n) { return 'US$' + n.toLocaleString(lang() === 'en' ? 'en-US' : 'es-AR'); }
  function suma(ids) { return ids.reduce(function (a, id) { return a + (byId[id] ? byId[id].p : 0); }, 0); }
  function precioSistema(ids) { return Math.round(suma(ids) * (1 - DESCUENTO_SISTEMAS) / 10) * 10; }
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function has(id) { return sel.indexOf(id) !== -1; }
  // Sistemas elegidos completos (sus automatizaciones no se repiten entre sistemas).
  function sistemasCompletos() { return SISTEMAS.filter(function (s) { return s.items.every(has); }); }
  // Total de la selección: si hay un sistema completo, va con su descuento.
  function total() {
    return sistemasCompletos().reduce(function (a, s) { return a - (suma(s.items) - precioSistema(s.items)); }, suma(sel));
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(sel)); } catch (e) {} }
  function $(s) { return document.querySelector(s); }

  /* ---------- DIBUJO ---------- */
  function renderFilters() {
    var box = $('#filters');
    if (!box) return;
    var keys = ['todas'].concat(Object.keys(AREAS));
    box.innerHTML = keys.map(function (k) {
      var n = ITEMS.filter(function (i) { return k === 'todas' || i.a === k; }).length;
      var name = k === 'todas' ? t('todas') : AREAS[k][lang()];
      return '<button class="filter" type="button" data-area="' + k + '" aria-pressed="' + (k === area) + '">' + name + '<small>' + n + '</small></button>';
    }).join('');
  }

  function renderCatalog() {
    var grid = $('#catalog');
    if (!grid) return;
    var L = lang();
    var list = ITEMS.filter(function (i) {
      if (area !== 'todas' && i.a !== area) return false;
      if (!query) return true;
      return norm(i.es.join(' ') + ' ' + i.en.join(' ') + ' ' + i.tools.join(' ') + ' ' + AREAS[i.a].es + ' ' + AREAS[i.a].en).indexOf(query) !== -1;
    });
    grid.innerHTML = list.map(function (i) {
      var on = has(i.id);
      return '<article class="card auto-card' + (on ? ' is-on' : '') + '">' +
        '<span class="tag">' + AREAS[i.a][L] + '</span>' +
        '<h3>' + i[L][0] + '</h3>' +
        '<p>' + i[L][1] + '</p>' +
        '<div class="auto-tools">' + i.tools.map(function (x) { return '<span class="pill">' + x + '</span>'; }).join('') + '</div>' +
        '<div class="auto-foot"><div class="auto-cost"><span>' + t('desde') + '</span><b>' + usd(i.p) + '</b><span>' + i.d + ' ' + t('dias') + '</span></div>' +
        '<button class="btn btn--sm ' + (on ? 'btn--primary' : 'btn--ghost') + '" type="button" data-add="' + i.id + '" aria-pressed="' + on + '">' + (on ? t('agregada') : t('agregar')) + '</button></div>' +
        '</article>';
    }).join('');
    $('#catalog-empty').hidden = list.length > 0;
  }

  function renderSystems() {
    var box = $('#systems');
    if (!box) return;
    var L = lang();
    box.innerHTML = SISTEMAS.map(function (s, n) {
      var all = s.items.every(has);
      return '<article class="plan' + (all ? ' is-on' : '') + '">' +
        '<h3>' + s[L][0] + '</h3>' +
        '<div class="price"><span class="from">' + t('pagoUnico') + '</span><b>' + usd(precioSistema(s.items)) + '</b><span><s>' + usd(suma(s.items)) + '</s> ' + t('separado') + '</span></div>' +
        '<p class="desc">' + s[L][1] + '</p>' +
        '<ul>' + s.items.map(function (id) { return '<li>' + byId[id][L][0] + '</li>'; }).join('') + '</ul>' +
        '<button class="btn btn--block ' + (all ? 'btn--primary' : 'btn--ghost') + '" type="button" data-sys="' + n + '" aria-pressed="' + all + '">' + (all ? t('elegido') : t('elegir')) + '</button>' +
        '</article>';
    }).join('');
  }

  function renderSelection() {
    var L = lang();
    var n = sel.length;
    var cart = $('#cart');
    if (cart) {
      cart.hidden = n === 0;
      document.body.classList.toggle('has-cart', n > 0);
      $('#cart-n').textContent = n;
      $('#cart-label').textContent = n === 1 ? t('una') : t('varias');
      $('#cart-from').textContent = t('desde');
      $('#cart-sum').textContent = usd(total());
    }
    var box = $('#picked');
    if (box) {
      box.innerHTML = n
        ? '<ul class="picked">' + sel.map(function (id) { return '<li><span>' + byId[id][L][0] + '</span><b>' + t('desde') + ' ' + usd(byId[id].p) + '</b></li>'; }).join('') + '</ul>' +
          (sistemasCompletos().length ? '<p class="picked-empty" style="margin-top:.6rem">' + t('conDescuento') + ' ' + sistemasCompletos().map(function (s) { return s[L][0]; }).join(', ') + '</p>' : '') +
          '<div class="picked-total"><span>' + t('total') + '</span><span>' + t('desde') + ' ' + usd(total()) + '</span></div>'
        : '<p class="picked-empty">' + t('vacio') + '</p>';
    }
  }

  function renderAll() { renderFilters(); renderCatalog(); renderSystems(); renderSelection(); }

  /* ---------- EVENTOS ---------- */
  document.addEventListener('click', function (e) {
    var f = e.target.closest('[data-area]');
    if (f && f.closest('#filters')) { area = f.dataset.area; renderFilters(); renderCatalog(); return; }

    // Las tarjetas de "qué automatizamos" filtran el catálogo antes de bajar.
    var go = e.target.closest('[data-goto]');
    if (go) { area = go.dataset.goto; renderFilters(); renderCatalog(); return; }

    var add = e.target.closest('[data-add]');
    var sys = e.target.closest('[data-sys]');
    if (add) {
      var id = add.dataset.add;
      sel = has(id) ? sel.filter(function (x) { return x !== id; }) : sel.concat(id);
    } else if (sys) {
      var items = SISTEMAS[+sys.dataset.sys].items;
      var all = items.every(has);
      sel = all ? sel.filter(function (x) { return items.indexOf(x) === -1; })
                : sel.concat(items.filter(function (x) { return !has(x); }));
    } else if (e.target.closest('#cart-clear')) {
      sel = [];
    } else return;
    save();
    renderCatalog(); renderSystems(); renderSelection();
  });

  var q = $('#q');
  if (q) q.addEventListener('input', function () { query = norm(q.value.trim()); renderCatalog(); });

  document.addEventListener('adsorio:lang', renderAll);

  /* ---------- FORMULARIO A WHATSAPP ---------- */
  var form = $('#contact-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (k) { return (form.elements[k].value || '').trim(); };
    var status = form.querySelector('.form-status');
    var fName = form.elements.nombre.closest('.field');
    var fTask = form.elements.tarea.closest('.field');
    fName.classList.toggle('is-error', !v('nombre'));
    fTask.classList.toggle('is-error', !v('tarea') && sel.length === 0);
    if (!v('nombre')) { form.elements.nombre.focus(); return; }
    if (!v('tarea') && sel.length === 0) { form.elements.tarea.focus(); return; }

    var L = lang();
    var lineas = [t('hola'), '', '👤 *' + t('nombre') + ':* ' + v('nombre')];
    if (v('negocio')) lineas.push('🏷️ *' + t('negocio') + ':* ' + v('negocio'));
    if (v('herramientas')) lineas.push('🧰 *' + t('usa') + ':* ' + v('herramientas'));
    if (v('tarea')) lineas.push('', '📝 *' + t('tarea') + '*', v('tarea'));
    if (sel.length) {
      lineas.push('', '⚙️ *' + t('eligio') + '*');
      var enSistema = [];
      sistemasCompletos().forEach(function (s) {
        lineas.push('• *' + s[L][0] + '* (' + usd(precioSistema(s.items)) + '): ' + s.items.map(function (id) { return byId[id][L][0]; }).join(', '));
        enSistema = enSistema.concat(s.items);
      });
      sel.filter(function (id) { return enSistema.indexOf(id) === -1; }).forEach(function (id) {
        lineas.push('• ' + byId[id][L][0] + ' (' + t('desde') + ' ' + usd(byId[id].p) + ')');
      });
      lineas.push('*' + t('total') + ':* ' + t('desde') + ' ' + usd(total()));
    }
    var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lineas.join('\n'));
    var w = window.open(url, '_blank');
    if (w) w.opener = null; else location.href = url;
    status.className = 'form-status ok';
    status.textContent = t('ok');
  });

  renderAll();
})();
