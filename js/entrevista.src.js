/* ============================================================
   Adsorio — página de entrevista con IA (/entrevista)
   Este es el archivo que se edita. El que carga la página es
   js/entrevista.js, que se genera a partir de este (ver README).
   ============================================================ */
import { Conversation } from '@elevenlabs/client';

/* Una entrada por cliente. El link de cada uno es /entrevista?e=<clave>.
   Sin ?e= se abre "demo". */
const ENTREVISTAS = {
  demo: {
    agente: 'agent_6501m983pwhcetdvspy2fyxcnjz8',
    empresa: 'Distribuidora Andina',
    puesto: 'Assistente administrativo e de atendimento ao cliente',
    entrevistador: 'Daniel',
    minutos: 8,
    ejemplo: true, // muestra el cartel "empresa de ejemplo"
  },
};

const $ = (id) => document.getElementById(id);
const raiz = $('iv');
const clave = new URLSearchParams(location.search).get('e') || 'demo';
const cfg = Object.prototype.hasOwnProperty.call(ENTREVISTAS, clave) ? ENTREVISTAS[clave] : null;

let conv = null;
let ocupado = false;
let cerrada = false;
let cortoElUsuario = false;
let modo = 'listening';
let inicio = 0;
let reloj = null;
let cuadro = 0;
let nivel = 0;
let bloqueoPantalla = null;

const estado = (e) => { raiz.dataset.state = e; };
const aviso = (t) => { $('iv-status').textContent = t; };

function pintarDatos() {
  if (!cfg) { estado('invalid'); return; }
  $('iv-puesto').textContent = cfg.puesto;
  $('iv-empresa').textContent = cfg.empresa;
  $('iv-min').textContent = cfg.minutos;
  $('iv-ejemplo').hidden = !cfg.ejemplo;
  document.title = 'Entrevista — ' + cfg.empresa;
  estado('idle');
}

function tictac() {
  const s = Math.floor((Date.now() - inicio) / 1000);
  $('iv-reloj').textContent =
    String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}

function animar() {
  let v = 0;
  try {
    v = modo === 'speaking' ? conv.getOutputVolume() : conv.getInputVolume();
  } catch (e) { v = 0; }
  if (!(v >= 0)) v = 0;
  nivel += (Math.min(1, v) - nivel) * 0.25;
  $('iv-orb').style.setProperty('--lvl', nivel.toFixed(3));
  cuadro = requestAnimationFrame(animar);
}

async function pantallaDespierta(on) {
  try {
    if (on && navigator.wakeLock) bloqueoPantalla = await navigator.wakeLock.request('screen');
    if (!on && bloqueoPantalla) { await bloqueoPantalla.release(); bloqueoPantalla = null; }
  } catch (e) { /* no es grave: solo evita que se apague la pantalla */ }
}

function limpiar() {
  clearInterval(reloj);
  cancelAnimationFrame(cuadro);
  pantallaDespierta(false);
  $('iv-orb').style.setProperty('--lvl', '0');
  $('iv-confirmar').hidden = true;
  $('iv-cortar').hidden = false;
  ocupado = false;
}

function fallo(tipo) {
  limpiar();
  conv = null;
  const textos = {
    navegador: ['Abra este link no Safari ou no Chrome',
      'Este navegador não permite usar o microfone. Copie o link e abra no Safari (iPhone) ou no Chrome (Android ou computador).'],
    microfono: ['Precisamos do seu microfone',
      'A entrevista é por voz. Permita o microfone quando o navegador pedir e tente de novo. Se você já bloqueou, ative nas configurações do site no seu navegador.'],
    conexion: ['Não conseguimos conectar',
      'Confira sua conexão com a internet e tente de novo. Se caiu no meio da entrevista, você pode começar de novo.'],
  };
  const t = textos[tipo] || textos.conexion;
  $('iv-error-titulo').textContent = t[0];
  $('iv-error-texto').textContent = t[1];
  estado('error');
}

function terminada(detalle) {
  if (cerrada) return;
  cerrada = true;
  const duro = inicio ? (Date.now() - inicio) / 1000 : 0;
  const porError = detalle && detalle.reason === 'error' && !cortoElUsuario;
  limpiar();
  conv = null;
  if (porError) { cerrada = false; fallo('conexion'); return; }
  // Si la cortó a los pocos segundos, no hay nada que revisar: vuelve al inicio.
  if (cortoElUsuario && duro < 20) { cerrada = false; estado('idle'); return; }
  estado('done');
}

async function empezar() {
  if (ocupado || !cfg) return;
  ocupado = true;
  cerrada = false;
  cortoElUsuario = false;
  inicio = 0;
  estado('connecting');
  aviso('Pedindo permissão do microfone…');

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { fallo('navegador'); return; }
  try {
    const pista = await navigator.mediaDevices.getUserMedia({ audio: true });
    pista.getTracks().forEach((t) => t.stop());
  } catch (e) { fallo('microfono'); return; }

  aviso('Conectando…');
  try {
    conv = await Conversation.startSession({
      agentId: cfg.agente,
      connectionType: 'webrtc',
      onConnect: () => {
        inicio = Date.now();
        tictac();
        reloj = setInterval(tictac, 1000);
        pantallaDespierta(true);
        estado('live');
        aviso(cfg.entrevistador + ' está falando');
      },
      onModeChange: ({ mode }) => {
        modo = mode;
        aviso(mode === 'speaking' ? cfg.entrevistador + ' está falando' : 'Estou ouvindo');
      },
      onDisconnect: (detalle) => terminada(detalle),
      onError: (mensaje) => { console.error('[entrevista]', mensaje); },
    });
    cancelAnimationFrame(cuadro);
    cuadro = requestAnimationFrame(animar);
  } catch (e) {
    console.error('[entrevista]', e);
    if (!cerrada) fallo('conexion');
  }
}

async function cortar() {
  cortoElUsuario = true;
  aviso('Encerrando…');
  try { if (conv) await conv.endSession(); } catch (e) { /* ya estaba cerrada */ }
  terminada({ reason: 'user' });
}

$('iv-empezar').addEventListener('click', empezar);
$('iv-reintentar').addEventListener('click', empezar);
$('iv-cortar').addEventListener('click', () => {
  $('iv-cortar').hidden = true;
  $('iv-confirmar').hidden = false;
});
$('iv-seguir').addEventListener('click', () => {
  $('iv-confirmar').hidden = true;
  $('iv-cortar').hidden = false;
});
$('iv-si-cortar').addEventListener('click', cortar);

// Si cierra la pestaña, que la llamada no quede abierta gastando minutos.
window.addEventListener('pagehide', () => { try { if (conv) conv.endSession(); } catch (e) {} });
// El bloqueo de pantalla se pierde al cambiar de app: se vuelve a pedir.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && raiz.dataset.state === 'live') pantallaDespierta(true);
});

pintarDatos();
