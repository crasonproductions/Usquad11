/* NAVIDAD INVERNAL · Parte 5: Mercado de Invierno. Solo se paga con Estrellas de Navidad.
   Compras guardadas en S.nav.mk = {idProducto: cantidad}. */
(function(){
"use strict";
const D="assets/navidad/",M=D+"mercado/";
/* cartas exclusivas */
[["drogba","Didier Drogba","Drogba","DC",89,"CI"],["chiesa","Federico Chiesa","Chiesa","MD",88,"IT"],["seedorf","Clarence Seedorf","Seedorf","MC",87,"NL"]].forEach(([k,name,sn,pos,grl,nat])=>{
  const id="mkt:"+k;
  P[id]={id,name,sn,pos,sec:SEC[pos]||[],rar:"leyenda",grl,max:grl,nat,real:1,box:"mercado",noTrain:1,art:1};
  ART.players[id]=M+"carta-"+k+".jpg";ARTF.add(id);
});
const STALLS={
  res:{n:"Monedas y recursos",c:"#b42318",d:"Oro, UCOINS y material para entrenar"},
  sob:{n:"Sobres",c:"#14703f",d:"Jugadores al instante"},
  gir:{n:"Giros de banner",c:"#1d4ed8",d:"Un giro en el banner que elijas"},
  jug:{n:"Jugadores exclusivos",c:"#8a5a00",d:"Solo se consiguen en este mercado"}
};
const ITEMS=[
  {id:"oro",s:"res",n:"300 Oro",p:10,max:5,r:{gold:300}},
  {id:"uc",s:"res",n:"300 UCOINS",p:15,max:5,r:{reds:300}},
  {id:"mat",s:"res",n:"Material de entrenamiento",p:20,max:5,r:{pp:300},t:"300 puntos de mejora"},
  {id:"snav",s:"sob",n:"Sobre Navideño",p:35,max:5,pack:1,t:"GRL 78–82: 92% · 83–86: 7,7% · 87–89: 0,3%"},
  {id:"sesp",s:"sob",n:"Sobre Especial",p:60,max:3,pack:2,t:"GRL 83–86: 98% · 87–88: 1,7% · 89: 0,3%"},
  {id:"giro",s:"gir",n:"Giro de banner",p:80,max:3,spin:1,t:"Elegís el banner al comprar"},
  {id:"drogba",s:"jug",n:"Didier Drogba",p:150,max:1,card:"didier-drogba",t:"DC · GRL 89"},
  {id:"chiesa",s:"jug",n:"Federico Chiesa",p:100,max:1,card:"federico-chiesa",t:"MD · GRL 88"},
  {id:"seedorf",s:"jug",n:"Clarence Seedorf",p:50,max:1,card:"clarence-seedorf",t:"MC · GRL 87"}
];
const BANNERS=()=>BOXES.filter(b=>b.id!=="bienvenida"&&b.id!=="navidena");
let stall=null,dlg=null,anim=true;
const bought=()=>NAVIDAD.state().mk||(NAVIDAD.state().mk={});
const owned=i=>i.card&&(S.inv.navidad||[]).includes("mkt:"+i.id);
const left=i=>owned(i)?0:Math.max(0,i.max-(bought()[i.id]||0));
const img=(f,c="")=>`<img class="${c}" src="${D+f}.png" alt="">`;
function art(i){
  if(i.card)return `<img class="mk-card" src="${M+i.card}-efhub.png" alt="Carta de ${i.n}, ${i.t}">`;
  if(i.pack!=null)return `<div class="mk-pack p${i.pack}">${img(i.pack===1?"ic-arbol":"ic-estrella")}<b class="d">${i.pack===1?"NAVIDEÑO":"ESPECIAL"}</b></div>`;
  if(i.spin)return `<div class="mk-wheel">${img("balon-0")}</div>`;
  if(i.id==="mat")return `<div class="mk-pile">${img("cono-0")}${img("ic-puntos")}${img("cono-2")}</div>`;
  const f=i.id==="oro"?"ic-oro":"ic-ucoin";return `<div class="mk-pile">${img(f)}${img(f)}${img(f)}</div>`;
}
function product(i){
  const l=left(i);
  return `<article class="mk-it k-${i.s}${l?"":" out"}"><div class="mk-art">${art(i)}</div><h3 class="d">${i.n}</h3>${i.t?`<p>${i.t}</p>`:""}
    <small>${owned(i)?"Ya está en tu colección":l?`Quedan ${l} de ${i.max}`:"Límite alcanzado"}</small>
    <button class="mk-buy d" data-mk="ask:${i.id}" ${l?"":"disabled"}>${l?`Comprar ❄ ${i.p}`:"Agotado"}</button></article>`;
}
function street(){
  const show={res:["ic-oro","ic-ucoin","cono-0"],gir:["balon-0","balon-2"]};
  return `<div class="mk-street">${Object.entries(STALLS).map(([k,s])=>`<button class="mk-st" style="--a:${s.c}" data-mk="open:${k}">
    <span class="mk-sign d">${s.n}</span><span class="mk-roof"></span><span class="mk-lights"></span>
    <span class="mk-win">${k==="jug"?ITEMS.filter(i=>i.card).map(i=>`<img class="mk-mini" src="${M+i.card}-efhub.png" alt="">`).join(""):k==="sob"?art(ITEMS[3])+art(ITEMS[4]):show[k].map(f=>img(f)).join("")}</span>
    <span class="mk-counter">${s.d}<b>Desde ❄ ${Math.min(...ITEMS.filter(i=>i.s===k).map(i=>i.p))}</b></span></button>`).join("")}</div>`;
}
function dialog(){
  if(!dlg)return "";
  const i=ITEMS.find(x=>x.id===dlg.id),st=NAVIDAD.state().stars;
  let body,btn;
  if(dlg.k==="no"){body=`<h3 class="d">No te alcanzan las estrellas</h3><p>${i.n} cuesta ❄ ${i.p} y tenés ❄ ${st}. Te faltan ❄ ${i.p-st}. Ganá más con las misiones del Pueblo.</p>`;btn='<button class="mk-buy d" data-mk="close">Entendido</button>'}
  else if(dlg.k==="ok"){const pl=dlg.pl;body=`<h3 class="d">¡Compra lista!</h3>${pl?card(pl.p,14)+`<p>${pl.p.name} · ${pl.msg}</p>`:`${art(i)}<p>${dlg.msg}</p>`}`;
    btn=(i.spin?`<button class="mk-alt d" data-mk="spin">Ir a girar</button>`:"")+'<button class="mk-buy d" data-mk="close">Seguir comprando</button>'}
  else{body=`<h3 class="d">¿Comprar ${i.n}?</h3>${art(i)}${i.spin?`<div class="mk-ban">${BANNERS().map(b=>`<button class="${dlg.box===b.id?"on":""}" data-mk="box:${b.id}" aria-pressed="${dlg.box===b.id}">${b.n}</button>`).join("")}</div>`:""}<p>Precio: ❄ ${i.p}. Te van a quedar ❄ ${st-i.p}.</p>`;
    btn=`<button class="mk-alt d" data-mk="close">Cancelar</button><button class="mk-buy d" data-mk="yes">Confirmar compra</button>`}
  return `<div class="mk-ov"><div class="mk-dlg" role="dialog" aria-modal="true">${body}<div class="mk-row">${btn}</div></div></div>`;
}
function view(){
  const s=STALLS[stall],a=anim?" in":"";anim=false;
  return `<div class="mk"><div class="mk-scroll"><header class="mk-top">${s?`<button class="mk-alt d" data-mk="back">‹ Mercado</button>`:""}<h1 class="d">${s?s.n:"Mercado de Invierno"}</h1>
    <div class="mk-bal d" aria-live="polite">❄ ${NAVIDAD.state().stars}<small>Estrellas de Navidad</small></div></header>
    ${s?`<div class="mk-shelf${a}" style="--a:${s.c}"><span class="mk-lights"></span>${ITEMS.filter(i=>i.s===stall).map(product).join("")}</div>`:`<div class="mk-wrap${a}">${street()}</div>`}</div>${dialog()}</div>`;
}
function buy(){
  const i=ITEMS.find(x=>x.id===dlg.id),n=NAVIDAD.state(),box=dlg.box;
  if(!left(i)){dlg=null;return}
  if(n.stars<i.p){dlg={k:"no",id:i.id};return}
  if(i.spin&&!box){toast("Elegí un banner");return}
  const c=bought(),had=c[i.id]||0;
  n.stars-=i.p;c[i.id]=had+1;
  let pl=null,msg="";
  if(i.pack!=null){
    const prev=NVX.peek(),r=NVX.shop(i.pack);
    if(r===prev){n.stars+=i.p;c[i.id]=had;dlg=null;save();return}
    pl=r;
  }else if(i.card){(S.inv.navidad=S.inv.navidad||[]).push("mkt:"+i.id);msg=i.n+" ya está en tu colección."}
  else if(i.spin){S.spins[box]=(S.spins[box]||0)+1;msg="1 giro en el banner "+BX[box].n+".";ticketSobrante(box)}
  else{NAVIDAD.give(i.r);msg="Se acreditó: "+(i.t||i.n)+"."}
  save();hud();dlg={k:"ok",id:i.id,pl,msg,box};
}
document.addEventListener("click",e=>{
  if(e.target.closest("[data-nvs]")){stall=dlg=null;anim=true;return}
  const t=e.target.closest("[data-mk]");if(!t||cur!=="navidad")return;
  const [k,v]=t.dataset.mk.split(":");
  if(k==="open"){stall=v;anim=true}
  else if(k==="back"){stall=null;anim=true}
  else if(k==="ask"){const i=ITEMS.find(x=>x.id===v);dlg={k:NAVIDAD.state().stars<i.p?"no":"ask",id:v}}
  else if(k==="box")dlg.box=v;
  else if(k==="yes"){if(dlg&&dlg.k==="ask")buy()}
  else if(k==="close")dlg=null;
  else if(k==="spin"){const b=dlg.box;dlg=null;go("caja",b);return}
  NAVIDAD.paint();
},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&cur==="navidad"&&dlg){dlg=null;NAVIDAD.paint()}});
NVX.mercado=view;
})();
