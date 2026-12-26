/* PASE ESTELAR: 100 niveles. El nivel del pase es el nivel de la cuenta. */
(function(){
"use strict";
const D="assets/navidad/pase/",MAX=100,PRICE=500000;
[["saliba","William Saliba","Saliba","DFC",87,"FR"],["suarez","Luis Suárez","Suárez","DC",90,"UY"],["iniesta","Andrés Iniesta","Iniesta","MC",91,"ES"],["zico","Zico","Zico","MCO",91,"BR"],["cannavaro","Fabio Cannavaro","Cannavaro","DFC",94,"IT"]].forEach(([k,name,sn,pos,grl,nat])=>{
  const id="pas:"+k;P[id]={id,name,sn,pos,sec:SEC[pos]||[],rar:"leyenda",grl,max:Math.min(101,grl+5),nat,real:1,box:"mercado",art:1};ART.players[id]=D+k+".jpg";ARTF.add(id)});
const CARDS={p1:"saliba",f50:"suarez",p50:"iniesta",f100:"zico",p100:"cannavaro"};
const BOX=[["Caja básica",[[60,{reds:100}],[25,{pp:25}],[15,{gold:20}]]],["Caja especial",[[50,{reds:300}],[30,{pp:100}],[20,{gold:60}]]],["Caja de élite",[[50,{reds:800}],[30,{pp:250}],[20,{gold:150}]]]];
const PACKS=[["Sobre Copo","75% 70-79, 22% 80-84, 3% 85-87"],["Sobre Regalo","55% 78-82, 35% 83-86, 10% 87-89"],["Sobre Estrella","55% 83-86, 37% 87-89, 8% 90-92"]];
const st=()=>{const n=NAVIDAD.state();return n.pass=n.pass||{xp:0,prem:0,got:[]}};
const level=()=>Math.min(MAX,S.level);
const pct=()=>level()<MAX?S.xp/xpN(S.level)*100:100;
// Totales fijos por fila (sin contar las cajas): [gratis, premium]
const TOTAL={reds:[10000,20000],gold:[10000,20000],pp:[5000,10000]};
function slot(l,prem){
  const k=(prem?"p":"f")+l;if(CARDS[k])return{card:"pas:"+CARDS[k]};
  const t=[20,40,50,70,90,100].findIndex(x=>l<=x),tier=t<2?0:t<4?1:2,i=(l+(prem?2:0))%5;
  if(l%10===0)return{pack:Math.min(2,tier+(prem?1:0))};
  return[{res:"reds",w:t+1},{box:tier},{res:"gold",w:t+1},{res:"pp",w:t+1},l%2?{box:tier}:{pack:tier}][i];
}
const AMT={};
for(const prem of [0,1])for(const res in TOTAL){
  const a=[];for(let l=1;l<=MAX;l++){const r=slot(l,prem);if(r.res===res)a.push([l,r.w])}
  const sum=a.reduce((n,x)=>n+x[1],0);let left=TOTAL[res][prem];
  a.forEach(([l,w],n)=>{const v=n===a.length-1?left:Math.round(TOTAL[res][prem]*w/sum/10)*10;left-=v;AMT[prem+res+l]=v});
}
function reward(l,prem){if(l===30)return{dt:prem?"klopp":"wenger"};const r=slot(l,prem);if(l===29)return Object.assign({},r,{plus:slot(30,prem).pack});return r.res?{[r.res]:AMT[(prem?1:0)+r.res+l]}:r}
function info(r){
  if(r.dt)return["img/dts/"+r.dt+".webp","DT "+DTS.DT[r.dt][0]];
  if(r.plus!=null){const[i,n]=info({...r,plus:null});return[i,n+" + "+PACKS[r.plus][0]]}
  if(r.card){const p=P[r.card];return[D+r.card.slice(4)+".jpg",p.sn+" "+grlOf(p)]}
  if(r.box!=null)return[D+"c"+r.box+".png",BOX[r.box][0]];
  if(r.pack!=null)return[D+"s"+r.pack+".png",PACKS[r.pack][0]];
  if(r.reds)return["assets/navidad/ic-ucoin.png",r.reds+" UCOINS"];
  if(r.gold)return[D+"oro.png",r.gold+" Oro"];
  return["assets/navidad/ic-puntos.png",r.pp+" puntos"];
}
const pending=()=>{const s=st(),a=[];for(let l=1;l<=level();l++)for(const k of s.prem?["f","p"]:["f"])if(!s.got.includes(k+l))a.push(k+l);return a};
function claim(key){
  if(!pending().includes(key))return"";
  st().got.push(key);let r=reward(+key.slice(1),key[0]==="p"),plus=r.plus,extra="";if(plus!=null){r={...r,plus:null};const x=NVX.free(plus);if(x)extra=" + "+x.p.name}
  let txt=info(r)[1];
  if(r.dt){window.DTS&&setTimeout(DTS.sync,0)}
  else if(r.card){(S.inv.navidad=S.inv.navidad||[]).push(r.card)}
  else if(r.pack!=null){const x=NVX.free(r.pack);if(x)txt+=": "+x.p.name}
  else{if(r.box!=null){window.RECOMPENSAS?.box(info(r)[0]);let n=Math.random()*100;r=BOX[r.box][1].find(o=>(n-=o[0])<0)[1];txt+=": "+info(r)[1]}NAVIDAD.give(r)}
  return txt+extra;
}
function exp(n){addXp(n);save();hud();paint()}
function buy(){
  const s=st();if(s.prem)return;
  if(S.reds<PRICE)return toast("Te faltan UCOINS: el Pase Premium cuesta "+PRICE.toLocaleString("es-AR"));
  S.reds-=PRICE;s.prem=1;save();hud();toast("¡Pase Premium activado!");paint();
}
const UC=`<img src="assets/navidad/ic-ucoin.png" alt="UCOINS">`;
const buyBtn=()=>st().prem?`<b class="ps-has">✔ Premium activo</b>`:`<button class="ps-buy" data-ps="buy"><span>PASE PREMIUM</span><b>${UC}${PRICE.toLocaleString("es-AR")}</b></button>`;
const paint=()=>{if(cur==="pase"){const x=document.querySelector(".ps"),y=x?x.scrollTop:0;go("pase");document.querySelector(".ps").scrollTop=y}};
const close=()=>document.getElementById("psm")?.remove();
function detail(key){
  close();const prem=key[0]==="p",l=+key.slice(1),r=reward(l,prem),[img,name]=info(r),got=st().got.includes(key),can=pending().includes(key);
  let body;
  const odds=o=>`<ul>${o.map(([p,x])=>`<li><span>${info(x)[1]}</span><b>${p}%</b></li>`).join("")}</ul>`;
  if(r.card){const p=P[r.card],c=classic(p);body=`${card(p,22)}<h3 class="d">${p.name} ${flag(p.nat)}</h3><p>${p.pos}${p.sec.length?" · también "+p.sec.join(", "):""} · GRL ${p.grl}</p><ul class="ps-st">${["Ritmo","Tiro","Pase","Regate","Defensa","Físico"].map((n,i)=>`<li><span>${n}</span><b>${c[i]}</b></li>`).join("")}</ul>`}
  else if(r.dt){const d=DTS.DT[r.dt];body=`<img class="ps-big dt-big" src="${img}" alt=""><h3 class="d">${d[0]}</h3><p>Entrenador · ${d[1]}</p>`}
  else{body=`<img class="ps-big" src="${img}" alt=""><h3 class="d">${name}</h3>`;
    if(r.box!=null)body+=`<p>Al reclamarla te toca uno de estos premios:</p>${odds(BOX[r.box][1])}`;
    else if(r.pack!=null)body+=`<p>1 jugador. Probabilidad por GRL:</p><ul>${PACKS[r.pack][1].split(", ").map(t=>{const[a,b]=t.split(" ");return`<li><span>GRL ${b}</span><b>${a}</b></li>`}).join("")}</ul>`;
    else body+=`<p>Se suma directo a tu cuenta.</p>`}
  const why=got?"Ya reclamado":prem&&!st().prem?"Necesitás el Pase Premium":"Se desbloquea en el nivel "+l;
  document.body.insertAdjacentHTML("beforeend",`<div id="psm"><div class="${prem?"p":"f"}" role="dialog"><small>NIVEL ${l} · ${prem?"PREMIUM":"GRATIS"}</small>${body}
  ${can?`<button class="ps-all" data-ps="take:${key}">RECLAMAR</button>`:`<p class="ps-why">${why}</p>`}<button class="ps-x" data-ps="close">Cerrar</button></div></div>`);
}
function view(){
  const s=st(),L=level(),pend=pending();
  const cell=(l,k)=>{const r=reward(l,k==="p"),[img,name]=info(r),key=k+l,got=s.got.includes(key),can=pend.includes(key);
    return`<button class="ps-c ${k}${got?" got":can?" can":""}${r.card||r.dt?" star":""}${r.dt?" dtc":""}" data-ps="c:${key}"><img src="${img}" alt="" loading="lazy"><span>${name}</span><small>${got?"Reclamado":can?"RECLAMAR":k==="p"&&!s.prem?"Premium":"Nivel "+l}</small></button>`};
  setTimeout(()=>{const t=document.querySelector(".ps-track"),c=t&&t.children[Math.max(0,(+pend[0]?.slice(1)||L||1)-1)];if(c)t.scrollLeft=c.offsetLeft-t.offsetLeft-8});
  return`<div class="ps"><header><img src="${D}emblema.png" alt=""><img class="ps-t" src="${D}titulo.png" alt="Pase Estelar">
  <div><b>Nivel ${L} / ${MAX}</b><progress max="100" value="${pct()}"></progress><small>${L<MAX?fmt(S.xp)+" / "+fmt(xpN(S.level))+" XP":"Completado"}</small></div>${buyBtn()}
  <button class="ps-all" data-ps="all" ${pend.length?"":"disabled"}>Reclamar todo (${pend.length})</button></header>
  <div class="ps-row"><div class="ps-side"><img src="${D}free.png" alt="Pase Gratis"><img src="${D}prem.png" alt="Pase Premium"></div>
  <div class="ps-track">${Array.from({length:MAX},(_,i)=>`<div class="${i<L?"on":""}"><i>${i+1}</i>${cell(i+1,"f")}${cell(i+1,"p")}</div>`).join("")}</div></div>
  <details><summary>Cómo sumar XP y probabilidades</summary><p>El nivel del pase es tu nivel de cuenta: toda la XP cuenta, también la de la tienda. Ganar un partido 300, empatar 200, perder 120. Cada premio de evento con estrellas suma 100.</p>${BOX.map(([n,o])=>`<p>${n}: ${o.map(([p,r])=>p+"% "+info(r)[1]).join(", ")}</p>`).join("")}${PACKS.map(([n,o])=>`<p>${n} (GRL): ${o}</p>`).join("")}</details></div>`;
}
window.PASE={view,exp,status:()=>({level:level(),pct:pct(),count:pending().length})};
GO.pase=view;
const give=NAVIDAD.give;NAVIDAD.give=r=>{give(r);if(r.stars)exp(100)};
let last=0;
addEventListener("message",e=>{const d=e.data;if(!d||!d.u11||d.k!=="end"||!d.sc||U11.getEvc()?.rep||Date.now()-last<5000)return;last=Date.now();exp([120,200,300][U11W(d)+1])});
document.addEventListener("click",e=>{if(e.target.id==="psm")return close();
  const t=e.target.closest("[data-ps]");if(!t){if(e.target.closest("[data-go]"))close();return}const[a,k]=t.dataset.ps.split(":");
  if(a==="buy")return buy();if(a==="c")return detail(k);if(a==="close")return close();
  close();const got=(a==="all"?pending():[k]).map(claim).filter(Boolean);
  if(got.length){save();hud();toast(got.length>1?got.length+" recompensas reclamadas":"Recibiste "+got[0]);paint()}});
hud();
})();
