/* Division Rivals: tres clasificaciones independientes, entrenamiento y desafíos */
(()=>{
const N=["","Leyenda","Élite","Maestro","Campeón","Diamante","Platino","Oro","Plata","Bronce","Debut"];
const M={atk:"Ataque Enfrentado",ia:"VS IA",calle:"Fútbol Callejero"},MUL={atk:1,ia:1.3,calle:1.15};
/* [subir, pierde, GRL min, GRL max, dificultad, oro, puntos de mejora, GRL premio min, max] */
const D=[0,[1600,130,93,101,2,20000,30,95,101],[1400,110,90,97,2,12000,20,91,94],[1250,95,88,94,2,9000,15,88,91],[1100,85,85,92,2,7000,12,86,89],[950,70,82,89,1,5000,10,84,87],[850,60,79,86,1,3500,8,81,84],[750,50,76,83,1,2500,6,78,82],[650,40,72,80,0,1800,4,70,76],[550,30,68,77,0,1200,5,0,0],[450,20,64,74,0,800,0,62,70]];
let view="",mode="ia",msg="";
/* ESCALA CONFIGURABLE por división: [victoria, empate, derrota] */
const PTS={10:[200,70,30],9:[200,70,40],8:[200,70,50],7:[200,70,75],6:[200,70,90],5:[200,70,110],4:[200,70,140],3:[200,70,170],2:[200,70,220],1:[200,70,260]};
/* única función que suma o resta puntos (res: 1 ganó, 0 empató, -1 perdió) */
function aplicar(k,r,res){const before=r.p,[g,e,p]=PTS[r.d];let x="";
 if(res>0){r.w++;r.p+=g}else if(!res){r.e++;r.p+=e}else{r.l++;r.p-=p}
 if(r.d===10)r.p=Math.max(0,r.p);const delta=r.p-before;
 if(r.d>1&&r.p>=need(k,r.d)){r.d--;r.p=Math.max(200,floor(r.d)+PTS[r.d][2]);r.best=Math.min(r.best,r.d);x=` ¡Ascendiste a División ${r.d}! Reclamá tu premio en Recompensas.`}
 else if(r.p<floor(r.d)){r.d++;r.p=Math.round(need(k,r.d)/2);x=` Descendiste a División ${r.d}.`}
 return{delta,x}}
const fresh=()=>({d:10,p:100,w:0,e:0,l:0,paid:{},h:[]});
function R(k){const A=S.riv=S.riv||(S.rivals?{ia:Object.assign(fresh(),S.rivals)}:{});const r=A[k]=A[k]||fresh();r.paid=r.paid||{};r.h=(r.h||[]).slice(0,5);r.best=Math.min(r.best||r.d,r.d);return r}
const TH={atk:.9,ia:1,calle:1.15},WIN=200;
const need=(k,d)=>Math.round(D[d][0]*TH[k]/50)*50,floor=d=>d<10?100:0;
/* por división: [nombre, cantidad de jugadores, GRL min, max] */
const PK=[0,["Leyenda exclusiva",1,96,101],["Jugador de alto GRL",1,92,94],["Sobre élite",3,84,89],["Jugador especial superior",1,85,87],["Sobre premium",3,78,84],["Jugador especial",1,79,82],["Sobre mejorado",2,72,78],["Sobre común",2,68,74],["Consumibles",0],["Sobre básico",1,62,68]];
const FX=[.1,.2,.35,.6,1,1.4,1.9,2.5,3.2,4];
function loot(k,d){const f=FX[10-d],n=v=>Math.round(v*f/5)*5;return{gold:Math.round(D[d][5]*MUL[k]),pte:n(500),psr:n(200),joya:n(10000)}}
const UC={atk:[6000,5000,4500,4000,3500,3000,2500,2000,1500],ia:[7500,6500,5500,5000,4500,3500,3000,2500,2000],calle:[9500,8000,7000,6000,5000,4500,3500,3000,2500]},
ASC=[5000,4000,3000,2500,2000,1500,1000,800,500],ORO={atk:ASC,ia:ASC,calle:ASC}; /* ascensos: divisiones 1 a 9, una vez por modo */
const RG=[0,[96,99],[93,96],[91,94],[89,92],[86,90],[83,87],[80,84],[75,80],[70,75],[65,70]];
function claim(k,d){const r=R(k);if(d>9||r.paid[d]||d<r.best)return;
 r.paid[d]=1;S.reds+=UC[k][d-1];giveRw({gold:ORO[k][d-1]});save();hud();return `${UC[k][d-1]} UCoins rojas y ${ORO[k][d-1]} Oro`}
const week=()=>Math.floor((Date.now()/864e5+3)/7),WK=[[3,10],[6,25],[10,60]]; /* hitos por modo: solo puntos de mejora */
/* ORO semanal: un solo premio con 10 victorias sumando los tres modos, según la mejor división de la semana */
const SEM={1:10000,2:8500,3:7000,4:5500,5:4000,6:3000,7:2000,8:1200,9:600,10:300},SEMW=10;
function wk(r){if(!r.wk||r.wk.n!==week())r.wk={n:week(),w:0,c:{}};return r.wk}
function sem(){const K=Object.keys(M),rs=K.map(R),n=week();let s=S.riv._sem;
 if(!s||s.n!==n)s=S.riv._sem={n,w:rs.reduce((a,r)=>a+wk(r).w,0),best:10,c:0};
 s.best=Math.min(s.best,...rs.map(r=>r.d));return s}
function days(){R(mode);let e=S.riv._end;if(!e||e<Date.now()){e=S.riv._end=Date.now()+24*864e5;save()}return Math.ceil((e-Date.now())/864e5)}
let tab="up",sel=null,back=0;
const badge=(d,cls,attr="")=>`<button class="rv-bdg ${cls}" ${attr}><img src="img/rivals/d${d}.webp?v=2" alt="División ${d}"></button>`;
const ic=n=>`<img src="img/rivals/${n}.webp" alt="">`;
const item=(i,n,q,st,extra="")=>`<div class="rv-it"><em>${st}</em><span class="rv-ic">${i}${extra}</span><b>${q}</b><small>${n}</small></div>`;
const tag=(n,o="")=>`<span class="rv-tg">Div. ${n}<small>${N[n]}</small></span>`;
function rewView(){const r=R(mode),d=sel||r.d,got=r.paid[d],ok=!got&&d>=r.best&&d<10,lock=got?"✔":ok?"":"🔒",x=loot(mode,d),w=wk(r),f=v=>"x"+v.toLocaleString("es-AR"),P_=PK[d];
 const rail=[2,1,0,-1,-2].map(o=>{const n=Math.min(8,Math.max(3,d))+o;return n>=1&&n<=10?`<div class="rv-stp ${n===d?"sel":""}">${n===r.d?'<u>Tu división actual</u>':""}${badge(n,(n===d?"on":"")+(n<r.best?" off":""),`data-rv="sel:${n}"`)}${tag(n)}</div>`:'<div class="rv-stp"></div>'}).join("");
 const up=d>9?`<p>División 10 es el punto de partida: no tiene premio de ascenso.</p>`:`<h3 class="d">RECOMPENSAS DE LA <mark>DIVISIÓN ${d}</mark></h3><div class="rv-its">${item("🔴","",f(UC[mode][d-1]),lock)+item(ic("coin"),"",f(ORO[mode][d-1]),lock)}</div>${window.DTS?DTS.riv(mode,d):""}<p>${got?"Ya reclamaste estas recompensas.":d>=r.best?`<button class="go d" data-rv="claim:${d}">RECLAMAR</button>`:"Se desbloquean al llegar a División "+d+"."}</p>`;
 const wkv=`<h3 class="d">RECOMPENSAS SEMANALES: ${w.w} victorias</h3><div class="rv-its">${WK.map(([n,p],i)=>item("🔷",n+" victorias en este modo",f(p),w.c[i]?"✔":w.w<n?"🔒":"",w.w>=n&&!w.c[i]?`<button class="tab" data-rv="wk:${i}">Reclamar</button>`:"")).join("")}</div>`;
 const s=sem(),semv=`<h3 class="d">ORO SEMANAL: ${Math.min(s.w,SEMW)}/${SEMW} victorias (3 modos)</h3><div class="rv-its">${item(ic("coin"),"Mejor división de la semana: "+s.best,f(SEM[s.best]),s.c?"✔":s.w<SEMW?"🔒":"",s.w>=SEMW&&!s.c?`<button class="tab" data-rv="sem">Reclamar</button>`:"")}</div><p>En División ${d} son <b>${SEM[d].toLocaleString("es-AR")} de oro</b> por semana. Cobrás según tu mejor división.</p>`;
 return`<div class="rv rew"><header><button class="rnd" data-rv="v:mode">‹</button><h2 class="d">CAMINO DE RECOMPENSAS</h2><span class="rv-pill">Temporada actual: ${days()} días</span><button class="rnd" data-rv="v:mode">✕</button></header>
 <div class="box rv-rail"><button class="rnd" data-rv="sel:${Math.min(10,d+1)}">‹</button>${rail}<button class="rnd" data-rv="sel:${Math.max(1,d-1)}">›</button></div>
 <div class="box">${semv}</div>
 <div class="box">${up}</div>
</div>`}
const css=document.createElement("style");css.textContent=`.rv{position:absolute;inset:0;overflow:auto;padding:84px 12px 110px;background:url(img/rivals/bg.webp) center/cover;color:#fff}.rv button{border:0;background:none;color:#fff;cursor:pointer;padding:0}.rv img{display:block;width:100%}.rv .box{background:#041238e6;border:1px solid #2bd0e8;border-radius:10px;padding:12px}.rv .go{background:#14d9a0;color:#022;border-radius:20px;padding:12px 34px;font-size:22px}.rv .tab{background:#1557d6;border-radius:6px;padding:8px 14px}.rvg,.rvm,.rv3{display:grid;gap:10px;max-width:1100px;margin:auto}.rvg{grid-template-columns:3fr 1fr}.rvg .wide{grid-column:1/-1}.rvm{grid-template-columns:repeat(3,1fr)}.rv3{grid-template-columns:repeat(auto-fit,minmax(230px,1fr));align-items:start}.rv progress{width:100%;accent-color:#14d9a0}@media(max-width:600px){.rvg{grid-template-columns:1fr}.rvg>[data-rv=des]{max-width:220px;margin:auto}}`;document.head.appendChild(css);
const page=(title,body,back="")=>`<div class="rv"><p style="max-width:1100px;margin:0 auto 10px"><button class="tab" data-rv="v:${back}">‹ Volver</button> <b class="d" style="font-size:28px">${title}</b></p>${body}</div>`;
const card=(t,s,a,l="JUGAR")=>`<div class="box"><h3 class="d">${t}</h3><p>${s}</p>${a?`<button class="go d" data-rv="${a}">${l}</button>`:"<b>Próximamente</b>"}</div>`;
function hist(h){if(typeof h==="string")return`<li>${h}</li>`;const c=h.a>h.b?["v","Victoria"]:h.a<h.b?["x","Derrota"]:["e","Empate"];
 return`<li class="${c[0]}"><span>${rivalCrest(h.rv.toUpperCase(),32)}</span><div><b>${h.rv}</b><small>${M[h.m]}, ${new Date(h.f).toLocaleDateString("es-AR")}</small></div><b>${h.a}-${h.b}</b><div>${c[1]}<small>${h.d>=0?"+":""}${h.d} pts</small></div></li>`}
let all=0;
function modeView(){const r=R(mode),d=r.d,up=need(mode,d),fl=floor(d),left=Math.max(0,up-r.p);
 return page(M[mode].toUpperCase(),`${msg?`<p class="box wrap">${msg}</p>`:""}<div class="rv-md wrap">
 <section class="box rv-hero"><div class="rv-top">${badge(d,"on")}<div><h2 class="d">DIVISIÓN ${d}</h2><div class="pts d">${r.p} PTS</div>${N[d]}</div></div>
 <div class="rv-prg"><b class="d">${d>1?"Progreso al ascenso":"Máxima división"}</b><b>${d>1?r.p+" / "+up:r.p}</b><div class="rv-bar"><i style="width:${d>1?Math.min(100,r.p/up*100):100}%"></i></div>${d>1?`Te faltan ${left} puntos para ascender (≈${Math.ceil(left/WIN)} victorias).`:""}</div>
 <p>Victoria +${PTS[d][0]} · Empate +${PTS[d][1]} · Derrota −${PTS[d][2]}</p><div class="rv-zn"><div class="v"><i>︽</i><b>${d>1?up:"Cima"}</b>ASCENSO</div><div class="e"><i>＝</i><b>${fl}${d>1?" – "+(up-1):"+"}</b>PERMANENCIA</div><div class="x"><i>︾</i><b>DESCENSO</b>${fl?"menos de "+fl:"Sin descenso"}</div></div>
 <button class="rv-play" data-rv="play">${ic("jugar")}</button></section>
 <div class="rv-side"><section class="box"><h3 class="d">HISTORIAL DE PARTIDOS <button class="tab" data-rv="all">${all?"Ver menos":"Ver todo"}</button></h3><p>Temporada: ${r.w+r.e+r.l} jugados, ${r.w} ganados, ${r.e} empatados, ${r.l} perdidos</p><ul>${r.h.slice(0,all?5:3).map(hist).join("")||"<li>Jugá tu primer partido para verlo acá.</li>"}</ul></section>
 <section class="box rv-team"><h3 class="d">MI EQUIPO</h3><img src="img/rivals/mi-equipo.jpg" alt="Camiseta de Mi Equipo"><div><p>Gestioná tu alineación y jugá</p><button class="tab" data-rv="team">Ir a mi equipo ›</button></div></section></div>
 <section class="box rv-strip"><div class="rv-hd">${ic("gift")}<div><h3 class="d">RECOMPENSAS DE DIVISIONES</h3>Descubrí los premios de cada división</div><button class="tab" data-rv="v:rew">Ver recompensas ›</button></div><div class="rv-path">${[10,9,8,7,6,5,4,3,2,1].map(n=>`<div>${badge(n,n<r.best?"off":"",`data-rv="see:${n}"`)}${tag(n)}</div>`).join("")}</div></section></div>`)}
GO.partidos=()=>{
 const pk=S.riv&&S.riv._pend;if(pk&&!document.getElementById("vsf")&&!document.querySelector(".atk")){delete S.riv._pend;const r=R(pk);const z=aplicar(pk,r,-1);msg=`Abandonaste: ${z.delta} puntos.${z.x}`;view="mode";mode=pk;save()}
 if(view==="mode")return modeView();
 if(view==="rew")return rewView();
 if(view==="ent")return page("ENTRENAMIENTO",`<p style="text-align:center">Elegí qué querés practicar. No cambia puntos ni recompensas.</p><div class="rv-trg"><button class="rv-tr" style="--c:#7c3aed" data-rv="t:fk"><i>🎯</i><b>Tiros libres</b><small>Potencia y precisión.</small><span>Jugar</span></button><button class="rv-tr" style="--c:#059669" data-rv="t:pen"><i>⚽</i><b>Penales: patear</b><small>Lanzamientos repetidos.</small><span>Jugar</span></button><button class="rv-tr" style="--c:#d97706" data-rv="t:gk"><i>🧤</i><b>Penales: atajar</b><small>Practicá como arquero.</small><span>Jugar</span></button><button class="rv-tr" style="--c:#2563eb" data-rv="t:ia"><i>🤖</i><b>Partido contra IA</b><small>Partido sin clasificación.</small><span>Jugar</span></button></div>`);
 if(view==="des")return page("DESAFÍOS",`${msg?`<p class="box">${msg}</p>`:""}${window.DES3?DES3.cards():""}<div class="rv3">${(window.EVT||[]).map(e=>{const n=(S.ev||{})[e.id]||0;return`<div class="box"><h3 class="d">${e.ic} ${e.n}</h3><p>${e.d}</p><p>Etapa ${Math.min(n+1,e.st.length)} de ${e.st.length}</p>${n<e.st.length?`<button class="go d" data-evx="${e.id}">JUGAR</button>`:"<b>Completado</b> "+e.st.map((s,i)=>`<button class="go alt d" data-evr="${e.id}:${i}">Repetir ${i+1}</button>`).join("")}</div>`}).join("")}${card("Próximos desafíos","Pronto habrá más.")}</div>`);
 return`<div class="rv"><div class="rvg"><section class="box"><h2 class="d">DIVISION RIVALS</h2><div class="rvm">${Object.keys(M).map(k=>`<button data-rv="m:${k}"><img src="img/rivals/${k}.webp" alt="${M[k]}"><b>División ${R(k).d}, ${R(k).p} pts</b></button>`).join("")}</div></section>
 <button data-rv="v:des"><img src="img/rivals/des.webp" alt="Desafío"></button><button class="wide" data-rv="v:ent"><img src="img/rivals/ent.webp" alt="Entrenamiento"></button></div></div>`};
function start(k,extra){const t=team(),ev=Object.assign({done:1,back:"partidos",rv:"Rival FC",dd:1,gap:0,half:1},extra);
 if(k==="calle")ev.five=1;
 if(k==="atk"&&ev.rd){ev.secs=45;ev.drill="atk";ev.riv=Math.min(.6,.25+ev.dd*.1)}
  U11.startVs(ev)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-rv]");if(!b)return;const [a,v]=b.dataset.rv.split(":");
 if(a==="v"){view=v;msg="";sel=null;go("partidos")}
 else if(a==="sel"){sel=+v;go("partidos")}
 else if(a==="tab"){tab=v;go("partidos")}
 else if(a==="claim"){claim(mode,+v);go("partidos")}
 else if(a==="wk"){const w=wk(R(mode)),[n,p]=WK[v];if(w.w>=n&&!w.c[v]){w.c[v]=1;giveRw({pp:p});save()}go("partidos")}
 else if(a==="sem"){const s=sem();if(s.w>=SEMW&&!s.c){s.c=1;giveRw({gold:SEM[s.best]});save()}go("partidos")}
 else if(a==="see"){sel=+v;tab="up";view="rew";go("partidos")}
 else if(a==="all"){all=!all;go("partidos")}
 else if(a==="info")toast("Ascendés al llegar a los puntos de ascenso. Cada modalidad tiene su propia división.")
 else if(a==="team"){back=1;go("equipo")}
 else if(a==="back"){back=0;b.remove();view="mode";go("partidos")}
 else if(a==="m"){view="mode";mode=v;msg="";go("partidos")}
 else if(a==="t")start(v,v==="ia"?{}:{drill:v,half:2,rv:"Práctica"});
 else if(a==="oro")go("oro");
 else if(a==="play"){const r=R(mode),x=D[r.d],l=team().slots.map(i=>P[i]).filter(Boolean),avg=l.reduce((s,p)=>s+grlOf(p),0)/l.length;
  const [m0,m1]=RG[r.d],tg=m0+Math.random()*(m1-m0);
  S.riv._pend=mode;save();start(mode,{rd:mode,rv:["Atlético Norte","Deportivo Sur","Real Puerto","Unión Central","Sporting Oeste","Racing del Valle"][Math.floor(Math.random()*6)],dd:r.d>7?0:r.d>4?1:2,lo:tg-6,hi:101,gap:tg-avg,drill:mode==="atk"?"atk":0})}});
/* códigos de nombre: saltan de división como si se ganara cada partido 1-0 */
const COD={division1ataque:["atk",1],division1vsia:["ia",1],division5:["calle",5]};
function saltar(k,meta,conOro){const r=R(k),w=wk(r),s=sem(),oro0=S.gold,uc0=S.reds;let n=0;
 while(r.d>meta&&n<500){const ob=r.best,z=aplicar(k,r,1);n++;w.w++;if(conOro)s.w++;
  r.h=[{m:k,rv:"Rival FC",a:1,b:0,d:z.delta,f:Date.now()},...r.h].slice(0,5);
  S.pcred=(S.pcred||0)+50;S.reds+=250;if(conOro)giveRw({gold:20});
  if(r.best<ob){NAVIDAD.state().tickets++;const d=r.d;
   if(conOro)claim(k,d);else if(d<=9&&!r.paid[d]){r.paid[d]=1;S.reds+=UC[k][d-1]}}}
 sem();save();hud();return{n,d:r.d,oro:S.gold-oro0,uc:S.reds-uc0}}
function codigo(c){const [k,meta]=COD[c],r=R(k);
 if(r.d<=meta)return toast(`Ya estás en División ${r.d} de ${M[k]}`);
 document.getElementById("codv")?.remove();
 const o=document.createElement("div");o.id="codv";o.style.cssText="position:fixed;inset:0;z-index:100000;display:grid;place-items:center;background:#000c;color:#fff;text-align:center;padding:16px";
 const bt="border:0;border-radius:22px;padding:12px 24px;margin:6px;font-weight:800;font-size:17px;cursor:pointer;";
 o.innerHTML=`<div style="background:#0b1550;border:2px solid #2bd0e8;border-radius:14px;padding:22px;max-width:420px"><h2>${M[k]}: ir a División ${meta}</h2><p>¿Querés recibir el Oro?</p><button data-c="1" style="${bt}background:#ffd21f;color:#221">Sí, con Oro</button><button data-c="0" style="${bt}background:#14d9a0;color:#022">No, sin Oro</button><br><button data-c="x" style="${bt}background:#334;color:#fff">Cancelar</button></div>`;
 o.onclick=e=>{e.stopPropagation();const v=e.target.dataset.c;if(!v)return;o.remove();if(v==="x")return;
  const z=saltar(k,meta,v==="1");toast(`División ${z.d}: ${z.n} victorias 1-0, +${z.uc} UCoins, +${z.oro} Oro`);if(cur==="partidos")go("partidos")};
 document.body.appendChild(o)}
function leer(id,previo){const i=document.getElementById(id);if(!i)return;const c=i.value.trim().toLowerCase();if(!Object.hasOwn(COD,c))return;
 const a=previo(i);i.value=a&&!Object.hasOwn(COD,a.trim().toLowerCase())?a:"Jugador";
 if(id==="nm"){S.name=i.value;save();hud()}
 setTimeout(()=>codigo(c),0)}
/* en captura: se restaura el nombre anterior antes de que el juego lo guarde */
window.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;
 if(t.closest("#nmok"))leer("nm",i=>i.dataset.prev);
 else if(t.closest("#pf [data-g]"))leer("un",()=>S.name);
 else if(document.getElementById("tn")&&t.closest("button"))leer("tn",()=>S.name)},true);
window.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.repeat&&e.target.id==="nm")leer("nm",i=>i.dataset.prev)},true);
window.ORO=o=>start("oro",o);
/* el botón Partidos del menú siempre vuelve a la pantalla principal */
document.addEventListener("click",e=>{if(e.target.closest('[data-go="partidos"]')){view="";msg="";document.getElementById("d3m")?.remove()}},true);
function oroEnd(ev,win){if(ev.paid)return;ev.paid=1;const i=ev.stage||0,g=ev.g;if(ev.rep){msg="Repetición "+(win?"ganada":"perdida")+": sin premios y sin gastar intentos";save();return}if(win){if((S.oroPaid||0)<=i){giveRw({gold:g});S.oroPaid=i+1}if((S.oro||0)===i)S.oro=i+1}else if((S.oro||0)<10){S.oroV=oroVidas()-1;if(S.oroV<=0)S.oroT=Date.now()+864e5}msg=win?"Gol de Oro ganado"+(g?": +"+g+" de oro":""):"Gol de Oro perdido. Seguís en la misma fase ("+(S.oroT>Date.now()?"sin intentos por 24 h":"intentos: "+oroVidas())+")";save()}
function oroVidas(){if(S.oroT&&Date.now()>=S.oroT){S.oroT=0;S.oroV=5}return S.oroV??5}
window.oroVidas=oroVidas;
window.addEventListener("message",e=>{
 const m=e.data,ev=U11.getEvc&&U11.getEvc(),f=document.getElementById("vsf");
 if(!m||!m.u11||!f||e.source!==f.contentWindow||!ev)return;
 if(ev.oro&&m.k==="goal"&&!ev.paid){oroEnd(ev,!m.t);setTimeout(()=>{if(U11.getEvc()===ev){U11.closeVs();go("oro");toast(msg)}},2500);return}
 if(ev.oro&&m.k==="end"&&!ev.paid){const[a,b]=m.sc;const r=U11W(m);if(!r){ev.paid=1;toast("Empate: no perdés ningún intento")}else oroEnd(ev,r>0);return}
 if(m.k!=="end"||!ev.rd||ev.paid)return;ev.paid=1;
 endRiv(ev,m.sc)});
function endRiv(ev,sc,extra=""){if(S.riv)delete S.riv._pend;
 const k=ev.rd,r=R(k),[a,b]=sc,w=wk(r),s=sem();
 if(a>b){w.w++;s.w++}const od=r.d,ob=r.best,z=aplicar(k,r,Math.sign(a-b)),delta=z.delta;sem();r.h=[{m:k,rv:ev.rv,a,b,d:delta,f:Date.now()},...r.h].slice(0,5);
 S.pcred=(S.pcred||0)+50;
 msg=`${a}-${b}: ${delta>=0?"+":""}${delta} puntos, +50 créditos del pase.`+z.x;
 save();const u=a>b?250:a===b?100:50,g=a>b?20:a===b?10:0;S.reds+=u;giveRw({gold:g});let premio=`+${u} UCoins rojas · +${g} Oro`;if(r.best<ob){NAVIDAD.state().tickets++;premio+=`<br>+1 Ticket Navideño`;const q=claim(k,r.d);if(q)premio+=`<br>Premio de ascenso: ${q}`}save();hud();celebra({a,b,delta,from:od,to:r.d,premio,extra})}
new MutationObserver(()=>{let b=document.getElementById("rvback");if(back&&cur==="equipo"){if(!b){b=document.createElement("button");b.id="rvback";b.dataset.rv="back";b.textContent="‹ Volver a Rivals";document.body.appendChild(b)}}else{if(b)b.remove();if(cur!=="equipo")back=0}}).observe(document.getElementById("screen"),{childList:true});
})();
