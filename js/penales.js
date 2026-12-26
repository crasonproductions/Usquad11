/* Evento Camino de Penales */
(()=>{
const GOLD_BOX="allstar",PG="pogba93",D="img/penales/";
function card_(box,n,pos,g,img,max){const id=box.id+":"+box.list.length,p=P[id]={id,box:box.id,name:n,sn:n.split(" ").pop(),pos,sec:SEC[pos]||[],rar:"leyenda",real:1,grl:g,max:max||g,dw:1};if(img)p.full=D+img+".webp";box.list.push(p);return p}
const mkBox=(id,n,ic,c)=>BX[id]={id,n,ic,c,list:[],tot:0};
const AS=mkBox(GOLD_BOX,"Caja All-Star","⭐",["#39ff88","#04351c"]),PB=mkBox(PG,"Giro Pogba 93","🎁",["#ffc44d","#4a2500"]),VB=mkBox("penpremio","Premio de recorrido","🏅",["#38e8ff","#06234a"]);
/* [nombre,posición,GRL,imagen,probabilidad %] */
[["Dimitar Berbatov","DC",89,"berbatov",9],["Juninho Pernambucano","MCO",88,"juninho",26],["Eden Hazard","EI",91,null,3.5],["Gheorghe Hagi","MCO",88,"hagi",26],["Dino Zoff","POR",89,"zoff",9],["Cafú","LD",92,"cafu",2],["Gianluca Zambrotta","LD",89,"zambrotta",9],["Edwin van der Sar","POR",93,"vds",1],["Roberto Baggio","MCO",91,null,3.5],["Fabio Cannavaro","DFC",92,"cannavaro",2],["Lúcio","DFC",89,"lucio",9]]
.forEach(([n,po,g,i,w])=>card_(AS,n,po,g,i).w=w);
const extra={"Juninho Pernambucano":["MC"],"Eden Hazard":["ED"],"Gheorghe Hagi":["EI"],"Gianluca Zambrotta":["LI"],"Roberto Baggio":["DC","SD"]};
AS.list.forEach(p=>{if(extra[p.name])p.sec=[...new Set([...p.sec,...extra[p.name]])]});
if(window.ART&&ART.players)ART.players[AS.list[2].id]="img/caras/eden-hazard.png";
"BG BR BE RO IT BR IT NL IT IT BR".split(" ").forEach((n,i)=>AS.list[i].nat=n);
const pog=card_(PB,"Paul Pogba","MC",93,"pogba");pog.sec=["MCO","MCD"];pog.w=1;
const villa=card_(VB,"David Villa","EI",88,"villa",89);villa.sec=["DC"];
pog.nat="FR";villa.nat="ES";
/* 79 secundarios: cartas existentes, GRL 76-86, sin nombres repetidos */
const seen=new Set(["Paul Pogba","David Villa"]),pool=Object.keys(P).sort().map(k=>P[k]).filter(p=>p&&p.grl>=76&&p.grl<=86&&![AS,PB,VB].includes(BX[p.box])&&!seen.has(p.name)&&seen.add(p.name));
for(let i=0;i<79&&pool.length;i++){const p=pool[Math.floor(i*pool.length/Math.min(79,pool.length))];p&&PB.list.push(p)}
PB.list.slice(1).forEach(p=>p.pw=99/(PB.list.length-1));
[AS,PB,VB].forEach(b=>b.tot=b.list.length);
AS.anim=PB.anim=1; /* siempre con la animación completa, aunque salga un GRL bajo */
const prob=(b,p)=>b===AS||p===pog?p.w:p.pw;
function draw(b){let x=Math.random()*100;for(const p of b.list){if((x-=prob(b,p))<0)return p}return b.list[0]}

/* Premios de casilla: solo si la ficha CAE ahí. Con saltos de 4 y 7 solo se puede caer en 4,7,8,11,12,14,15,16,18,19 y 20.
   10 y 20 se entregan también al pasar. */
const CELL={4:{reds:100},8:{pp:60},11:{tk:1},14:{player:1},16:{reds:150},19:{gold:100}};
/* Casillas que antes no tenían premio. Se cobran al caer O al pasar (con saltos de 4 y 7 en varias no se puede caer). */
const PASO={1:{gold:10},2:{reds:500},3:{pp:20},5:{gold:30},6:{reds:1000},7:{pp:50},9:{gold:60},12:{reds:1500},13:{pp:80},15:{gold:100},17:{reds:2000},18:{pp:100}};
const TK_MAX=11,FINAL=[{gold:500},{tk:1}]; /* premio final: David Villa la primera vez, después alternan */
const A="assets/navidad/",ICO={reds:[A+"ic-ucoin.png","🔴","UCOINS"],gold:[A+"pase/oro.png","🟡","Oro"],pp:[A+"ic-puntos.png","🔷","Fichas azules"],tk:[A+"ic-ticket.png","🎟","Ticket All-Star"],player:[A+"kit/carta-oro.png","👤","Jugador"],pogba:[A+"regalo-3.png","🎁","Giro Caja Pogba"],villa:[D+"villa.webp","⭐","David Villa"],fin:[A+"ic-trofeo.png","🏆","Premio final"]};
const OK={};Object.values(ICO).forEach(([src])=>{const i=new Image();i.onload=()=>{OK[src]=1;if(typeof cur!=="undefined"&&cur==="penales"&&!busy)paint()};i.src=src});
const st=()=>{const s=S.pen=S.pen||{};for(const[k,v]of Object.entries({pos:0,runs:0,tk:0,pg:0,day:0,seen:0,goals:0,opens:0,alt:0,claims:0}))if(s[k]==null)s[k]=v;
 s.pend=s.pend||[];s.hist=s.hist||[];s.hit=s.hit||[];if(s.tkT==null)s.tkT=Math.min(TK_MAX,s.tk+((S.inv.allstar||[]).length));return s};
const rw=n=>{const s=st();if(n===10)return{pogba:1};if(n===20)return !s.villa?{villa:1}:FINAL[s.alt%2];return CELL[n]||PASO[n]||null};
const capped=r=>r.tk&&st().tkT>=TK_MAX?{gold:500}:r;
const info=n=>{let r=rw(n);if(!r)return null;r=capped(r);const[k,v]=Object.entries(r)[0];return{k,q:["pogba","player","villa"].includes(k)?"":"×"+v}};
const box=(w)=>`<svg viewBox="-30 -30 60 60" width="${w}" height="${w}" x="${-w/2}" y="${-w/2}"><rect x="-22" y="-6" width="44" height="30" rx="3" fill="#d98a12"/><rect x="-26" y="-16" width="52" height="12" rx="3" fill="#ffc44d"/><rect x="-5" y="-16" width="10" height="40" fill="#c4123c"/></svg>`;
const icon=(k,w=28)=>{const[src,e,n]=ICO[k];return`<img src="${src}" width="${w}" height="${w}" alt="${n}" onerror="this.replaceWith('${e}')">`};
const MIS=[{k:"goals",n:"Convertí 3 penales",t:3,r:{tk:1}},{k:"opens",n:"Abrí 3 Cajas All-Star",t:3,r:{gold:150}}];
const txt=r=>[r.tk&&`🎟 ${r.tk} Ticket All-Star`,r.gold&&`🟡 ${r.gold} de Oro`,r.reds&&`🔴 ${r.reds} UCOINS`,r.pp&&`🔷 ${r.pp} fichas azules`,r.pogba&&"🎁 Giro Caja Pogba",r.player&&"👤 Jugador",r.villa&&"⭐ David Villa 88"].filter(Boolean).join(" · ");
const give=r=>{S.gold+=r.gold||0;S.reds+=r.reds||0;S.pp+=r.pp||0;st().tk+=r.tk||0};
const addInv=(box_,id)=>(S.inv[box_]=S.inv[box_]||[]).push(id);
function notify(list){let w=document.getElementById("pn-n");if(!w){w=document.createElement("div");w.id="pn-n";document.body.appendChild(w)}list.forEach(t=>{const e=document.createElement("p");e.textContent=t;w.appendChild(e);setTimeout(()=>e.remove(),4500)})}
/* hora: la del servidor cuando hay uno; el día cambia a las 10:00 ART (13:00 UTC) */
let off=0,busy=false;
if(location.protocol.startsWith("http"))fetch(location.href,{method:"HEAD",cache:"no-store"}).then(r=>{const d=Date.parse(r.headers.get("date"));if(d)off=d-Date.now()}).catch(()=>{});
const now=()=>Math.max(Date.now()+off,off?0:st().seen),dayOf=t=>Math.floor((t-13*36e5)/864e5),ready=()=>dayOf(now())>st().day,left=()=>{const s=Math.max(0,Math.ceil(((dayOf(now())+1)*864e5+13*36e5-now())/1000));return[s/3600,s%3600/60,s%60].map(v=>String(v|0).padStart(2,"0")).join(":")};

/* avanza y anota los premios como PENDIENTES: no acredita nada */
function apply(goal){
 const s=st(),from=s.pos,to=Math.min(20,from+(goal?7:4)),run=s.runs+1,won=[];
 s.day=dayOf(now());s.seen=now();if(goal)s.goals++;
 for(let c=from+1;c<=to;c++){if(c!==to&&c!==10&&c!==20&&!PASO[c])continue;let r=rw(c);if(!r)continue;
  if(c===20){if(r.villa)s.villa=1;else s.alt++}
  r=capped(r);if(r.tk)s.tkT++;
  const it={cell:c,run,...r};
  if(r.player){const list=PB.list.slice(1).filter(p=>p.grl<=82);it.player=list[Math.random()*list.length|0].id}
  won.push(it)}
 s.pend.push(...won);s.hit.push(to);s.pos=to;
 if(to===20){s.runs++;s.pos=0;s.hit=[];s.hist.unshift({run,date:new Date(now()).toLocaleDateString("es-AR"),got:won.map(txt).join(" · ")});s.hist.length=Math.min(s.hist.length,20)}
 save();return{from,to,run,done:to===20}
}
/* pantalla de premios pendientes */
function pendingScreen(title){
 const s=st();if(!s.pend.length)return;document.querySelector(".pn-pend")?.remove();
 const o=document.createElement("div");o.className="pn-ov pn-pend";
 const one=it=>{const k=["pogba","villa","player","tk","gold","reds","pp"].find(k=>it[k]);const art=k==="villa"?card(villa,9):k==="player"?card(P[it.player],9):k==="pogba"?`<img class="pn-art" src="${D}pogba93-grl.webp" alt="Paul Pogba 93">`:icon(k,80);
  return`<li>${art}<b>${k==="player"?P[it.player].name+" "+P[it.player].grl:txt(it).replace(/^\S+ /,"")}</b><small>Casilla ${it.cell} · recorrido ${it.run}</small></li>`};
 o.innerHTML=`<div class="pn-fin">${title?`<img class="pn-trophy" src="${A}ic-trofeo.png" alt=""><h2>${title}</h2>`:"<h2>Premios para reclamar</h2>"}<ul>${s.pend.map(one).join("")}</ul><button class="pn-go" data-claimpen="1">Reclamar</button> <button class="pn-x">Después</button></div>`;
 document.body.appendChild(o);o.querySelector(".pn-x").onclick=()=>o.remove();o.querySelector("[data-claimpen]").onclick=()=>{o.remove();claim()}
}
function claim(){
 let other;try{other=JSON.parse(localStorage.getItem(KEY)).pen}catch(e){}
 if(other&&(other.claims||0)!==st().claims){location.reload();return}
 const s=st(),list=s.pend;if(!list.length||busy)return;s.pend=[];s.claims++;
 const players=[];
 for(const it of list){give(it);
  if(it.villa){addInv(VB.id,villa.id);players.push(villa)}
  if(it.player){addInv(PB.id,it.player);players.push(P[it.player])}
  if(it.pogba){const p=draw(PB);addInv(PB.id,p.id);S.pulls++;players.unshift(p)}}
 save();
 if(list.some(i=>i.pogba)){G={res:players,i:0,box:PB.id,dup:players.map(()=>0)};gachaPack()}
 hud();paint();notify(["Premios acreditados"])
}
/* ficha: salta de casilla en casilla y las va encendiendo */
async function walk(from,to){
 const pts=[[45,455],...XY];
 for(let c=from+1;c<=to;c++){const me=document.querySelector(".pn-me");if(!me)return;const[a,b]=pts[c-1],[x,y]=pts[c];
  await new Promise(ok=>{const t0=performance.now();(function f(t){const k=Math.max(0,Math.min(1,(t-t0)/420));me.setAttribute("transform",`translate(${a+(x-a)*k},${b+(y-b)*k-Math.sin(k*Math.PI)*36})`);k<1?requestAnimationFrame(f):ok()})(t0)});
  const g=document.querySelector(`[data-c="${c}"]`);g&&g.classList.add("done","hit")}
}
async function advance(res){
 go("penales");const s=st(),keep=s.pos;s.pos=res.from;go("penales");s.pos=keep;
 const sc=document.querySelector(".scr"),fd=document.querySelector(".pn-field");if(sc&&fd)sc.scrollTop+=fd.getBoundingClientRect().top-sc.getBoundingClientRect().top-80;
 await walk(res.from,res.to);await new Promise(r=>setTimeout(r,500));
 busy=false;paint();
 if(st().pend.length)pendingScreen(res.done?`¡Recorrido ${res.run} completado!`:"");else notify([`Casilla ${res.to}: sin premio esta vez`])
}
/* penal jugable: apuntar, cargar potencia y soltar */
function shoot(){
 let other;try{other=JSON.parse(localStorage.getItem(KEY)).pen}catch(e){}
 if(other&&other.day>st().day){location.reload();return}
 if(!ready()||busy)return;
 const o=document.createElement("div");o.className="pn-ov";
 o.innerHTML=`<div class="pn-goal"><h2>Casilla ${st().pos+1}: tu penal</h2><canvas width="1200" height="840"></canvas><p>Apuntá con el mouse, el dedo o las flechas / WASD. Mantené PATEAR (o Espacio) y soltá. Demasiada potencia se va por arriba.</p><button class="pn-go pn-k">PATEAR</button> <button class="pn-x">Volver</button></div>`;
 document.body.appendChild(o);
 const cv=o.querySelector("canvas"),g=cv.getContext("2d"),btn=o.querySelector(".pn-k"),keys={};g.scale(2,2);
 let ax=300,ay=110,hold=0,power=0,shot=null,res=null,last=performance.now();
 const aim=e=>{if(shot||(e.type==="pointermove"&&e.pointerType!=="mouse"&&!e.buttons))return;const r=cv.getBoundingClientRect();ax=Math.max(70,Math.min(530,(e.clientX-r.left)*600/r.width));ay=Math.max(30,Math.min(178,(e.clientY-r.top)*420/r.height))};
 cv.onpointermove=cv.onpointerdown=aim;
 const start=()=>{if(!shot&&!hold)hold=performance.now()};
 function fire(){if(shot||!hold||busy||!ready())return;hold=0;
  const tx=ax+(Math.random()-.5)*(20+power*40),ty=ay-(power>.85?(power-.85)*700:0);
  const kx=Math.random()<.3+(1-power)*.45?tx+(Math.random()-.5)*70:150+Math.random()*300;
  const inside=tx>100&&tx<500&&ty>50,goal=inside&&!(Math.abs(tx-kx)<48+(1-power)*30);
  if(inside&&!goal){shot={tx:kx,ty}}else shot={tx,ty};
  Object.assign(shot,{kx,goal,out:!inside,t:performance.now()});busy=true;res=apply(goal);
  o.querySelector(".pn-x").remove();btn.remove();setTimeout(()=>{close();advance(res)},1900)}
 const key=e=>{const k=e.key.toLowerCase();if([" ","arrowup","arrowdown","arrowleft","arrowright"].includes(k))e.preventDefault();const d=e.type==="keydown";keys[k]=d;if(k===" "&&!e.repeat)d?start():fire()};
 const close=()=>{o.remove();removeEventListener("keydown",key);removeEventListener("keyup",key)};
 addEventListener("keydown",key);addEventListener("keyup",key);
 btn.onpointerdown=e=>{btn.setPointerCapture(e.pointerId);start()};btn.onpointerup=fire;btn.onpointercancel=()=>hold=0;
 o.querySelector(".pn-x").onclick=close;
 (function frame(t){if(!o.isConnected)return;const dt=Math.min(.05,(t-last)/1000);last=t;
  if(!shot){const v=260*dt;ax=Math.max(70,Math.min(530,ax+((keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0))*v));ay=Math.max(30,Math.min(178,ay+((keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0))*v))}
  if(hold)power=1-Math.abs(((t-hold)/900)%2-1);
  const k=shot?Math.max(0,Math.min(1,(t-shot.t)/(650-power*250))):0;
  DIB.scene(g,t,150);DIB.goal(g);
  DIB.man(g,shot?300+(shot.kx-300)*k:300+Math.sin(t/400)*12,180,92,{c:"#f59e0b",arms:1,gk:1,n:1});
  DIB.man(g,shot?268+Math.min(1,k*3)*22:250,410,112,{back:1,c:"#2563eb",n:10});
  if(shot)DIB.ball(g,300+(shot.tx-300)*k,380+(shot.ty-380)*k,13-k*4,k*9);else{DIB.ball(g,300,380,12);g.strokeStyle="#fde047";g.lineWidth=3;g.beginPath();g.arc(ax,ay,13,0,7);g.moveTo(ax-19,ay);g.lineTo(ax+19,ay);g.moveTo(ax,ay-19);g.lineTo(ax,ay+19);g.stroke()}
  g.fillStyle="#000a";g.fillRect(560,200,20,200);g.fillStyle=power>.85?"#ef4444":"#39ff88";g.fillRect(560,400-power*200,20,power*200);
  if(k===1){g.font="italic bold 40px Barlow,sans-serif";g.textAlign="center";g.fillStyle="#fde047";g.fillText(shot.goal?"¡GOL! Avanzás 7":(shot.out?"¡Afuera!":"¡Atajado!")+" Avanzás 4",300,260);g.textAlign="left"}
  requestAnimationFrame(frame)})(last)
}
function open_(b){const s=st(),key=b===AS?"tk":"pg";if(s[key]<1){toast(b===AS?"No tenés Tickets All-Star":"Llegá a la casilla 10 para ganar un giro");return}
 s[key]--;const p=draw(b);(S.inv[b.id]=S.inv[b.id]||[]).push(p.id);S.pulls++;if(b===AS)s.opens++;save();hud();G={res:[p],i:0,box:b.id,dup:[0]};gachaPack()}

const XY=[[105,400],[150,310],[118,215],[175,120],[265,95],[325,175],[290,275],[335,385],[430,420],[500,330],[470,220],[520,115],[620,90],[690,170],[645,270],[680,385],[775,430],[860,365],[825,255],[880,160]];
function field(s){const pts=[[45,455],...XY];
 return`<svg viewBox="0 0 1000 520" role="img" aria-label="Recorrido: casilla ${s.pos} de 20"><defs><pattern id="pg" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#2a6cff" stroke-opacity=".18"/></pattern></defs>
 <rect x="10" y="10" width="980" height="500" rx="8" fill="#071440"/><rect x="10" y="10" width="980" height="500" fill="url(#pg)"/>
 <path class="pn-l" d="M22 22H978V498H22ZM500 22V498M22 130H160V390H22M978 130H840V390H978"/><circle class="pn-l" cx="500" cy="260" r="80"/>
 <polyline class="pn-t" points="${pts.join(" ")}"/><polyline class="pn-t on" points="${pts.slice(0,s.pos+1).join(" ")}"/>
 ${XY.map(([x,y],i)=>{const n=i+1,f=info(n),landed=s.hit.includes(n),state=n<=s.pos?(landed?"done":"past"):n===s.pos+1?"next":"lock",big=n===10||n===20,r=n===10?46:big?38:29,k=n===20?"fin":f&&f.k,src=k&&ICO[k][0];
 return`<g class="pn-c ${state}${n===20?" end":n===10?" box":f?" rw":""}" data-c="${n}" data-cell="${n}" transform="translate(${x},${y})" role="button" tabindex="0" aria-label="Casilla ${n}${f?", "+ICO[f.k][2]+" "+f.q:", sin premio"}"><circle r="${r}"/>${!k?`<text class="e" y="8">${n}</text>`:`${OK[src]?`<image href="${src}" x="${-r*.65}" y="${-r*.75}" width="${r*1.3}" height="${r*1.3}"/>`:`<text y="3">${ICO[k][1]}</text>`}<text class="q" y="${r-5}">${big?"":f.q}</text><circle class="nb" cx="${-r+5}" cy="${-r+5}" r="13"/><text class="n" x="${-r+5}" y="${-r+10}">${n}</text>`}<text class="st" x="${r-5}" y="${-r+10}">${landed?"✅":""}</text></g>`}).join("")}
 <g class="pn-me" transform="translate(${pts[s.pos]})"><circle r="34"/><text y="-38">⚽</text></g></svg>`}
const row=n=>{const f=info(n);return`<li>${icon(f.k,26)}<span>${ICO[f.k][2]} ${f.q}</span><em>Casilla ${n}</em></li>`};
const panel=s=>{const next=Array.from({length:20},(_,i)=>i+1).filter(n=>n>s.pos&&rw(n));return`<aside class="pn-next"><small>Próxima recompensa</small><ul>${row(next[0])}</ul><details><summary>Siguientes premios</summary><ul>${next.slice(1).map(row).join("")}</ul></details><small>Tickets ganados: ${s.tkT}/${TK_MAX} · Vueltas: ${s.runs}</small></aside>`};
GO.penales=()=>{const s=st();
 return`<div class="pn"><header><button class="pn-x" data-go="eventos">‹ Eventos</button><h1>CAMINO DE PENALES</h1>${panel(s)}</header>
 <div class="pn-bar"><b>${s.pos}/20</b><span>Si convertís, avanzás 7 casillas. Si fallás, avanzás 4 casillas.<small>Próximo penal: <b id="pn-t">${ready()?"¡Disponible!":left()}</b> · Recorrido ${s.runs+1}</small></span><button class="pn-go" data-pn="shoot" ${ready()&&!busy?"":"disabled"}>Tirar penal</button></div>
 ${s.pend.length?`<div class="pn-bar"><span>Tenés ${s.pend.length} premio${s.pend.length>1?"s":""} sin reclamar</span><button class="pn-go" data-pn="pend">Ver y reclamar</button></div>`:""}
 <p class="pn-note">Las casillas 4, 8, 11, 14, 16 y 19 se cobran solo si caés en ellas. Las demás, también al pasar.</p>
 <div class="pn-field"><div>${field(s)}</div></div>
 ${s.hist.length?`<details class="pn-hist"><summary>Historial de vueltas</summary>${s.hist.map(h=>`<p>Vuelta ${h.run} (${h.date}): ${h.got||"sin premio final"}</p>`).join("")}</details>`:""}
 <div class="pn-grid">${[[AS,"tk",`${s.tk} tickets`],[PB,"pg",`${s.pg} giros`]].map(([b,k,l])=>`<section style="--k:${b.c[0]}"><figure class="${b===AS?"as":"pg"}">${b===AS?`<img src="${D}caja-allstar.webp" alt="Caja All-Star con sus figuras">`:`<img src="${D}pogba93-grl.webp" alt="Carta de Paul Pogba, GRL 93"><img src="${A}regalo-3.png" alt="">`}</figure><div><h3>${b.n}</h3><p>${l}</p><button class="pn-go" data-pn="${b.id}" ${s[k]?"":"disabled"}>Abrir</button><details><summary>Probabilidades</summary>${b===AS?AS.list.map(p=>`${p.name} ${p.grl}: ${p.w}%`).join("<br>"):`Pogba 93: 1%<br>Cada uno de los otros ${PB.list.length-1}: ${(99/(PB.list.length-1)).toFixed(2)}%`}</details></div></section>`).join("")}
 ${MIS.map((m,i)=>`<section><figure class="mi">${icon(m.r.tk?"tk":"gold",64)}</figure><div><h3>${m.n}</h3><p>${Math.min(s[m.k],m.t)}/${m.t} · ${txt(m.r.tk&&s.tkT>=TK_MAX?{gold:150}:m.r)}</p><progress max="${m.t}" value="${s[m.k]}"></progress><button class="pn-go" data-pn="m${i}" ${s[m.k]>=m.t?"":"disabled"}>Reclamar</button></div></section>`).join("")}</div></div>`};
const paint=()=>{if(cur!=="penales")return;const y=document.querySelector(".scr")?.scrollTop||0;go("penales");const q=document.querySelector(".scr");if(q)q.scrollTop=y};
const ev=GO.eventos;GO.eventos=()=>{const t=document.createElement("template");t.innerHTML=ev();t.content.querySelector(".evx-g")?.insertAdjacentHTML("afterbegin",`<button class="evx-b pn-banner" data-go="penales" aria-label="Camino de Penales: entrar"><i class="d">ENTRAR ›</i></button>`);return t.innerHTML};
document.addEventListener("click",e=>{const c=e.target.closest("[data-cell]");if(!c||busy)return;const n=+c.dataset.cell,s=st(),f=info(n),d=f?ICO[f.k][2]+" "+f.q:"sin premio";
 if(n===s.pos+1&&ready())shoot();else toast(`Casilla ${n}: ${d} · ${n<=s.pos?"recorrida":n===s.pos+1?"esperá el próximo penal":"bloqueada"}`)});
document.addEventListener("click",e=>{const b=e.target.closest("[data-pn]");if(!b)return;const a=b.dataset.pn;
 if(a==="pend"){pendingScreen("");return}if(a==="shoot")shoot();else if(a===GOLD_BOX)open_(AS);else if(a===PG)open_(PB);else{const m=MIS[a[1]],s=st();if(s[m.k]>=m.t){s[m.k]=0;const r=m.r.tk&&s.tkT>=TK_MAX?{gold:150}:m.r;if(r.tk)s.tkT++;give(r);save();hud();paint();notify(["Misión cumplida: "+txt(r)])}}});
let was=null;setInterval(()=>{const t=document.getElementById("pn-t");if(!t)return;const r=ready();t.textContent=r?"¡Disponible!":left();if(was!==null&&was!==r)paint();was=r},1000);
window.PENALES={apply,claim,state:st,AS,PB};
})();
