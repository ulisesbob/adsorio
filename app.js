{
  // ===== Configuración =====
  // Número de WhatsApp con código de país, sin "+" ni espacios. Ej.: '5493511234567'
  const WHATSAPP = '';
  // Descuento de los sistemas armados respecto de comprar cada automatización por separado
  const SYSTEM_DISCOUNT = 0.15;

  // Áreas del catálogo (cada una es una "línea" con su color)
  const LINES = {
    anuncios: { n: 'Anuncios', c: 'var(--red)' },
    ventas: { n: 'Ventas y CRM', c: 'var(--blue)' },
    ia: { n: 'Atención con IA', c: 'var(--green)' },
    ecom: { n: 'E-commerce', c: 'var(--amber)' },
    admin: { n: 'Administración', c: 'var(--ink)' }
  };

  // Catálogo: precio de implementación desde (USD) y plazo en días hábiles
  const ITEMS = [
    { id: 'meta-leads', l: 'anuncios', t: 'Leads de Meta Ads directo a tu CRM', d: 'Cada formulario de Facebook o Instagram llega en segundos a tu CRM o planilla y le avisa al vendedor por WhatsApp, con el anuncio y la campaña de origen.', tools: ['Make', 'Zapier', 'n8n'], p: 120, days: 3 },
    { id: 'ads-report', l: 'anuncios', t: 'Reporte diario de anuncios', d: 'Gasto, resultados, costo por resultado y ROAS de Meta Ads y Google Ads en una planilla que se actualiza sola, con un resumen cada mañana.', tools: ['Make', 'n8n'], p: 150, days: 4 },
    { id: 'ads-alerts', l: 'anuncios', t: 'Alertas de campañas', d: 'Te avisa cuando un anuncio gasta sin convertir, cuando el costo por resultado pasa tu límite o cuando Meta rechaza un anuncio.', tools: ['Make', 'n8n'], p: 120, days: 3 },
    { id: 'audiences', l: 'anuncios', t: 'Audiencias que se actualizan solas', d: 'Tus clientes y leads se suben a públicos personalizados de Meta y Google para excluir a los que ya compraron o crear públicos similares.', tools: ['Make', 'Zapier'], p: 140, days: 3 },
    { id: 'capi', l: 'anuncios', t: 'Ventas cerradas de vuelta a Meta', d: 'Las ventas que cerrás por WhatsApp, teléfono o en el local se envían a la API de Conversiones para que las campañas optimicen por ventas reales.', tools: ['Make', 'n8n'], p: 180, days: 5 },

    { id: 'followup', l: 'ventas', t: 'Seguimiento de leads sin respuesta', d: 'Si un lead no contestó en 24 horas le llega un recordatorio y el vendedor recibe un aviso. Nadie queda olvidado en el CRM.', tools: ['Make', 'Zapier', 'n8n'], p: 110, days: 3 },
    { id: 'booking', l: 'ventas', t: 'Agenda de reuniones conectada', d: 'Cuando alguien reserva en Calendly o Cal.com se crea el contacto en el CRM, se manda la confirmación y un recordatorio por WhatsApp.', tools: ['Zapier', 'Make'], p: 100, days: 2 },
    { id: 'quotes', l: 'ventas', t: 'Presupuestos en PDF automáticos', d: 'Al mover una oportunidad de etapa se genera el presupuesto en PDF con tus datos, se envía al cliente y queda registrado.', tools: ['Make', 'n8n'], p: 160, days: 5 },
    { id: 'crm-sync', l: 'ventas', t: 'CRM, planillas y email sincronizados', d: 'Los datos de cada cliente quedan iguales entre HubSpot, Pipedrive, Google Sheets y tu herramienta de email, sin copiar y pegar.', tools: ['Zapier', 'Make'], p: 130, days: 4 },

    { id: 'wa-bot', l: 'ia', t: 'Asistente de WhatsApp con IA', d: 'Responde las preguntas frecuentes con tu información (precios, horarios, envíos, stock), toma los datos del cliente y deriva a una persona cuando hace falta.', tools: ['n8n', 'Make'], p: 350, days: 7 },
    { id: 'inbox', l: 'ia', t: 'Bandeja de entrada ordenada por IA', d: 'La IA lee cada email o mensaje que entra, lo etiqueta como venta, reclamo o soporte, redacta un borrador de respuesta y lo asigna a quien corresponde.', tools: ['n8n', 'Make', 'Zapier'], p: 180, days: 4 },
    { id: 'comments', l: 'ia', t: 'Respuestas a comentarios de Instagram y Facebook', d: 'Contesta comentarios en publicaciones y anuncios, manda el link por mensaje directo cuando alguien pregunta el precio y oculta el spam.', tools: ['Make', 'n8n'], p: 160, days: 4 },
    { id: 'docs', l: 'ia', t: 'Lectura automática de documentos', d: 'Facturas, comprobantes o formularios en PDF o foto: la IA extrae los datos y los carga en tu planilla o sistema. Vos solo revisás.', tools: ['n8n', 'Make'], p: 200, days: 5 },
    { id: 'calls', l: 'ia', t: 'Resumen de llamadas y reuniones', d: 'La grabación de cada reunión se transcribe y se resume, y los próximos pasos se cargan como tareas en tu CRM o en Notion.', tools: ['Zapier', 'Make', 'n8n'], p: 150, days: 4 },

    { id: 'orders', l: 'ecom', t: 'Pedidos a planilla y logística', d: 'Cada venta de Tiendanube, Shopify o WooCommerce se registra en una planilla y se avisa a quien prepara el envío, con dirección y productos.', tools: ['Make', 'Zapier'], p: 100, days: 2 },
    { id: 'carts', l: 'ecom', t: 'Recupero de carritos abandonados', d: 'Si alguien deja el carrito, recibe un mensaje por WhatsApp o email en el momento justo con el link para terminar la compra.', tools: ['Make', 'n8n'], p: 140, days: 4 },
    { id: 'stock', l: 'ecom', t: 'Alertas de stock bajo', d: 'Cuando un producto baja del mínimo te avisa y, si querés, arma el pedido al proveedor con las cantidades sugeridas.', tools: ['Make', 'Zapier'], p: 110, days: 3 },
    { id: 'reviews', l: 'ecom', t: 'Pedido de reseñas después de la entrega', d: 'Unos días después de la entrega le pide una reseña al cliente y te avisa si alguien deja una calificación baja para contactarlo antes.', tools: ['Zapier', 'Make'], p: 90, days: 2 },

    { id: 'invoices', l: 'admin', t: 'Facturación automática', d: 'Cada pago aprobado en Mercado Pago o Stripe genera la factura en tu sistema de facturación y se la envía al cliente por email.', tools: ['Make', 'n8n'], p: 200, days: 5 },
    { id: 'collections', l: 'admin', t: 'Cobranzas y recordatorios de pago', d: 'Avisos antes y después del vencimiento por WhatsApp o email, y la planilla de cobros se marca sola cuando entra el pago.', tools: ['Make', 'Zapier'], p: 150, days: 4 },
    { id: 'onboarding', l: 'admin', t: 'Alta de clientes nuevos', d: 'Cuando un cliente paga se crea su carpeta en Drive, recibe la bienvenida con los próximos pasos y se arman las tareas del equipo.', tools: ['Zapier', 'Make'], p: 120, days: 3 },
    { id: 'dashboard', l: 'admin', t: 'Tablero semanal del negocio', d: 'Ventas, leads, gasto en anuncios y cobros en un tablero de Google Sheets o Looker Studio que se actualiza solo, con un resumen cada lunes.', tools: ['Make', 'n8n'], p: 200, days: 5 }
  ];

  const SYSTEMS = [
    { t: 'Sistema de captación', d: 'Para negocios que pautan en Meta y pierden leads entre el formulario y la primera respuesta.', items: ['meta-leads', 'followup', 'booking', 'capi'] },
    { t: 'Sistema de atención con IA', d: 'Para equipos que contestan lo mismo todo el día por WhatsApp, Instagram y email.', items: ['wa-bot', 'inbox', 'comments'] },
    { t: 'Sistema e-commerce', d: 'Para tiendas online que todavía cargan pedidos y controlan el stock a mano.', items: ['orders', 'carts', 'stock', 'reviews'] },
    { t: 'Sistema de control', d: 'Para dueños que quieren saber cada mañana cuánto se gastó, cuánto se vendió y qué anuncio no rinde.', items: ['ads-report', 'ads-alerts', 'dashboard'] }
  ];

  // ===== Utilidades =====
  const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
  const $ = s => document.querySelector(s);
  const usd = n => 'US$' + n.toLocaleString('es-AR');
  const sum = ids => ids.reduce((a, id) => a + (byId[id] ? byId[id].p : 0), 0);
  const sysPrice = ids => Math.round(sum(ids) * (1 - SYSTEM_DISCOUNT) / 10) * 10;
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  const KEY = 'adsorio-seleccion';
  let sel = new Set();
  try { sel = new Set((JSON.parse(localStorage.getItem(KEY)) || []).filter(id => byId[id])); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...sel])); } catch (e) {} };

  let line = 'todas';
  let query = '';

  // ===== Filtros =====
  const filters = $('#filters');
  const count = l => ITEMS.filter(i => l === 'todas' || i.l === l).length;
  filters.innerHTML = [['todas', { n: 'Todas', c: 'transparent' }], ...Object.entries(LINES)].map(([k, v]) =>
    `<button class="chip" type="button" data-line="${k}" aria-pressed="${k === line}">${k === 'todas' ? '' : `<i style="--c:${v.c}"></i>`}${v.n} <small>${count(k)}</small></button>`
  ).join('');
  filters.addEventListener('click', e => {
    const b = e.target.closest('[data-line]');
    if (!b) return;
    line = b.dataset.line;
    filters.querySelectorAll('[data-line]').forEach(x => x.setAttribute('aria-pressed', x === b));
    renderCatalog();
  });
  $('#q').addEventListener('input', e => { query = norm(e.target.value.trim()); renderCatalog(); });

  // ===== Catálogo =====
  const addBtn = id => `<button class="add" type="button" data-id="${id}" aria-pressed="${sel.has(id)}">${sel.has(id) ? 'Agregada ✓' : 'Agregar'}</button>`;

  function renderCatalog() {
    const list = ITEMS.filter(i =>
      (line === 'todas' || i.l === line) &&
      (!query || norm(i.t + ' ' + i.d + ' ' + i.tools.join(' ') + ' ' + LINES[i.l].n).includes(query))
    );
    $('#catalog').innerHTML = list.map(i => `
      <article class="card${sel.has(i.id) ? ' on' : ''}">
        <span class="badge"><i style="--c:${LINES[i.l].c}"></i>${LINES[i.l].n}</span>
        <h3>${i.t}</h3>
        <p>${i.d}</p>
        <ul class="tags" aria-label="Herramientas">${i.tools.map(t => `<li>${t}</li>`).join('')}</ul>
        <div class="card-foot">
          <div class="cost"><b>desde ${usd(i.p)}</b><span>${i.days} días hábiles</span></div>
          ${addBtn(i.id)}
        </div>
      </article>`).join('');
    $('#empty').hidden = list.length > 0;
  }

  // ===== Sistemas =====
  function renderSystems() {
    $('#systems').innerHTML = SYSTEMS.map((s, n) => {
      const all = s.items.every(id => sel.has(id));
      return `
      <article class="sys">
        <h3>${s.t}</h3>
        <p>${s.d}</p>
        <ul>${s.items.map(id => `<li><i style="--c:${LINES[byId[id].l].c}"></i>${byId[id].t}</li>`).join('')}</ul>
        <div class="cost"><b>${usd(sysPrice(s.items))}</b><span><s>${usd(sum(s.items))}</s> por separado</span></div>
        <button class="add" type="button" data-sys="${n}" aria-pressed="${all}">${all ? 'Elegido ✓' : 'Elegir este sistema'}</button>
      </article>`;
    }).join('');
  }

  // ===== Selección =====
  function renderSelection() {
    const ids = [...sel];
    const n = ids.length;
    $('#cart').hidden = n === 0;
    $('#cart-n').textContent = n;
    $('#cart-label').textContent = n === 1 ? 'automatización' : 'automatizaciones';
    $('#cart-sum').textContent = usd(sum(ids));
    $('#picked').innerHTML = n ? `
      <h3>Tu selección</h3>
      <ul>${ids.map(id => `<li><span>${byId[id].t}</span><b>desde ${usd(byId[id].p)}</b></li>`).join('')}</ul>` : '';
  }

  function renderAll() { renderCatalog(); renderSystems(); renderSelection(); }

  document.addEventListener('click', e => {
    const b = e.target.closest('.add');
    if (!b) return;
    if (b.dataset.id) {
      const id = b.dataset.id;
      sel.has(id) ? sel.delete(id) : sel.add(id);
    } else if (b.dataset.sys) {
      const items = SYSTEMS[+b.dataset.sys].items;
      const all = items.every(id => sel.has(id));
      items.forEach(id => all ? sel.delete(id) : sel.add(id));
    }
    save();
    renderAll();
  });

  $('#cart-clear').addEventListener('click', () => { sel.clear(); save(); renderAll(); });

  // ===== Formulario a WhatsApp =====
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target;
    const v = k => f.elements[k].value.trim();
    const msg = $('#form-msg');
    if (!v('name')) {
      msg.textContent = 'Escribí tu nombre para que sepamos con quién hablamos.';
      msg.className = 'form-msg err';
      f.elements.name.focus();
      return;
    }
    if (!v('task') && sel.size === 0) {
      msg.textContent = 'Contanos qué querés automatizar o elegí algo del catálogo.';
      msg.className = 'form-msg err';
      f.elements.task.focus();
      return;
    }
    const lines = [`Hola Adsorio, soy ${v('name')}.`];
    if (v('biz')) lines.push(`Negocio: ${v('biz')}`);
    if (v('tools')) lines.push(`Uso: ${v('tools')}`);
    if (v('task')) lines.push(`Quiero automatizar: ${v('task')}`);
    if (sel.size) {
      lines.push('', 'Me interesan estas automatizaciones:');
      [...sel].forEach(id => lines.push(`- ${byId[id].t} (desde ${usd(byId[id].p)})`));
      lines.push(`Total estimado: desde ${usd(sum([...sel]))}`);
    }
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
    const w = window.open(url, '_blank');
    if (w) w.opener = null; else location.href = url;
    msg.textContent = 'Listo: se abrió WhatsApp con tu mensaje. Solo falta tocar enviar.';
    msg.className = 'form-msg';
  });

  renderAll();
}
