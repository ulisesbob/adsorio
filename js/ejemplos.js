/* ============================================================
   Adsorio — ejemplos interactivos.
   Todo es una simulación en el navegador: no se llama a ningún
   servicio, no hay IA ni se gastan operaciones de Make o n8n.
   Los textos están en T (es/en); al cambiar de idioma cada ejemplo
   vuelve a empezar.
   ============================================================ */
(function () {
  'use strict';

  var T = {
    es: {
      restart: '↺ Reiniciar',
      hint: 'Tocá una opción',
      // WhatsApp que responde solo
      store: 'Tu tienda', online: 'en línea',
      hello: '¡Hola! 👋 ¿En qué te puedo ayudar?',
      asks: [
        ['¿Tienen talle M?', '¡Sí! Quedan 3 en negro y 2 en blanco. ¿Te reservo una?'],
        ['¿Cuánto tarda el envío?', 'Llega en 2 a 5 días hábiles. Apenas sale te mando el seguimiento 📦'],
        ['¿Puedo pagar en cuotas?', 'Sí, hasta 3 cuotas sin interés con tarjeta 💳'],
        ['Quiero hablar con alguien', 'Listo, ya le avisé a Sofi del equipo. Te escribe en unos minutos 🙌']
      ],
      // Venta
      product: 'Remera básica', stock: 'Stock', buy: 'Comprar', soldOut: 'Sin stock',
      cols: ['Pedido', 'Cliente', 'Total', 'Estado'],
      paid: 'Pagado', shipped: 'Enviado',
      names: ['Lucía', 'Martín', 'Sofía', 'Diego', 'Camila', 'Tomás'],
      ship: '📦 Aviso a envíos: preparar el pedido #{n}',
      mail: '✉️ Mail de confirmación a {name}',
      low: '⚠️ Quedan {s}: pedido al proveedor armado',
      out: '⏸️ Sin stock: la publicación se pausó sola',
      // Turnos
      biz: 'Tu consultorio', tomorrow: 'Mañana',
      remind: 'Hola Juan 👋 Te recuerdo tu turno de mañana a las 10:00. ¿Lo confirmás?',
      confirm: 'Confirmo', change: 'Cambiar horario',
      confirmed: '¡Listo! Te esperamos mañana a las 10:00 ✨',
      offer: 'Tengo libre a las 11:00 o a las 12:00. ¿Cuál preferís?',
      moved: '¡Hecho! Quedaste a las {t} ✨',
      free: 'Libre', pending: 'Sin confirmar', ok: 'Confirmado ✓',
      // Cobranza
      invoice: 'Factura 0042', client: 'Estudio Pérez',
      due: 'Vence hoy', late: 'Vencida hace 3 días', paidBadge: 'Pagada ✓',
      steps: ['Recordatorio amable por WhatsApp', 'Segundo aviso por mail', 'Pago recibido en Mercado Pago', 'Factura enviada y planilla al día'],
      notNeeded: 'no hizo falta',
      days: '📅 Pasan 3 días', pays: '💳 El cliente paga'
    },
    en: {
      restart: '↺ Start over',
      hint: 'Tap an option',
      store: 'Your store', online: 'online',
      hello: 'Hi! 👋 How can I help you?',
      asks: [
        ['Do you have size M?', 'Yes! 3 left in black and 2 in white. Shall I hold one for you?'],
        ['How long is shipping?', '2 to 5 business days. I’ll send you the tracking as soon as it ships 📦'],
        ['Can I pay in installments?', 'Yes, up to 3 interest-free installments by card 💳'],
        ['I want to talk to someone', 'Done, I’ve told Sofi from the team. She’ll message you in a few minutes 🙌']
      ],
      product: 'Basic tee', stock: 'Stock', buy: 'Buy', soldOut: 'Sold out',
      cols: ['Order', 'Customer', 'Total', 'Status'],
      paid: 'Paid', shipped: 'Shipped',
      names: ['Lucy', 'Martin', 'Sophie', 'Diego', 'Camila', 'Tom'],
      ship: '📦 Shipping team alerted: pack order #{n}',
      mail: '✉️ Confirmation email to {name}',
      low: '⚠️ {s} left: supplier order drafted',
      out: '⏸️ Sold out: the listing paused itself',
      biz: 'Your clinic', tomorrow: 'Tomorrow',
      remind: 'Hi Juan 👋 Just a reminder of your appointment tomorrow at 10:00. Can you confirm?',
      confirm: 'I confirm', change: 'Change time',
      confirmed: 'Great! See you tomorrow at 10:00 ✨',
      offer: 'I have 11:00 or 12:00 free. Which one works for you?',
      moved: 'Done! You’re booked at {t} ✨',
      free: 'Free', pending: 'Not confirmed', ok: 'Confirmed ✓',
      invoice: 'Invoice 0042', client: 'Pérez Studio',
      due: 'Due today', late: '3 days overdue', paidBadge: 'Paid ✓',
      steps: ['Friendly WhatsApp reminder', 'Second notice by email', 'Payment received on Mercado Pago', 'Invoice sent and sheet updated'],
      notNeeded: 'not needed',
      days: '📅 3 days go by', pays: '💳 The customer pays'
    }
  };

  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'es'; }
  function t(k) { return T[lang()][k]; }
  function fill(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }
  function money(n) { return '$' + n.toLocaleString(lang() === 'en' ? 'en-US' : 'es-AR'); }

  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* Cada ejemplo tiene sus propios timers, así reiniciar o cambiar de
     idioma corta lo que estaba en curso sin dejar mensajes colgados. */
  function Demo(id, setup) {
    this.root = document.getElementById(id);
    if (!this.root) return;
    this.stage = this.root.querySelector('.demo-stage');
    this.actions = this.root.querySelector('.demo-actions');
    this.timers = [];
    this.setup = setup;
    demos.push(this);
  }
  Demo.prototype.later = function (ms, fn) {
    this.timers.push(setTimeout(fn, calm ? Math.min(ms, 120) : ms));
  };
  Demo.prototype.reset = function () {
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.stage.innerHTML = '';
    this.actions.innerHTML = '';
    this.setup(this);
  };
  // Botones de abajo: [[texto, fn], ...]
  Demo.prototype.chips = function (list, hint) {
    var self = this;
    this.actions.innerHTML = '';
    if (hint) this.actions.appendChild(h('span', 'demo-hint', t('hint')));
    list.forEach(function (c) {
      var b = h('button', 'chip', c[0]);
      b.type = 'button';
      b.addEventListener('click', function () { c[1](b); });
      self.actions.appendChild(b);
    });
  };
  Demo.prototype.restartChip = function () {
    var self = this;
    this.chips([[t('restart'), function () { self.reset(); }]]);
  };

  /* ---------- Chat (lo usan WhatsApp y Turnos) ---------- */
  function phone(name, sub) {
    var p = h('div', 'phone');
    var bar = h('div', 'phone-bar');
    bar.appendChild(h('span', 'avatar', name.charAt(0)));
    var who = h('span');
    who.appendChild(h('b', null, name));
    who.appendChild(h('small', null, sub));
    bar.appendChild(who);
    p.appendChild(bar);
    p.chat = h('div', 'chat');
    p.appendChild(p.chat);
    return p;
  }
  function say(chat, text, mine) {
    var m = h('div', 'msg ' + (mine ? 'msg--me' : 'msg--them'), text);
    chat.appendChild(m);
    chat.scrollTop = chat.scrollHeight;
    return m;
  }
  // Escribe "…" y después contesta.
  function reply(demo, chat, text, after) {
    var dots = h('div', 'msg msg--them typing');
    dots.innerHTML = '<i></i><i></i><i></i>';
    demo.later(350, function () { chat.appendChild(dots); chat.scrollTop = chat.scrollHeight; });
    demo.later(1300, function () {
      dots.remove();
      say(chat, text, false);
      if (after) after();
    });
  }

  var demos = [];

  /* ---------- 1. WhatsApp que responde solo ---------- */
  new Demo('demo-chat', function (d) {
    var p = phone(t('store'), t('online'));
    d.stage.appendChild(p);
    say(p.chat, t('hello'), false);
    var left = t('asks').slice();
    function offer() {
      if (!left.length) { d.restartChip(); return; }
      d.chips(left.map(function (qa) {
        return [qa[0], function () {
          left.splice(left.indexOf(qa), 1);
          d.actions.innerHTML = '';
          say(p.chat, qa[0], true);
          reply(d, p.chat, qa[1], offer);
        }];
      }), true);
    }
    offer();
  });

  /* ---------- 2. Cada venta, anotada sola ---------- */
  new Demo('demo-venta', function (d) {
    var stock = 6, order = 1041, busy = false;

    var shop = h('div', 'shop');
    var img = h('div', 'shop-img');
    img.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3.5 3.5 6.5l2 4 2-1V20.5h9V9.5l2 1 2-4L16 3.5a4 4 0 0 1-8 0Z"/></svg>';
    shop.appendChild(img);
    var info = h('div', 'shop-info');
    info.appendChild(h('b', null, t('product')));
    var meta = h('span', 'muted');
    info.appendChild(meta);
    shop.appendChild(info);
    var buy = h('button', 'btn btn--primary btn--sm', t('buy'));
    buy.type = 'button';
    shop.appendChild(buy);
    d.stage.appendChild(shop);

    var sheet = h('table', 'sheet');
    var head = h('tr');
    t('cols').forEach(function (c) { head.appendChild(h('th', null, c)); });
    sheet.appendChild(h('thead')).appendChild(head);
    var body = h('tbody');
    sheet.appendChild(body);
    var wrap = h('div', 'sheet-wrap');
    wrap.appendChild(sheet);
    d.stage.appendChild(wrap);

    var feed = h('ul', 'feed');
    d.stage.appendChild(feed);

    function showMeta() { meta.textContent = money(15000) + ' · ' + t('stock') + ': ' + stock; }
    function row(n, name, total, status, fresh) {
      var r = h('tr', fresh ? 'is-new' : null);
      [('#' + n), name, money(total), status].forEach(function (v, i) {
        var c = h('td', null, v);
        if (i === 3) c.className = fresh ? 'st st--paid' : 'st';
        r.appendChild(c);
      });
      body.insertBefore(r, body.firstChild);
      while (body.children.length > 4) body.lastChild.remove();
    }
    function note(text) {
      var li = h('li', null, text);
      feed.insertBefore(li, feed.firstChild);
      while (feed.children.length > 3) feed.lastChild.remove();
    }

    showMeta();
    row(1040, t('names')[4], 30000, t('shipped'));
    row(1041, t('names')[5], 15000, t('shipped'));

    buy.addEventListener('click', function () {
      if (busy || stock <= 0) return;
      busy = true;
      order += 1;
      stock -= 1;
      // Se guarda todo al momento del clic: si tocan rápido, cada aviso
      // sigue hablando de su propio pedido.
      var n = order, left = stock, name = t('names')[n % t('names').length];
      showMeta();
      row(n, name, 15000, t('paid'), true);
      if (left === 0) { buy.disabled = true; buy.textContent = t('soldOut'); }
      d.later(450, function () { note(fill(t('ship'), { n: n })); });
      d.later(900, function () {
        note(fill(t('mail'), { name: name }));
        busy = false;
        if (left === 3) d.later(450, function () { note(fill(t('low'), { s: left })); });
        if (left === 0) d.later(450, function () { note(t('out')); });
      });
      if (!d.actions.children.length) d.restartChip();
    });
  });

  /* ---------- 3. Turnos que se confirman solos ---------- */
  new Demo('demo-turnos', function (d) {
    var slots = [['09:00', 'Ana', 'ok'], ['10:00', 'Juan', 'pending'], ['11:00', '', 'free'], ['12:00', '', 'free']];

    var agenda = h('div', 'agenda');
    agenda.appendChild(h('b', 'agenda-title', t('tomorrow')));
    var list = h('ul');
    agenda.appendChild(list);
    function draw() {
      list.innerHTML = '';
      slots.forEach(function (s) {
        var li = h('li', 'slot slot--' + s[2]);
        li.appendChild(h('span', 'slot-time', s[0]));
        li.appendChild(h('span', null, s[1] ? s[1] + ' · ' + t(s[2]) : t('free')));
        list.appendChild(li);
      });
    }
    draw();

    var p = phone(t('biz'), t('online'));
    d.stage.appendChild(p);
    d.stage.appendChild(agenda);
    say(p.chat, t('remind'), false);

    function setSlot(time, who, state) {
      slots.forEach(function (s) { if (s[0] === time) { s[1] = who; s[2] = state; } });
      draw();
      var hit = [].filter.call(list.children, function (li) { return li.firstChild.textContent === time; })[0];
      if (hit) hit.classList.add('is-new');
    }

    d.chips([
      [t('confirm'), function () {
        d.actions.innerHTML = '';
        say(p.chat, t('confirm'), true);
        reply(d, p.chat, t('confirmed'), function () {
          setSlot('10:00', 'Juan', 'ok');
          d.restartChip();
        });
      }],
      [t('change'), function () {
        d.actions.innerHTML = '';
        say(p.chat, t('change'), true);
        reply(d, p.chat, t('offer'), function () {
          d.chips(['11:00', '12:00'].map(function (time) {
            return [time, function () {
              d.actions.innerHTML = '';
              say(p.chat, time, true);
              reply(d, p.chat, fill(t('moved'), { t: time }), function () {
                setSlot('10:00', '', 'free');
                setSlot(time, 'Juan', 'ok');
                d.restartChip();
              });
            }];
          }), true);
        });
      }]
    ], true);
  });

  /* ---------- 4. Cobranza sin perseguir a nadie ---------- */
  new Demo('demo-cobro', function (d) {
    var inv = h('div', 'invoice');
    var top = h('div', 'invoice-top');
    var who = h('span');
    who.appendChild(h('b', null, t('invoice')));
    who.appendChild(h('small', 'muted', t('client')));
    top.appendChild(who);
    var badge = h('span', 'badge badge--due', t('due'));
    top.appendChild(badge);
    inv.appendChild(top);
    inv.appendChild(h('strong', 'invoice-amount', money(48000)));
    d.stage.appendChild(inv);

    var tl = h('ol', 'tl');
    var steps = t('steps').map(function (s, i) {
      var li = h('li', i === 0 ? 'is-done' : null, s);
      tl.appendChild(li);
      return li;
    });
    d.stage.appendChild(tl);

    function done(i) { steps[i].classList.add('is-done', 'is-new'); }

    function pay() {
      d.actions.innerHTML = '';
      if (!steps[1].classList.contains('is-done')) {
        steps[1].classList.add('is-skip');
        steps[1].appendChild(h('small', null, ' · ' + t('notNeeded')));
      }
      d.later(300, function () { done(2); });
      d.later(1000, function () {
        done(3);
        badge.className = 'badge badge--paid';
        badge.textContent = t('paidBadge');
        d.restartChip();
      });
    }

    d.chips([
      [t('days'), function (b) {
        b.remove();
        badge.className = 'badge badge--late';
        badge.textContent = t('late');
        d.later(300, function () { done(1); });
      }],
      [t('pays'), pay]
    ], true);
  });

  function resetAll() { demos.forEach(function (d) { d.reset(); }); }
  resetAll();
  // main.js avisa cuando cambia el idioma (también al arrancar).
  document.addEventListener('adsorio:lang', resetAll);
})();
