/* Navidad Invernal: cartas, iconos, sobres del Mercado */
(function(){
"use strict";
const D="assets/navidad/";
[["forlan"],["ozil"]].forEach(([k])=>{const id="nav:"+k;ART.players[id]=D+k+".jpg";ARTF.add(id);P[id].art=1;P[id].sn=P[id].sn||P[id].name.split(" ").pop()});
[["maradona","Diego Maradona","SD",88,"AR"],["vanbasten","Marco van Basten","DC",87,"NL"],["nedved","Pavel Nedvěd","MI",86,"CZ"],["lampard","Frank Lampard","MC",85,"EN"],["figo","Luís Figo","ED",85,"PT"],["cech","Petr Čech","POR",84,"CZ"]].forEach(([k,name,pos,grl,nat])=>{
  const id="chr:"+k;
  P[id]={id,name,sn:name.split(" ").slice(1).join(" "),pos,sec:SEC[pos]||[],rar:"leyenda",grl,max:grl,nat,real:1,box:"chronicles",noTrain:1,art:1};
  ART.players[id]=D+k+".jpg";ARTF.add(id);
});

/* iconos: reemplazan los emojis de monedas y recursos en todo el juego */
const IC={"🔴":"ucoin","🟡":"oro","🔷":"puntos","🎟":"ticket","🎁":"regalo","❄":"estrella","🏆":"trofeo","🎄":"arbol","⚽":"balon"};
const RX=/(🔴|🟡|🔷|🎟|🎁|❄|🏆|🎄|⚽)\uFE0F?/u;
function swap(root){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),list=[];
  while(w.nextNode())if(RX.test(w.currentNode.nodeValue))list.push(w.currentNode);
  list.forEach(t=>{if(t.parentNode.closest("script,style,textarea,option,svg"))return;
    const f=document.createDocumentFragment();
    t.nodeValue.split(new RegExp(RX.source,"gu")).forEach(s=>{if(IC[s]){const i=new Image();i.src=D+"ic-"+IC[s]+".png";i.alt=s;i.className="nvic";f.append(i)}else if(s)f.append(s)});
    t.replaceWith(f)});
}
new MutationObserver(()=>swap(document.body)).observe(document.body,{childList:true,subtree:true,characterData:true});
swap(document.body);

/* sobres: [estrellas, nombre, icono, [probabilidad,min,max]..., puntos extra, puntos por repetido] */
const PK=[
 [3,"Sobre Copo","bola",[[75,70,79],[22,80,84],[3,85,87]],25,100],
 [7,"Sobre Regalo","regalo",[[55,78,82],[35,83,86],[10,87,89]],75,200],
 [12,"Sobre Estrella","globo",[[55,83,86],[37,87,89],[8,90,92]],150,350]];
/* probabilidades de los sobres COMPRADOS en el Mercado: máximo GRL 89 */
const SHOP={1:[[92,78,82],[7.7,83,86],[0.3,87,89]],2:[[98,83,86],[1.7,87,88],[0.3,89,89]]};
let last=null;
function dupMsg(p,v){const d=document.createElement("div");d.className="dupm";d.textContent="Carta duplicada ("+p.name+"): +"+fmt(v)+" UCOINS";document.body.appendChild(d);setTimeout(()=>d.remove(),4000)}
function open(i,free,shop){
  const [cost,,,base,extra,dup]=PK[i],odds=(shop&&SHOP[i])||base,n=NAVIDAD.state();
  if(!free&&n.stars<cost){toast("Te faltan Estrellas de Navidad");return}
  let r=Math.random()*100,t=odds.find(o=>(r-=o[0])<0)||odds[0];
  const pool=Object.values(P).filter(p=>!/^(nav|chr|mkt|bundle|tienda|ultimate|n_regalo|pas|potw):/.test(p.id)&&p.grl>=t[1]&&p.grl<=t[2]);
  if(!pool.length){toast("No hay jugadores disponibles en ese rango");return}
  const p=pool[Math.random()*pool.length|0],coins=dupPay(p),inv=S.inv.navidad=S.inv.navidad||[];
  if(!free)n.stars-=cost;S.pulls=(S.pulls||0)+1;S.pp+=extra;inv.push(p.id);
  last={p,msg:(coins?"Carta duplicada: +"+fmt(coins)+" UCOINS":"¡Nuevo!")+" · +"+extra+" puntos de mejora"};if(coins)dupMsg(p,coins);save();hud();NAVIDAD.paint();
}
const tools=sec=>(sec==="pueblo"?'<button class="nvx-v" data-ver="1">VER PUEBLO</button>':"");;
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-ver]");if(!t)return;
  t.closest(".nv-body").classList.toggle("nvx-hide");
});
window.NVX={peek:()=>last,tools,free:i=>{open(i,1);return last},shop:i=>{open(i,1,1);return last}};
})();
