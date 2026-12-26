/* La Era de los Entrenadores: 12 DT sobre los sistemas existentes. Estado: S.dts */
(()=>{
/* atributos (índices de AD): 0 Acel,1 Vel,2 Control,3 Visión,4 Definición,5 Efecto,6 Resist,7 Posic,8 Fuerza,9 Agil,10 Equil,11 Prec.pase,12 Pase largo,13 Marcaje,14 Intercep */
/* id: [nombre, estilo, cambios {atributo:±}, cómo se consigue, presiona con 2] */
const DT={
scaloni:["Lionel Scaloni","Equilibrado",{10:3,6:3,7:3,11:3,1:-3,5:-3},"Regalo inicial de La Era de los Entrenadores"],
capello:["Fabio Capello","Defensivo",{13:6,14:6,8:4,7:4,4:-5,3:-5,9:-4},"Desafíos de Capello (Mercado de Invierno)"],
rijkaard:["Frank Rijkaard","Defensa y construcción",{13:4,11:4,12:4,14:3,2:3,1:-4,0:-4,4:-3},"Bundle Rijkaard (Tienda)"],
klopp:["Jürgen Klopp","Presión alta y transiciones",{6:6,0:6,1:4,14:4,11:-5,12:-4,10:-4},"Pase Estelar premium, nivel 30",1],
xabi:["Xabi Alonso","Construcción y pase largo",{12:6,11:5,3:5,1:-5,0:-5,8:-4},"Llegar a División 4 en VS IA"],
beckenbauer:["Franz Beckenbauer","Defensa y salida desde atrás",{13:5,2:5,12:4,14:4,4:-5,0:-4,9:-4},"Llegar a División 5 en Ataque Enfrentado"],
cruyff:["Johan Cruyff","Fútbol total y creatividad",{2:5,9:5,3:5,5:4,13:-5,8:-5,14:-4},"Completar La Naranja Mecánica"],
arteta:["Mikel Arteta","Posesión y control",{11:5,2:5,7:4,14:4,12:-5,1:-5,4:-3},"Filosofía Arteta (Misiones)"],
flick:["Hansi Flick","Ataque vertical y presión",{1:5,4:5,0:4,6:4,13:-5,7:-5,11:-3},"Desafíos especiales del Mercado de Invierno",1],
wenger:["Arsène Wenger","Técnica y juego colectivo",{2:4,11:4,5:4,9:4,8:-5,13:-5,6:-3},"Pase Estelar gratis, nivel 30"],
guardiola:["Pep Guardiola","Posesión, circulación y presión",{11:5,3:5,2:4,14:4,6:4,8:-5,12:-5,4:-4,13:-4},"Final del camino de La Era de los Entrenadores",1],
mourinho:["José Mourinho","Defensa y contraataque",{13:6,7:6,1:4,8:4,11:-5,2:-5,3:-4,9:-4},"Bundle Mourinho (Tienda)"]};
const img=k=>`img/dts/${k}.webp`;
const cola=[];
const st=()=>{const d=S.dts=S.dts||{own:{},act:null};const v=(S.mst&&S.mst.v)||{};d.base=d.base||{...v};const w=Math.floor((Date.now()/864e5+3)/7);if(!d.wk||d.wk.n!==w)d.wk={n:w,base:{...v}};return d};
/* [texto, contador, meta] */
const MIS={capello:["Desafíos de Capello","base",[["El muro: 5 seguidas desde División 8","b5",1],["Defensa perfecta: abrí 50 giros","pull",50],["Sangre fría: ganá 5 remontando","com",5],["Imbatible: torneo sin perder","tor",1],["La prueba definitiva: 3 en Rivals sin recibir goles","rcs",3]]],
flick:["Desafíos especiales","base",[["Presión total: 8 seguidas desde División 8","b8",1],["Ataque imparable: 5 en VS IA máxima con 4+ goles","ia4",5],["Remontada alemana: ganá 5 remontando","com",5],["Dominio total: torneo sin perder","tor",1],["Intensidad máxima: 15 victorias en Rivals","rwin",15],["La prueba definitiva: 3 finales seguidas","f3",1]]]};
const val=(k,c)=>{const b=st().base;if(c==="pull"){if(b.pull===undefined)b.pull=S.pulls||0;return(S.pulls||0)-b.pull}return Math.max(0,((S.mst&&S.mst.v||{})[c]||0)-(b[c]||0))};
const AR=[["⚽","Jugá 10 partidos","pj",10],["🔁","Completá 50 pases","pas",50],["🏆","Ganá 6 partidos","win",6],["🎯","Marcá 15 goles","gol",15],["🧠","Ganá 3 partidos con 55% de posesión o más","pos",3]];
const ar=()=>st().ar||(S.dts.ar={pj:0,pas:0,win:0,gol:0,pos:0});
let tmp={pas:0,pos:0};
addEventListener("message",e=>{const m=e.data,f=document.getElementById("vsf");if(!m||!f||e.source!==f.contentWindow)return;
 if(m.k==="ar"){tmp={pas:m.pas,pos:m.pos};return}if(m.k!=="end")return;const ev=U11.getEvc();if(ev&&(ev.rep||ev.drill&&!ev.rd))return;
 const[a,b]=m.sc,x=ar();x.pj++;x.gol+=a;x.pas+=tmp.pas;x.win+=+(a>b);x.pos+=+(a>b&&tmp.pos>=.55);tmp={pas:0,pos:0};sync();save()});
function sync(){if(!S)return;const d=st(),r=S.riv||{},got=((S.nav&&S.nav.pass)||{}).got||[],ev=S.ev||{},bd=S.bd||{};
 const ok={scaloni:1,wenger:got.includes("f30"),klopp:got.includes("p30"),guardiola:ev.era>=4,cruyff:ev.holanda>=5,mourinho:bd.mourinho,rijkaard:bd.rijkaard,
  xabi:r.ia&&Math.min(r.ia.d,r.ia.best||10)<=4,beckenbauer:r.atk&&Math.min(r.atk.d,r.atk.best||10)<=5};
 ok.arteta=AR.every(([,,c,n])=>ar()[c]>=n);
 for(const k in MIS)ok[k]=MIS[k][2].every(([,c,n])=>val(MIS[k][1],c)>=n);
 for(const k in DT)if(ok[k]&&!d.own[k]){d.own[k]=1;cola.push(k)}}
const revisar=()=>{const n=Object.keys(st().own).length;sync();if(Object.keys(S.dts.own).length!==n)save();premio()};
setInterval(revisar,800);
/* ---- efectos: nunca se escriben en la carta ---- */
const act=()=>{const d=st();return d.own[d.act]?d.act:null};
const delta=(p,k)=>{const A=attrsOf(p),m=DT[k][2];return A.map((v,i)=>m[i]?Math.max(20,Math.min(99,v+m[i]))-v:0)};
function grlDT(p,k){const d=delta(p,k),W=WGT[p.pos],b=gBonus(p);let x=0;for(const i in W)x+=W[i]*(d[i]||0);
 /* misma fórmula que grlOf (base + bonus entero); trunc evita restar 1 entero por décimas negativas */
 return Math.min(101,grlOf(p)+Math.trunc(b+x+1e-6*Math.sign(x))-Math.floor(b+1e-6))}
function mods(p,k){const d=delta(p,k),m=a=>1+a.reduce((s,i)=>s+d[i],0)/a.length*.015;return{sp:m([0,1]),st:m([6]),sh:m([4,5]),ps:m([11,12,3]),drb:m([2,9,10]),df:m([13,14,8])}}
/* ---- Holanda Prime y aplicación al partido ---- */
const nz=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function holanda(c){const all=Object.values(P).filter(p=>p.nat==="NL").sort((a,b)=>b.grl-a.grl),seen=new Set();
 const list=["cruyff","van der sar","koeman","krol","rijkaard","neeskens","gullit","van basten","bergkamp","van dijk","seedorf","robben","davids","stam","kluivert"].map(n=>all.find(p=>nz(p.name).endsWith(n))).filter(Boolean);
 all.forEach(p=>{if(!list.some(q=>nz(q.name)===nz(p.name)))list.push(p)});
 const slots=c.teams[1].pl;slots.map((s,i)=>i).sort((a,b)=>(slots[b].pos==="DC")-(slots[a].pos==="DC")||(slots[b].pos==="POR")-(slots[a].pos==="POR")).forEach(i=>{const s=slots[i],free=list.filter(p=>!seen.has(nz(p.name))),p=free.find(p=>can(p,s.pos))||free.find(p=>(p.pos==="POR")===(s.pos==="POR"));if(!p)return;seen.add(nz(p.name));
  Object.assign(s,{id:p.id,name:p.name,sn:p.sn,grl:/cruyff/i.test(p.name)?96:92,look:null,img:imgOf(p)})});
 Object.assign(c.kits[1],{m:"#f36c21",s:"#ffffff",so:"#f36c21",sh:"#ffffff",pat:"band"})}
const cfg0=window.U11CFG;window.U11CFG=(c,ev)=>{cfg0&&cfg0(c,ev);
 if(ev&&ev.hp)holanda(c);
 else if(ev&&ev.lv)c.teams[1].pl.forEach(s=>s.grl=ev.lv[0]+Math.floor(Math.random()*(ev.lv[1]-ev.lv[0]+1)));
 const k=act();if(!k)return;const m={};
 [...c.teams[0].pl,...(c.subs||[])].forEach(s=>{const p=s.id&&P[s.id];if(!p)return;m[s.id]=mods(p,k);s.grl+=grlDT(p,k)-grlOf(p)});
 c.dt={id:k,m,press:DT[k][4]||0};window.U11DT=DT[k][0]};
function patch(){let last=null,pas=0;const u0=upd;upd=dt=>{u0(dt);const o=B.o;if(o&&o!==last){if(last&&last.t===0&&o.t===0&&B.type!=="s")pas++;last=o}};
 const e0=end;end=function(){const t=S.pos[0]+S.pos[1];parent.postMessage({u11:1,k:"ar",pas,pos:t?S.pos[0]/t:0},"*");return e0.apply(this,arguments)};
 const T=window.CFG&&window.CFG.dt;if(!T)return;
 const fix=()=>P.forEach(p=>{const m=p.t===0&&T.m[p.pid];if(m&&p._dt!==p.pid+"|"+p.sp){for(const k in m)if(p[k])p[k]*=m[k];p._dt=p.pid+"|"+p.sp}});
 const u=upd;upd=dt=>{fix();u(dt)};
 if(T.press){const a=aiOff;aiOff=(p,dt,f)=>{if(p.t===0&&B.o&&B.o.t===1&&CH[0].length===1){const n=P.filter(q=>q.t===0&&q.r&&q!==ctrl&&!CH[0].includes(q)).sort((x,y)=>Math.hypot(x.x-B.x,x.y-B.y)-Math.hypot(y.x-B.x,y.y-B.y))[0];if(n)CH[0].push(n)}a(p,dt,f)}}}
const pc=window.platCss;window.platCss=()=>pc()+`<script>addEventListener("DOMContentLoaded",${patch.toString()})<\/script>`;
/* ---- tienda ---- */
[["mourinho",90000,"#1d4ed8",{m:"#0b1f4d",s:"#c9a227",so:"#0b1f4d",pat:"band"}],["rijkaard",90000,"#f97316",{m:"#7a1030",s:"#1d4ed8",so:"#1d4ed8",pat:"band"}]].forEach(([k,price,c,kit])=>
 BUNDLES.push({id:k,coach:k,kit,n:"Bundle "+DT[k][0],c,price,d:DT[k][0]+" + camiseta temática, 500 puntos de mejora y 2 giros de draft.",pl:[],rw:[["👔 DT y camiseta temática","coach",1],["🔷 500 puntos de mejora","pp",500],["🎟 2 giros de draft","drafts",2]]}));
/* ---- UI ---- */
const FONDO={scaloni:"#3b82f6",capello:"#475569",rijkaard:"#0f766e",klopp:"#b91c1c",xabi:"#7c3aed",beckenbauer:"#334155",cruyff:"#ea580c",arteta:"#dc2626",flick:"#be123c",wenger:"#15803d",guardiola:"#0ea5e9",mourinho:"#1e3a8a"};
const ret=(k,c="")=>`<span class="rt ${c}" style="--c:${FONDO[k]}"><img src="${img(k)}" alt="${DT[k][0]}"></span>`;
const prog=(v,n)=>`<span class="pb"><i style="width:${Math.min(100,v/n*100)}%"></i></span><b>${Math.min(v,n)}/${n}</b>`;
function reto(k,titulo,lema,l){const own=st().own[k],hechas=own?l.length:l.filter(x=>x[2]>=x[3]).length;
 return`<section class="reto" style="--c:${FONDO[k]}"><div class="rh">${ret(k,"xl")}<div><h2 class="d">${titulo}</h2><p>${lema}</p><div class="premio">★ RECOMPENSA FINAL: ${DT[k][0]} ${own?"· ✔ OBTENIDO":""}</div><div class="fila">${prog(hechas,l.length)}</div></div></div>
 ${l.map(([ic,t,v,n])=>{v=own?n:v;return`<div class="mr ${v>=n?"ok":""}"><em>${v>=n?"✔":ic}</em><div><span>${t}</span><div class="fila">${prog(v,n)}</div></div></div>`}).join("")}<button class="jugar d" data-go="partidos">JUGAR ›</button></section>`}
const IC={b5:"🧱",b8:"⚡",pull:"🎁",com:"🔥",tor:"🏆",rcs:"🛡",ia4:"🎯",rwin:"💪",f3:"👑",pj:"⚽",gol:"🎯",win:"🏆",cs:"🛡",g3:"🔥",unb:"🤝",win2:"💪",g4:"💥"};
const del=k=>MIS[k][2].map(([t,c,n])=>[IC[c],t,val(MIS[k][1],c),n]);
function misiones(){sync();return`<div class="dtw2">${reto("capello","DESAFÍOS DE CAPELLO","Demostrá tu solidez. Defendé y ganá.",del("capello"))}${reto("flick","DESAFÍOS ESPECIALES","Atacá vertical y presioná.",del("flick"))}</div>`}
const mk=NVX.mercado;NVX.mercado=()=>mk().replace('<div class="mk-wrap',misiones()+'<div class="mk-wrap');
/* ficha y colección (se abre desde Mi equipo) */
let sel=null;
const barra=(n,a,b)=>`<div class="cmp"><span>${n}</span><div><i style="width:${a}%"></i><i class="${b>a?"up":b<a?"dn":""}" style="width:${b}%"></i></div><b class="${b>a?"up":b<a?"dn":""}">${a} → ${b}</b></div>`;
function abrir(){sync();const d=st(),a=act(),k=sel||a||"scaloni",t=team(),F=FM[t.form],x=DT[k],kit=BUNDLES.find(q=>q.coach===k);
 const tit=t.slots.map((id,i)=>P[id]&&[P[id],grlOf(P[id])-grlAt(P[id],F[i][0])]).filter(Boolean),m=f=>tit.length?Math.round(tit.reduce((s,y)=>s+f(...y),0)/tit.length*10)/10:0;
 const chips=s=>Object.entries(x[2]).filter(([,v])=>v*s>0).map(([i,v])=>`<span class="${s>0?"up":"dn"}">${s>0?"▲":"▼"} ${AD[i][0]} ${v>0?"+":""}${v}</span>`).join("");
 let o=document.getElementById("dtm");const y=o?o.scrollTop:0;if(!o){o=document.createElement("div");o.id="dtm";document.body.appendChild(o)}
 o.innerHTML=`<header><h2 class="d">ENTRENADORES ${Object.keys(d.own).length}/12</h2><button data-dt="off">${a?"Jugar sin DT":"✔ Sin DT"}</button><button data-dt="close">✕</button></header>
 <div class="dtcol">${Object.entries(DT).map(([i,z])=>`<button data-dt="sel:${i}" class="${i===k?"sel":""} ${d.own[i]?"":"lock"}">${ret(i)}<b>${z[0]}</b><small>${a===i?"✔ ACTIVO":d.own[i]?z[1]:"🔒 Bloqueado"}</small></button>`).join("")}</div>
 <div class="ficha" style="--c:${FONDO[k]}"><div class="rh">${ret(k,"xl")}<div><h2 class="d">${x[0]}</h2><p>${x[1]}${x[4]?" · presiona con un jugador extra":""}</p>${d.own[k]?(a===k?'<div class="premio">✔ EQUIPADO</div>':`<button class="jugar d" data-dt="use:${k}">EQUIPAR</button>`):`<div class="premio">🔒 ${x[3]}</div>`}${kit&&d.own[k]?`<button data-dt="kit:${k}">Usar camiseta</button>`:""}</div></div>
 <div class="bio"><p>${BIO[k][0]}. ${BIO[k][3]}</p><p><b>Equipos:</b> ${BIO[k][1]}</p><p><b>Logros:</b> ${BIO[k][2]}</p>${!d.own[k]&&IR[k]?`<button class="jugar d" data-ir="${IR[k]}">CONSEGUIR ›</button>`:""}</div><h3 class="d up">MEJORAS</h3><div class="ch">${chips(1)}</div><h3 class="d dn">DESVENTAJAS</h3><div class="ch">${chips(-1)}</div>
 <h3 class="d">COMPARACIÓN DEL ONCE (sin DT → con DT)</h3>${tit.length?barra("GRL medio",m((p,n)=>grlOf(p)-n),m((p,n)=>grlDT(p,k)-n))+Object.keys(x[2]).map(i=>barra(AD[i][0],m(p=>attrsOf(p)[i]),m(p=>attrsOf(p)[i]+delta(p,k)[i]))).join(""):"<p>Armá tu once para comparar.</p>"}
 <div class="jug">${tit.map(([p,n])=>{const g=grlOf(p)-n,h=grlDT(p,k)-n;return`<span>${p.sn}<b class="${h>g?"up":h<g?"dn":""}">${g} → ${h}</b></span>`}).join("")}</div></div>`;o.scrollTop=y}
function premio(){if(!cola.length||document.getElementById("dtp")||document.getElementById("vsf")||document.querySelector(".pre"))return;const k=cola.shift();
 document.body.insertAdjacentHTML("beforeend",`<div id="dtp" style="--c:${FONDO[k]}"><div><small>NUEVO ENTRENADOR</small>${ret(k,"xl")}<h2 class="d">${DT[k][0]}</h2><p>${DT[k][1]}</p><button class="jugar d" data-dt="ok">CONTINUAR</button></div></div>`)}
const eq=GO.equipo;GO.equipo=()=>{const d=st();if(!d.reg){d.reg=1;if(!act()){d.own.scaloni=1;d.act="scaloni"}save()}const a=act(),x=document.createElement("template");x.innerHTML=eq();
 x.content.querySelector(".eq .panel")?.insertAdjacentHTML("beforebegin",`<button class="dtf" data-dt="open"><small>ENTRENADOR</small>${a?ret(a):'<em>👔</em>'}<b>${a?DT[a][0]:"Sin entrenador"}</b><u>CAMBIAR ›</u></button>`);if(a)conDT(x.content,a);return x.innerHTML};
function conDT(r,k){const t=team(),F=FM[t.form];let tot=0;
 r.querySelectorAll(".eq .card").forEach(c=>{const p=Object.values(c.dataset).map(v=>P[v]).find(Boolean);if(!p)return;const sl=c.closest("[data-slot]"),base=sl?grlAt(p,F[+sl.dataset.slot][0]):grlOf(p),dif=grlDT(p,k)-grlOf(p),g=Math.min(101,base+dif),n=c.querySelector("b.g,b.fg");
  if(n){n.textContent=g;if(dif)n.style.setProperty("display","block","important")}if(sl)tot+=g});
 const m=r.querySelector(".eq .panel .tg>b");if(m)m.textContent=Math.round(tot/11)}
document.head.insertAdjacentHTML("beforeend",`<style>.eq:has(>.dtf){display:grid!important;grid-template-columns:auto 180px minmax(0,1fr);align-items:start}.eq:has(>.dtf)>.dtf{position:static;display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;padding:10px;text-align:center}
.eq>.dtf .rt{width:154px;height:154px;padding:0;clip-path:none;border-radius:6px;overflow:hidden;background:var(--c)}.eq>.dtf .rt img{width:100%;height:100%;object-fit:contain;clip-path:none}.eq>.dtf b{font-size:17px}.eq>.dtf small{font-size:14px;color:#ffd75e}
body:has(.eq>.dtf) #gift{display:none!important}
@media(max-width:900px){.eq:has(>.dtf){grid-template-columns:1fr}.eq>.dtf .rt{width:130px;height:130px}}</style>`);
/* evento propio */
const paso=id=>(S.ev||{})[id]||0;
/* [país, equipos, logros, historia] */
const BIO={scaloni:["Argentina","Selección Argentina","Mundial 2022, Copa América 2021 y 2024, Finalissima 2022","Asumió como interino en 2018 y armó un ciclo campeón."],
capello:["Italia","Milan, Real Madrid, Roma, Juventus, Inglaterra","Champions 1994, ligas en Italia y España","Referente del orden táctico y de equipos muy difíciles de vencer."],
rijkaard:["Países Bajos","Países Bajos, Barcelona, Galatasaray","Champions 2006, Liga 2005 y 2006","Devolvió al Barcelona a la cima de Europa."],
klopp:["Alemania","Mainz, Borussia Dortmund, Liverpool","Champions 2019, Premier 2020, Bundesliga 2011 y 2012","Popularizó la presión inmediata tras pérdida."],
xabi:["España","Real Sociedad B, Leverkusen, Real Madrid, Chelsea","Bundesliga invicta y Copa de Alemania 2024","Llevó al Leverkusen a un doblete histórico."],
beckenbauer:["Alemania","Alemania Federal, Marsella, Bayern","Mundial 1990, Ligue 1 1991, Copa UEFA 1996","El Káiser fue campeón del mundo como jugador y como DT."],
cruyff:["Países Bajos","Ajax, Barcelona, Cataluña","Copa de Europa 1992, cuatro Ligas seguidas","Creó el Dream Team y la escuela de juego del Barcelona."],
arteta:["España","Arsenal","FA Cup 2020, Premier 2025-26","Reconstruyó al Arsenal desde la posesión y la disciplina."],
flick:["Alemania","Bayern, Alemania, Barcelona","Sextete 2020, Ligas 2025 y 2026","Su sello es la línea adelantada y el ataque directo."],
wenger:["Francia","Nancy, Mónaco, Nagoya, Arsenal","Tres Premier (una invicta) y siete FA Cup","Modernizó el fútbol inglés en sus 22 años en el Arsenal."],
guardiola:["España","Barcelona, Bayern, Manchester City","Champions 2009, 2011 y 2023","Llevó el juego de posición a su máxima expresión."],
mourinho:["Portugal","Porto, Chelsea, Inter, Real Madrid, Roma","Champions 2004 y 2010, triplete con Inter","Maestro del plan de partido y del contraataque."]};
const IR={capello:"navidad",flick:"navidad",rijkaard:"tienda",mourinho:"tienda",klopp:"pase",wenger:"pase",xabi:"partidos",beckenbauer:"partidos",cruyff:"naranja",arteta:"misiones",guardiola:"camino"};
let vista="col";
const camino=()=>{const n=paso("era"),ev=EVX.list.find(e=>e.id==="era"),I={reds:"ucoin",gold:"oro",pp:"puntos"};
 const rw=r=>Object.entries(r).map(([c,v])=>`<span>${I[c]?`<img src="assets/navidad/ic-${I[c]}.png" alt="${c}">`:"<em>XP</em>"} x${fmt(v)}</span>`).join("");
 return`<div class="era"><button class="atras" data-era="col">‹ Colección</button><img class="hero" src="img/dts/banner.webp" alt="La Era de los Entrenadores"><h3 class="d">CAMINO DEL EVENTO <mark>${n}/4</mark></h3>
 <div class="ruta"><div class="leg">${ret("scaloni","xl")}<b>SCALONI</b><small>✔ ¡Obtenido!</small></div>${ev.st.map((s,i)=>`<div class="pt ${i<n?"ok":i===n?"now":"lock"}"><b class="d">PARTIDO ${i+1}</b>${rivalCrest(s.rv.toUpperCase(),64)}<small>${s.rv}</small><div class="rw">${rw(s.rw)}</div><u>${i<n?"✔ Completado":i===n?"▼ Actual":"🔒 Bloqueado"}</u>${i<n?`<button class="jugar d" data-evr="era:${i}">Repetir</button>`:""}</div>`).join("")}<div class="leg fin">${ret("guardiola","xl")}<b>PEP GUARDIOLA</b><small>🏆 ${n>=4?"¡Obtenido!":"Recompensa final"}</small></div></div>
 ${n<4?'<button class="jugar d big" data-eplay="era">JUGAR ›</button>':'<div class="premio">✔ EVENTO COMPLETADO</div>'}</div>`};
const coleccion=()=>{const d=st(),n=Object.keys(d.own).length;
 return`<div class="era"><button class="atras" data-go="partidos">‹ Volver</button><img class="hero" src="img/dts/banner.webp" alt="La Era de los Entrenadores">
 <div class="ancho"><div class="fila">${prog(n,12)}<button class="jugar d" data-era="camino">CAMINO A GUARDIOLA ${paso("era")}/4 ›</button></div>
 <div class="album">${Object.entries(DT).map(([k,z])=>`<button data-dt="ver:${k}" class="${d.own[k]?"si":"no"}"><img src="${img(k)}" alt="${z[0]}"><b class="d">${z[0]}</b><small>${BIO[k][0]} · ${z[1]}</small><u>${d.own[k]?"✔ OBTENIDO":"🔒 "+z[3]}</u></button>`).join("")}</div></div></div>`};
GO.era=()=>{sync();return vista==="camino"?camino():coleccion()};
GO.naranja=()=>{const n=paso("holanda"),ev=EVX.list.find(e=>e.id==="holanda");
 return`<div class="era nar"><button class="atras" data-go="partidos">‹ Volver</button><img class="hero" src="img/dts/naranja.webp" alt="La Naranja Mecánica"><div class="ancho"><div class="fila">${prog(n,5)}<span class="premio">★ Recompensa final: Johan Cruyff</span></div>
 <div class="ruta">${ev.st.map((s,i)=>`<div class="pt ${i<n?"ok":i===n?"now":"lock"}"><b class="d">${s.n}</b>${rivalCrest(s.rv.toUpperCase(),64)}<small>${s.rv}</small><small>${s.lv?"GRL "+[...new Set(s.lv)].join("-"):"Selección histórica"}</small>${i<n?`<button class="jugar d" data-evr="holanda:${i}">Repetir</button>`:""}</div>`).join("")}</div>${n<5?'<button class="jugar d big" data-eplay="holanda">JUGAR ›</button>':'<div class="premio">✔ DESAFÍO COMPLETADO</div>'}</div></div>`};
const ORO=[["Unión Central","Fácil",[80,82],0,150],["Deportivo Sur","Fácil",[83,85],0,200],["Real Puerto","Media",[85,87],1,250],["Sporting Oeste","Media",[87,89],1,300],["Racing del Valle","Media",[89,90],1,400],["Atlético Boreal","Difícil",[90,92],2,500],["Dínamo Zenit","Difícil",[92,93],2,600],["Titanes FC","Difícil",[93,94],2,700],["Inmortales FC","Élite",[94,95],2,850],["Olimpo XI","Élite",[95,96],2,1200]];
GO.oro=()=>{const n=S.oro||0,i=Math.min(n,9);
 return`<div class="era orop"><button class="atras" data-go="partidos">‹ Volver</button><img class="hero" src="img/dts/oro.webp" alt="Gol de Oro"><div class="ancho"><p>El primero que marca gana. Diez rivales: si perdés, seguís en la misma fase. Tenés 5 intentos; al gastarlos se renuevan en 24 h.</p><p><b>${S.oroT>Date.now()&&!oroVidas()||oroVidas()<=0?"Sin intentos: volvés a tener 5 en "+Math.ceil((S.oroT-Date.now())/36e5)+" h":"❤ Intentos: "+oroVidas()+"/5"}</b></p><div class="fila">${prog(n,10)}</div>
 <div class="ruta">${ORO.map(([rv,df,,,g],j)=>`<div class="pt ${j<n?"ok":j===n?"now":"lock"}"><b class="d">${j+1}. ${df}</b>${rivalCrest(rv.toUpperCase(),64)}<small>${rv}</small><u>${j<n?"✔ Superado":"🟡 "+g+" de oro"}</u>${j<n?`<button class="jugar d" data-oro="${j}">Repetir</button>`:""}</div>`).join("")}</div><button class="jugar d big" data-oro="${i}" ${oroVidas()>0||n>=10?"":"disabled"}>${n<10?"JUGAR ›":"REPETIR FINAL ›"}</button></div></div>`};
document.addEventListener("click",e=>{const v=e.target.closest("[data-era]");if(v){vista=v.dataset.era;return go("era")}
 const o=e.target.closest("[data-oro]");if(o){if(+o.dataset.oro>=(S.oro||0)&&oroVidas()<=0)return toast("Sin intentos por ahora");const[rv,,lv,dd,g]=ORO[o.dataset.oro];return ORO_PLAY({oro:1,back:"oro",rv,lv,dd,half:2,g,stage:+o.dataset.oro})}
 const g=e.target.closest("[data-ir]");if(g){document.getElementById("dtm")?.remove();const t=g.dataset.ir;vista=t==="camino"?"camino":"col";return go(t==="camino"?"era":t)}});
const ORO_PLAY=ev=>window.ORO(ev);
/* Partidos › Desafíos */
const gp=GO.partidos;GO.partidos=()=>{const h=gp();if(!h.includes("DESAFÍOS"))return h;const n=paso("holanda");
 return h.replace('DESAFÍOS</b></p>',`DESAFÍOS</b></p><div class="des2"><button class="des" data-go="era"><img src="img/dts/banner.webp" alt="La Era de los Entrenadores"><span>Evento · ${paso("era")}/4 · ENTRAR ›</span></button><button class="des" data-go="naranja"><img src="img/dts/naranja.webp" alt="La Naranja Mecánica"><span>${n}/5 · ENTRAR ›</span></button></div>`)};
const ge=GO.eventos;GO.eventos=()=>{const t=document.createElement("template");t.innerHTML=ge();t.content.querySelectorAll(".evx-b,.evt").forEach(c=>{const h=c.querySelector("b,h3")?.textContent||"";
 if(/HOLANDA|NARANJA/.test(h))c.remove();else if(h.includes("ENTRENADORES")){const g=c.parentNode;c.remove();g.children[0].insertAdjacentHTML("afterend",'<button class="des ev" data-go="era"><img src="img/dts/evento.webp" alt="La Era de los Entrenadores"><span>VER EVENTO ›</span></button>')}});return t.innerHTML};
document.addEventListener("click",e=>{const p=e.target.closest("[data-eplay]");if(p){if(paso(p.dataset.eplay)<(p.dataset.eplay==="era"?4:5))EVX.play(p.dataset.eplay);return}
 if(e.target.closest("[data-eback]"))return go("partidos");if(e.target.closest("[data-go]"))document.getElementById("dtm")?.remove();
 const b=e.target.closest("[data-dt]");if(!b)return;const[x,k]=b.dataset.dt.split(":"),d=st();
 if(x==="ok"){document.getElementById("dtp").remove();return}
 if(x==="close"){document.getElementById("dtm").remove();go(cur,arg);return}
 if(x==="sel"||x==="ver")sel=k;else if(x==="open")sel=null;else if(x==="use"&&d.own[k])d.act=k;else if(x==="off")d.act=null;else if(x==="kit"){S.kit=Object.assign({},S.kit,BUNDLES.find(q=>q.coach===k).kit);toast("Camiseta aplicada")}
 save();abrir()});
window.DTS={DT,sync,arteta:()=>{sync();return reto("arteta","FILOSOFÍA ARTETA","Posesión, circulación y juego colectivo.",AR.map(([i,t,c,n])=>[i,t,ar()[c],n]))},grlDT,mods,riv:(m,d)=>{const k=m==="ia"&&d===4?"xabi":m==="atk"&&d===5?"beckenbauer":0;return k?`<p><img src="${img(k)}" alt="" style="display:inline;width:64px;vertical-align:middle"> Además: DT <b>${DT[k][0]}</b> ${st().own[k]?"✔":"al ascender"}</p>`:""}};
document.head.insertAdjacentHTML("beforeend",`<style>.rt{display:block;width:76px;height:86px;flex:none;padding:3px;background:linear-gradient(160deg,#ffe89a,#b8860b 50%,#fff1b8);clip-path:polygon(50% 0,100% 12%,100% 82%,50% 100%,0 82%,0 12%)}.rt img{width:100%;height:100%;object-fit:cover;clip-path:inherit;background:var(--c)}.rt.xl{width:132px;height:150px}
.jugar{background:linear-gradient(#ffe27a,#e0a400);color:#111;border:0;border-radius:8px;padding:10px 34px;font-size:22px;cursor:pointer;box-shadow:0 0 16px #ffc40088}.premio{display:inline-block;border:1px solid #d4af37;color:#ffd75e;border-radius:8px;padding:6px 10px;font-weight:800}
.fila{display:flex;align-items:center;gap:8px}.pb{flex:1;height:10px;border-radius:6px;background:#020617;border:1px solid #38bdf8;overflow:hidden}.pb i{display:block;height:100%;background:linear-gradient(90deg,#22d3ee,#ffd21f);box-shadow:0 0 8px #ffd21f}
.dtw2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;padding:10px}.reto,.ficha{color:#fff;border:1px solid #d4af37;border-radius:14px;padding:12px;display:grid;gap:8px;background:radial-gradient(circle at 15% 0,var(--c),transparent 55%),repeating-linear-gradient(90deg,#ffffff08 0 40px,transparent 40px 80px),#08102b;box-shadow:0 8px 24px #000a}.rh{display:flex;gap:14px;align-items:center}.rh>div{flex:1}.rh h2{margin:0;color:#ffd75e}
.mr{display:flex;gap:10px;align-items:center;padding:8px;border-radius:10px;border:1px solid #1d4fc4;background:#07163ccc}.mr>div{flex:1}.mr em{font:22px sans-serif;width:30px;text-align:center}.mr.ok{border-color:#4ade80}.reto .jugar{justify-self:end}
#dtm{position:fixed;inset:0;z-index:900;overflow:auto;padding:12px;color:#fff;background:linear-gradient(#030a22f2,#0a1a4af2)}#dtm header{display:flex;gap:8px;align-items:center}#dtm header h2{flex:1;margin:0}#dtm button:not(.jugar),.atras{background:#14204a;color:#fff;border:1px solid #2bb8ff;border-radius:8px;padding:6px 10px;cursor:pointer}.dtcol{display:flex;gap:8px;overflow-x:auto;padding:10px 0}.dtcol button{display:flex;flex-direction:column;align-items:center;min-width:110px}.dtcol .lock .rt{filter:grayscale(1) brightness(.5)}#dtm .dtcol .sel{border-color:#ffd21f;box-shadow:0 0 14px #ffd21f}.ficha{max-width:900px;margin:auto}
.up{color:#4ade80}.dn{color:#f87171}.ch{display:flex;flex-wrap:wrap;gap:6px}.ch span{border:1px solid;border-radius:20px;padding:5px 10px;font-weight:700}.cmp{display:grid;grid-template-columns:130px 1fr 90px;gap:8px;align-items:center;font-size:13px}.cmp i{display:block;height:6px;margin:2px;border-radius:4px;background:#64748b}.cmp i.up{background:#4ade80}.cmp i.dn{background:#f87171}.jug{display:flex;flex-wrap:wrap;gap:6px}.jug span{background:#14204a;border-radius:8px;padding:5px 8px;display:grid}
.dtf{position:fixed;right:10px;bottom:90px;z-index:40;display:flex;gap:8px;align-items:center;text-align:left;background:#08102bf2;color:#fff;border:2px solid #d4af37;border-radius:14px;padding:6px 12px 6px 6px;cursor:pointer}.dtf .rt{width:52px;height:60px}.dtf span{display:grid}.dtf u{color:#ffd75e;text-decoration:none}
.era{position:absolute;inset:0;overflow:auto;padding:84px 12px 120px;color:#fff;text-align:center;background:radial-gradient(ellipse at 10% 0,#60a5fa66,transparent 45%),radial-gradient(ellipse at 90% 0,#60a5fa66,transparent 45%),linear-gradient(#071333,#04081a 70%,#063018)}.era .hero{display:block;width:100%;max-width:1100px;margin:8px auto;border-radius:14px;box-shadow:0 10px 40px #000,0 0 20px #d4af3766}.era mark{background:none;color:#ffd75e}.era .atras{position:absolute;left:12px;top:84px}
.orop .ruta{flex-wrap:wrap}.ruta{display:flex;gap:10px;justify-content:safe center;align-items:stretch;overflow-x:auto;padding:10px}.pt,.leg{min-width:140px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px;border-radius:12px;border:1px solid #38bdf8;background:linear-gradient(#12265c,#07102a)}.pt.ok{border-color:#4ade80}.pt.now{border:3px solid #ffd21f;box-shadow:0 0 22px #ffd21f88;animation:lat 1.6s infinite}.pt.lock{opacity:.6}.pt u{text-decoration:none}.rw{display:grid;gap:3px}.rw img{width:24px;vertical-align:middle}.leg{border-color:#d4af37}.leg.fin{box-shadow:0 0 28px #d4af37aa}.jugar.big{font-size:32px;padding:12px 80px;margin-top:8px}
.mx .rt img{width:100%;height:100%;object-fit:cover}.des.ev{min-height:300px;max-height:340px}.era .hero{max-height:40vh;object-fit:contain}.des2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px;max-width:1100px;margin:0 auto 10px}.des{position:relative;padding:0;border:2px solid #d4af37!important;border-radius:14px;overflow:hidden;background:#061033;color:#fff;cursor:pointer}.des>img{display:block;width:100%;height:100%;object-fit:cover}.des>span{display:block}.des>img+span{position:absolute;right:8px;bottom:6px;background:#000c;padding:4px 10px;border-radius:8px}.des.hol{display:flex;gap:14px;align-items:center;padding:12px!important;text-align:left;background:linear-gradient(120deg,#ea580c,#431407 60%,#0b1026)!important}.des.hol span{display:grid;gap:4px}.des.hol b{font-size:28px}.des.hol i,.des.hol u{color:#ffd75e;text-decoration:none;font-style:normal}
.ps-c.dtc{background:radial-gradient(circle,#ffd75e66,#1a1240)!important;border:2px solid #ffd21f!important;box-shadow:0 0 18px #ffd21faa}.ps-c.dtc img{width:92%!important;height:65%!important;object-fit:cover;border-radius:10px}.dt-big{border:3px solid #ffd21f;border-radius:16px;box-shadow:0 0 24px #ffd21f}
#dtp{position:fixed;inset:0;z-index:99600;display:grid;place-items:center;text-align:center;color:#fff;background:radial-gradient(circle,var(--c),#000e 70%)}#dtp>div{display:grid;justify-items:center;gap:8px;animation:sale .7s cubic-bezier(.2,1.6,.4,1)}#dtp .rt{animation:lat 1.4s infinite}
.rt,.rt.xl{padding:0;background:none;clip-path:none;height:auto}.rt img{height:auto;object-fit:contain;background:none;clip-path:none}.ps-c.dtc{background:none!important;border:0!important;box-shadow:none!important}.ps-c.dtc img{object-fit:contain;border-radius:0}.dt-big{border:0;box-shadow:none}
.scr:has(.mx){overflow-y:auto}.mx .reto .rt.xl{width:110px}.ancho{max-width:1400px;margin:auto;display:grid;gap:10px}.era .hero{max-width:1400px;max-height:34vh}.des.ev{max-height:none;align-self:stretch}
.orop .ruta{flex-wrap:wrap}.album{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:14px}.album button{display:grid;justify-items:center;align-content:start;gap:4px;background:none;border:0;color:#fff;cursor:pointer}.album img{width:100%;height:190px;object-fit:contain}.album .no img{filter:grayscale(1) brightness(.55)}.album u{text-decoration:none;color:#ffd75e;font-size:13px}.bio p{margin:4px 0}
.nar{background:linear-gradient(#431407,#0b1026)}.orop{background:linear-gradient(#2b2106,#05070f)}
@keyframes sale{from{transform:scale(.2);opacity:0}}@keyframes lat{50%{filter:brightness(1.25)}}</style>`);
sync();save();go(cur,arg);
})();
