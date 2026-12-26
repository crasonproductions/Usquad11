/* NAVIDAD INVERNAL · Parte 4: Regalos Diarios (usa Boletos Navideños, no Tickets) */
(function(){
"use strict";
const DAY=864e5;
/* Bundle especial: contenido definido */
const BUNDLE={gold:300,reds:300,pp:200,stars:5};
/* premios del tablero: [cantidad por tablero, categoría, nombre, recompensa] · suman 20 */
const PZ=[
 [3,"Básico","100 de Oro",{gold:100}],[2,"Básico","100 UCOINS",{reds:100}],
 [3,"Normal","250 de Oro",{gold:250}],[3,"Normal","250 UCOINS",{reds:250}],
 [2,"Bueno","500 de Oro",{gold:500}],[1,"Bueno","400 UCOINS",{reds:400}],[1,"Bueno","750 de Oro",{gold:750}],
 [1,"Especial","Sobre Navideño",{sobre:1}],[1,"Especial","Materiales de mejora",{pp:300}],
 [1,"Especial","Bundle especial",BUNDLE],[1,"Especial","Recursos adicionales",{stars:5,xp:200}],
 [1,"Jackpot","5 Tickets Navideños",{tickets:5}]];
const GAMES=[["free","La barrera de regalos","Meté 3 goles de 5 tiros"],["fin","Definí bajo la nieve","Meté 3 goles de 5 tiros"],["pass","Pases de Papá Noel","Acertá 3 pases de 5"],["drib","Slalom de pinos","Resistí 12 segundos con menos de 3 choques"],["spec","Encendé la estrella","Frená la estrella en la zona verde 3 veces (5 intentos)"]];
let rev=null;
function deal(){
  const a=PZ.flatMap((p,i)=>Array(p[0]).fill(i));
  for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}
  return a;
}
function R(){
  const n=NAVIDAD.state();
  if(!n.rg){n.rg={board:deal(),open:{},num:1,last:0,plays:0};save()}
  return n.rg;
}
const wait=()=>Math.max(0,R().last+DAY-Date.now());
const hms=ms=>{const s=Math.ceil(ms/1000);return[s/3600,s%3600/60,s%60].map(v=>String(v|0).padStart(2,"0")).join(":")};
const txt=r=>r.sobre?"Un jugador de GRL 78 a 89 + puntos de mejora":NAVIDAD.rwT(r);
const gift=i=>`<img class="rg-g" src="assets/navidad/regalo-${i%5}.png" alt="">`;
function view(){
  const s=R(),n=NAVIDAD.state();
  if(!rev&&Object.keys(s.open).length>=20){s.board=deal();s.open={};s.num++;save()}
  const left=20-Object.keys(s.open).length,w=wait();
  const cells=s.board.map((p,i)=>s.open[i]?`<div class="rg-c done${PZ[p][1]==="Jackpot"?" jp":""}"><b class="d">${PZ[p][2]}</b><small>✔ Abierto</small></div>`
    :`<button class="rg-c" data-rg="${i}" aria-label="Regalo ${i+1}">${gift(i)}<small>${i+1}</small></button>`).join("");
  const list=PZ.map((p,i)=>{const q=s.board.filter((x,j)=>x===i&&!s.open[j]).length;return`<li class="${q?"":"off"}${p[1]==="Jackpot"?" jp":""}"><span>${p[2]}</span><b>×${q}</b></li>`}).join("");
  return`<div class="rg">
   <section class="rg-main"><h1 class="d">Regalos Diarios</h1><p>${n.boletos?"Elegí un regalo. Cada uno cuesta 1 Boleto Navideño.":"Necesitás un Boleto Navideño para abrir un regalo."} Tablero ${s.num} · quedan ${left} de 20</p><div class="rg-grid">${cells}</div></section>
   <aside class="rg-side">
    <div class="rg-box">Boletos Navideños<b class="d">🎁 ${n.boletos}</b>
     ${w?`<span>Próximo boleto del juego en <strong data-until="${s.last+DAY}">${hms(w)}</strong></span>`:`<button class="nv-b1 d" data-rgplay="1">Fácil: ganá 1 boleto</button><button class="nv-b1 d" data-rgplay="2">Difícil: ganá 2 boletos</button><small>Minijuego sorpresa. Intentos: ${3-(s.tries||0)} de 3</small>`}</div>
    <div class="rg-box"><h2 class="d">Todavía en el tablero</h2><ul>${list}</ul></div>
    <div class="rg-box"><h2 class="d">Bundle especial</h2><span>${NAVIDAD.rwT(BUNDLE)}</span></div>
   </aside>${rev?modal():""}</div>`;
}
function modal(){
  const p=PZ[rev.p],jp=p[1]==="Jackpot";
  return`<div class="rg-ov${jp?" jp":""}" role="dialog" aria-modal="true">${jp?'<div class="rg-rays"></div>'+Array.from({length:36},(_,i)=>`<em style="left:${i*97%100}%;animation-delay:${i%9*.18}s;background:${["#facc15","#fff","#ef4444","#22c55e"][i%4]}"></em>`).join(""):""}
   <div class="rg-open">${gift(rev.i)}<div class="rg-prize"><small>${jp?"¡JACKPOT!":p[1]}</small><h3 class="d">${p[2]}</h3>${rev.pl?card(rev.pl.p,11)+`<span>${rev.pl.msg}</span>`:`<span>${txt(p[3])}</span>`}<button class="nv-b1 d" data-rgok="1">Seguir</button></div></div></div>`;
}
function pick(i){
  const s=R(),n=NAVIDAD.state();
  if(rev||s.open[i])return;
  if(n.boletos<1){toast("No tenés Boletos Navideños");return}
  n.boletos--;s.open[i]=1;const p=s.board[i],r=PZ[p][3];rev={i,p};
  if(r.sobre)rev.pl=NVX.free(1);else NAVIDAD.give(r);
  save();hud();NAVIDAD.paint();
}
function gastar(){const s=R();s.last=Date.now();s.tries=0;s.plays++}
function play(dif){
  const s=R();if(wait())return;
  if((s.tries||0)>=3){gastar();save();NAVIDAD.paint();return}
  s.tries=(s.tries||0)+1;save();
  MINIBOLETO(()=>{const g=dif?2:1;gastar();NAVIDAD.state().boletos+=g;save();hud();NAVIDAD.paint();toast(g>1?"¡Ganaste 2 Boletos Navideños!":"¡Ganaste 1 Boleto Navideño!")},
   ()=>{const q=3-R().tries;if(q<1)gastar();save();NAVIDAD.paint();toast(q<1?"Te quedaste sin boleto. Volvé mañana":q>1?`Perdiste. Te quedan ${q} intentos`:"Perdiste. Te queda 1 intento")},dif);
}
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-rg],[data-rgplay],[data-rgok]");if(!t||cur!=="navidad")return;
  if(t.dataset.rg!=null)pick(+t.dataset.rg);else if(t.dataset.rgplay)play(t.dataset.rgplay==="2");else{rev=null;NAVIDAD.paint()}
});
window.REGALOS={view,prizes:PZ};
})();
