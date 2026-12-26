/* NAVIDAD INVERNAL · Parte 3: Camino a la Gloria */
(function(){
"use strict";
const DAY=864e5,D="assets/navidad/";
const Z=[["Pueblo Navideño","camino.jpg","#ef4444"],["Bosque Helado","z2.jpg","#38bdf8"],["Estadio de Invierno","z3.jpg","#22c55e"],["Mercado Navideño","z4.jpg","#a855f7"],["Cima de la Gloria","z5.jpg","#f59e0b"]];
const RIV=["Duendes FC,Renos del Pueblo,Campanas United,Turrón Athletic,Guardianes del Árbol","Lobos de Escarcha,Pinos Blancos,Glaciar CF,Osos Polares,Aurora Boreal","Ventisca SC,Copa Nevada,Titanes del Hielo,Cometas FC,Invierno Real","Mercaderes FC,Faroles United,Canela City,Villancico CF,Carrusel SC","Cumbre Athletic,Avalancha FC,Estrella Polar,Leyendas del Norte,Guardianes de la Gloria"].map(x=>x.split(","));
const SK={free:"Tiros libres",fin:"Definición",drib:"Regates",pass:"Precisión de pases",spec:"Desafío especial"};
const SN=["La barrera de nieve,Frente al muñeco,Slalom de pinos,Entrega de regalos,Encendé la estrella","Ángulo congelado,Mano a mano polar,Sobre hielo fino,Pases entre pinos,Carámbano preciso","Falta de final,Área caliente,Conos del estadio,Cambio de frente,Penal bajo la nieve","Tiro entre puestos,Oferta de gol,Gambeta de feria,Reparto exprés,La rueda de la suerte","El tiro de la cumbre,Última definición,Avalancha de conos,Pase a la gloria,La estrella final"].map(x=>x.split(","));
const ORD=["free","fin","drib","pass","spec"];
/* rango de GRL y dificultad de IA por zona y partido */
const LV=[["Fácil",65,72,0],["Fácil",72,80,0],["Medio",75,84,1],["Medio",80,89,1],["Difícil",82,91,2]];
/* condición: [texto, cumple(a,b)] */
const C={w:["Ganar el partido",(a,b)=>a>b],w2:["Ganar por 2 goles o más",(a,b)=>a-b>=2],cs:["Ganar sin recibir goles",(a,b)=>a>b&&!b],g3:["Ganar marcando 3 goles o más",(a,b)=>a>b&&a>=3]};
const CZ=[["w","w","w","w","w2"],["w","g3","w","cs","w"],["w","w2","cs","w","g3"],["g3","w2","w","cs","w2"],["w2","cs","g3","w2","cs"]];
const FMS=["4-4-2","4-3-3","3-5-2","4-2-3-1","5-3-2"];
/* Chronicles repartidas: nodo "zona-nodo" o premio de zona */
const CHR={"0-8":"lampard","2-7":"cech","3-4":"nedved"},ZCHR={1:"figo",3:"vanbasten",4:"maradona"};
function node(z,i){
  const k=i>>1,match=!(i%2),lv=LV[z],r={};
  if(i%4===0)r.reds=1500*(z+1);else if(i%4===1)r.gold=60*(z+1);else if(i%4===2)r.pp=60*(z+1);else r.stars=1+(z>2);
  if(i===9){r.stars=2}
  const n={id:z+"-"+i,z,i,match,r,pack:i===5?Math.min(2,z>>1):null,chr:CHR[z+"-"+i],dif:lv[0]};
  if(match){const cond=CZ[z][k];Object.assign(n,{name:"Partido "+(k+1)+" · "+RIV[z][k],rv:RIV[z][k],cond,goal:C[cond][0],form:FMS[(z+k)%5],half:k%3===2?2:k%2,lo:lv[1],hi:lv[2],dd:lv[3]})}
  else{const t=ORD[(k+z)%5];Object.assign(n,{name:SN[z][k],t,
    goal:t==="drib"?`Resistí ${12+z*3} segundos con menos de 3 choques`:t==="spec"?`Frená la estrella en la zona verde ${3+(z>2)} veces (5 intentos)`:t==="pass"?`Acertá ${3+(z>1)} pases de 5`:`Meté ${3+(z>2)} goles de 5 tiros`})}
  return n;
}
const st=()=>{const n=NAVIDAD.state();return n.cam=n.cam||{done:{},claim:{}}};
const count=z=>Object.keys(st().done).filter(k=>k.startsWith(z+"-")).length;
const until=z=>z?(st().claim[z-1]?st().claim[z-1]+DAY:Infinity):0;
const open=z=>Date.now()>=until(z);
let zone=null,pick=null,just=null,msg="";
const card_=k=>{const p=P["chr:"+k];return`Chronicles ${p.name} ${p.grl}`};
const rtxt=n=>[NAVIDAD.rwT(n.r),n.pack!=null&&"🎁 Sobre "+["Copo","Regalo","Estrella"][n.pack]].filter(Boolean).join(" · ");
const zrw=z=>({reds:5000*(z+1),gold:200*(z+1),stars:3+z,pp:150*(z+1)});
function addChr(k){const inv=S.inv.navidad=S.inv.navidad||[];if(!inv.includes("chr:"+k))inv.push("chr:"+k)}
function complete(n,res){
  const c=st();if(c.done[n.id])return;
  c.done[n.id]=res||1;just=n.id;NAVIDAD.give(n.r);
  const s=NAVIDAD.state();s.prog=Math.min(100,s.prog+1);
  if(n.chr)addChr(n.chr);
  msg="¡Desafío superado! "+rtxt(n)+(n.chr?" · "+card_(n.chr):"");
  save();hud();
  if(n.pack!=null)NVX.free(n.pack);
}
function claim(z){
  const c=st();if(c.claim[z]||count(z)<10)return;
  c.claim[z]=Date.now();NAVIDAD.give(zrw(z));if(ZCHR[z])addChr(ZCHR[z]);
  save();hud();toast("¡Zona conquistada!"+(z<4?" La próxima se abre en 24 h":""));NAVIDAD.paint();
}
const hms=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return[s/3600,s%3600/60,s%60].map(v=>String(v|0).padStart(2,"0")).join(":")};
/* ---- vista mapa: posiciones en px sobre mapa.jpg (1572x608) ---- */
const pc=(x,y)=>`left:${(x/15.72).toFixed(2)}%;top:${(y/6.08).toFixed(2)}%`;
const SIGN=[[330,246],[554,256],[794,229],[1050,237],[1254,153]];
const DOTS=[[[313,369],[395,364],[354,432],[462,421]],[[541,368],[607,348],[677,376]],[[751,401],[830,394],[908,380]],[[997,375],[1074,340],[1138,324]],[[1213,328],[1243,268],[1290,220]]];
const COL=[0,2,1,4,3],badge=(match,z)=>D+(match?"balon-":"cono-")+COL[z]+".png";
const stTxt=z=>open(z)?"⭐ "+count(z)+"/10":until(z)<Infinity?`⏱ <span data-until="${until(z)}">${hms(until(z)-Date.now())}</span>`:"🔒 "+count(z)+"/10";
function map(){
  const signs=SIGN.map(([x,y],z)=>`<button class="cg-s${open(z)?count(z)<10?" now":" full":" lk"}" style="${pc(x,y)};--c:${Z[z][2]}" data-cz="${z}"><b class="d">${Z[z][0]}</b><small class="d">${stTxt(z)}</small></button>`).join("");
  const dots=DOTS.map((a,z)=>a.map(([x,y],j)=>{const ok=count(z)>=Math.ceil((j+1)*10/a.length);return`<button class="cg-d${ok?" ok":open(z)?" av":""}" style="${pc(x,y)}" data-cz="${z}" aria-label="${Z[z][0]}"><img src="${badge(!(j%2),z)}" alt="">${ok?'<u class="v">✔</u>':open(z)?"":'<u class="c">🔒</u>'}</button>`}).join("")).join("");
  const w=[1,2,3,4].find(z=>!open(z)&&until(z)<Infinity),tk=NAVIDAD.state().tickets;
  return`<div class="cg-wrap"><div class="cg-map"><div class="cg-art">${signs}${dots}</div></div>
   <button class="cg-arr l" data-pan="-1" aria-label="Ver zonas anteriores">‹</button><button class="cg-arr r" data-pan="1" aria-label="Ver zonas siguientes">›</button>
   <div class="cg-hud">${w?`<div class="cg-box cg-next">Próxima zona en<b class="d" data-until="${until(w)}">${hms(until(w)-Date.now())}</b></div>`:"<span class=\"cg-next\"></span>"}
    <button class="cg-box cg-verp" data-premios="1">🎁 Premios</button><div class="cg-chr">${["maradona","vanbasten","nedved","lampard","figo","cech"].map(k=>`<figure title="${card_(k)}"><img src="${D+k}.jpg" alt="${card_(k)}"><b class="d">${P["chr:"+k].grl}</b></figure>`).join("")}</div>
    <button class="cg-box cg-draft" data-box="n_navidena">Draft Navideño<b class="d">🎟 ${tk}</b><small>Solo con tickets</small></button>
   </div></div>`;
}
/* ---- vista zona ---- */
const XY=[[5,66],[14,32],[23,66],[32,32],[41,66],[50,32],[59,66],[68,32],[77,66],[86,32]],END=[94.5,62];
function zview(z){
  const c=st(),cnt=count(z),cur_=[...Array(10).keys()].find(i=>!c.done[z+"-"+i]);
  const tabs=Z.map((a,i)=>`<button class="d${i===z?" on":""}" data-cz="${i}">${open(i)?"":"🔒 "}${a[0]}</button>`).join("");
  const nodes=XY.map(([x,y],i)=>{const n=node(z,i),ok=c.done[n.id],av=i===cur_;return`<button class="cg-n${ok?" ok":av?" av":" lk"}${just===n.id?" pop":""}${pick===i?" sel":""}" style="left:${x}%;top:${y}%" data-cn="${i}"><i><img src="${badge(n.match,z)}" alt="">${ok?'<u class="v">✔</u>':av?"":'<u class="c">🔒</u>'}</i><em class="d ${n.match?"m":"h"}">${i+1} · ${n.match?"Partido":"Habilidad"}</em><b>${n.match?n.rv:n.name}</b><small>${rtxt(n)}</small>${n.chr?`<img class="chr" src="${D+n.chr}.jpg" alt="Premio Chronicles">`:""}</button>`}).join("");
  const claimed=c.claim[z];
  return`<div class="cg-zone${pick===null?"":" side"}" style="--c:${Z[z][2]};background-image:linear-gradient(#050a2433,#050a2400 45%,#050a24d9),url(${D+Z[z][1]})">
   <nav class="cg-tabs"><button class="d" data-cz="map">‹ Mapa</button>${tabs}</nav>
   <h1 class="d">${Z[z][0]}</h1>${msg?`<p class="cg-msg">${msg}</p>`:""}
   <div class="cg-scroll"><div class="cg-path"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${XY.concat([END]).join(" ")}"/><polyline class="lit" points="${XY.slice(0,Math.min(10,cnt+1)).concat(cnt===10?[END]:[]).join(" ")}"/></svg>${nodes}
     <button class="cg-n end${claimed?" ok":cnt===10?" av":" lk"}" style="left:${END[0]}%;top:${END[1]}%" data-gc="${z}"><i><img src="${D}ic-trofeo.png" alt="">${claimed?'<u class="v">✔</u>':cnt===10?"":'<u class="c">🔒</u>'}</i><em class="d m">Premio de zona</em><b>${claimed?"Reclamado":cnt===10?"¡Reclamalo!":"Completá las 10"}</b>${ZCHR[z]?`<img class="chr" src="${D+ZCHR[z]}.jpg" alt="Premio Chronicles">`:""}</button></div></div>
   <div class="cg-foot"><div class="cg-box">Progreso<b class="d">${cnt} / 10</b><div class="cg-bar"><i style="width:${cnt*10}%"></i></div></div>
     <div class="cg-box wide">Premio de zona<span>${NAVIDAD.rwT(zrw(z))}${ZCHR[z]?" · "+card_(ZCHR[z]):""}</span></div>
     ${cur_!=null?`<button class="nv-b1 d" data-cn="${cur_}">Ver desafío ${cur_+1}</button>`:claimed?"":`<button class="nv-b1 d" data-gc="${z}">Reclamar</button>`}</div></div>`;
}
function dialog(){
  const n=node(zone,pick),c=st(),done=c.done[n.id],cur_=[...Array(10).keys()].find(i=>!c.done[zone+"-"+i]),state=done?"ok":pick===cur_?"av":"lk";
  const row=(k,v)=>`<dt>${k}</dt><dd>${v}</dd>`;
  return`<aside class="cg-side ${state}" role="dialog" aria-label="${n.name}">
   <span class="cg-st d">${{ok:"✔ Completado",av:"Disponible",lk:"🔒 Bloqueado"}[state]}</span><h3 class="d">${n.name}</h3>
   <dl>${row("Actividad",n.match?"Partido":"Habilidad · "+SK[n.t])}${n.match?row("Rival",n.rv+" ("+n.form+")")+row("GRL",n.lo+"–"+n.hi)+row("Duración",["Corta","Media","Larga"][n.half]):""}${row("Dificultad",n.dif)}${row("Objetivo",n.goal)}${done?row("Resultado",typeof done==="string"?done:"Superado"):""}</dl>
   <div class="cg-rw"><small>${done?"Recompensa obtenida":"Recompensa"}</small><b>${rtxt(n)}${n.chr?"<br>"+card_(n.chr):""}</b></div>
   ${state==="lk"?"<p>Superá el desafío anterior para desbloquearlo.</p>":""}
   <div class="nv-dbt"><button class="nv-b2 d" data-cx="1">Volver</button>${state==="av"?'<button class="nv-b1 d" data-play="1">Jugar</button>':""}</div></aside>`;
}
/* conserva el desplazamiento entre repintados */
let sx=null,sz=null;
function view(){
  const old=document.querySelector(".cg-map"),oz=document.querySelector(".cg-scroll");
  if(old)sx=old.scrollLeft;const zx=oz&&sz===zone?oz.scrollLeft:0;sz=zone;
  requestAnimationFrame(()=>{const m=document.querySelector(".cg-map"),q=document.querySelector(".cg-scroll");
    if(m)m.scrollLeft=sx??0;if(q)q.scrollLeft=zx});
  return zone===null?map():zview(zone)+(pick===null?"":dialog());
}
/* arrastrar, rueda y flechas sobre el mapa */
let drag=null,moved=false;
document.addEventListener("pointerdown",e=>{const m=e.target.closest(".cg-map");moved=false;if(m&&e.pointerType==="mouse")drag={m,x:e.clientX,s:m.scrollLeft}});
document.addEventListener("pointermove",e=>{if(!drag)return;const d=e.clientX-drag.x;if(Math.abs(d)>6)moved=true;drag.m.scrollLeft=drag.s-d});
document.addEventListener("pointerup",()=>{drag=null});
document.addEventListener("click",e=>{if(moved&&e.target.closest(".cg-map")){e.stopPropagation();e.preventDefault()}moved=false},true);
document.addEventListener("wheel",e=>{const m=e.target.closest(".cg-map,.cg-scroll");if(m&&Math.abs(e.deltaY)>Math.abs(e.deltaX))m.scrollLeft+=e.deltaY},{passive:true});
document.addEventListener("click",e=>{const b=e.target.closest("[data-pan]");if(b){const m=document.querySelector(".cg-map");m.scrollBy({left:b.dataset.pan*m.clientWidth*.6,behavior:"smooth"})}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&pick!==null&&cur==="navidad"){pick=null;NAVIDAD.paint()}});
/* ---- partidos (motor existente) ---- */
function playMatch(n){
  const t=team(),f=t.slots.filter(x=>!x).length;if(f){needTeam(f);return}
  U11.startVs({done:1,camino:n.id,rv:n.rv,dd:n.dd,gap:0,lo:n.lo,hi:n.hi,form:n.form,half:n.half,back:"navidad"});
}
window.addEventListener("message",e=>{
  const d=e.data,ev=d&&d.u11&&d.k==="end"&&window.U11.getEvc();
  if(!ev||!ev.camino||st().done[ev.camino])return;
  const [z,i]=ev.camino.split("-").map(Number),n=node(z,i);
  if(C[n.cond][1](d.sc[0]+(d.pen&&U11W(d)>0?1:0),d.sc[1]))complete(n,"Ganaste "+d.sc[0]+"-"+d.sc[1]);else{msg="No cumpliste el objetivo: "+n.goal;toast(msg)}
  NAVIDAD.paint();
});
/* ---- juegos de habilidad ---- */
function skill(n,win){
  const o=document.createElement("div");o.className="cg-game";
  o.innerHTML=`<p><b class="d">${n.name}</b><br>${n.goal}. ${n.t==="drib"?"Mové el dedo o mouse para esquivar.":n.t==="spec"?"Tocá para frenar.":"Tocá donde querés mandar la pelota."}</p><canvas width="1200" height="840"></canvas><button class="nv-b2 d">SALIR</button>`;
  document.body.appendChild(o);
  const cv=o.querySelector("canvas"),g=cv.getContext("2d"),z=n.z,t0=performance.now(),drib=n.t==="drib",need=drib?0:n.t==="pass"?3+(z>1):3+(z>2);
  let tries=0,hits=0,ball=null,px=300,cones=[],crash=0,safe=0,raf=0,over=false,last=t0,spawn=0,flash=null;
  const close=()=>{cancelAnimationFrame(raf);o.remove()};
  o.querySelector("button").onclick=close;
  const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*420/r.height]};
  const wave=(s,sp)=>300+Math.sin((s-t0)/1000*sp)*180;
  const keeper=s=>wave(s,1.4+z*.35),mark=s=>wave(s,1.1+z*.3),bar=s=>wave(s,2.2+z*.5);
  cv.onpointermove=e=>{px=pos(e)[0]};
  cv.onpointerdown=e=>{const[x,y]=pos(e);px=x;if(over||drib||ball||tries>=5)return;
    if(n.t==="spec"){tries++;const ok=Math.abs(bar(performance.now())-300)<45-z*6;if(ok)hits++;flash={ok,s:performance.now()};end();return}
    ball={x,y,s:performance.now()}};
  function end(){const left=5-tries;if(hits>=need)finish(true);else if(hits+left<need)finish(false)}
  function finish(ok){over=true;setTimeout(()=>{close();if(ok&&win)win();else if(ok)complete(n,drib?`Resististe con ${crash} choques`:`${hits} aciertos en ${tries} intentos`);else{msg="No cumpliste el objetivo. Podés reintentar.";toast(msg)}NAVIDAD.paint()},700)}
  g.scale(2,2);
  const keys={},onKey=e=>{keys[e.key.toLowerCase()]=e.type==="keydown"};
  if(drib){addEventListener("keydown",onKey);addEventListener("keyup",onKey)}
  function frame(s){
    if(!o.isConnected){removeEventListener("keydown",onKey);removeEventListener("keyup",onKey);return}
    const dt=Math.min(.05,(s-last)/1000);last=s;g.textAlign="left";
    if(drib){
      const sec=(s-t0)/1000,goal=12+z*3;
      px=Math.max(30,Math.min(570,px+((keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0))*360*dt));
      if(!over&&(spawn-=dt)<=0){spawn=.55-z*.06;cones.push({x:Math.random()<.35?px:40+Math.random()*520,y:-20})}
      cones.forEach(c=>{c.y+=(200+z*40)*dt;if(!over&&s>safe&&Math.hypot(c.x-px,c.y-370)<30){crash++;safe=s+700}});
      cones=cones.filter(c=>c.y<440);
      DIB.scene(g,s,0,sec*(200+z*40));DIB.line(g,[20,0],[20,420],4,"#fff9");DIB.line(g,[580,0],[580,420],4,"#fff9");
      cones.forEach(c=>DIB.cone(g,c.x,c.y));
      DIB.man(g,px,392,74,{back:1,run:s/80,c:s<safe?"#f97316":"#2563eb",n:10});DIB.ball(g,px+20+Math.sin(s/130)*5,386,9,s/90);
      DIB.snow(g,s);DIB.hud(g,n.name,`Tiempo ${Math.max(0,goal-sec|0)} · Choques ${crash}/3 · Mouse o A/D`);
      if(!over&&crash>=3)finish(false);else if(!over&&sec>=goal)finish(true);
    }else{
      DIB.scene(g,s,150);
      if(n.t==="pass"){
        const m=mark(s),r=46-z*3;g.strokeStyle="#fde047";g.lineWidth=3;g.setLineDash([7,6]);g.beginPath();g.arc(m,110,r,0,7);g.stroke();g.setLineDash([]);
        DIB.man(g,m,150,82,{c:"#2563eb",arms:1,run:s/120,n:7});
      }else if(n.t==="spec"){
        DIB.goal(g);g.fillStyle="#060c2a";g.fillRect(96,196,408,38);g.fillStyle="#475569";g.fillRect(100,200,400,30);g.fillStyle="#22c55e";g.fillRect(255+z*6,200,90-z*12,30);
        g.font="34px sans-serif";g.textAlign="center";g.fillStyle="#facc15";g.shadowColor="#facc15";g.shadowBlur=14;g.fillText("★",bar(s),227);g.shadowBlur=0;g.textAlign="left";
        DIB.man(g,300,372,120,{back:1,c:"#2563eb",n:10});
      }else{
        DIB.goal(g);DIB.man(g,keeper(s),180,88,{c:"#f59e0b",arms:1,gk:1,n:1});
        if(n.t==="free"){const c=2+(z>2),w=60+z*10;for(let i=0;i<c;i++)DIB.man(g,250+w*(i+.5)/c,300,70,{c:"#dc2626",n:i+3})}
      }
      if(n.t!=="spec"){DIB.man(g,268,410,108,{back:1,c:"#2563eb",n:10});if(!ball)DIB.ball(g,300,380,12)}
      if(ball){const k=Math.min(1,(s-ball.s)/450),bx=300+(ball.x-300)*k,by=380+(ball.y-380)*k;
        for(let i=3;i>0;i--){const j=Math.max(0,k-i*.07);DIB.oval(g,300+(ball.x-300)*j,380+(ball.y-380)*j,8-i,8-i,"#ffffff55")}
        DIB.ball(g,bx,by,13-k*4,k*9);
        const wall=n.t==="free"&&by>235&&by<300&&bx>250&&bx<310+z*10;
        if(k===1||wall){let ok;
          if(n.t==="pass")ok=Math.hypot(ball.x-mark(s),ball.y-110)<46-z*3;
          else ok=!wall&&ball.x>96&&ball.x<504&&ball.y>46&&ball.y<180&&!(Math.abs(ball.x-keeper(s))<44+z*4&&ball.y>90);
          tries++;if(ok)hits++;flash={ok,s};ball=null;end()}}
      if(flash&&s-flash.s<900){g.font="italic bold 44px Barlow,sans-serif";g.textAlign="center";g.lineWidth=6;g.strokeStyle="#060c2a";const t=flash.ok?(n.t==="pass"?"¡PASE PERFECTO!":"¡GOOOL!"):"¡FALLASTE!";g.strokeText(t,300,250);g.fillStyle=flash.ok?"#fde047":"#f87171";g.fillText(t,300,250);g.textAlign="left"}
      DIB.snow(g,s);DIB.hud(g,n.name,n.t==="spec"?`Aciertos ${hits}/${need} · Intento ${Math.min(5,tries+1)}/5`:`Aciertos ${hits}/${need} · Intento ${Math.min(5,tries+1)}/5`);
    }
    raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
}
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-cz],[data-cn],[data-gc],[data-cx],[data-play]");if(!t||cur!=="navidad")return;
  const d=t.dataset;
  if(d.cz){if(d.cz==="map")zone=null;else if(open(+d.cz)){zone=+d.cz}else{toast(until(+d.cz)<Infinity?"Se abre en "+hms(until(+d.cz)-Date.now()):"Conquistá y reclamá la zona anterior");return}pick=null;msg="";just=null}
  else if(d.cn!=null)pick=+d.cn;
  else if(d.gc!=null){claim(+d.gc);return}
  else if(d.cx)pick=null;
  else if(d.play){const n=node(zone,pick);pick=null;msg="";NAVIDAD.paint();n.match?playMatch(n):skill(n);return}
  NAVIDAD.paint();
});
setInterval(()=>{let done=false;document.querySelectorAll("[data-until]").forEach(el=>{const ms=el.dataset.until-Date.now();el.textContent=hms(ms);if(ms<=0)done=true});if(done)NAVIDAD.paint()},1000);
/* el draft navideño se abre solo con Tickets Navideños */
S.config.boxes.n_navidena={one:0,ten:0};save();
window.CAM={view,skill};
})();

window.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-premios]");if(!b)return;e.stopImmediatePropagation();const on=b.closest(".cg-wrap").classList.toggle("premios");b.textContent=on?"✕ Cerrar premios":"🎁 Premios"},true);
