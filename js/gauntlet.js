/* NAVIDAD INVERNAL · Parte 6: Gauntlet Navideño.
   S.nav.gt = expedición actual {num, i: partidos ganados, used: {futbolista: partidos}}
   S.nav.gtBest = máximo alcanzado: cada hito se paga una sola vez. */
(function(){
"use strict";
const K="assets/navidad/kit/",MAX=5;
/* [dificultad, color, GRL mín, GRL máx, IA, duración] */
const F=[["Fácil","#22c55e",65,74,0,0],["Media","#3b82f6",75,83,1,0],["Difícil","#a855f7",84,89,1,0],["Élite","#f97316",89,94,2,0],["Final","#ef4444",93,101,2,1]];
const fase=i=>F[i===19?4:i<5?0:i<10?1:i<15?2:3];
const RV=["Duendes FC,Renos del Pueblo,Turrón Athletic,Campanas United,Pinos Blancos","Lobos de Escarcha,Glaciar CF,Osos Polares,Aurora Boreal,Ventisca SC","Milan 1989,Barça 2009,Madrid 2002,Arsenal 2004,Inter 2010","Titanes del Hielo,Cometas FC,Reyes del Invierno,Corona Polar","Leyendas de la Navidad"].join(",").split(",");
const H={3:{gold:200,stars:5},5:{reds:10000,stars:10},8:{pp:300},10:{stars:15,pack:1},13:{gold:500,reds:10000},15:{stars:20,pack:2},18:{pp:600,stars:20},20:{gold:1500,reds:30000,stars:50,pack:2}};
const rtxt=r=>[NAVIDAD.rwT(r),r.pack&&"🎁 Sobre "+(r.pack===1?"Navideño":"Especial")].filter(Boolean).join(" · ");
let dlg=null;
const G=()=>{const n=NAVIDAD.state();return n.gt||(n.gt={num:1,i:0,used:{}})};
const best=()=>NAVIDAD.state().gtBest||0;
const uses=p=>G().used[p.name]||0;
/* una carta por futbolista (la mejor) */
function squad(){const m=new Map();owned().forEach(p=>{const o=m.get(p.name);if(!o||grlOf(p)>grlOf(o))m.set(p.name,p)});return[...m.values()].sort((a,b)=>grlOf(b)-grlOf(a))}
function auto(f){
  const free=squad().filter(p=>uses(p)<MAX),slots=Array(11).fill(null),F=FM[f];
  const fill=ok=>F.forEach(([pos],k)=>{if(slots[k])return;const j=free.findIndex(p=>ok(p,pos));if(j>=0)slots[k]=free.splice(j,1)[0].id});
  free.flatMap(p=>F.map(([pos],k)=>can(p,pos)?[grlAt(p,pos),k,p]:null).filter(Boolean)).sort((a,b)=>b[0]-a[0]).forEach(([,k,p])=>{const j=free.indexOf(p);if(!slots[k]&&j>=0){slots[k]=p.id;free.splice(j,1)}});
  fill((p,pos)=>pos!=="POR"&&p.pos!=="POR");
  return slots;
}
const mini=(p,extra="")=>`<div class="gt-c${uses(p)>=MAX?" out":""}">${card(p,9)}<b>${uses(p)>=MAX?"Agotado":uses(p)+"/"+MAX}</b>${extra}</div>`;
function node(k){
  const g=G(),f=fase(k),done=k<g.i,now=k===g.i;
  const ic=done?(k>=5&&k<10?"cono-ok":"ganado"):k===19?"final":now?"actual":k<5?"actual":k<10?"cono":"corona";
  return `<button class="gt-n${now?" now":""}${done?" done":""}${ic==="cono"?" cn":""}" style="--c:${f[1]};grid-area:${k<10?1:2}/${k<10?k+1:20-k}" data-gt="info:${k}" aria-label="Partido ${k+1}, ${RV[k]}, ${f[0]}"><span><i>${k+1}</i><img src="${K+ic}.png" alt=""></span><small>${H[k+1]?"🎁 ":""}${RV[k]}</small></button>`;
}
function view(){
  const g=G(),all=squad(),av=all.filter(p=>uses(p)<MAX),out=all.filter(p=>uses(p)>=MAX),next=Object.keys(H).map(Number).find(h=>h>Math.max(best(),g.i)),done=g.i>=20;
  return `<div class="gt"><div class="gt-s">
  <header class="gt-top"><p>Superá 20 partidos seguidos y ganá premios.</p>
   <div class="gt-box gt-head"><div>Tu progreso<b class="d">${g.i} / 20</b><small>Expedición ${g.num}</small></div><div>Próxima recompensa<span>${next?`${rtxt(H[next])}<br>en el partido ${next}`:"Ya cobraste todos los hitos"}</span></div></div></header>
  <div class="gt-path">${[...Array(20).keys()].map(node).join("")}</div>
  <div class="gt-bot">
   <section class="gt-box gt-rule"><h3 class="d">Regla de los ${MAX} partidos</h3><p>Cada futbolista puede jugar hasta ${MAX} partidos por expedición.</p><p>Disponibles: <b>${av.length}</b><br>Agotados: <b>${out.length}</b></p><button class="gt-b" data-gt="new">Nueva expedición</button></section>
   <section class="gt-box gt-sq"><h3 class="d">Tu plantilla disponible</h3><div class="gt-strip">${[...av,...out].map(p=>mini(p)).join("")||"<p>Todavía no tenés futbolistas.</p>"}</div></section>
   <section class="gt-box gt-dif"><h3 class="d">Dificultad por fases</h3>${["1-5","6-10","11-15","16-19","20"].map((r,i)=>`<p><i style="background:${F[i][1]}"></i>${i<4?"Partidos":"Partido"} ${r}<b style="color:${F[i][1]}">${F[i][0]}</b></p>`).join("")}</section>
   <div class="gt-act">${done?'<b class="d">¡Gauntlet conquistado!</b>':`<button class="gt-img" data-gt="prep" aria-label="Jugar partido ${g.i+1}"><img src="${K}jugar.png" alt=""></button>`}
     <button class="gt-img" data-gt="rw" aria-label="Ver recompensas"><img src="${K}recompensas.png" alt=""></button></div></div></div>${dialog()}</div>`;
}
function dialog(){
  if(!dlg)return "";
  const g=G();let h="",b='<button class="gt-b" data-gt="close">Volver</button>';
  if(dlg.k==="info"){const i=dlg.i,f=fase(i);h=`<h3 class="d">Partido ${i+1}: ${RV[i]}</h3><p>Dificultad ${f[0]} · GRL ${f[2]} a ${f[3]}</p>${H[i+1]?`<p>Hito: ${rtxt(H[i+1])}${best()>i?" (ya cobrado)":""}</p>`:""}`}
  if(dlg.k==="rw")h=`<h3 class="d">Recompensas</h3>${Object.entries(H).map(([n,r])=>`<p>${best()>=n?"✓ ":""}Partido ${n}: ${rtxt(r)}</p>`).join("")}<p>Cada hito se cobra una sola vez.</p>`;
  if(dlg.k==="new"){h=`<h3 class="d">¿Empezar otra expedición?</h3><p>Volvés al partido 1 y recuperás a todos tus futbolistas. Los hitos ya cobrados no se repiten.</p>`;b+='<button class="gt-b ok" data-gt="reset">Empezar</button>'}
  if(dlg.k==="team")return lineup();
  return `<div class="gt-ov"><div class="gt-dlg" role="dialog" aria-modal="true">${h}<div class="gt-row">${b}</div></div></div>`;
}
/* once con cancha, química y formación, como en Mi equipo */
function lineup(){
  const F=FM[dlg.f],pl=dlg.s.map(id=>P[id]),c=chemOf({form:dlg.f,slots:dlg.s}),n=pl.filter(Boolean).length,sel=dlg.slot;
  const grl=Math.round(pl.reduce((a,p,k)=>a+(p?grlAt(p,F[k][0]):0),0)/11);
  const lines=c.links.map(({i,j,l})=>`<line x1="${F[i][1]}" y1="${F[i][2]}" x2="${F[j][1]}" y2="${F[j][2]}" stroke="${l===2?"#facc15":l===1?"#22c55e":"#ffffff55"}" stroke-width="${l>0?3.2:1.6}" ${l>0?"":'stroke-dasharray="4 4"'} vector-effect="non-scaling-stroke"/>`).join("");
  const slots=F.map(([pos,x,y],k)=>{const p=pl[k];return `<button class="sl${sel===k?" sel":""}" style="left:${x}%;top:${y}%" data-gt="slot:${k}" aria-label="${pos} ${p?p.name:"vacío"}">${p?card(p,0,"",pos).replace("--s:0px","--s:min(1.25vh,1.5vw)").replace(" data-p="," data-x=")+`<span class="gt-tag${p.pos===pos?"":" alt"}">${pos} · ${uses(p)}/${MAX}</span>`:`<span class="gt-empty">${pos}</span>`}</button>`}).join("");
  let side;
  if(sel==null)side=`<h3 class="d">vs ${RV[G().i]}</h3>
    <div class="gt-stat"><b class="d">${grl}</b><span>GRL del equipo<br>${n}/11 titulares</span><b class="d">+${c.sum}</b><span>Química<br>sube el GRL en el partido</span></div>
    <div class="gt-row">${Object.keys(FM).map(f=>`<button class="gt-b${f===dlg.f?" ok":""}" data-gt="form:${f}">${f}</button>`).join("")}</div>
    <p>Tocá un puesto de la cancha para cambiar al jugador. Los 11 gastan un uso al empezar; no hay suplentes.</p>
    ${n<11?`<p>Faltan ${11-n} para completar el once.</p>`:""}
    <div class="gt-row"><button class="gt-b" data-gt="close">Volver</button><button class="gt-b" data-gt="best">Mejor once</button><button class="gt-b ok" data-gt="play" ${n<11?"disabled":""}>Empezar partido</button></div>`;
  else{const pos=F[sel][0],names=new Set(pl.filter(Boolean).map(p=>p.name)),l=squad().filter(p=>uses(p)<MAX&&!names.has(p.name)&&(can(p,pos)||(pos!=="POR"&&p.pos!=="POR"))).sort((a,b)=>can(b,pos)-can(a,pos));
    side=`<h3 class="d">Elegí para ${pos}</h3><div class="gt-row"><button class="gt-b" data-gt="slot:">Volver al once</button></div><div class="gt-xi">${l.map(p=>`<button data-gt="pick:${p.id}">${mini(p).replace(" data-p="," data-x=")}</button>`).join("")||"<p>No quedan otros disponibles.</p>"}</div>`}
  return `<div class="gt-ov gt-full" role="dialog" aria-modal="true"><div class="gt-pitch"><i class="pa"></i><i class="pa b"></i><svg viewBox="0 0 100 100" preserveAspectRatio="none">${lines}</svg>${slots}</div><div class="gt-side">${side}</div></div>`;
}
function play(){
  const g=G(),i=g.i,f=fase(i),pl=dlg.s.map(id=>P[id]);
  if(i>=20||pl.some(p=>!p||uses(p)>=MAX))return;
  pl.forEach(p=>g.used[p.name]=uses(p)+1);save();
  const avg=pl.reduce((a,p)=>a+grlOf(p),0)/11;
  const fm=dlg.f;dlg=null;NAVIDAD.paint();
  U11.startVs({done:1,gt:{num:g.num,i},rv:RV[i],dd:f[4],lo:f[2],hi:f[3],gap:(f[2]+f[3])/2-avg,half:f[5],team:{form:fm,slots:pl.map(p=>p.id),subs:[]},back:"navidad"});
}
window.addEventListener("message",e=>{
  const d=e.data,ev=d&&d.u11&&d.k==="end"&&U11.getEvc();
  if(!ev||!ev.gt||ev.over)return;ev.over=1;
  const g=G(),n=NAVIDAD.state();
  if(g.num!==ev.gt.num||g.i!==ev.gt.i)return;
  if(U11W(d)<=0){save();toast("No ganaste: podés reintentar este partido con los futbolistas que te quedan");NAVIDAD.paint();return}
  g.i++;let msg="¡Partido "+g.i+" superado!";
  if(g.i>best()){n.gtBest=g.i;n.prog=Math.min(100,n.prog+1);const r=H[g.i];
    if(r){NAVIDAD.give(r);msg+=" "+rtxt(r);save();if(r.pack)NVX.free(r.pack)}}
  save();hud();toast(msg);NAVIDAD.paint();
});
document.addEventListener("click",e=>{
  if(e.target.closest("[data-nvs]")){dlg=null;return}
  const t=e.target.closest("[data-gt]");if(!t||cur!=="navidad")return;
  const [k,...r]=t.dataset.gt.split(":"),v=r.join(":");
  if(k==="prep"){const f=team().form;dlg={k:"team",f,s:auto(f)}}
  else if(k==="form"){dlg.f=v;dlg.s=auto(v)}
  else if(k==="best")dlg.s=auto(dlg.f);
  else if(k==="info")dlg={k,i:+v};
  else if(k==="rw"||k==="new")dlg={k};
  else if(k==="close")dlg=null;
  else if(k==="slot")dlg.slot=v===""?null:+v;
  else if(k==="pick"){dlg.s[dlg.slot]=v;dlg.slot=null}
  else if(k==="play"){play();return}
  else if(k==="reset"){NAVIDAD.state().gt={num:G().num+1,i:0,used:{}};dlg=null;save()}
  NAVIDAD.paint();
});
window.GAUNT={view};
})();
