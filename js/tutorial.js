/* Tutorial de Maldini + Camino del Novato. Estado: S.tut */
(()=>{
const T=()=>S.tut=S.tut||{paso:0,g:0};
P["tut:maldini"]={id:"tut:maldini",name:"Paolo Maldini",sn:"Maldini",pos:"DFC",sec:["LI"],rar:"leyenda",grl:80,max:80,nat:"IT",real:1,box:"tutorial",noTrain:1,art:1};
ART.players["tut:maldini"]="img/tut/card.webp";ARTF.add("tut:maldini");
const KITS=[["us3","USquad Rayos"],["us4","USquad Camuflaje"],["us5","USquad Nube"]];
const COL={us3:["#15181c","#7dff2a"],us4:["#23272b","#7dff2a"],us5:["#59626a","#4cff2a"]};
const kit=p=>({m:COL[p][0],s:COL[p][1],so:"#111316",sh:"#15181c",pat:p});
const addKits=()=>KITS.forEach(k=>{if(window.PATS&&!PATS.some(x=>x[0]===k[0]))PATS.push(k)});
/* guion: [pantalla, frases, acción] */
const G=[
["",["¡Hola! Soy Paolo Maldini. Bienvenido a USQUAD11.","Jugué toda mi carrera en un solo club, así que sé algo de construir equipos con paciencia.","Te voy a mostrar todo, sección por sección. Sin apuro."]],
["",["¡Ah! Y todavía no tenés equipo. Tomá: estos futbolistas son tuyos. Hay para todas las posiciones."],"once"],
["inicio",["Antes de seguir, lo más importante: ¿cómo querés que te llame?"],"nombre"],
["inicio",["Arriba a la izquierda está tu PERFIL. Ese es el lugar de tu identidad como club.","Tocalo. Ahí ponés tu foto, armás tu escudo y personalizás tu camiseta. Cuando termines, tocá GUARDAR CLUB."],"perfil"],
["equipo",["Esto es MI EQUIPO. Como ves, la cancha está vacía: el once lo armás vos.","Podés tocar cada puesto y elegir un jugador. Cada uno rinde mejor en su posición.","Probá ahora: tocá MEJOR EQUIPO y se ubican los mejores en su lugar."],"best"],
["giros",["En GIROS abrís cajas y conseguís cartas nuevas.","Te regalo un boleto para el giro de bienvenida. Recibilo, entrá a la caja, mirá qué jugadores hay y abrila."],"boleto"],
["equipo",["Volvamos al equipo. Tu nuevo jugador te espera en los suplentes o entre las reservas.","Con el botón Entrenador elegís el DT. Scaloni es de regalo: cada DT sube unos atributos y baja otros."]],
["pase",["Este es el PASE ESTELAR. Cada partido te da puntos y los puntos lo hacen avanzar.","Tiene una ruta gratis y otra premium. Cada premio se reclama tocándolo."]],
["partidos",["En PARTIDOS está la competencia: Ataque Enfrentado, VS IA, Rivals y torneos.","Ganando subís de división, y los rivales se ponen más duros."]],
["tienda",["En la TIENDA gastás UCoins y oro. Mirá bien antes de comprar."]],
["misiones",["En MISIONES hay objetivos con recompensa. Pasá seguido a reclamarlas.","Y en COLECCIÓN ves todo lo que ya conseguiste."]],
["tut",["Ahora a la práctica: tres lecciones conmigo y después un partido que jugás vos.","Cada uno te da su premio. Las camisetas primero, y al final... me sumo a tu equipo."]]];
const E=[["us3","Camiseta USquad Rayos","¡Eso es! Ya manejás al jugador. Ganaste la camiseta Rayos."],["us4","Camiseta USquad Camuflaje","¡Qué gambeta! Te llevás la camiseta Camuflaje."],["us5","Camiseta USquad Nube","¡Qué puntería! La camiseta Nube es tuya."]];
const AY=["Primera lección: los controles, cómo moverte y cómo correr. Sin nadie que te moleste.","Segunda lección: pases, regates y todos los tiros.","Tercera lección: jugadas de peligro. Primero solo contra el arquero y después con defensores."];
/* lecciones guiadas dentro del motor de partidos */
const EN=[{esc:1,meta:1,dd:0},{esc:2,meta:1,dd:0},{esc:3,meta:1,dd:0}];
const inv=id=>{const l=S.inv.inicial=S.inv.inicial||[];if(!l.includes(id))l.push(id)};
const addOwned=()=>E.slice(0,T().g).forEach(e=>{if(window.PATS&&!PATS.some(x=>x[0]===e[0]))PATS.push([e[0],e[1].replace("Camiseta ","")])});
const shirt=k=>`<img class="tshirt" src="img/tut/${k}.webp" alt="Camiseta">`;
let timer;
const calla=()=>{clearInterval(timer);window.speechSynthesis&&speechSynthesis.cancel()};
const cerrar=()=>{calla();document.getElementById("tu")?.remove();document.body.classList.remove("guiando")};
/* diálogo: escribe letra por letra, con voz */
function caja(texto,extra,botones){calla();let el=document.getElementById("tu");
 if(!el){document.body.insertAdjacentHTML("beforeend",`<div id="tu"><img class="pm" src="img/tut/maldini.webp" alt="Paolo Maldini"><div class="d1"></div></div>`);el=document.getElementById("tu")}
 el.querySelector(".d1").innerHTML=`<b class="d">PAOLO MALDINI</b><button data-tu="voz" class="vz">${T().mudo?"🔇":"🔊"}</button><p></p><div class="ex">${extra||""}</div><div class="bt">${botones}</div>`;
 const p=el.querySelector("p");let i=0;el.classList.add("habla");
 p.onclick=()=>i=texto.length;
 timer=setInterval(()=>{p.textContent=texto.slice(0,++i);if(i>=texto.length){clearInterval(timer);el.classList.remove("habla")}},32);
 if(!T().mudo&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(texto);u.lang="es-AR";u.rate=.98;speechSynthesis.speak(u)}}
const btn=(a,l)=>`<button class="jugar d" data-tu="${a}">${l}</button>`;
/* plantilla inicial: hay para todas las posiciones */
const INI=[...Array(21)].map((_,i)=>"ini:"+i);
const activo=()=>{const t=T();return!t.visto&&!t.done&&!t.skip&&!t.libre};
window.U11NOFILL=()=>activo()&&!T().best;
window.U11TUTQ=()=>activo()||!!T().libre||!!document.querySelector("#tu,#tg");
function guia(){const t=T(),[sc,fr,ac]=G[t.paso];document.body.classList.add("guiando");
 if(ac==="once"){INI.forEach(inv);save()}
 if(sc&&cur!==sc&&GO[sc]&&!(ac==="boleto"&&t.bol))go(sc);
 const ult=t.f>=fr.length-1;let ex="",bt=btn("ok","CONTINUAR");
 if(ac==="once")ex=`<div class="once">${INI.map(i=>card(P[i],9)).join("")}</div>`;
 if(ac==="best"&&ult&&!t.best){bt="";ex='<p class="ay">Tocá el botón MEJOR EQUIPO que está brillando.</p>'}
 let txt=fr[t.f];
 if(ac==="boleto"&&ult){const p=P[t.bol];if(p){ex=`<div class="rev">${card(p,18)}</div>`;txt=`¡Mirá lo que salió! ${p.name}, ${p.pos}, media ${p.grl}. `+(p.pos==="POR"?"Un arquero así te salva partidos.":/^(DFC|LD|LI)$/.test(p.pos)?"¡Un defensor, mi favorito!":/^M/.test(p.pos)?"Va a manejar el mediocampo.":"Preparate para gritar goles.")}
  else bt=btn("dar","🎟 RECIBIR BOLETO")}
 if(ac==="nombre"){bt=btn("nom","ESE ES MI NOMBRE");ex=`<input id="tn" maxlength="14" placeholder="Escribí tu nombre" autocomplete="off">`}
 if(ac==="perfil"&&ult){if(t.perfil){txt=`¡Quedó muy bien, ${String(S.name||"crack").replace(/[<>&]/g,"")}! Ese es tu club. Podés cambiarlo cuando quieras desde el mismo lugar.`;ex=`<div class="rev">${escudo(110)}</div>`}else{bt="";ex='<p class="ay">Tocá tu perfil, que está brillando arriba a la izquierda.</p>'}}
 caja(txt,ex+`<small>Sección ${t.paso+1} de ${G.length}</small>`,bt+'<button data-tu="skip">Saltar tutorial</button>')}
const tengo=()=>Object.values(S.inv).flat();
function darBoleto(){const t=T();t.libre=1;t.antes=tengo();S.welcomeDone=false;(S.spins=S.spins||{}).n_regalo=1;save();cerrar();go("giros")}
/* espera a que el jugador abra la caja y termine la animación */
setInterval(()=>{const t=T();let tip=document.getElementById("tip");
 if(t.libre!==1){if(!t.libre)tip?.remove();return}
 if(!tip){document.body.insertAdjacentHTML("beforeend",'<div id="tip" class="d">🎟 Entrá al Regalo de bienvenida y abrilo</div>');tip=document.getElementById("tip")}
 const abierto=getComputedStyle(document.getElementById("gacha")).display!=="none";tip.hidden=abierto;
 if(!S.welcomeDone||abierto)return;const n=tengo().find(id=>!t.antes.includes(id));t.libre=0;t.bol=n;delete t.antes;S.spins.n_regalo=0;save();guia()},500);
/* el jugador arma su perfil en el editor real */
setInterval(()=>{const t=T();if(t.libre!=="perfil")return;const pf=document.getElementById("pf");let tip=document.getElementById("tip");
 if(pf){t.abrio=1;if(!tip)document.body.insertAdjacentHTML("beforeend",'<div id="tip" class="d abajo">📷 Foto · 🛡️ Escudo · 👕 Camiseta → GUARDAR CLUB</div>');return}
 if(t.abrio){t.libre=0;t.abrio=0;t.perfil=1;tip?.remove();save();guia()}else{t.libre=0}},400);
document.addEventListener("click",e=>{if(T().libre==="perfil"&&e.target.closest("#pf [data-g]"))setTimeout(()=>document.getElementById("pf")?.remove(),50)});
/* premio de cada juego */
function ganar(i){const t=T();if(t.g!==i)return;t.g++;
 if(i<3){addOwned();save();caja(E[i][2]+" ¿Te la ponés?",shirt(E[i][0]),btn("kit:"+E[i][0],"PONÉRMELA")+btn("x","DEJAR LA MÍA"))}
 else{t.done=1;inv("tut:maldini");save();caja("¡Ganaste tu primer partido! Completaste el camino. Desde hoy juego para vos.",`<div class="rev">${card(P["tut:maldini"],18)}</div>`,btn("x","¡GENIAL!"))}hud&&hud()}
/* corta el entrenamiento al llegar a la meta */
setInterval(()=>{const f=document.getElementById("vsf"),ev=window.U11&&U11.getEvc&&U11.getEvc();if(!f||!ev||!ev.meta||ev.listo)return;
 try{if(f.contentWindow.eval("S.run&&S.sc[0]")>=ev.meta){ev.listo=1;setTimeout(()=>{try{f.contentWindow.eval("if(S.run){S.run=0;end()}")}catch(e){}},2500)}}catch(e){}},300);
function jugar(){const t=T(),i=t.g,falta=team().slots.filter(v=>!v).length;if(falta)return needTeam(falta);cerrar();
 U11.startVs(i<3?{done:1,back:"tut",tutd:i,meta:EN[i].meta,esc:EN[i].esc,rv:"Práctica",lo:55,hi:62,dd:EN[i].dd,gap:-6,half:1}
  :{done:1,back:"tut",tutd:3,rv:"Barrio Norte",lv:[60,63],dd:0,gap:-3,half:1})}
setInterval(()=>{const t=T(),s=G[t.paso];document.querySelector(".pbn-av")?.classList.toggle("brilla",!!(activo()&&s&&s[2]==="perfil"&&!t.perfil&&t.f>=s[1].length-1))},300);
/* mientras explica, solo se puede usar el diálogo (y MEJOR EQUIPO cuando toca) */
window.addEventListener("click",e=>{if(!activo())return;
 if(e.target.closest("#musask"))return;
 if(e.target.closest("#eqsel")){const m=e.target.closest("[data-m]");if(m&&m.dataset.m&&G[T().paso][2]==="best"){T().best=1;save();setTimeout(guia,500)}return}
 if(!document.getElementById("tu"))return;
 if(e.target.closest('[data-eq="best"]')&&G[T().paso][2]==="best")return;
 if(G[T().paso][2]==="perfil"&&e.target.closest(".pbn-av")){T().libre="perfil";save();cerrar();return}
 if(e.target.closest("#tu,#modal"))return;e.preventDefault();e.stopImmediatePropagation()},true);
const X=[[100,334],[482,324],[854,316],[1224,352]],pc=(v,d)=>(v/d*100).toFixed(2)+"%";
GO.tut=()=>{const t=T();return`<div class="evfull"><div class="stage"><img class="fd" src="img/tut/fondo16x10.webp" alt="Evento especial Tutorial">
${X.map(([x,w],i)=>{const st=i<t.g?"ok":i===t.g&&!t.skip?"now":"lock";return`<button class="cd ${st}" style="left:${pc(x,1672)};width:${pc(w,1672)}" ${st==="now"?'data-tu="play"':"disabled"}><img src="img/tut/c${i}.webp" alt="${NOM[i]}"><span class="st d">${st==="ok"?"✔ Completado":st==="now"?"Jugar":"🔒 Bloqueado"}</span><span class="rw" title="Premio">${i<3?shirt(E[i][0]):'<img src="img/tut/card.webp" alt="Maldini">'}</span></button>`}).join("")}
${[455,830,1199].map(x=>`<i class="fl" style="left:${pc(x,1672)}">»</i>`).join("")}<img class="pr" src="img/tut/premio.webp" alt="Premio final"></div>
<button class="atras" data-go="eventos">‹ Volver</button><div class="pie">${!t.done&&!t.skip?btn("guia","VER EXPLICACIÓN"):""}${E.slice(0,t.g).map(e=>`<button class="kb" title="Usar ${e[1]}" data-tu="kit:${e[0]}">${shirt(e[0])}</button>`).join("")}</div><div class="giro">Girá el celular para verlo completo</div></div>`};
const NOM=["Entrenamiento 1","Entrenamiento 2","Entrenamiento 3","Partido 1"];
document.addEventListener("click",e=>{const b=e.target.closest("[data-tu]");if(!b)return;const[a,v]=b.dataset.tu.split(":"),t=T();
 if(a==="x"){cerrar();go("tut")}
 else if(a==="ok"){if(t.f<G[t.paso][1].length-1){t.f++;save();guia()}else if(t.paso<G.length-1){t.paso++;t.f=0;save();guia()}else{t.visto=1;save();cerrar();go("tut")}}
 else if(a==="dar")darBoleto();
 else if(a==="nom"){const n=document.getElementById("tn").value.trim().replace(/[<>&"]/g,"");if(!n)return toast("Escribí tu nombre para seguir");S.name=n;t.paso++;t.f=0;save();hud();guia()}
 else if(a==="voz"){t.mudo=!t.mudo;b.textContent=t.mudo?"🔇":"🔊";save();t.mudo&&window.speechSynthesis&&speechSynthesis.cancel()}
 else if(a==="skip")caja("Si salteás el tutorial te quedás sin las tres camisetas y sin mí. ¿Seguro?","",btn("guia","SEGUIR APRENDIENDO")+'<button data-tu="si">Saltar igual</button>')
 else if(a==="si"){t.skip=1;t.libre=0;INI.forEach(inv);save();cerrar();go(cur)}
 else if(a==="guia"){t.visto=0;t.paso=t.f=0;t.perfil=0;guia()}
 else if(a==="play"){const i=T().g;i<3?caja(AY[i],shirt(E[i][0]),btn("go","¡EMPEZAR!")+btn("x","VOLVER")):jugar()}
 else if(a==="go")jugar();
 
 else if(a==="kit"){S.kit=Object.assign({},S.kit,kit(v));save();toast("Camiseta equipada");if(document.getElementById("tu")){cerrar();go("tut")}}});
addEventListener("message",e=>{const f=document.getElementById("vsf"),d=e.data;if(!f||e.source!==f.contentWindow||!d||d.k!=="end")return;const ev=U11.getEvc();
 if(!ev||ev.tutd!==T().g||(ev.meta?d.sc[0]<ev.meta:d.sc[0]<=d.sc[1]))return;T().gano=ev.tutd+1;save()});
const ge=GO.eventos;GO.eventos=()=>{const x=document.createElement("template");x.innerHTML=ge();x.content.querySelectorAll(".evx-b,.evt").forEach(c=>{if(/ROAD TO GLORY/.test(c.textContent))c.outerHTML='<button class="des" data-go="tut"><img src="img/tut/poster.jpg" alt="Tutorial USquad11" style="width:100%;height:100%;object-fit:cover"></button>'});return x.innerHTML};
/* versión nueva: el tutorial arranca de cero una vez */
if(T().v!==4){S.tut={v:4,paso:0,f:0,g:0};save()}
addOwned();
if((S.inv.n_regalo||[]).length||owned().some(p=>BX.n_regalo.list.some(q=>q.id===p.id))){S.welcomeDone=true;save()}
setInterval(()=>{if(document.querySelector("#vsf,#plat,#dtp,#tg,#tu,.pre,#musask,#eqsel")||getComputedStyle(document.getElementById("gacha")).display!=="none")return;const t=T();if(t.gano&&t.g===t.gano-1){t.gano=0;go("tut");ganar(t.g)}else if(activo())guia()},900);
setInterval(()=>document.querySelector('[data-eq="best"]')?.classList.toggle("brilla",activo()&&G[T().paso][2]==="best"&&!T().best),300);
document.head.insertAdjacentHTML("beforeend",`<style>#tu{position:fixed;left:0;right:0;bottom:8px;z-index:99500;display:flex;align-items:flex-end;justify-content:center;gap:12px;padding:8px;color:#fff;pointer-events:none}#tu.arriba{bottom:auto;top:8px}
#tu>img{height:min(70vh,620px);max-width:38vw;object-fit:contain;filter:drop-shadow(0 8px 24px #000)}#tu.arriba>img{height:min(48vh,420px)}
#tu .d1{pointer-events:auto;max-width:760px;background:#08102bf7;border:3px solid #d4af37;border-radius:18px;padding:22px;box-shadow:0 10px 40px #000c}#tu .d1>b{font-size:30px;color:#ffd75e}#tu p{margin:10px 0;font-size:clamp(18px,2.2vw,28px);line-height:1.35}#tu .ay{color:#ffd21f;font-weight:800}#tu button{margin:6px;font-size:20px}
#tu [data-tu=skip],#tu [data-tu=si]{background:none;border:1px solid #64748b;color:#cbd5e1;border-radius:8px;padding:8px 12px;font-size:15px}.once{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-width:620px}
#tu>.pm{animation:entra .7s both}#tu.habla>.pm{animation:habla .5s infinite alternate}#tu .d1{width:760px;position:relative;max-height:92vh;overflow:auto;animation:entra .5s both}
@keyframes entra{from{opacity:0;transform:translateY(60px)}}@keyframes habla{to{transform:translateY(-8px) scale(1.012)}}
#tu .vz{position:absolute;right:8px;top:8px;background:none;border:0}.rev{display:flex;justify-content:center;animation:gira .9s both}@keyframes gira{from{transform:rotateY(540deg) scale(.2)}}
.boleto{display:block;margin:auto;padding:18px 30px;background:#ffd75e;color:#241a00;border:4px dashed #7a5a00;border-radius:12px;cursor:pointer;animation:habla .7s infinite alternate}.boleto small{display:block}
.brilla{position:relative;box-shadow:0 0 0 4px #ffd21f,0 0 30px #ffd21f!important;animation:habla .5s infinite alternate}
.tshirt{display:block;width:240px;margin:6px auto;border-radius:12px;animation:gira .9s both}
body:has(.evfull){overflow:hidden}body:has(.evfull) #dock,body:has(.evfull) header,body:has(.evfull) #gift{display:none!important}
.evfull{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;z-index:45;overflow:hidden;background:#02150a url(img/tut/fondo16x10.webp) center/cover}
.stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(max(100vw,160dvh),111.47vw,181.7dvh);aspect-ratio:1672/1045;container-type:inline-size}
.stage>.fd{position:absolute;inset:0;width:100%;height:100%}.stage>.pr{position:absolute;left:0;top:79.43%;width:100%;-webkit-mask:linear-gradient(transparent,#000 8%,#000 92%,transparent);mask:linear-gradient(transparent,#000 8%,#000 92%,transparent)}
.cd{position:absolute;top:43.06%;height:33.68%;background:none;border:0;padding:0;color:#fff;animation:entra .6s both;transition:translate .2s}.cd>img{width:100%;height:100%;display:block}
.cd.now{cursor:pointer;animation:entra .6s both,late 1.2s .8s infinite alternate}.cd.now:hover{translate:0 -6px}.cd.lock>img{filter:grayscale(.8) brightness(.6)}@keyframes late{to{filter:drop-shadow(0 0 16px #7dff2a)}}
.cd .st{position:absolute;left:9%;right:9%;top:73%;height:18%;display:flex;align-items:center;justify-content:center;white-space:nowrap;border-radius:.5cqw;background:#06210f;color:#5dff3b;font-size:1.5cqw}.cd.now .st{background:#ffd21f;color:#171100}.cd.lock .st{background:#111;color:#cbd5e1}
.cd .rw{position:absolute;right:4%;top:14%;width:23%}.cd .rw img{width:100%;margin:0;display:block;border-radius:.4cqw;animation:none}
.fl{position:absolute;top:56.3%;font:900 3cqw system-ui;color:#5dff3b}
.evfull>.atras{position:absolute;left:12px;top:12px;margin:0}.pie{position:absolute;right:12px;top:12px;display:flex;gap:6px;align-items:center}.pie .jugar{font-size:14px;margin:0}.kb{background:#0b2414;border:1px solid #7dff2a;border-radius:8px;cursor:pointer;padding:2px}.kb .tshirt{width:40px;margin:0}
.giro{display:none;position:absolute;bottom:8%;width:100%;text-align:center;color:#fff;font-weight:800}@media(orientation:portrait){.giro{display:block}}
#tip{position:fixed;top:70px;left:50%;transform:translateX(-50%);z-index:48;background:#ffd21f;color:#171100;padding:8px 16px;border-radius:99px;pointer-events:none;white-space:nowrap}#tip[hidden]{display:none}#tip.abajo{top:auto;bottom:8px;z-index:901;font-size:16px}#tn{font-size:22px;padding:10px 14px;border-radius:10px;border:2px solid #ffd21f;background:#07163c;color:#fff;width:min(100%,340px)}
#tg{position:fixed;inset:0;z-index:99000;background:#02150a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#fff}#tg canvas{width:min(94vw,58vh);touch-action:none;border-radius:14px}#tg .hb{font-size:24px}
@media(max-width:600px){.cs{grid-template-columns:1fr 1fr;margin-top:-4%}}
body.guiando #gift{display:none!important}
body:has(#musask,#eqsel) #tu{display:none}
.once .card,.rev .card{pointer-events:none}
@media(max-width:700px){#tu>.pm{display:none}}
.tuto{background:linear-gradient(#062b12,#04081a)}.card.art[data-p="tut:maldini"] .g{display:none}</style>`);
go(cur,arg);
})();
