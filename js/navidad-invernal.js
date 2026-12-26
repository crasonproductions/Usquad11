/* =====================================================================
   NAVIDAD INVERNAL · Parte 1/8
   Estructura del evento: interfaz propia, barra de seis secciones,
   Pueblo Navideño (misiones principales y diarias, progreso, elección de
   leyenda) y recursos propios. Sin fecha de vencimiento.

   Reutiliza de app.js: S, save, hud, go, GO, cur, toast, fmt, $, addXp,
   xpN, P (las cartas Forlán/Özil 89 se registran en app.js).
   Estado propio: S.nav (se crea solo, no toca ninguna otra clave).
   ===================================================================== */
(function () {
"use strict";

/* ---------- datos ---------- */
const SECS = [
  { id: "pueblo",   n: "PUEBLO",              ic: "🏠" },
  { id: "camino",   n: "CAMINO A LA GLORIA",  ic: "🏆" },
  { id: "regalos",  n: "REGALOS DIARIOS",     ic: "🎁" },
  { id: "mercado",  n: "MERCADO DE INVIERNO", ic: "🛒" },
  { id: "gauntlet", n: "GAUNTLET",            ic: "⭐" },
  { id: "arbol",    n: "ÁRBOL NAVIDEÑO",      ic: "🎄" }
];

const LEG = {
  forlan: { id: "nav:forlan", n: "Diego Forlán", pos: "DC",  flag: "🇺🇾" },
  ozil:   { id: "nav:ozil",   n: "Mesut Özil",   pos: "MCO", flag: "🇩🇪" }
};

const SCENES = {
  camino: {
    t: "Camino a la Gloria",
    d: "Cinco zonas nevadas con partidos contra equipos de la IA y juegos de habilidad. Cada zona suma recompensas y progreso.",
    chips: ["5 zonas", "Partidos contra la IA", "Juegos de habilidad"]
  },
  regalos: {
    t: "Regalos Diarios",
    d: "Un tablero de regalos sorpresa bajo el árbol. Cada regalo se abre con un Boleto Navideño.",
    chips: ["Tablero sorpresa", "Se abre con Boletos Navideños"]
  },
  mercado: {
    t: "Mercado de Invierno",
    d: "La tienda del pueblo. Todo se paga con las Estrellas de Navidad que ganás en el evento.",
    chips: ["Se paga con Estrellas de Navidad"]
  },
  gauntlet: {
    t: "Gauntlet Navideño",
    d: "Un desafío de 20 partidos con límite de uso por jugador. Elegí bien a quién ponés en cancha.",
    chips: ["20 partidos", "Límite de uso por jugador"]
  },
  arbol: {
    t: "Árbol Navideño",
    d: "Una torre de desafíos variados. Cada piso del árbol pide algo distinto.",
    chips: ["Torre de desafíos", "Desafíos variados"]
  }
};

/* misiones principales: k = contador, n = meta, r = premio */
const MM = [
  { id: "g1", ic: "⚽", t: "Marcar 25 goles",   k: "goals",   n: 25,  r: { gold: 150, stars: 8 } },
  { id: "m1", ic: "🏆", t: "Jugar 10 partidos", k: "matches", n: 10,  r: { reds: 2000, stars: 8 } },
  { id: "p1", ic: "📘", t: "Abrir 5 sobres",    k: "pulls",   n: 5,   r: { pp: 100, stars: 8 } },
  { id: "w1", ic: "🥇", t: "Ganar 5 partidos",  k: "wins",    n: 5,   r: { reds: 2500, stars: 8 } },
  { id: "c1", ic: "🧤", t: "Terminar 3 partidos sin recibir goles", k: "cs", n: 3, r: { gold: 200, stars: 12 } },
  { id: "b1", ic: "💥", t: "Ganar 5 partidos por 3 goles o más de diferencia", k: "big", n: 5, r: { pp: 300, stars: 12 } },
  { id: "g2", ic: "⚽", t: "Marcar 75 goles",   k: "goals",   n: 75,  r: { reds: 4000, stars: 15, tickets: 1 } },
  { id: "m2", ic: "🏆", t: "Jugar 30 partidos", k: "matches", n: 30,  r: { gold: 250, stars: 15, tickets: 1 } },
  { id: "p2", ic: "📘", t: "Abrir 15 sobres",   k: "pulls",   n: 15,  r: { pp: 250, stars: 15, tickets: 1 } },
  { id: "w2", ic: "🥇", t: "Ganar 15 partidos", k: "wins",    n: 15,  r: { gold: 300, stars: 15, tickets: 1 } },
  { id: "c2", ic: "🧤", t: "Terminar 10 partidos sin recibir goles", k: "cs", n: 10, r: { reds: 8000, stars: 20, tickets: 1 } },
  { id: "g3", ic: "⚽", t: "Marcar 150 goles",  k: "goals",   n: 150, r: { gold: 400, stars: 25, boletos: 1 } },
  { id: "m3", ic: "🏆", t: "Jugar 60 partidos", k: "matches", n: 60,  r: { pp: 400, stars: 30, boletos: 1 } },
  { id: "p3", ic: "📘", t: "Abrir 30 sobres",   k: "pulls",   n: 30,  r: { pp: 500, stars: 30, boletos: 1 } },
  { id: "w3", ic: "🥇", t: "Ganar 30 partidos", k: "wins",    n: 30,  r: { reds: 10000, stars: 30, boletos: 1 } }
];

/* misiones diarias: se reinician a medianoche (hora local) */
const DM = [
  { id: "d1", ic: "⭐", t: "Ganar 2 partidos",  k: "wins",    n: 2, r: { gold: 100, stars: 1 } },
  { id: "d2", ic: "⚽", t: "Marcar 5 goles",    k: "goals",   n: 5, r: { reds: 1000, tickets: 1 } },
  { id: "d3", ic: "🏆", t: "Jugar 3 partidos",  k: "matches", n: 3, r: { boletos: 1 } }
];

const PROG_MAX = 100;

/* ---------- estado ---------- */
let sec = "pueblo", ui = null, tm = 0;

const dayKey = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
const msToReset = () => { const d = new Date(); const n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); return n - d; };

function N() {
  if (!S.nav || S.nav.v !== 1) {
    S.nav = { v: 1, choice: null, final: 0, stars: 0, tickets: 0, boletos: 0, prog: 0,
      st: { goals: 0, matches: 0, wins: 0, cs: 0, big: 0, pb: S.pulls || 0 },
      m: {}, dd: "", dm: {}, dc: {} };
  }
  const n = S.nav;
  if (n.dd !== dayKey()) { n.dd = dayKey(); n.dm = { goals: 0, matches: 0, wins: 0 }; n.dc = {}; }
  return n;
}
const pulls = () => Math.max(0, (S.pulls || 0) - N().st.pb);
const val = k => k === "pulls" ? pulls() : (N().st[k] || 0);
const dval = k => N().dm[k] || 0;

function give(r) {
  const n = N();
  if (r.reds) S.reds += r.reds;
  if (r.gold) S.gold += r.gold;
  if (r.pp) S.pp += r.pp;
  if (r.xp) addXp(r.xp);
  if (r.stars) n.stars += r.stars;
  if (r.tickets) n.tickets += r.tickets;
  if (r.boletos) n.boletos += r.boletos;
}
function rwT(r) {
  return [r.reds && "🔴 " + fmt(r.reds), r.gold && "🟡 " + fmt(r.gold), r.pp && "🔷 " + fmt(r.pp),
    r.stars && "❄ " + r.stars, r.tickets && "🎟 " + r.tickets, r.boletos && "🎁 " + r.boletos,
    r.xp && "XP " + r.xp].filter(Boolean).join("  ");
}

/* ---------- conteo desde los partidos (mensajes del motor) ---------- */
function bump(key, dkey, by) {
  const n = N();
  n.st[key] = (n.st[key] || 0) + by;
  if (dkey) n.dm[dkey] = (n.dm[dkey] || 0) + by;
}
window.addEventListener("message", e => {
  const d = e.data;
  if (!d || !d.u11 || window.U11?.getEvc?.()?.rep) return;
  if (d.k === "goal") {
    if (!d.t && !d.own) { bump("goals", "goals", 1); save(); }
  } else if (d.k === "end" && d.sc) {
    const a = d.sc[0], b = d.sc[1];
    bump("matches", "matches", 1);
    if (U11W(d) > 0) { bump("wins", "wins", 1); if (a - b >= 3) bump("big", null, 1); }
    if (b === 0) bump("cs", null, 1);
    save();
  }
});

/* ---------- acciones ---------- */
function claimMain(id) {
  const m = MM.find(x => x.id === id), n = N();
  if (!m || n.m[id] || val(m.k) < m.n) return;
  n.m[id] = 1; n.prog = Math.min(PROG_MAX, n.prog + 1);
  give(m.r); save(); hud(); toast("¡Misión completa! " + rwT(m.r)); paint();
}
function claimDaily(id) {
  const m = DM.find(x => x.id === id), n = N();
  if (!m || n.dc[id] || dval(m.k) < m.n) return;
  n.dc[id] = 1; give(m.r); save(); hud(); toast("Misión diaria: " + rwT(m.r)); paint();
}
function chooseLegend(key) {
  const n = N();
  if (n.choice || !LEG[key]) return;
  n.choice = key; ui = null; save(); toast("Elegiste a " + LEG[key].n); paint();
}
function claimFinal() {
  const n = N();
  if (!n.choice || n.final || n.prog < PROG_MAX) return;
  const id = LEG[n.choice].id, inv = S.inv.navidad = S.inv.navidad || [];
  if (!inv.includes(id)) inv.push(id);
  n.final = 1; ui = { k: "got" }; save(); hud(); paint();
}

/* ---------- vistas ---------- */
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function bar() {
  const n = N(), x = Math.min(100, (S.xp / xpN(S.level)) * 100);
  const chips = [
    ['<span class="nv-co" style="--c:#ef4444"></span>', S.reds, "UCOINS"],
    ['<span class="nv-co" style="--c:#f5c542"></span>', S.gold, "Oro"],
    ['<span class="nv-co" style="--c:#38bdf8"></span>', S.pp, "Puntos de mejora"],
    ["🎟", n.tickets, "Tickets Navideños"],
    ["🎁", n.boletos, "Boletos Navideños"],
    ["❄", n.stars, "Estrellas de Navidad"]
  ].map(c => `<div class="nv-chip" title="${c[2]}">${c[0]}<b>${fmt(c[1])}</b></div>`).join("");
  return `<header class="nv-bar">
    <div class="nv-r1">
      <button class="nv-x" data-go="inicio" aria-label="Volver al menú principal">‹</button>
      <div class="nv-cur">${chips}</div>
    </div>
    <nav class="nv-tabs" aria-label="Secciones de Navidad Invernal">${SECS.map(s =>
      `<button class="nv-tab${s.id === sec ? " on" : ""}" data-nvs="${s.id}" ${s.id === sec ? 'aria-current="page"' : ""}><b>${s.ic}</b><span class="d">${s.n}</span></button>`).join("")}</nav>
  </header>`;
}

function miniCard(key, extra) {
  const d = LEG[key], p = P[d.id];
  const im = typeof imgOf === "function" && p ? imgOf(p) : null;
  const pic = im ? `<img src="${im}" alt="">` : (typeof SIL !== "undefined" ? SIL : "");
  return `<div class="nv-lc ${key}${extra || ""}"><div class="nv-lt"><b class="d">92</b><span class="d">${d.pos}</span><i>${d.flag}</i></div>
    <div class="nv-lp">${pic}</div><div class="nv-ln d">${d.n}</div></div>`;
}

function mRow(m, have, claimed, claimAttr, goTo) {
  const pct = Math.min(100, have / m.n * 100), ok = have >= m.n;
  const act = claimed ? '<span class="nv-ok" aria-label="Reclamada">✓</span>'
    : ok ? `<button class="nv-mb d" ${claimAttr}="${m.id}">RECLAMAR</button>`
    : `<button class="nv-mg" data-nvgo="${goTo}" aria-label="Ir a jugar">»</button>`;
  return `<div class="nv-mr${claimed ? " done" : ok ? " rdy" : ""}">
    <span class="nv-mi" aria-hidden="true">${m.ic}</span>
    <div class="nv-mt"><b>${m.t}</b><div class="nv-pb"><i style="width:${pct}%"></i></div><small>${rwT(m.r)}</small></div>
    <span class="nv-mc">${fmt(Math.min(have, m.n))} / ${fmt(m.n)}</span>${act}</div>`;
}

const esMovil = () => document.documentElement.classList.contains("u11-movil");
/* en celular las misiones tienen su propia pestaña y el pueblo queda libre */
function tabs() {
  const i = SECS.findIndex(s => s.id === "misiones");
  if (esMovil() && i < 0) SECS.splice(1, 0, { id: "misiones", n: "MISIONES", ic: "📋" });
  if (!esMovil()) { if (i >= 0) SECS.splice(i, 1); if (sec === "misiones") sec = "pueblo"; }
}

function pueblo() {
  const n = N();
  const list = MM.map(m => ({ m, have: val(m.k), c: !!n.m[m.id] }))
    .map(o => ({ ...o, rank: o.c ? 2 : o.have >= o.m.n ? 0 : 1 }))
    .sort((a, b) => a.rank - b.rank);
  const done = MM.filter(m => n.m[m.id]).length;
  const rows = list.map(o => mRow(o.m, o.have, o.c, "data-nvc", o.m.k === "pulls" ? "giros" : "partidos")).join("");
  const drows = DM.map(m => mRow(m, dval(m.k), !!n.dc[m.id], "data-nvd", "partidos")).join("");
  let leg;
  if (!n.choice) {
    leg = `<div class="nv-lh d">★ ELIGE TU LEYENDA</div>
      <div class="nv-lcs"><button class="nv-lb" data-nvl="forlan" aria-label="Elegir a Diego Forlán">${miniCard("forlan")}</button>
      <button class="nv-lb" data-nvl="ozil" aria-label="Elegir a Mesut Özil">${miniCard("ozil")}</button></div>
      <div class="nv-lf d">🔒 RECOMPENSA FINAL: SELECCIONA UNA LEYENDA</div>`;
  } else {
    const foot = n.final ? '<div class="nv-lf got d">✓ EN TU COLECCIÓN</div>'
      : n.prog >= PROG_MAX ? '<button class="nv-lf go-claim d" data-nvf="1">RECLAMAR LEYENDA</button>'
      : `<div class="nv-lf d">🔒 SE ENTREGA AL LLEGAR A ${PROG_MAX}</div>`;
    leg = `<div class="nv-lh d">★ TU LEYENDA</div><div class="nv-lcs one">${miniCard(n.choice)}</div>${foot}`;
  }
  return `<div class="nv-pueblo${esMovil() ? (sec === "misiones" ? " m-mis" : " m-vil") : ""}">
    <section class="nv-pn nv-mp" aria-label="Misiones principales"><h2 class="nv-ph d"><span>MISIONES PRINCIPALES</span><b>${done}/${MM.length}</b></h2><div class="nv-list">${rows}</div></section>
    <section class="nv-pn nv-md" aria-label="Misiones diarias"><h2 class="nv-ph d"><span>MISIONES DIARIAS</span></h2>
      <div class="nv-cd">Se reinician en: <b id="nv-cd">--:--:--</b></div><div class="nv-list">${drows}</div></section>
    <section class="nv-pn nv-leg${n.choice ? " picked" : ""}" aria-label="Leyenda">${leg}</section>
    <section class="nv-prog" aria-label="Progreso del evento"><div class="nv-pt d">PROGRESO DEL EVENTO</div>
      <div class="nv-pbar"><i style="width:${n.prog / PROG_MAX * 100}%"></i></div><b class="d">${n.prog} / ${PROG_MAX}</b></section>
  </div>`;
}

function scaffold(id) {
  const c = SCENES[id], n = N();
  const bal = { camino: "", regalos: `<div class="nv-bal"><b>🎁 ${fmt(n.boletos)}</b> Boletos Navideños</div>`,
    mercado: `<div class="nv-bal"><b>❄ ${fmt(n.stars)}</b> Estrellas de Navidad</div>`, gauntlet: "", arbol: "" }[id];
  return `<div class="nv-sc"><div class="nv-sct"><h1 class="d">${c.t}</h1><p>${c.d}</p>
    <div class="nv-chips">${c.chips.map(x => `<span>${x}</span>`).join("")}</div>${bal}
    <div class="nv-soon d">PRÓXIMAMENTE · ya cuentan tus recursos y tu progreso</div></div></div>`;
}

function overlay() {
  if (!ui) return "";
  if (ui.k === "conf") {
    const d = LEG[ui.id];
    return `<div class="nv-ov" role="dialog" aria-modal="true"><div class="nv-dlg">${miniCard(ui.id)}
      <div><h3 class="d">¿Elegir a ${d.n}?</h3><p>La elección es permanente: no vas a poder cambiarla después. La carta se entrega al completar el objetivo final.</p>
      <div class="nv-dbt"><button class="nv-b2 d" data-nvx="1">VOLVER</button><button class="nv-b1 d" data-nvy="${ui.id}">ELEGIR</button></div></div></div></div>`;
  }
  if (ui.k === "got") {
    const key = N().choice;
    return `<div class="nv-ov" role="dialog" aria-modal="true"><div class="nv-dlg">${miniCard(key)}
      <div><h3 class="d">¡${LEG[key].n} ya es tuyo!</h3><p>Está en tu colección y lo podés poner en tu once.</p>
      <div class="nv-dbt"><button class="nv-b1 d" data-nvx="1">GENIAL</button></div></div></div></div>`;
  }
  return "";
}

GO.navidad = function () {
  N();
  tabs();
  const body = (sec === "pueblo" || sec === "misiones" ? pueblo() : sec === "mercado" ? NVX.mercado() : sec === "camino" ? CAM.view() : sec === "regalos" ? REGALOS.view() : sec === "gauntlet" ? GAUNT.view() : sec === "arbol" ? ARBOL.view() : sec === "pase" ? PASE.view() : scaffold(sec)) + NVX.tools(sec);
  return `<div class="nv">${bar()}<main class="nv-body s-${sec}"><div class="nv-snow" aria-hidden="true"></div>${body}</main>${overlay()}</div>`;
};

/* ---------- ciclo de vida ---------- */
function paint() {
  const sc = document.querySelector("#screen .scr");
  if (!sc || cur !== "navidad") return;
  sc.innerHTML = GO.navidad();
  after();
}
function after() {
  clearInterval(tm);
  const el = document.getElementById("nv-cd");
  if (!el) return;
  const tick = () => {
    const e = document.getElementById("nv-cd");
    if (!e || cur !== "navidad") { clearInterval(tm); return; }
    const ms = msToReset();
    if (ms <= 0 || N().dd !== dayKey()) { paint(); return; }
    const s = Math.floor(ms / 1000), p = v => String(v).padStart(2, "0");
    e.textContent = p(Math.floor(s / 3600)) + ":" + p(Math.floor(s % 3600 / 60)) + ":" + p(s % 60);
  };
  tick(); tm = setInterval(tick, 1000);
}

const go0 = go;
go = function (s, a) {
  if (s === "navidad" && a) sec = a;
  if (s !== "navidad") clearInterval(tm);
  const r = go0.apply(this, arguments);
  document.body.classList.toggle("nv-on", cur === "navidad");
  if (cur === "navidad") after();
  return r;
};

document.addEventListener("click", e => {
  if (cur !== "navidad") return;
  const t = e.target.closest("[data-nvs],[data-nvc],[data-nvd],[data-nvl],[data-nvx],[data-nvy],[data-nvf],[data-nvgo]");
  if (!t) return;
  const d = t.dataset;
  if (d.nvs) { if (d.nvs !== sec) { sec = d.nvs; ui = null; paint(); } }
  else if (d.nvc) claimMain(d.nvc);
  else if (d.nvd) claimDaily(d.nvd);
  else if (d.nvl) { ui = { k: "conf", id: d.nvl }; paint(); }
  else if (d.nvx) { ui = null; paint(); }
  else if (d.nvy) chooseLegend(d.nvy);
  else if (d.nvf) claimFinal();
  else if (d.nvgo) go(d.nvgo);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && cur === "navidad" && ui) { ui = null; paint(); }
});

N(); save();
window.NAVIDAD = { paint, secs: SECS, missions: MM, daily: DM, give, rwT, state: N, go: s => go("navidad", s) };
})();
