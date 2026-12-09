/* ============================================================
   Adsorio — ejemplos interactivos de las entrevistas con IA.
   Todo es una simulación en el navegador: no se llama a ningún
   servicio, no hay IA ni se gastan créditos de nada.
   Los textos están en T (es/en); al cambiar de idioma cada ejemplo
   vuelve a empezar.
   ============================================================ */
(function () {
  'use strict';

  var T = {
    es: {
      restart: '↺ Reiniciar',
      hint: 'Tocá una opción',
      online: 'en línea',
      co: 'Distribuidora Norte',
      // 1. La entrevista
      coSub: 'Entrevista por voz',
      hello: '¡Hola Lucía! 👋 Soy la asistente virtual de Distribuidora Norte, una IA. Te voy a hacer 3 preguntas cortas para el puesto de vendedora.',
      // [pregunta, [[respuesta, puntos], ...]]
      qs: [
        ['¿Tenés experiencia en ventas?', [['Sí, 2 años en un local', 4], ['Un poco, en atención al cliente', 3], ['No, sería mi primer trabajo', 1]]],
        ['¿Qué horarios podés trabajar?', [['Mañana y tarde', 3], ['Solo por la mañana', 2], ['Solo fines de semana', 1]]],
        ['Un cliente se enoja porque su pedido llegó tarde. ¿Qué hacés?', [['Le pido disculpas y busco una solución', 3], ['Le explico que no es culpa mía', 0]]]
      ],
      bye: '¡Gracias, Lucía! 🙌 Ya terminamos. Le paso tus respuestas a la empresa y, si avanzás, te contactan para la entrevista final.',
      note: '📋 Resumen enviado a la empresa · Puntaje {s}/10',
      // 2. Postulantes
      role: 'Vendedor/a', count: 'Postulantes: {n}', arrive: 'Llega un postulante', closed: 'Búsqueda completa',
      cols: ['Postulante', 'Zona', 'Puntaje', 'Estado'],
      interviewing: 'Entrevistando', done: 'Lista', best: 'Destacado',
      zones: ['Centro', 'Norte', 'Sur', 'Oeste'],
      invite: '📨 Link de la entrevista enviado a {name}',
      finished: '🎙️ {name} terminó la entrevista: {s}/10',
      top: '⭐ {name} entra en tus destacados',
      full: '✅ Búsqueda completa: tenés la lista ordenada',
      // 3. Entrevista final
      agenda: 'Tu agenda · Mañana',
      remind: '¡Hola Lucía! 👋 Quedaste entre las mejores para el puesto de vendedora. ¿Te queda bien la entrevista final mañana a las 10:00?',
      confirm: 'Me queda bien', change: 'Prefiero otro horario',
      confirmed: '¡Genial! Te esperamos mañana a las 10:00 ✨',
      offer: 'Tengo libre a las 11:00 o a las 12:00. ¿Cuál preferís?',
      moved: '¡Hecho! Quedaste a las {t} ✨',
      free: 'Libre', pending: 'Sin confirmar', ok: 'Confirmado ✓',
      // 4. Recordatorio
      applicant: 'Diego Ramírez', applied: 'Postulante · Vendedor/a',
      questions: 'preguntas respondidas',
      due: 'Pendiente', late: 'Sin hacer hace 2 días', doneBadge: 'Completa ✓',
      steps: ['Link de la entrevista enviado por WhatsApp', 'Recordatorio a los 2 días', 'Entrevista completa', 'Resumen enviado a tu planilla'],
      notNeeded: 'no hizo falta',
      days: '📅 Pasan 2 días', takes: '🎙️ Diego hace la entrevista'
    },
    en: {
      restart: '↺ Start over',
      hint: 'Tap an option',
      online: 'online',
      co: 'Distribuidora Norte',
      coSub: 'Voice interview',
      hello: 'Hi Lucía! 👋 I’m Distribuidora Norte’s virtual assistant, an AI. I’ll ask you 3 short questions for the sales assistant role.',
      qs: [
        ['Do you have sales experience?', [['Yes, 2 years in a store', 4], ['A little, in customer service', 3], ['No, it would be my first job', 1]]],
        ['What hours can you work?', [['Mornings and afternoons', 3], ['Mornings only', 2], ['Weekends only', 1]]],
        ['A customer is angry because their order arrived late. What do you do?', [['I apologise and look for a solution', 3], ['I explain it’s not my fault', 0]]]
      ],
      bye: 'Thanks, Lucía! 🙌 We’re done. I’ll pass your answers to the company and, if you move forward, they’ll contact you for the final interview.',
      note: '📋 Summary sent to the company · Score {s}/10',
      role: 'Sales assistant', count: 'Applicants: {n}', arrive: 'An applicant arrives', closed: 'Opening complete',
      cols: ['Applicant', 'Area', 'Score', 'Status'],
      interviewing: 'Interviewing', done: 'Ready', best: 'Top pick',
      zones: ['Downtown', 'North', 'South', 'West'],
      invite: '📨 Interview link sent to {name}',
      finished: '🎙️ {name} finished the interview: {s}/10',
      top: '⭐ {name} joins your top picks',
      full: '✅ Opening complete: your list is ranked',
      agenda: 'Your calendar · Tomorrow',
      remind: 'Hi Lucía! 👋 You’re among the best applicants for the sales assistant role. Does the final interview tomorrow at 10:00 work for you?',
      confirm: 'That works', change: 'I’d prefer another time',
      confirmed: 'Great! See you tomorrow at 10:00 ✨',
      offer: 'I have 11:00 or 12:00 free. Which one works for you?',
      moved: 'Done! You’re booked at {t} ✨',
      free: 'Free', pending: 'Not confirmed', ok: 'Confirmed ✓',
      applicant: 'Diego Ramírez', applied: 'Applicant · Sales assistant',
      questions: 'questions answered',
      due: 'Pending', late: 'Not taken for 2 days', doneBadge: 'Complete ✓',
      steps: ['Interview link sent on WhatsApp', 'Reminder after 2 days', 'Interview complete', 'Summary sent to your sheet'],
      notNeeded: 'not needed',
      days: '📅 2 days go by', takes: '🎙️ Diego takes the interview'
    }
  };

  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'es'; }
  function t(k) { return T[lang()][k]; }
  function fill(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }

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

  /* ---------- Chat (lo usan la entrevista y la agenda) ---------- */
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
  function say(chat, text, cls) {
    var m = h('div', 'msg msg--' + (cls || 'them'), text);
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
      say(chat, text);
      if (after) after();
    });
  }

  var demos = [];

  /* ---------- 1. La entrevista, del lado del postulante ---------- */
  new Demo('demo-entrevista', function (d) {
    var p = phone(t('co'), t('coSub'));
    d.stage.appendChild(p);
    say(p.chat, t('hello'));
    var qs = t('qs'), i = 0, score = 0;
    function ask() {
      var q = qs[i];
      reply(d, p.chat, q[0], function () {
        d.chips(q[1].map(function (a) {
          return [a[0], function () {
            d.actions.innerHTML = '';
            score += a[1];
            say(p.chat, a[0], 'me');
            i += 1;
            if (i < qs.length) { ask(); return; }
            reply(d, p.chat, t('bye'), function () {
              d.later(500, function () {
                say(p.chat, fill(t('note'), { s: score }), 'note');
                d.restartChip();
              });
            });
          }];
        }), true);
      });
    }
    ask();
  });

  /* ---------- 2. Cada postulante, entrevistado y ordenado ---------- */
  new Demo('demo-postulantes', function (d) {
    // [nombre, zona (índice), puntaje]
    var queue = [['Valentina', 0, 9], ['Matías', 1, 6], ['Rocío', 2, 8], ['Nicolás', 0, 4], ['Julieta', 3, 7], ['Franco', 1, 9]];
    var list = [
      { name: 'Agustina', zone: 2, score: 7 },
      { name: 'Lautaro', zone: 0, score: 5 }
    ];
    var busy = false, fresh = null;

    var top = h('div', 'shop');
    var img = h('div', 'shop-img');
    img.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.8 20.5a7.2 7.2 0 0 1 14.4 0"/></svg>';
    top.appendChild(img);
    var info = h('div', 'shop-info');
    info.appendChild(h('b', null, t('role')));
    var meta = h('span', 'muted');
    info.appendChild(meta);
    top.appendChild(info);
    var add = h('button', 'btn btn--primary btn--sm', t('arrive'));
    add.type = 'button';
    top.appendChild(add);
    d.stage.appendChild(top);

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

    // Los que se están entrevistando arriba; después, de mayor a menor puntaje.
    function draw() {
      meta.textContent = t('co') + ' · ' + fill(t('count'), { n: list.length });
      body.innerHTML = '';
      list.slice().sort(function (a, b) {
        return (b.score == null ? 99 : b.score) - (a.score == null ? 99 : a.score);
      }).slice(0, 5).forEach(function (p) {
        var r = h('tr', p === fresh ? 'is-new' : null);
        [p.name, t('zones')[p.zone], p.score == null ? '—' : p.score + '/10'].forEach(function (v) {
          r.appendChild(h('td', null, v));
        });
        // Estado: palabra + ícono. En pantallas muy chicas la palabra se
        // esconde y queda solo el ícono, así la tabla entra entera.
        var st = p.score == null ? ['interviewing', '🎙️'] : (p.score >= 8 ? ['best', '⭐'] : ['done', '']);
        var c = h('td', p.score >= 8 ? 'st st--paid' : 'st');
        if (st[1]) {
          c.appendChild(h('span', 'st-word', t(st[0]) + ' '));
          c.appendChild(document.createTextNode(st[1]));
        } else {
          c.textContent = t(st[0]);
        }
        r.appendChild(c);
        body.appendChild(r);
      });
    }
    function note(text) {
      var li = h('li', null, text);
      feed.insertBefore(li, feed.firstChild);
      while (feed.children.length > 3) feed.lastChild.remove();
    }
    draw();

    add.addEventListener('click', function () {
      if (busy || !queue.length) return;
      busy = true;
      var q = queue.shift();
      var p = { name: q[0], zone: q[1], score: null };
      var last = !queue.length;
      list.push(p);
      fresh = p;
      draw();
      if (last) { add.disabled = true; add.textContent = t('closed'); }
      d.later(400, function () { note(fill(t('invite'), { name: p.name })); });
      d.later(1500, function () {
        p.score = q[2];
        fresh = p;
        draw();
        note(fill(t('finished'), { name: p.name, s: p.score }));
        busy = false;
        if (p.score >= 8) d.later(450, function () { note(fill(t('top'), { name: p.name })); });
        if (last) d.later(900, function () { note(t('full')); });
      });
      if (!d.actions.children.length) d.restartChip();
    });
  });

  /* ---------- 3. La entrevista final, agendada sola ---------- */
  new Demo('demo-agenda', function (d) {
    var who = 'Lucía';
    var slots = [['09:00', 'Valentina', 'ok'], ['10:00', who, 'pending'], ['11:00', '', 'free'], ['12:00', '', 'free']];

    var agenda = h('div', 'agenda');
    agenda.appendChild(h('b', 'agenda-title', t('agenda')));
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

    var p = phone(t('co'), t('online'));
    d.stage.appendChild(p);
    d.stage.appendChild(agenda);
    say(p.chat, t('remind'));

    function setSlot(time, name, state) {
      slots.forEach(function (s) { if (s[0] === time) { s[1] = name; s[2] = state; } });
      draw();
      var hit = [].filter.call(list.children, function (li) { return li.firstChild.textContent === time; })[0];
      if (hit) hit.classList.add('is-new');
    }

    d.chips([
      [t('confirm'), function () {
        d.actions.innerHTML = '';
        say(p.chat, t('confirm'), 'me');
        reply(d, p.chat, t('confirmed'), function () {
          setSlot('10:00', who, 'ok');
          d.restartChip();
        });
      }],
      [t('change'), function () {
        d.actions.innerHTML = '';
        say(p.chat, t('change'), 'me');
        reply(d, p.chat, t('offer'), function () {
          d.chips(['11:00', '12:00'].map(function (time) {
            return [time, function () {
              d.actions.innerHTML = '';
              say(p.chat, time, 'me');
              reply(d, p.chat, fill(t('moved'), { t: time }), function () {
                setSlot('10:00', '', 'free');
                setSlot(time, who, 'ok');
                d.restartChip();
              });
            }];
          }), true);
        });
      }]
    ], true);
  });

  /* ---------- 4. Nadie queda sin entrevistar ---------- */
  new Demo('demo-recordatorio', function (d) {
    var card = h('div', 'invoice');
    var top = h('div', 'invoice-top');
    var who = h('span');
    who.appendChild(h('b', null, t('applicant')));
    who.appendChild(h('small', 'muted', t('applied')));
    top.appendChild(who);
    var badge = h('span', 'badge badge--due', t('due'));
    top.appendChild(badge);
    card.appendChild(top);
    var progress = h('strong', 'invoice-amount', '0/3');
    card.appendChild(progress);
    card.appendChild(h('small', 'muted invoice-note', t('questions')));
    d.stage.appendChild(card);

    var tl = h('ol', 'tl');
    var steps = t('steps').map(function (s, i) {
      var li = h('li', i === 0 ? 'is-done' : null, s);
      tl.appendChild(li);
      return li;
    });
    d.stage.appendChild(tl);

    function done(i) { steps[i].classList.add('is-done', 'is-new'); }

    function take() {
      d.actions.innerHTML = '';
      if (!steps[1].classList.contains('is-done')) {
        steps[1].classList.add('is-skip');
        steps[1].appendChild(h('small', null, ' · ' + t('notNeeded')));
      }
      d.later(300, function () { progress.textContent = '3/3'; done(2); });
      d.later(1000, function () {
        done(3);
        badge.className = 'badge badge--paid';
        badge.textContent = t('doneBadge');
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
      [t('takes'), take]
    ], true);
  });

  function resetAll() { demos.forEach(function (d) { d.reset(); }); }
  resetAll();
  // main.js avisa cuando cambia el idioma (también al arrancar).
  document.addEventListener('adsorio:lang', resetAll);
})();
