/* Misiones, sonidos y rivales con identidad propia */
(()=>{
const A="assets/sonidos/",K="assets/navidad/kit/",on=()=>S.sfx!==false;
/* ---- audio de partido ---- */
const au=(f,v,loop)=>{const a=new Audio(A+f+".mp3");a.volume=v;a.loop=!!loop;return a};
const amb=[au("amb1",.12,1),au("amb2",.08,1)],live={};
const stop=k=>{live[k]&&live[k].pause()};
const fx=(k,f,v)=>{stop(k);(live[k]=au(f,v)).play().catch(()=>{})};
let fin=false,seen=null;
setInterval(()=>{const f=document.getElementById("vsf"),w=f&&f.contentWindow;
 if(!w||!w.snd){amb.forEach(a=>a.pause());if(!f){stop("gol");seen=null}return}
 if(seen!==w.snd){const old=w.snd;fin=false;seen=w.snd=k=>{if(!w.eval("SON"))return;
  if(k==="kick"||k==="shot"){fin=false;fx("kick","patada",k==="shot"?.45:.3)}
  else if(k==="goal")fx("gol","gol",.3);
  else if(k==="end"){fin=true;fx("end","final",.3)}
  else{fin=false;old(k)}}}
 const q=w.eval("typeof SON!='undefined'&&SON&&!(typeof S!='undefined'&&S.pz)")&&!fin;
 amb.forEach(a=>q?a.paused&&a.play().catch(()=>{}):a.pause())},250);
/* ---- sonidos de interfaz ---- */
let ac;
const NT={clic:[620],cat:[440,560],ok:[523,659,784],coin:[988,1319,1568],aviso:[880,660],ui:[330,495]};
const ui=k=>{if(!on())return;try{ac=ac||new AudioContext();ac.resume();NT[k].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.07;o.type=k==="coin"?"triangle":"sine";o.frequency.value=f;g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.13)})}catch(e){}};
document.addEventListener("click",e=>{const b=e.target.closest("button,[data-go]");if(!b||b.dataset.mx)return;ui(b.matches("[data-go]")?"cat":b.closest("#modal,#drawer,#picker")?"ui":"clic")},true);
/* ---- rivales ---- */
const pick=a=>a[Math.random()*a.length|0];
const nombre=()=>pick(["Atlético","Deportivo","Real","Sporting","Unión","Racing","Inter","Club"])+" "+pick(["Halcones","del Sur","Pampa","Cóndor","Ribera","Aurora","Puerto","Titanes","Lobos","Cometa"]);
const dt=()=>pick(["Nico","Tomi","Lucho","Santi","Bruno","Fede","Maxi","Joaco"])+pick(["Ferreyra","Aguirre","Sosa","Lucero","Benítez","Ojeda"]);
const hash=s=>[...s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
window.rivalCrest=(n,w)=>{if(n==="BRASIL 1970")return`<img src="assets/br70/escudo.png" alt="Brasil" style="display:block;margin:auto;width:${w}px">`;const h=hash(n),c=(h%360),c2=(c+150+(h>>>9)%60)%360,
 sh=["M5 5H95V55Q90 95 50 112Q10 95 5 55Z","M50 3L95 20V70L50 112L5 70V20Z","M50 8a50 50 0 1 1-.1 0Z","M8 8Q50 -4 92 8L85 80L50 112L15 80Z"][(h>>>3)%4],
 pt=["M38 0H62V115H38Z","M0 45H100V68H0Z","M0 0L100 115H70L0 35Z","M50 0H100V115H50Z"][(h>>>5)%4],id="rc"+(window.U11N=(window.U11N||0)+1);
 return`<svg width="${w}" height="${w*1.15}" viewBox="0 0 100 115" style="display:block;margin:auto"><clipPath id="${id}"><path d="${sh}"/></clipPath><g clip-path="url(#${id})"><rect width="100" height="115" fill="hsl(${c} 75% 38%)"/><path d="${pt}" fill="hsl(${c2} 85% 60%)"/></g><path d="${sh}" fill="none" stroke="#fff" stroke-width="4"/><circle cx="50" cy="56" r="23" fill="#07163c"/><text x="50" y="64" text-anchor="middle" font-size="22" font-weight="900" fill="#ffd21f">${n.split(" ").map(x=>x[0]).join("").slice(0,3).toUpperCase()}</text></svg>`};
window.U11CFG=(c,ev)=>{if(!ev||!ev.rv||/rival|^ia$/i.test(ev.rv)){c.n1=nombre().toUpperCase();if(ev)ev.rv=c.n1}
 c.ctl=S.ctl;c.esc=ev&&ev.esc;c.aband=!!(ev&&(ev.rd||ev.five||ev.drill==="atk"));const av=t=>t.pl.reduce((s,p)=>s+p.grl,0)/t.pl.length;window.U11M=[av(c.teams[0]),av(c.teams[1]),c.teams[0].pl];
 const h=hash(c.n1);Object.assign(c.kits[1],{m:`hsl(${h%360},75%,38%)`,s:"#ffffff",so:`hsl(${h%360},75%,38%)`,pat:["band","hoops"][h%2]});window.U11RV=c.n1;window.U11DT=dt()};
/* ---- misiones ---- */
const C={d:"Diarias",w:"Semanales",t:"Trayectoria",l:"Logros",p:"Plantilla",n:"Navidad",a:"Filosofía Arteta"};
/* "stat meta premio nombre"; premio: r=UCoins g=Oro f=fichas j=jugador GRL */
const T={d:"pj 8 r1000,g150 Actividad futbolística|win 5 r1500,g200 Victoria diaria|atk 10 r1000,g150 Ataque constante|atkw 7 r1500,g250 Dominio ofensivo|gol 20 r1000,g200 Goleador|cs 3 f50 Defensa sólida|des 3 f50 Desafiante|tp 5 r1000,g200 Competidor|tw 3 r1500,g250 Campeón en progreso|ia 3 r750,g150 Entrenamiento|iaw 2 f50 Superioridad|got 2 f50 Coleccionista|up 2 f70 Progreso de plantilla|pull 3 r1000,g200 Giro diario|@ 14 r5000,g500,f90 Completar todas las diarias",
w:"pj 60 r2000,g1000 Futbolista incansable|win 40 r2500,g1500 Semana victoriosa|atk 75 r2000,g1000 Ataque total|atkw 50 r2500,g1500 Dominador|gol 150 r2000,g1000 Máquina de goles|cs 15 f90 Muralla defensiva|cur 15 f90 Racha ganadora|ia 15 r1500,g750 Contra la IA|iaw 12 r2000,g1000 Inteligencia artificial|des 15 f90 Maestro de desafíos|te 10 r2000,g1000 Torneo semanal|fin 5 r2500,g2000 Mentalidad campeona|got 15 f90 Mercado de fichajes|up 10 f120 Evolución de plantilla|dt 3 f60,g1000 Cuerpo técnico|pull 20 r1500,g1000 Apertura masiva|@ 16 r15000,g3000,f200,j89 Completar todas las semanales",
t:"pj 100 r2000,g500 Primeros pasos|pj 500 f50 Veterano|pj 1000 j89,f70 Leyenda del fútbol|pj 2500 j90,f90 Ícono del club|pj 5000 j92,f120 Inmortal|win 100 r3000,g500 Ganador nato|win 500 f70 Campeón habitual|win 1000 j90,f90 Dominador absoluto|gol 1000 r3000,g500 Goleador|gol 5000 f70 Artillero|gol 10000 j91,f90 Leyenda goleadora|gol 25000 j92,f120 Máquina ofensiva|atk 500 f50 Ataque imparable|atkw 1000 f90 Rey del enfrentamiento|atk 5000 j92,f120 Especialista|fin 10 f50 Campeón de torneos|fin 50 j90,f90 Coleccionista de copas|fin 100 j92,f120 Rey de los torneos|des 100 f90 Maestro de desafíos|des 500 f150 Desafiante legendario|own 100 f50 Coleccionista|own 500 j90,f90 Gran coleccionista|own 1000 j92,f120 Colección histórica|g95 10 f150 Talento excepcional|dt 25 f50 Cuerpo técnico completo|dt 50 f90 Entrenadores de élite|max 10 f120 Entrenamiento máximo|max 25 j91,f180 Perfeccionista|pull 500 f50 Apertura histórica|pull 2500 f90 Apertura legendaria",
l:"h3 1 g250 Hat-trick|h4 1 g400 Póker|h5 1 f50 Manita|dvg 1 f50 David contra Goliat|rem 1 f70 Remontada épica|oro 1 g300 Gol de oro|oro 10 f70 Especialista en gol de oro|fin 1 f90 Invicto en torneo|best 20 j89,f100 Racha histórica|hum 1 f50 Equipo humilde|sin 1 f70 Sin delanteros|def 3 f50 Defensores goleadores|sup 1 f50 Héroe inesperado|form 5 f70 Versatilidad táctica|per 1 f90 Perfección|cbest 10 j90,f120 Dominio absoluto",
p:"own 1 g200 Primer fichaje|top 85 f50 Nuevo talento|top 89 f70 Jugador destacado|top 92 f90 Fichaje de élite|top 95 f120 Estrella mundial|up 1 f50 Evolución inicial|upt 85 f70 Desarrollo|upt 89 f90 Estrella del equipo|upt 92 f120 Crack mundial|max 1 f150 Perfección individual|x89 11 j90,f70 Plantilla competitiva|x92 11 j92,f120 Plantilla de élite|x94 11 j93,f180 Galácticos"};
const NOM={pj:"Jugá # partidos",win:"Ganá # partidos",atk:"Jugá # Ataques Enfrentados",atkw:"Ganá # Ataques Enfrentados",gol:"Marcá # goles",cs:"Ganá # partidos sin recibir goles",des:"Ganá # desafíos de eventos",tp:"Jugá # partidos de torneo",tw:"Ganá # partidos de torneo",te:"Participá en # torneos",fin:"Ganá # torneos",ia:"Jugá # partidos contra la IA",iaw:"Ganá # partidos contra la IA",got:"Conseguí # jugadores",own:"Tené # jugadores",up:"Hacé # mejoras",pull:"Conseguí # cartas en giros/sobres",best:"# victorias seguidas",cur:"# victorias seguidas",cbest:"# victorias seguidas sin recibir goles",dt:"Tené # entrenadores",g95:"Tené # jugadores GRL 95+",max:"Llevá # jugadores a GRL 101",top:"Conseguí un jugador GRL #+",upt:"Mejorá un jugador hasta GRL #",x89:"11 titulares GRL 89+",x92:"11 titulares GRL 92+",x94:"11 titulares GRL 94+",h3:"3 goles con un jugador",h4:"4 goles con un jugador",h5:"5 goles con un jugador",dvg:"Ganá a un equipo con +10 GRL",rem:"Ganá tras ir 3 goles abajo",oro:"Ganá # partidos por gol de oro",hum:"Ganá con GRL menor a 75",sin:"Ganá sin delanteros",def:"Marcá # goles con defensores",sup:"Gol de un suplente y victoria",form:"Ganá con # formaciones distintas",per:"Ganá marcando 5+ sin recibir goles","@":"Todas las demás"};
const RW={r:"reds",g:"gold",f:"pp",j:"jug"};
const M=[];for(const c in T)T[c].split("|").forEach((l,i)=>{const[k,n,r,...nm]=l.split(" ");M.push([c.toUpperCase()+i,c,nm.join(" "),NOM[k].replace("#",n)+".",k,+n,Object.fromEntries(r.split(",").map(x=>[RW[x[0]],+x.slice(1)]))])});
M.push(["x0","n","Cazador de victorias","Ganá 25 partidos en cualquier modo (Partidos). No hace falta que sean seguidos.","win",25,{tickets:1}],["x1","n","Centenario","Ganá 100 partidos en total, en cualquier modo, mientras dure Navidad.","win",100,{tickets:2}],["x2","n","Máquina de goles","Sumá 150 goles tuyos, contando todos los partidos.","gol",150,{tickets:1}],["x3","n","Quinientos","Sumá 500 goles tuyos, contando todos los partidos.","gol",500,{tickets:2}],["x4","n","Muralla","Terminá 15 victorias sin que el rival te haga ni un gol.","cs",15,{tickets:1}],["x5","n","Racha de cinco","Ganá 5 partidos seguidos. Si perdés o empatás, la racha vuelve a cero.","r5",1,{tickets:1}],["x6","n","Racha de diez","Ganá 10 partidos seguidos. Si perdés o empatás, la racha vuelve a cero.","r10",1,{tickets:2}],["x7","n","Nunca rendirse","Ganá 5 partidos en los que el rival haya ido ganando en algún momento.","com",5,{tickets:2}],["x8","n","Campeón","Ganá la final de un torneo (por ejemplo, La Naranja Mecánica).","fin",1,{tickets:1}],["x9","n","Invicto","Ganá 2 torneos completos sin empatar ni perder ningún partido.","tor",2,{tickets:2}],["x10","n","Dueño de Rivals","Ganá 20 partidos en el modo Rivals (Partidos › Rivals).","rwin",20,{tickets:2}],["x11","n","Escalador","Subí 5 divisiones sumando Ataque Enfrentado, VS IA y Rivals.","asc",5,{tickets:1}],["x12","n","Cima","Subí 15 divisiones sumando Ataque Enfrentado, VS IA y Rivals.","asc",15,{tickets:2}],["x13","n","Cuerpo técnico","Tené 3 entrenadores desbloqueados. Cómo conseguirlos se ve en La Era de los Entrenadores.","dt",3,{tickets:1}],["x14","n","Coleccionista","Abrí 30 cartas en la sección Giros.","pull",30,{tickets:1}],["x15","n","Gran colección","Abrí 80 cartas en la sección Giros.","pull",80,{tickets:2}]);
const sum=o=>typeof o==="number"?o:o&&typeof o==="object"?Object.values(o).reduce((a,x)=>a+sum(x),0):0;
let SC,SCt=0;const st=()=>Date.now()-SCt<400?SC:(SCt=Date.now(),SC={...extra(),pj:0,gol:0,win:0,cs:0,riv:0,...S.mst,...(S.mst||{}).v&&Object.fromEntries(["r5","r10","com","fin","tor","rwin"].map(k=>[k,S.mst.v[k]||0])),asc:Object.values(S.asc||{}).reduce((a,x)=>a+x,0),dt:Object.keys((S.dts||{}).own||{}).length,up:sum(S.up),pull:S.pulls||0});
const extra=()=>{const ids=Object.values(S.inv||{}).flat(),g=i=>P[i]?grlOf(P[i]):0,u=Object.keys(S.up||{}).filter(i=>P[i]),sl=((typeof team==="function"&&team().slots)||[]).filter(i=>P[i]),o={own:ids.length,got:ids.length,top:Math.max(0,...ids.map(i=>P[i]?P[i].originalGrl??P[i].grl:0)),g95:ids.filter(i=>g(i)>=95).length,upt:Math.max(0,...u.map(g)),max:u.filter(i=>g(i)>=101).length};for(const n of[89,92,94])o["x"+n]=sl.filter(i=>g(i)>=n).length;for(const k of"atk atkw des tp tw te ia iaw best cbest h3 h4 h5 dvg rem oro hum sin def sup per".split(" "))o[k]=(S.mst||{})[k]||0;o.form=Object.keys((S.mst||{}).forms||{}).length;return o};
const day=()=>new Date().toLocaleDateString("sv"),wk=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5+3)/7|0;
const per=c=>{const key={d:day()+"b",w:wk()+"b",t:"all",n:"nav26",l:"all",p:"all"}[c],m=S.ms=S.ms||{seen:{}};
 if(!m[c]||m[c].k!==key){m[c]={k:key,b:"tlp".includes(c)?{}:(SCt=0,{...st(),cur:0}),got:{}};M.filter(x=>x[1]===c).forEach(x=>delete m.seen[x[0]]);save()}return m[c]};
const val=x=>Math.min(x[5],x[4]==="@"?M.filter(y=>y[1]===x[1]&&y!==x&&done(y)).length:Math.max(0,st()[x[4]]-(per(x[1]).b[x[4]]||0)));
/* el progreso completado no se pierde si el contador baja */
const done=x=>!!(per(x[1]),S.ms.seen[x[0]]),got=x=>!!per(x[1]).got[x[0]],ready=c=>M.filter(x=>(!c||x[1]===c)&&done(x)&&!got(x));
window.addEventListener("message",e=>{const f=document.getElementById("vsf"),d=e.data;if(!f||e.source!==f.contentWindow||!d||d.k!=="end")return;
 if(U11.getEvc()?.rep)return;
 const[a,b]=d.sc,m=S.mst=S.mst||{},E=U11.getEvc(),w=+(U11W(d)>0),add=(k,n=1)=>m[k]=(m[k]||0)+n;SCt=0;
 if(E?.oro){if(w)add("oro");save();return}
 const atk=E?.rd==="atk"||E?.drill==="atk",ia=!E||E.rd==="ia";
 if(atk){add("atk");add("atkw",w)}if(ia){add("ia");add("iaw",w)}if(E&&!E.rd)add("des",w);if(E?.evt){add("tp");add("tw",w);if(!E.i)add("te")}
 m.cur=w?(m.cur||0)+1:0;m.ccur=w&&!b?(m.ccur||0)+1:0;m.best=Math.max(m.best||0,m.cur);m.cbest=Math.max(m.cbest||0,m.ccur);
 const [me,ri,mine]=window.U11M||[0,0,[]],by={};let diff=0,low=0;
 for(const g of d.goals||[]){const own=g.own?1-g.t:g.t;diff+=own?-1:1;low=Math.min(low,diff);if(g.t||g.own)continue;by[g.name]=(by[g.name]||0)+1;const p=mine.find(p=>p.name===g.name);if(!p)add("sup",w);else if(/^(DFC|LI|LD|CAD|CAI)$/.test(p.pos))add("def")}
 const top=Math.max(0,...Object.values(by));for(const n of[3,4,5])if(top>=n)add("h"+n);
 if(w){if(ri-me>=10)add("dvg");if(low<=-3)add("rem");if(me<75)add("hum");if(!mine.some(p=>/^(DC|SD|EI|ED)$/.test(p.pos)))add("sin");if(a>=5&&!b)add("per");(m.forms=m.forms||{})[mine.map(p=>p.pos).join()]=1}for(const[k,n]of[["pj",1],["gol",a],["win",+(a>b)],["cs",+!b],["riv",+!!U11.getEvc()?.rd]])m[k]=(m[k]||0)+n;
 const ev=U11.getEvc();if(!(ev&&ev.drill&&!ev.rd)){const v=m.v=m.v||{};for(const[k,n]of[["pj",1],["gol",a],["win",+(a>b)],["cs",+!b],["g3",+(a>=3)],["g4",+(a>=4)],["win2",+(a-b>=2)],["unb",+(a>=b)]])v[k]=(v[k]||0)+n}save()});
const IC={gold:["oro",""],reds:["ucoin",""],pp:["puntos","Puntos de mejora"],xp:["estrella","XP"],tickets:["ticket","Tickets navideños"],stars:["estrella","Estrellas"],spins:["regalo","Giro"]};
const rw=r=>Object.entries(r).map(([k,n])=>k==="jug"?`<img src="${K}sobre-${n>=92?"rojo":n>=90?"azul":"verde"}.png" alt="Sobre de jugador"><b>x1<small>Jugador GRL ${n}</small></b>`:`<img src="${k==="xp"?K+"estrella":"assets/navidad/ic-"+IC[k][0]}.png" alt=""><b>x${fmt(k==="spins"?sum(n):n)}<small>${IC[k][1]}</small></b>`).join(" ");
let tab="d";
const left=()=>{const n=new Date(),t=new Date(n);t.setHours(24,0,0,0);if(tab==="w")t.setDate(t.getDate()+(7-t.getDay())%7);const m=(t-n)/6e4|0;return tab==="d"||tab==="w"?`Termina en ${m/60|0} h ${m%60} min`:"Sin apuro"};
GO.misiones=()=>{const L=M.filter(x=>x[1]===tab),ok=L.filter(done).length;
 const h=`<div class="mx"><div class="mx-snow"></div><nav>${Object.entries(C).map(([c,n])=>`<button data-mx="tab:${c}" class="${c===tab?"on":""}">${n}${ready(c).length?`<i>${ready(c).length}</i>`:""}</button>`).join("")}<button data-mx="son">${on()?"🔊 Sonidos sí":"🔇 Sonidos no"}</button></nav><section><header><h2>Misiones ${C[tab]}</h2><p>${left()}</p><p>Completadas: ${ok}/${L.length}</p><u><s style="width:${ok/L.length*100}%"></s></u></header>${L.map(x=>`<article class="${done(x)&&!got(x)?"ok":""}"><div><h3>${x[2]}</h3><p>${x[3]}</p></div><div class="pg">${done(x)?x[5]:val(x)}/${x[5]}<u><s style="width:${(done(x)?1:val(x)/x[5])*100}%"></s></u></div><span>${rw(x[6])}</span>${got(x)?"<em>✔ Reclamada</em>":done(x)?`<button class="cl" data-mx="get:${x[0]}">Reclamar</button>`:`<button data-mx="go:${x[7]||"partidos"}">Ir</button>`}</article>`).join("")}<button class="cl all" data-mx="all" ${ready().length?"":"disabled"}>Reclamar todo (${ready().length})</button></section></div>`;
 return tab==="a"?h.replace(/<section>[\s\S]*<\/section>/,`<section>${window.DTS.arteta()}</section>`):h};
delete LOCK.misiones;
const badge=()=>{const b=document.querySelector('#dock [data-go="misiones"]');if(!b)return;const n=ready().length;let i=b.querySelector("i");if(!n){i&&i.remove();return}if(!i){i=document.createElement("i");i.className="mx-n";b.append(i)}if(i.textContent!=n){i.textContent=n;i.style.animation="none";void i.offsetWidth;i.style.animation=""}};
const h0=hud;hud=()=>{h0();badge();document.body.classList.toggle("tnd",cur==="tienda")};
const paint=()=>{if(cur==="misiones")go("misiones")};
const pop=(t,s)=>{document.querySelector(".mx-pop")?.remove();const d=document.createElement("div");d.className="mx-pop";d.innerHTML=`<img src="${K}regalo-rojo.png" alt=""><div><b>${t}</b>${s}</div>`;document.body.append(d);setTimeout(()=>d.remove(),3500)};
function claim(list){let k=0;list.forEach(x=>{if(!done(x)||got(x))return;per(x[1]).got[x[0]]=1;k++;const r=x[6];giveRw(r);if(r.tickets)NAVIDAD.state().tickets+=r.tickets;if(r.stars)NAVIDAD.state().stars+=r.stars;
 if(r.jug){const all=Object.keys(P).filter(i=>P[i].grl===r.jug),have=Object.values(S.inv).flat(),free=all.filter(i=>!have.includes(i)),l=free.length?free:all;if(l.length)(S.inv.misiones=S.inv.misiones||[]).push(l[Math.random()*l.length|0])}});
 if(!k)return;SCt=0;save();hud();paint();ui("coin")}
document.addEventListener("click",e=>{const t=e.target.closest("[data-mx]");if(!t)return;const[a,v]=t.dataset.mx.split(":");
 if(a==="tab"){tab=v;ui("cat");paint()}else if(a==="son"){S.sfx=!on();save();ui("clic");paint()}else if(a==="go"){ui("clic");go(v)}else if(a==="get")claim(M.filter(x=>x[0]===v));else if(a==="all")claim(ready());});
setInterval(()=>{if(document.getElementById("vs")||document.querySelector(".pre"))return;let n=0;
 /* desmarca las que se habían completado solo por mejorar una carta (si no se reclamaron) */
 if(S.ms&&!S.ms.fixTop){const t=extra().top;M.filter(x=>x[4]==="top"&&t<x[5]&&!S.ms.p?.got[x[0]]).forEach(x=>delete S.ms.seen[x[0]]);S.ms.fixTop=1;save()}
 M.forEach(x=>{if(!done(x)&&val(x)>=x[5]){S.ms.seen[x[0]]=1;n++}});
 if(n){save();hud();paint();pop("¡MISIÓN COMPLETADA!","Has conseguido una nueva recompensa. ¡Ve a reclamarla!");ui("ok");setTimeout(()=>ui("aviso"),350)}else badge()},1000);
document.head.insertAdjacentHTML("beforeend",`<style>
body.tnd #screen,body.tnd .scr .bg{background:linear-gradient(#02071c99,#02071ccc),url(assets/estadio.jpg) center/cover!important}
.mx{position:relative;display:flex;gap:10px;padding:110px 10px;color:#fff;min-height:100%;background:linear-gradient(150deg,#020617cc,#0b2a8acc),url(assets/navidad/arbol/fondo.jpg) center/cover}
.mx-snow{position:absolute;inset:0;pointer-events:none;background:radial-gradient(2px 2px at 20% 30%,#fff,#0000),radial-gradient(3px 3px at 70% 60%,#fffa,#0000),radial-gradient(2px 2px at 45% 85%,#fff,#0000);background-size:180px 220px;animation:mxs 9s linear infinite}@keyframes mxs{to{background-position:30px 220px}}
.mx section article{flex:none}.mx nav,.mx section{position:relative;display:flex;flex-direction:column;gap:7px}.mx section{flex:1;min-width:0}
.mx button{border:1px solid #2b6dff;border-radius:9px;background:#0a1a4a;color:#fff;font-weight:800;padding:9px 12px;cursor:pointer;position:relative}.mx nav .on{background:#1166ff;box-shadow:0 0 14px #2b8cff}
.mx .cl,.mx-win .cl{background:#ffd21f;color:#111;border:0;border-radius:9px;padding:9px 16px;font-weight:900;animation:mxg 1.4s infinite}.mx .cl:disabled{filter:grayscale(1);animation:none;opacity:.5}@keyframes mxg{50%{box-shadow:0 0 18px #ffd21f}}
.mx h2,.mx h3,.mx p{margin:0}.mx header{padding:12px 110px 12px 14px;border:1px solid #2bb8ff;border-radius:12px;background:url(${K}regalo-gorro.png) right 12px center/auto 80% no-repeat,#07163ce6}
.mx u{display:block;height:8px;border-radius:5px;background:#000a;overflow:hidden}.mx s{display:block;height:100%;background:#ffd21f;transition:width .6s}
.mx article{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:8px 12px;border:1px solid #1d4fc4;border-radius:11px;background:#07163ce6}.mx article.ok{border-color:#35e07a;background:#0b3d2ee6}.mx article>div:first-child{flex:1;min-width:150px}.mx .pg{width:110px;text-align:right}
.mx article span,.mx-win span{display:flex;align-items:center;gap:6px;min-width:110px}.mx span img,.mx-win img{width:34px;height:34px;object-fit:contain}.mx small,.mx-win small{display:block;font-size:10px;font-weight:500}
.mx-n,.mx nav i{position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;border-radius:9px;background:#e11d2e;color:#fff;font:800 12px/18px sans-serif;text-align:center;animation:mxb .5s}#dock [data-go="misiones"]{position:relative}@keyframes mxb{50%{transform:scale(1.6)}}
.mx-pop{position:fixed;top:12px;right:12px;z-index:99000;display:flex;gap:10px;max-width:300px;padding:12px;border:2px solid #ff4155;border-radius:12px;background:#6b0714;color:#fff;animation:mxi .4s}.mx-pop img{width:44px}.mx-pop b{display:block}@keyframes mxi{from{transform:translateX(120%)}}
.mx-win{position:fixed;inset:0;z-index:99500;display:grid;place-items:center;background:#000c;color:#fff;text-align:center}.mx-win>div{padding:22px;max-width:90vw;border:2px solid #ffd21f;border-radius:16px;background:#07163c;animation:mxb .6s}.mx-win p{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}</style>`);
hud();
})();
