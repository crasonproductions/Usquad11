/* ANIMACIONES DE RECOMPENSAS: compara la partida antes y después de cada hud() y muestra lo ganado.
   Orden: 1) una sola apertura de cajas  2) jugadores uno por uno  3) resumen de todo lo demás. */
(function(){
"use strict";
const A="assets/navidad/",RES={reds:["UCOINS",A+"ic-ucoin.png"],gold:["Oro",A+"pase/oro.png"],pp:["Puntos de mejora",A+"ic-puntos.png"],
  stars:["Estrellas",A+"ic-estrella.png"],tickets:["Tickets",A+"ic-ticket.png"],boletos:["Boletos",A+"ic-regalo.png"]};
function snap(){
  const n=NAVIDAD.state(),v={},inv={};
  for(const k in RES)v[k]=(k in S?S[k]:n[k])||0;
  for(const b in S.spins)v["spin:"+b]=S.spins[b];
  for(const i in S.items)v["item:"+i]=S.items[i];
  Object.values(S.inv).flat().forEach(id=>inv[id]=(inv[id]||0)+1);
  return{v,inv,level:S.level};
}
/* partidas guardadas: el ticket de Bienvenida pasa a ser un Ticket Navideño */
const w=S.mail.find(m=>m.id==="welcome");
if(w&&w.spins?.bienvenida){if(!w.claimed)w.tickets=1;delete w.spins.bienvenida;save()}
if(S.spins.bienvenida){NAVIDAD.state().tickets+=S.spins.bienvenida;delete S.spins.bienvenida;save()}
let old=snap(),wait=0,boxes=[];
const hud0=window.hud;
window.hud=function(){hud0();if(!wait)wait=setTimeout(flush)};
function flush(){
  wait=0;const now=snap(),a=old;old=now;const bx=boxes;boxes=[];
  if(window.U11TUTQ&&U11TUTQ())return;
  /* los giros y los Regalos Diarios ya tienen su propia animación */
  if($("#gacha").style.display&&$("#gacha").style.display!=="none"||document.querySelector(".rg-ov"))return;
  const items=[],players=[];
  if(now.level>a.level)items.push(["¡Nivel "+now.level+"!","+"+(now.level-a.level),null,"⬆"]);
  for(const k in now.v){const d=now.v[k]-(a.v[k]||0);if(d<=0)continue;
    if(RES[k])items.push([RES[k][0],"+"+fmt(d),RES[k][1]]);
    else if(k.startsWith("spin:"))items.push(["Giros "+(BX[k.slice(5)]?.n||""),"×"+d,null,"🎟"]);
    else items.push([ECON.xp.find(x=>x.id===k.slice(5))?.n||"Artículo","×"+d,null,"📦"])}
  for(const id in now.inv)for(let i=a.inv[id]||0;i<now.inv[id];i++)if(P[id])players.push(P[id]);
  if(!items.length&&!players.length&&!bx.length)return;
  document.getElementById("toast").classList.remove("show");
  const rest=()=>players.length?play(players,()=>items.length&&summary(items)):items.length&&summary(items);
  bx.length?openBoxes(bx,rest):rest();
}
function overlay(html){
  document.getElementById("rw")?.remove();
  document.body.insertAdjacentHTML("beforeend",`<div id="rw" role="dialog" aria-modal="true">${html}</div>`);
  return document.getElementById("rw");
}
function openBoxes(bx,done){
  const n=bx.length,o=overlay(`<button class="rw-box" aria-label="Abrir"><img src="${bx[n-1]}" alt=""></button><h2 class="d">${n>1?n+" cajas":"Tu caja"}</h2><p>Tocá para abrir</p>`);
  const b=o.querySelector(".rw-box");
  b.onclick=()=>{b.onclick=null;b.classList.add("go");try{ac();SFX.rumble(2)}catch(e){}
    setTimeout(()=>{o.classList.add("boom");try{SFX.hit(2)}catch(e){}},900);
    setTimeout(()=>{o.remove();done()},1300)};
}
function play(list,done){
  const g=document.getElementById("gacha");
  G={res:list,i:0,box:BOXES[0].id};ac();g.style.display="block";reveal();
  const mo=new MutationObserver(()=>{if(g.style.display==="none"){mo.disconnect();done()}});
  mo.observe(g,{attributes:true,attributeFilter:["style"]});
}
function summary(items){
  const o=overlay(`<div class="rw-rays"></div><h2 class="d">${items.length>1?"Todo lo que ganaste":"¡Ganaste!"}</h2>
  <ul>${items.map(([n,q,img,ic],i)=>`<li style="animation-delay:${.15+i*.18}s">${img?`<img src="${img}" alt="">`:`<i>${ic}</i>`}<b class="d">${q}</b><span>${n}</span></li>`).join("")}</ul><button class="go d">SEGUIR</button>`);
  try{ac();SFX.hit(1)}catch(e){}
  o.querySelector(".go").onclick=()=>o.remove();
}
window.RECOMPENSAS={box:img=>boxes.push(img)};

})();
