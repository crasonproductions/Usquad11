/* Evento FÚTBOL PLAYA: módulo aislado. Sus físicas no tocan el motor de partidos normal. */
(function(){
"use strict";
const D="img/playa/",DIAS=5,R=Math.random;
const ST=[["Regates en la arena","Esquivá los conos y llegá a la meta. Mínimo 300 puntos."],["Tiros a objetivos","8 disparos. Los costados valen 100 y el centro 40. Mínimo 150."],
["3 contra 3 fácil","Ganá el partido.","Fácil",{n:3,rw:{reds:5000,pp:100}}],["3 contra 3 con goles","Ganá marcando al menos 3 goles.","Media",{n:3,min:3,rw:{reds:8000,pp:200,gold:50}}],["4 contra 4 con penales","Ganá. Si empatan: tiempo extra y penales.","Difícil",{n:4,final:1,rw:{reds:15000,pp:300,gold:150}}]];
const CID="playa:estrella";
P[CID]={id:CID,name:"Thiago Arena",sn:"Arena",pos:"DC",sec:["SD"],rar:"leyenda",grl:93,max:93,nat:"AR",real:1,box:"playa",noTrain:1,art:1};
ART.players[CID]=D+"carta.png";
const data=()=>{const d=S.playa=S.playa||{done:{},mina:0};if(d.c){giveRw({reds:d.c*100});d.c=0;save()}return d};
const fase=()=>{const d=data();return d.fase??(d.fase=d.done[0]?1:0)};
const next=()=>[0,1,2,3,4].find(i=>!data().done[i])??5;
const n3=v=>Number(v||0).toLocaleString("es-AR"),rw=r=>[r.reds&&n3(r.reds)+" uCoins",r.gold&&n3(r.gold)+" de oro",r.pp&&n3(r.pp)+" fichas de mejora"].filter(Boolean).join(", ");
const css=document.createElement("style");css.textContent=`
.card.solo{background:none!important;border:0!important;box-shadow:none!important;clip-path:none!important;padding:0!important}.card.solo::before,.card.solo::after{display:none!important}.card.solo img{position:static!important;width:100%!important;height:100%!important;object-fit:contain!important}
.evx-b.fpban{background:url(${D}logo.png) center 22%/min(70%,340px) no-repeat,linear-gradient(0deg,#031638f2,#0000 55%),url(${D}hero.jpg) center/cover;border-color:#ffd21f}
#fp{position:fixed;inset:0;z-index:9999;overflow:auto;color:#fff;font-family:Barlow,sans-serif;background:linear-gradient(#06163a99,#0000 40%),url(${D}bgplaya.jpg) center bottom/cover}
.fpw{max-width:1180px;margin:auto;padding:10px;animation:fpin .3s}.fpbar{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.fpcur{background:#06163ad9;border:1px solid #4fc3ff66;border-radius:20px;padding:6px 12px;font-weight:600;display:inline-block;margin:2px}
#fp button{font:800 italic 19px 'Barlow Condensed',sans-serif;border:0;border-radius:24px;padding:10px 26px;background:linear-gradient(#ffe45c,#ffb400);color:#10204a;cursor:pointer;box-shadow:0 4px 0 #a86c00;transition:transform .1s,filter .15s}
#fp button:hover{filter:brightness(1.1)}#fp button:active{transform:translateY(3px);box-shadow:none}#fp button:disabled{background:#6b7690;color:#dde;box-shadow:none;cursor:default}
.fplogo{display:block;margin:4px auto 14px;width:auto;max-width:60%;height:min(19vh,170px);filter:drop-shadow(0 8px 10px #0008)}
.fpg{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}
.fpc{display:flex;flex-direction:column;background:linear-gradient(#0d2b63,#061534);border:2px solid #3fa9ff;border-radius:18px;overflow:hidden;box-shadow:0 14px 30px #0009;transition:transform .2s,box-shadow .2s;text-align:center}
.fpc:hover{transform:translateY(-6px);box-shadow:0 20px 40px #000a,0 0 22px #3fd8ff99}.fpc.ok{border-color:#3ddc97}.fpc.lock>img{filter:grayscale(1) brightness(.6)}
.fpc h3{margin:0;padding:10px;font:800 italic 23px 'Barlow Condensed';text-transform:uppercase;background:linear-gradient(90deg,#1259c9,#082a66)}
.fpc>img{width:100%;aspect-ratio:2;object-fit:cover}.fpc p{margin:10px;flex:1}.fpc b{color:#ffd83d}.fpc button{margin:6px 16px 18px}
.fpp{background:#06163ae6;border:2px solid #3fa9ff;border-radius:18px;padding:14px;text-align:center}
.fpmina{display:grid;gap:14px;grid-template-columns:1fr 2fr 1fr;align-items:center;text-align:center}@media(max-width:760px){.fpmina{grid-template-columns:1fr}}
.fpmina img{max-width:100%;border-radius:16px}.fpchest{width:100%;-webkit-mask:radial-gradient(#000 55%,#0000 72%);mask:radial-gradient(#000 55%,#0000 72%)}
.dig .fpchest{animation:fpshake .2s 12}.fpbarra{height:14px;border-radius:8px;background:#0007;overflow:hidden}.fpbarra i{display:block;height:100%;background:#ffd21f;animation:fpfill 2.4s linear forwards}
.fpmod{position:fixed;inset:0;background:#020a20d9;display:grid;place-content:center;justify-items:center;gap:12px;text-align:center;padding:20px;z-index:3}
.fpmod h2{margin:0;font:800 italic 44px 'Barlow Condensed';color:#ffd83d;text-shadow:0 0 24px #ffb300;animation:fppop .6s cubic-bezier(.2,1.7,.4,1)}
.fpd{position:absolute;width:7px;height:7px;border-radius:50%;background:#ffd98a;left:50%;top:55%;animation:fpdust 1s ease-out infinite}
.fpgoal{position:relative;width:min(90vw,460px);height:200px;border:8px solid #ffd400;border-bottom:0;background:repeating-linear-gradient(90deg,#fff3 0 2px,#0000 2px 22px),repeating-linear-gradient(#fff3 0 2px,#0000 2px 22px)}
.fpgoal i{position:absolute;font:40px serif;font-style:normal;bottom:8px;left:45%;animation:fpkick .6s forwards}
@keyframes fpin{from{opacity:0;transform:translateY(24px)}}@keyframes fpshake{25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}@keyframes fppop{from{transform:scale(.2);opacity:0}}@keyframes fpfill{from{width:0}to{width:100%}}
@keyframes fpdust{to{transform:translate(var(--x),var(--y));opacity:0}}@keyframes fpkick{from{left:45%;bottom:-50px;font-size:64px}to{left:var(--x);bottom:var(--y)}}
@media(prefers-reduced-motion:reduce){#fp *{animation-duration:.01s!important;transition:none!important}}`;
document.head.appendChild(css);
let el,tab="",run=null,busy=0;
const MINA=[[34.4,"100 uCoins",{reds:100}],[25,"10 de oro",{gold:10}],[22,"200 uCoins",{reds:200}],[14,"Jugador 75 a 80",null,75,80],[2,"100 de oro",{gold:100}],[2.5,"1.000 uCoins",{reds:1000}],[.1,"Jugador de 92",null,92,92]];
const wait=()=>Math.max(0,(data().mina||0)+36e5-Date.now()),hm=t=>`${Math.floor(t/36e5)} h ${Math.ceil(t/6e4)%60} min`;
const tile=(img,title,text,btn,cls="")=>`<div class="fpc ${cls}"><h3>${title}</h3><img src="${D+img}.jpg" alt=""><p>${text}</p>${btn}</div>`;
const btn=(f,t,off)=>`<button data-f="${f}" ${off?"disabled":""}>${t}</button>`;
const cai=Object.values(P).find(p=>/Caicedo/.test(p.name)),KID="playa:caicedo";
P[KID]={...cai,id:KID,grl:88,max:88,box:"playa",noTrain:1,art:1};ART.players[KID]=D+"caicedo.jpg";
const NODE=[["pstar",{reds:2000}],["mshell",{reds:3000}],["pball",{gold:50}],["pgift",{pp:100}],["castillo2",{reds:5000}],["mcastle",{gold:150}],["",KID]];
const card0=card;card=function(p,s=16,...a){return p.id!==KID?card0(p,s,...a):`<div class="card solo" style="--s:${s}px" data-p="${KID}"><img src="${D}caicedo.jpg" alt="Caicedo 88"></div>`};
const steps=()=>fase()+[1,2,3,4].filter(i=>data().done[i]).length;
function claim(i){const d=data();d.cl=d.cl||{};const r=NODE[i][1];if(d.cl[i]||steps()<=i||!r)return;d.cl[i]=1;
 let body;if(typeof r=="string"){const p=P[r],c=dupPay(p);(S.inv.playa=S.inv.playa||[]).push(r);body=card(p,18)+`<br><b>${p.name} (${p.grl})</b>${c?"<br>Repetido: +"+n3(c)+" uCoins":""}`}else{giveRw(r);body=rw(r)}
 save();hud();menu();modal(i==6?"🎉 ¡Gran recompensa! 🎉":"¡Recompensa!",body)}
function road(){const k=steps(),cl=data().cl||{},Y=[250,300,240,290,210,260,150];
 return `<p class="fpp">Tu camino: <b>${k}/7 (${Math.round(k/7*100)}%)</b>. Premio final: <b>Caicedo 88</b></p><div id="fproad" style="overflow-x:auto"><div style="position:relative;width:1120px;height:440px;margin:auto">
 <img src="${D}s_palm.png" alt="" style="position:absolute;left:-10px;top:20px;height:170px"><img src="${D}s_umbrella.png" alt="" style="position:absolute;left:330px;top:40px;height:130px"><img src="${D}s_chair.png" alt="" style="position:absolute;left:455px;top:105px;height:75px"><img src="${D}s_surf.png" alt="" style="position:absolute;left:640px;top:45px;height:135px"><img src="${D}s_arco.png" alt="" style="position:absolute;right:-10px;top:150px;width:230px;opacity:.95">
 <svg width="1120" height="440" style="position:absolute;inset:0;filter:drop-shadow(0 0 9px #ffc400)"><path d="M${Y.map((y,i)=>`${90+i*156} ${y+45}`).reduce((a,p,i)=>{const x=12+i*156;return i?a+` S${x} ${Y[i]+45} ${p}`:p},"")}" fill="none" stroke="#ffe45c" stroke-width="9"/></svg>
 ${NODE.map(([ic,r],i)=>{const got=cl[i],open=!got&&k>i,p=typeof r=="string"&&P[r];return `<div style="position:absolute;left:${25+i*156}px;top:${Y[i]-(p?110:40)}px;width:130px;text-align:center;font-size:44px">${p?`<div style="${got||open?"":"filter:brightness(.8)"}">${card(p,i==6?14:12)}</div>`:`<img src="${D}s_${ic}.png" alt="" style="height:84px;vertical-align:bottom;margin-bottom:-14px">`}<div style="height:26px;border-radius:50%;background:linear-gradient(#ffe45c,#b77900);box-shadow:0 9px 0 #06163a,0 0 ${open||i==k?28:8}px #ffd21f"></div><button data-f="c${i}" ${open?"":"disabled"} style="margin-top:14px;padding:6px 12px;font-size:16px">${got?"✔ Obtenido":open?"Reclamar":(i==k?"Próximo":"🔒")}</button><div style="font:700 14px Barlow;text-shadow:0 1px 4px #000">${p?p.sn+" "+p.grl:rw(r||{})}</div></div>`}).join("")}</div></div>`}
function menu(){
 const d=data(),n=next(),c=Math.min(n,2),m=Math.max(0,n-2);let h="";
 if(!tab)h=road()+`<p style="text-align:center">${btn("tD","Desafíos de Arena")} ${btn("tP","Partidos de Playa",n<2)} ${btn("tM","Mina en la Arena")} ${btn("tR","Resumen y Consejos")}</p>`;
 if(tab=="D")h=`<div class="fpg">${[0,1].map(i=>tile(i?"tiros":"regates",ST[i][0],(i?ST[i][1]:`<b>FASE ${Math.min(fase()+1,3)}/3</b><br>${["Regates básicos","Defensores rivales","Gran circuito de conos"][Math.min(fase(),2)]}`)+(d.done[i]?"<br><b>✔ Completado</b>":"")+"<br>Premio: 2.000 uCoins y 50 fichas",btn("s"+i,!i&&fase()>0&&fase()<3?"Continuar":d.done[i]?"Repetir":"Jugar",i>n),d.done[i]?"ok":i>n?"lock":"")).join("")}</div>`;
 if(tab=="P")h=`<div class="fpg">${[2,3,4].map(i=>{const s=ST[i];return tile("partidos",`${i-1}. ${s[0]}`,`Dificultad: <b>${s[2]}</b><br>${s[1]}<br>Premio: ${rw(s[3].rw)}`,btn("s"+i,d.done[i]?"✔ Completado":i>n?"🔒 Bloqueado":"Jugar",i!=n),d.done[i]?"ok":i>n?"lock":"")}).join("")}</div>`;
 if(tab=="M")h=`<div class="fpmina"><div><img src="${D}titmina.jpg" alt="Mina en la arena"><div class="fpp">${wait()?"Disponible en <b>"+hm(wait())+"</b>":"<b>Disponible ahora</b>"}<br>Un cofre por hora. No se acumulan.</div></div><div id="fpdig"><img class="fpchest" src="${D}cofre.jpg" alt="Cofre en la arena">${btn("dig",wait()?"Volvé en "+hm(wait()):"⛏ Excavar ahora",wait())}</div><div class="fpp"><b>Posibles recompensas</b><br><img src="${D}coin.jpg" alt="uCoins" width="80"> <img src="${D}lingote.jpg" alt="Oro" width="80">${MINA.map(x=>`<div>${x[1]}: ${String(x[0]).replace(".",",")}%</div>`).join("")}</div></div>`;
 if(tab=="R")h=`<div class="fpg">${[["regates",0],["tiros",1],["partidos",2],["partidos",3],["partidos",4]].map(([g,i])=>tile(g,ST[i][0],ST[i][1]+`<br><b>${d.done[i]?"✔ Completado":"Pendiente"}</b>`,"",d.done[i]?"ok":"")).join("")}${tile("mina","Mina en la arena","Un cofre cada hora con uCoins, oro o un jugador. No depende de los partidos.","")}</div><div class="fpp" style="margin-top:14px"><img src="${D}castillo.png" alt="Castillo" height="110" style="clip-path:inset(${100-n*20}% 0 0 0)"><br>Castillo ${n*20}%<br>Consejo: en la arena la pelota se frena; cerca del mar corre más. Chilena con la tecla I.</div>`;
 el.innerHTML=`<div class="fpw"><div class="fpbar">${btn(tab?"back":"x","‹ Volver")}<div><span class="fpcur">${n3(S.reds)} uCoins</span><span class="fpcur">${n3(S.gold)} oro</span><span class="fpcur">◆ ${n3(S.pp)} fichas</span><span class="fpcur">⏱ Sin límite de tiempo</span></div></div><img class="fplogo" src="${D}logo.png" alt="Fútbol Playa">${h}</div>`;
 fit();
}
function fit(){const r=el&&el.querySelector("#fproad");if(r)r.firstElementChild.style.zoom=Math.max(.6,Math.min(r.clientWidth/1120,(innerHeight-r.offsetTop-75)/440,1.5))}
addEventListener("resize",fit);
function modal(title,body,label="Continuar",after=menu){const m=document.createElement("div");m.className="fpmod";m.innerHTML=`<h2>${title}</h2><div>${body}</div><button>${label}</button>`;el.appendChild(m);m.querySelector("button").onclick=e=>{e.stopPropagation();m.remove();after()}}
function dig(){
 if(wait()||busy)return;busy=1;const d=data();d.mina=Date.now();
 let r=Math.random()*100;const m=MINA.find(x=>(r-=x[0])<0)||MINA[0];let p=null,extra="";
 if(m[2])giveRw(m[2]);
 else{const l=Object.values(P).filter(q=>q.grl>=m[3]&&q.grl<=m[4]&&q.id!==CID);p=l[Math.random()*l.length|0];
  if(p){const c=dupPay(p);(S.inv.mina=S.inv.mina||[]).push(p.id);if(c)extra=`Repetido: +${n3(c)} uCoins`}else{giveRw({reds:1000});extra="+1.000 uCoins"}}
 save();hud();const box=el.querySelector("#fpdig");box.className="dig";box.querySelector("button").disabled=true;box.style.position="relative";
 box.insertAdjacentHTML("beforeend",'<p>¡Excavando tu cofre!</p><div class="fpbarra"><i></i></div>'+Array.from({length:24},(_,i)=>`<span class="fpd" style="--x:${Math.cos(i)*220}px;--y:${-Math.abs(Math.sin(i))*180}px;animation-delay:${i/24}s"></span>`).join(""));
 setTimeout(()=>{busy=0;if(el&&tab=="M")modal("¡Felicidades!",p?card(p,18)+`<br><b>${p.name} (${p.grl})</b><br>${extra}`:`<img src="${D+(m[2].gold?"lingote":"coin")}.jpg" alt="" width="130"><br><b>${m[1]}</b>`)},2500);
}
function finish(i,pts){
 const d=data(),ok=pts>=(i?150:300);
 if(!i&&ok&&fase()<2){d.fase++;save();menu();return modal("¡Fase "+d.fase+"/3 superada!","Se desbloqueó la fase "+(d.fase+1)+"/3","CONTINUAR",()=>play(0))}
 if(!i&&ok)d.fase=3;const first=ok&&!d.done[i];
 if(first){d.done[i]=1;giveRw({reds:2000,pp:50})}
 save();hud();menu();
 modal(ok?"¡Desafío superado!":"No alcanzó",`${pts} puntos (mínimo ${i?150:300})${first?"<br>+2.000 uCoins y 50 fichas":""}${first&&next()==2?"<br><b>🔓 ¡Partidos de playa desbloqueados!</b>":""}`);
}
function win(i){
 const d=data(),c=ST[i][3];if(d.done[i])return;d.done[i]=1;giveRw(c.rw);
  save();hud();
}
function result(i,ok,score){menu();modal(ok?(i==4?"🏆 ¡Campeón de la playa! 🎉":"¡Victoria!"):"No cumpliste el objetivo",score+(ok?"<br>"+rw(ST[i][3].rw):""))}
/* ---------- motor real de partidos, en copia con arena ---------- */
function beachPatch(){
 /* si el partido falla, el error queda a la vista para poder corregirlo (antes solo se congelaba) */
 addEventListener("error",e=>{if(document.getElementById("fperr"))return;const d=document.createElement("div");d.id="fperr";d.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;background:#900;color:#fff;padding:10px;font:14px monospace";d.textContent="Error: "+e.message+" (línea "+e.lineno+")";document.body.appendChild(d)});
 const C=window.CFG,M=C.beach,u0=upd,p0=pitch,fx=[],steps=[];let init=0,shots=0,pts=0,hits=0,had=0,wt=0,t=0,pz=0;
 const cones=M=="d"?Array.from({length:9},(_,i)=>({x:W/2+(i%2?-1:1)*(70+i*13%90),y:H*(.72-i*.055)})):[];
 const F=C.f|0,home=F==1?Array.from({length:10},(_,i)=>[[200,600,400][i%3],.73-i*.063]):[],GOAL=F==1?.1:.22;
 if(M=="d"&&F)cones.length=0;
 if(M=="d"&&F==2)for(let r=0;r<8;r++)for(let x=25;x<W;x+=50)if(Math.abs(x-(r%2?600:200))>70)cones.push({x,y:H*(.76-r*.065)});
 let def=[],lives=3,safe=null,inv=0;const ZONES=M=="d"&&F==1?[[140,H*.67],[660,H*.52],[140,H*.37],[660,H*.23]]:[];const sand=(x,y,n)=>{for(let i=0;i<n;i++)fx.push({x,y,vx:(rnd()-.5)*120,vy:(rnd()-.5)*120,l:.6})};
 const hero=()=>P.find(p=>p.t==0&&p.r);
 const reset=()=>{const p=hero();p.x=W/2;p.y=M=="s"?H*.3:H*.85;p.vx=p.vy=0;p.sl=p.dn=0;ctrl=p;B.o=p;B.x=p.x;B.y=p.y-12;B.vx=B.vy=B.z=B.vz=0;t=0;p.e=1;lives=3;inv=0;def=home.map(a=>({x:a[0],y:H*a[1]}));S.pause=0;S.msg='';koWait=null};
 if(M!="m"){window.u11Select=()=>hero();window.u11Switch=()=>{}}
 /* si el foco llega con la tecla ya apretada, el motor solo recibe repeticiones: acá también cuentan */
 addEventListener("keydown",e=>{const k=e.key.toLowerCase();if(e.repeat&&["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(k)&&!kk[k]){kk[k]=1;kj()}});
 try{window.focus()}catch(e){}
 const done=n=>{S.run=0;parent.postMessage({u11:1,k:"fp",pts:Math.max(0,Math.round(n))},"*")};
 if(M!="m")goal=()=>{if(M=="s"){const n=Math.abs(B.x-W/2)>GW*.27?100:40;pts+=n;S.msg="+"+n}reset()};
 if(M!="m")restart=()=>reset();
 let idle=0,ax=0,ay=0,st=0;const marks=[];
 upd=dt=>{
  if(!S.run)return u0(dt);
  if(M!="m"){koWait=null;S.after=null;S.pause=0;if(!B.o&&wt<=0&&init){if((idle+=dt)>2.5){idle=0;reset()}}else idle=0}
  if(!init){init=1;P.forEach(p=>p.sp*=.93);if(M!="m")reset()}
  pz=B.z;u0(dt);
  if(!B.o){
   if(B.z<=0){const k=Math.exp(-(B.x<W*.2?.4:.9)*dt);B.vx*=k;B.vy*=k;if(pz>6){B.vx+=(rnd()-.5)*90;B.vy+=(rnd()-.5)*90;sand(B.x,B.y,14)}}
  }
  for(const p of P)if(hyp(p.vx,p.vy)>40&&rnd()<dt*7){steps.push({x:p.x,y:p.y,l:3});sand(p.x,p.y,p.sl>0?6:2)}
  if(M!="m"&&(!isFinite(B.x+B.y)||(B.o&&B.o!==hero())))reset();
  if(M=="m"&&S.pause<=0){const o=B.o,corner=(B.x<80||B.x>W-80)&&(B.y<100||B.y>H-100);
   if((o&&o===ctrl&&!corner)||(!corner&&hyp(B.x-ax,B.y-ay)>60)){ax=B.x;ay=B.y;st=0}
   else if((st+=dt)>4){st=0;const m=o&&P.filter(p=>p.t==o.t&&p!=o&&p.r)[0],tx=m?m.x:W/2,ty=m?m.y:H/2,d=hyp(tx-B.x,ty-B.y)||1;
    if(o)o.cd=1;B.o=null;S.rs=null;B.vx=(tx-B.x)/d*650;B.vy=(ty-B.y)/d*650}}
  const h=hero();
  if(M=="d"){t+=dt;ctrl=h;for(const c of cones)if(!c.hit&&hyp(c.x-h.x,c.y-h.y)<28){sand(c.x,c.y,16);if(F==2){reset();break}c.hit=1;hits++;B.o=null;B.vx=(rnd()-.5)*200;B.vy=120}
   if(F==1){safe=ZONES.find(a=>hyp(h.x-a[0],h.y-a[1])<65)||null;if(safe)h.e=Math.min(1,h.e+dt*.4);inv-=dt;
    P.filter(q=>q.t==1&&q.r).forEach((q,i)=>{const a=def[i],see=!safe&&inv<=0&&(a.on=a.on||h.y-a.y<320),tx=see?h.x:W/2+Math.sin(t*1.1+i*2)*300,ty=see?h.y:H*home[i][1],dx=tx-a.x,dy=ty-a.y,d=hyp(dx,dy)||1,v=Math.min(d,(see?105:80)*dt);a.x+=dx/d*v;a.y+=dy/d*v;
     if(safe){const ex=a.x-safe[0],ey=a.y-safe[1],e=hyp(ex,ey)||1;if(e<125){a.x=safe[0]+ex/e*125;a.y=safe[1]+ey/e*125}}
     q.x=a.x;q.y=a.y;q.vx=dx/d*60;q.vy=dy/d*60;q.tk=q.cd=1;if(!safe&&inv<=0&&hyp(a.x-h.x,a.y-h.y)<24){lives--;inv=2;sand(h.x,h.y,20)}});
    if(lives<=0)reset()}
   if(F==1)h.e=Math.min(1,h.e+dt*.08);S.msg="FASE "+(F+1)+"/3 · "+["Regates básicos. Conos tocados: "+hits,(safe?"ZONA SEGURA: los rivales no te ven":"Superá a los defensores. Vidas: "+lives+" · La X es zona segura"),"Gran circuito: no toques ningún cono"][F];if(B.o==h&&h.y<H*GOAL)done(F==1?Math.max(300,3000-t*25):(F==2?1500-t*15:1200-t*25)-hits*90)}
  if(M=="s"){if(had&&!B.o&&B.vy<-100&&hyp(B.vx,B.vy)>250){shots++;wt=2.2}had=B.o==h;S.msg="Puntos "+pts+" · Tiros "+(8-shots);
   if(!B.o&&shots&&wt>0&&(B.y<R+8)&&marks.length<shots)marks.push(B.x);
   if(wt>0&&(wt-=dt)<=0){if(shots>=8)done(pts);else reset()}}
  fx.forEach(f=>{f.l-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt});while(fx[0]&&fx[0].l<=0)fx.shift();steps.forEach(f=>f.l-=dt);while(steps[0]&&steps[0].l<=0)steps.shift();
 };
 const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 pitch=()=>{
  const n=performance.now()/1000;
  g.fillStyle="#e3bb72";g.fillRect(-900,-900,H+1800,W+1800);
  g.fillStyle="#bd9358";g.fillRect(-900,-50,H+1800,W*.2+50);
  g.fillStyle="#149ccb";g.beginPath();g.moveTo(-900,-900);for(let x=-900;x<=H+900;x+=40)g.lineTo(x,-62+Math.sin(x/70+n*2)*9);g.lineTo(H+900,-900);g.fill();
  for(let i=0;i<900;i++)dot(i*137%H,i*89%W,1.6,i%2?"#fff3":"#8a5a2033");
  for(let i=0;i<10;i++){const x=i%2?H+170+i*9:-170-i*9,y=W*.15+i*W*.09;dot(x,y,46,i%3?"#e8384f":"#1464e8");for(let k=0;k<8;k+=2){g.fillStyle="#fff";g.beginPath();g.moveTo(x,y);g.arc(x,y,46,k*.785,(k+1)*.785);g.fill()}dot(x,y,5,"#8a5a33")}
  g.strokeStyle="#1656c9";g.lineWidth=6;g.strokeRect(0,0,H,W);g.beginPath();g.moveTo(H/2,0);g.lineTo(H/2,W);g.stroke();
  for(const x of[0,H]){const s=x?1:-1;g.strokeStyle="#fff8";g.lineWidth=2;for(let y=W/2-GW/2;y<=W/2+GW/2;y+=18){g.beginPath();g.moveTo(x,y);g.lineTo(x+s*45,y);g.stroke()}
   g.strokeStyle="#ffd400";g.lineWidth=9;g.strokeRect(x+(s<0?-45:0),W/2-GW/2,45,GW)}
  if(M=="d"){g.fillStyle="#fff";for(let y=0;y<W;y+=30)g.fillRect(H-H*GOAL+(y/30%2)*14,y,14,30);for(let k=.8;k>GOAL+.04;k-=.06){const x=H-H*k;g.fillStyle="#fff8";g.beginPath();g.moveTo(x-14,W/2-14);g.lineTo(x+8,W/2);g.lineTo(x-14,W/2+14);g.fill()}}
  steps.forEach(f=>dot(H-f.y,f.x,6,`rgba(120,75,25,${f.l/9})`));
  cones.forEach(c=>{const x=H-c.y,y=c.x;g.fillStyle=c.hit?"#96603a":"#ff6a13";g.beginPath();g.moveTo(x-15,y+10);g.lineTo(x,y-30);g.lineTo(x+15,y+10);g.fill();g.fillStyle="#fff";g.fillRect(x-7,y-10,14,6)});
  ZONES.forEach(a=>{const x=H-a[1],y=a[0];dot(x,y,65,"#19c6c655");g.strokeStyle="#fff";g.lineWidth=12;g.beginPath();g.moveTo(x-32,y-32);g.lineTo(x+32,y+32);g.moveTo(x+32,y-32);g.lineTo(x-32,y+32);g.stroke()});
  if(M=="s")for(const s of[-1,0,1]){const y=W/2+s*GW*.38;[24,16,8].forEach((r,i)=>dot(H,y,r,i%2?"#fff":"#e8384f"))}
  marks.forEach(x=>dot(H-8,x,8,"#3ddc97"));
  fx.forEach(f=>dot(H-f.y,f.x,3.5,`rgba(255,226,160,${f.l*1.5})`));
 };
}
let beach=null;const pc=window.platCss;
window.platCss=()=>pc()+(beach?`<script>addEventListener("DOMContentLoaded",${beachPatch.toString()})<\/script>`:"");
const prev=window.U11CFG;
window.U11CFG=(c,ev)=>{
 prev&&prev(c,ev);if(!ev||!ev.beach)return;c.beach=ev.beach;c.f=ev.f||0;if(ev.beach=='d'&&c.f==1)c.tall=3600;c.T=ev.T;c.five=1;
 const pick=ev.beach=="m"?[ev.n==4?[0,1,3,4]:[0,3,4],ev.n==4?[0,1,3,4]:[0,3,4]]:[[0,4],ev.f==1?[0,1,2,3,1,2,3,1,2,3,1]:[0]];
 c.teams.forEach((tm,t)=>{const f=tm.f,pl=tm.pl;tm.f=pick[t].map(i=>f[i]);tm.pl=pick[t].map(i=>pl[i])});
};
function play(i){
 const c=ST[i][3];run={i,c};beach=i>1?"m":i?"s":"d";
 el.style.display="none";
 try{U11.startVs({five:1,beach,dd:i>1?i-2:1,f:i?0:Math.min(fase(),2),n:c&&c.n,T:i>1?150:600,gap:i>1?[-6,0,4][i-2]:-10,rv:i>1?["Cangrejos FC","Marea Alta","Titanes de Arena"][i-2]:"Arqueros de Arena",back:"eventos"});}
 catch(e){console.error(e);U11.closeVs();U11.setEvc(null);run=null;el.style.display="";modal("No se pudo abrir el partido",String(e.message||e),"VOLVER")}
 beach=null;
}
addEventListener("message",e=>{
 const d=e.data,ev=window.U11&&U11.getEvc();if(!d||!d.u11||!ev||!ev.beach||!run)return;
 const {i,c}=run;
 if(d.k==="ready"){const foco=()=>{const f=document.getElementById("vsf");if(f){f.focus();f.contentWindow.focus()}};foco();setTimeout(foco,300);return}
 if(d.k==="fp"){run=null;U11.closeVs();U11.setEvc(null);el.style.display="";finish(i,d.pts)}
 else if(d.k==="end"){ev.done=1;const [a,b]=d.sc;run=null;
  const back=()=>{U11.closeVs();U11.setEvc(null);el.style.display="";const ok=U11W(d)>0&&a>=(c.min||0);if(ok)win(i);result(i,ok,`Resultado: ${a} a ${b}`+(d.pen?` · Penales: ${d.pen[0]} a ${d.pen[1]}`:""))};setTimeout(back,0)}
 else if(d.k==="exit"){run=null;el.style.display=""}
});
/* ---------- entrada ---------- */
function open(){
 el=document.createElement("div");el.id="fp";document.body.appendChild(el);data();save();tab="";menu();
 el.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const f=b.dataset.f;
  if(b.dataset.pen)return el.onpen(+b.dataset.pen);
  if(!f)return;
  if(f=="x"){el.remove();el=null;go("eventos")}
  else if(f=="back"){tab="";menu()}
  else if(f=="dig")dig();
  else if(f[0]=="t"){tab=f[1];menu()}
  else if(f[0]=="c")claim(+f[1]);
  else if(f[0]=="s")play(+f[1]);
 });
}
const orig=GO.eventos;
GO.eventos=()=>orig().replace(/(<button class="evx-b nav"[\s\S]*?<\/button>)/,'$1<button class="evx-b fpban" data-playa><b class="d">FÚTBOL PLAYA</b><span>Evento disponible</span><i class="d">ENTRAR ›</i></button>');
document.addEventListener("click",e=>{if(e.target.closest("[data-playa]")){if(!el)open();else el.style.display=""}});
})();
