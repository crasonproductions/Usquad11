/* Desafíos: Playa de Oro, Prime y VS Doom (Vengadores) */
(()=>{
const D=()=>S.d3=S.d3||{g:0,p:0,e:0},R=(reds,gold,pp)=>({reds,gold,pp}),n=v=>v.toLocaleString("es-AR");
const ico=(src,alt)=>`<img class="d3ic" src="${src}" alt="${alt}">`;
const txt=r=>[n(r.reds)+" "+ico("img/ucoin.png","uCoins"),n(r.gold)+" "+ico("assets/navidad/ic-oro.png","oro"),r.pp&&n(r.pp)+" "+ico("assets/navidad/ic-puntos.png","fichas de mejora")].filter(Boolean).join("&ensp;");
const SQ={"AC Milan 2007":[91,"dida,cafu,nesta,maldini,jankulovski,gattuso,pirlo,seedorf,ambrosini,kaka,inzaghi"],
"FC Barcelona 2009":[92,"valdes,alves,puyol,pique,abidal,busquets,xavi,iniesta,messi,eto'o,henry"],
"Real Madrid 2017":[94,"navas,carvajal,ramos,varane,marcelo,casemiro,modric,kroos,isco,benzema,cristiano ronaldo"],
"Bayern Prime":[95,"neuer,lahm,boateng,alaba,davies,kimmich,schweinsteiger,muller,ribery,robben,lewandowski"],
"Leyendas Finales":[96,"buffon,cafu,maldini,beckenbauer,roberto carlos,xavi,zidane,maradona,messi,pele,ronaldo"]};
const M={g:{n:"Playa de Oro",d:"Cinco partidos 4 contra 4 con gol de oro: el primer gol gana. Empatados, hay tiempo extra.",df:"De fácil a muy difícil",
 m:[["Arenas Doradas","Fácil",R(400,10)],["Sol FC","Normal",R(500,20)],["Coral United","Intermedia",R(700,25)],["Tiburones","Difícil",R(1000,40)],["Reyes del Mar","Muy difícil",R(2000,50)]]},
p:{n:"Prime",d:"Equipos históricos y leyendas.",df:"Difícil a élite",m:Object.keys(SQ).map((k,i)=>[k,["Difícil","Difícil","Élite","Élite","Leyenda"][i],[R(1000,50,5),R(1500,75,8),R(2000,100,10),R(3000,150,15),R(5000,200,20)][i]])},
e:{n:"VS Doom",d:"Los Vengadores en 4-3-3. En el segundo tiempo entra Doctor Doom, de 99.",df:"Extrema",m:[["Los Vengadores","Extrema",R(25000,1000,800)]]}};
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function squad(k){const all=Object.values(P).filter(p=>!/^(nav|chr|mkt|tienda|bundle|playa):/.test(p.id)),used=new Set();
 return SQ[k][1].split(",").map((q,i)=>{const pos=i==0?/^POR$/:i<5?/^(DFC|LD|LI)$/:i<8?/^(MC|MCD|MCO)$/:/^(DC|SD|EI|ED)$/;
  const p=all.filter(p=>{const a=norm(p.name);return a==q||a.endsWith(" "+q)}).sort((a,b)=>b.grl-a.grl)[0]||all.filter(p=>pos.test(p.pos)&&!used.has(norm(p.name))).sort((a,b)=>b.grl-a.grl)[0];used.add(norm(p.name));return p})}
/* nombre, puesto, media, velocidad, tiro, pase, defensa, regate, habilidad */
const HERO=[["La Cosa","POR",95,.85,.7,.65,1,.5,"Muro de roca"],
["Capitán América","DFC",94,.98,.75,.9,1,.8,"Escudo"],["Thor","DFC",95,.95,.95,.8,.98,.7,"Trueno"],
["Sam Wilson","LD",91,1.15,.8,.88,.88,.85,"Alas"],["Shang-Chi","LI",92,1.12,.82,.86,.85,.95,"Diez anillos"],
["Magneto","MCD",96,.95,.9,.98,.95,.82,"Magnetismo"],["Sentry","MC",97,1.1,.95,.9,.85,.92,"Destello"],
["Ant-Man","MC",91,1.08,.8,.9,.8,.95,"Encogerse"],["Gambito","ED",93,1.14,.95,.9,.7,.95,"Carta cinética"],
["Mister Fantastic","DC",94,1,.95,.96,.82,.9,"Brazos elásticos"],["Spider-Man","EI",94,1.15,.85,.88,.75,1,"Telaraña"]];
const slug=x=>norm(x).replace(/[^a-z]+/g,"-");
/* equipos en la configuración del partido */
const prev=window.U11CFG;window.U11CFG=(c,ev)=>{prev&&prev(c,ev);if(!ev||!ev.d3)return;c.d3=ev.d3;const T=c.teams[1];c.n1=ev.rv;
 if(ev.d3=="p"){const left=squad(ev.rv);T.pl=T.pl.map(s=>{const gk=s.pos=="POR",fit=a=>a.find(p=>p.pos==s.pos)||a.find(p=>(p.sec||[]).includes(s.pos))||a.find(p=>(p.pos=="POR")==gk);
   const p=fit(left)||left[0];if(!p)return s;left.splice(left.indexOf(p)>>>0,1);return{...s,id:p.id,name:p.name,sn:p.sn||p.name,grl:SQ[ev.rv][0],look:null,img:imgOf(p)}})}
 if(ev.d3=="e"){c.doom=foto("Doctor Doom");const left=[...HERO];T.pl=T.pl.map(s=>{let j=left.findIndex(h=>h[1]==s.pos);const h=left.splice(Math.max(j,0),1)[0];
  return{...s,id:null,name:h[0],sn:h[0],grl:h[2],img:null,look:null,hero:h,art:foto(h[0])||"img/doom/"+slug(h[0])+".png"}})}
};
/* reglas dentro del motor */
function patch(){const K=window.CFG.d3;if(!K)return;
 if(K=="g"){const g0=goal,u0=upd;goal=t=>{g0(t);S.msg="¡GOL DE ORO!";S.pause=9;S.after=null;setTimeout(()=>{if(S.run){S.run=0;end()}},2500)};
  upd=dt=>{if(S.run&&S.t+dt>=T&&S.sc[0]==S.sc[1]){S.t=T-45;S.msg="¡Tiempo extra! El próximo gol gana"}u0(dt)}}
 if(K!="e")return;
 const col="#ffd23f",pl=()=>window.CFG.teams[1].pl,cd={},art={};let boss=null,last=null,cool=0,ready=0;const m0=man,u0=upd;
 const img=src=>art[src]||(art[src]=Object.assign(new Image(),{src}));
 const sprite=(p,s)=>{const n=(x=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z]+/g,"-"))(s.sn=="Doom"?"Doctor Doom":s.sn),own=s.art&&s.art.startsWith("data:")?img(s.art):null;
  if(own&&own.naturalWidth)return{im:own};
  const f=x=>img("img/doom/"+x+".png"),ok=(im,o)=>im.naturalWidth?{im,...o}:null;
  const v=Math.hypot(p.vx,p.vy),mv=v>30,side=mv&&Math.abs(p.vx)>Math.abs(p.vy),back=mv?p.vy<0&&!side:p.dy<-.5,step=Math.floor(performance.now()/160);
  const bob=mv?Math.abs(Math.sin(step*1.57))*3:0;
  if(n=="la-cosa"&&(p.dn>0||p.dv))return ok(f(n+"-suelo"),{h:36});
  if(back)return ok(f(n+"-espalda"),{bob});
  if(n=="thor"&&side)return ok(f("thor-run"+step%6),{flip:p.vx<0});
  if(n=="la-cosa"&&side)return ok(f("la-cosa-lado"),{flip:p.vx>0,bob});
  if(["doctor-doom","capitan-america","gambito","ant-man","mister-fantastic"].includes(n))return ok(f(n+(side?"-corre":"-frente")),{flip:side&&p.vx<0,bob});
  return ok(f(n+(mv&&step%2?"-corre":"-frente")),{bob})};
 man=p=>{if(p.t!=1)return m0(p);const s=pl()[p.i],b=!!boss&&boss.i==p.i;g.strokeStyle=b?"#35ff6a":col;g.lineWidth=b?6:2;g.beginPath();g.ellipse(p.x,p.y+9,b?24:15,b?11:6,0,0,7);g.stroke();
  const sp=sprite(p,s);if(sp){const h=sp.h||(b?70:60),w=h*sp.im.naturalWidth/sp.im.naturalHeight;g.save();g.translate(p.x,p.y+15-(sp.bob||0));if(sp.flip)g.scale(-1,1);g.drawImage(sp.im,-w/2,-h,w,h);g.restore()}else m0(p);
  g.fillStyle=b?"#35ff6a":"#fff";g.font="bold 10px sans-serif";g.textAlign="center";g.fillText(b?"DOOM 99":s.sn,p.x,p.y-(b?59:49))};
 const near=(p,r)=>P.filter(q=>q.t==0&&q.r&&Math.hypot(q.x-p.x,q.y-p.y)<r);
 const use=(p,t,txt)=>{cd[p.i]=t;S.msg=txt};
 function power(p){const n=pl()[p.i].sn,has=B.o===p,loose=!B.o,d=Math.hypot(B.x-p.x,B.y-p.y),foe=B.o&&B.o.t==0;
  if(boss===p){if(has){p.boost=2;near(p,70).forEach(q=>q.dn=.9);use(p,9,"¡Doom: pulso arcano!")}else if(loose&&d<120){B.o=p;use(p,9,"¡Doom atrae la pelota!")}return}
  const turbo={"Sam Wilson":"alas","Shang-Chi":"diez anillos","Ant-Man":"se escabulle"};
  if(n=="La Cosa"&&loose&&d<75){B.o=p;use(p,14,"¡La Cosa: muro de roca!")}
  if(n=="Capitán América"&&foe&&d<55){B.o=p;use(p,16,"¡Capitán América: escudo!")}
  if(n=="Thor"&&foe&&d<80){near(p,80).forEach(q=>q.dn=1);use(p,18,"¡Thor: trueno!")}
  if(n=="Magneto"&&loose&&d<150){B.o=p;use(p,18,"¡Magneto: magnetismo!")}
  if(n=="Spider-Man"&&loose&&d<130){B.o=p;use(p,15,"¡Spider-Man: telaraña!")}
  if(n=="Mister Fantastic"&&foe&&d<100){B.o=p;use(p,17,"¡Mister Fantastic: brazos elásticos!")}
  if(has&&turbo[n]){p.boost=1.5;use(p,12,"¡"+n+": "+turbo[n]+"!")}
  if(has&&n=="Sentry"){p.y=Math.min(H-120,p.y+130);B.x=p.x;B.y=p.y;use(p,18,"¡Sentry: destello!")}}
 upd=dt=>{
  if(!ready&&P.length){ready=1;P.filter(q=>q.t==1).forEach(q=>{const h=pl()[q.i].hero;[q.sp,q.sh,q.ps,q.df,q.drb]=h.slice(3,8)})}
  const shooter=B.o;u0(dt);cool-=dt;
  if(shooter&&shooter.t==1&&!B.o&&B.vy>250&&!S.sp){const n=pl()[shooter.i].sn;if(n=="Gambito"){B.vx*=1.3;B.vy*=1.3}
  }
  if(S.h2&&!boss){boss=P.find(q=>q.t==1&&pl()[q.i].sn=="Mister Fantastic");Object.assign(boss,{sp:1.25,sh:1.1,ps:1.05,df:1,drb:1.05,st:1.6,boost:0});Object.assign(pl()[boss.i],{name:"Doctor Doom",sn:"Doom",grl:99,art:window.CFG.doom||"img/doom/doctor-doom.png"});cd[boss.i]=4;S.pause=7;
   const o=document.createElement("div");o.style.cssText="position:fixed;inset:0;z-index:60;display:grid;place-content:center;text-align:center;padding:20px;color:#d9ffe2;font:italic 900 34px sans-serif;background:radial-gradient(circle,#0f7a35cc,#010a04f2 65%);transition:opacity .8s";
   document.body.appendChild(o);["El estadio se oscurece…","La energía verde cubre la cancha","Se suma al equipo rival…","DOCTOR DOOM · 99"].forEach((t,i)=>setTimeout(()=>o.textContent=t,i*1600));setTimeout(()=>o.remove(),6800)}
  if(S.run&&!(S.pause>0)&&!S.sp)P.forEach(p=>{if(p.t!=1)return;if(p.boost>0){p.boost-=dt;p.x+=p.vx*dt*.35;p.y+=p.vy*dt*.35;cl(p)}cd[p.i]=(cd[p.i]??6)-dt;if(cd[p.i]<=0&&!(p.dn>0))power(p)});
  if(boss&&B.o===boss&&last!==boss&&cool<=0){cool=6;S.msg="¡Doom tiene la pelota!"}last=B.o}}
const pc=window.platCss;let on=0;window.platCss=()=>pc()+(on?`<script>addEventListener("DOMContentLoaded",${patch.toString()})<\/script>`:"");
/* interfaz */
const css=document.createElement("style");css.textContent=`.d3{display:grid;gap:14px;max-width:1300px;margin:0 auto 14px;color:#fff}
.rv .d3 .bn{position:relative;display:block;width:100%;border-radius:14px;overflow:hidden}.rv .d3 .bn>img{display:block;width:100%;height:auto}
.bn .pg{position:absolute;left:41.6%;top:7%;width:11.4%;height:15.5%;display:grid;place-content:center;background:#0a1c45;border:1px solid #6ea0ff;border-radius:99px;font:700 clamp(8px,1.35vw,18px) Barlow,sans-serif}
.bn .ok{position:absolute;top:34%;width:5.4%;height:52%;display:grid;place-content:center;background:#063d25d9;border:2px solid #3ddc97;border-radius:8px;font-size:clamp(14px,2.4vw,34px)}
.rv .d3 .dm{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;text-align:left;padding:22px;border:3px solid #35ff6a;border-radius:14px;background:radial-gradient(circle at 80% 50%,#1f9d4a,#063a1b 45%,#010a04)}.dm h3{margin:0;font-size:clamp(34px,5vw,62px);color:#7dffa0}.dm .go,.t3 .go{background:#14d9a0;color:#022}
#d3m{position:fixed;inset:0;z-index:9000;overflow:auto;background:#030a1df7;color:#fff;text-align:center;padding:14px}#d3m h2{font-size:38px;margin:6px}
.t3{--c:#ffc62e;max-width:1150px;margin:auto}.t3.p{--c:#5aa2ff}.t3.e{--c:#35ff6a}
.t3h{display:flex;align-items:center;justify-content:space-between;height:150px;border:2px solid var(--c);border-radius:14px;overflow:hidden;background:linear-gradient(100deg,#08122e,color-mix(in srgb,var(--c) 30%,#08122e))}.t3h img{height:100%;max-width:45%;object-fit:contain}.t3h h2{flex:1;color:var(--c)}
.t3r{display:flex;gap:10px;overflow-x:auto;padding:14px 2px}.t3c{flex:1 0 180px;display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;border:2px solid #2b3c6b;border-radius:12px;background:#0b1738}
.t3c.now{border-color:var(--c);box-shadow:0 0 18px var(--c)}.t3c.ok{border-color:#3ddc97}.t3c i{width:38px;height:38px;border-radius:50%;display:grid;place-content:center;border:3px solid var(--c);font-weight:800;font-style:normal}
.t3c h3{margin:0;min-height:2.4em}.t3c ul{list-style:none;margin:0;padding:8px;width:100%;background:#0007;border-radius:8px}.t3c li{display:flex;justify-content:center;align-items:center;gap:6px;margin:3px 0;font-weight:700}.t3c .go,.t3c span.f{margin-top:auto}
#d3m img.d3ic,.d3 img.d3ic{width:24px;height:24px;object-fit:contain;vertical-align:middle;display:inline-block}`;
document.head.appendChild(css);
const lis=r=>txt(r).split("&ensp;").map(x=>`<li>${x}</li>`).join("");
const banner=k=>`<button class="bn" data-d3="${k}" aria-label="Jugar ${M[k].n}"><img src="img/desafios/banner-${k}.webp" alt="${M[k].n}"><span class="pg">Progreso: ${D()[k]}/5</span>${[41.6,47.4,53.3,59.2,65.1].slice(0,D()[k]).map(x=>`<span class="ok" style="left:${x}%">✔</span>`).join("")}</button>`;
window.DES3={cards:()=>`<div class="d3"><button class="bn orobn" data-rv="oro" aria-label="Gol de Oro"><img src="img/desafios/banner-oro.webp" alt="Gol de Oro"><span>Progreso: ${S.oro||0}/10 · ENTRAR ›</span></button>${banner("g")}${banner("p")}<div class="dm"><div><h3 class="d">VS DOOM</h3><p>${M.e.d}</p><p>${txt(M.e.m[0][2])}</p><b>Progreso: ${D().e}/1</b></div><button class="go d" data-d3="e">JUGAR</button></div></div>`};
function modal(h){document.getElementById("d3m")?.remove();const o=document.createElement("div");o.id="d3m";o.innerHTML=h+'<p><button class="go d alt" data-d3x>Volver</button></p>';document.body.appendChild(o)}
const list=k=>modal(`<div class="t3 ${k}"><div class="t3h">${k=="e"?"":`<img src="img/desafios/logo-${k}.webp" alt="">`}<h2 class="d">${M[k].n}</h2>${k=="e"?"":`<img src="img/desafios/arte-${k}.webp" alt="">`}</div><div class="t3r">${M[k].m.map((m,i)=>{const ok=i<D()[k],now=i==D()[k];return`<div class="t3c ${ok?"ok":now?"now":""}"><i>${ok?"✔":i+1}</i><h3 class="d">${m[0]}</h3><small>${m[1]}</small><ul>${lis(m[2])}</ul>${ok||now?`<button class="go d" data-d3p="${k}${i}">${ok?"Repetir":"Jugar"}</button>${ok?"<small>Premio cobrado</small>":""}`:'<span class="f">🔒 Bloqueado</span>'}</div>`}).join("")}</div></div>`);
const XY=[[50,87],[37,67],[63,67],[86,61],[14,61],[50,49],[27,34],[73,34],[83,15],[50,10],[17,15]];
const foto=x=>{try{return localStorage.getItem("doomimg:"+slug(x))}catch(e){return null}};
const sil=window.sil='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="14" r="8"/><path d="M4 40c0-21 32-21 32 0z"/></svg>';
const tj=(x,pos,grl,st,tip)=>`<button class="xc" style="${st}" data-foto="${slug(x)}" title="${tip}"><b>${grl}</b><small>${pos}</small><span><img src="${foto(x)||"img/doom/"+slug(x)+"-frente.png"}" alt="" onerror="this.parentNode.innerHTML=sil"></span><em>${x}</em></button>`;
function doomXI(i){modal(`<h2 class="d xt">LOS VENGADORES</h2><div class="xp">${HERO.map((h,j)=>tj(h[0],h[1],h[2],`left:${XY[j][0]}%;top:${XY[j][1]}%`,h[8])).join("")}${tj("Doctor Doom","2.º T",99,"left:90%;top:87%","Entra en el segundo tiempo")}</div><p class="xn">Tocá una tarjeta para ponerle tu imagen.</p><button class="go d" data-d3go="e${i}">Salir a la cancha</button>`)}
document.addEventListener("click",e=>{const t=e.target.closest("[data-foto]");if(!t)return;const f=Object.assign(document.createElement("input"),{type:"file",accept:"image/*"});
 f.onchange=()=>{const u=URL.createObjectURL(f.files[0]),im=new Image();im.onload=()=>{const c=document.createElement("canvas"),k=Math.min(1,200/Math.max(im.width,im.height));c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
  try{localStorage.setItem("doomimg:"+t.dataset.foto,c.toDataURL())}catch(x){alert("No hay espacio para guardar la imagen.");return}t.querySelector("span").innerHTML=`<img src="${c.toDataURL()}" alt="">`};im.src=u};f.click()});
css.textContent+=`#d3m .xt{color:#7dffa0;margin:0 0 8px}.xp{position:relative;width:min(96vw,900px);height:calc(100vh - 190px);min-height:540px;margin:auto;border:3px solid #35ff6a;border-radius:16px;overflow:hidden;background:linear-gradient(#35ff6a55,#35ff6a55) center/100% 2px no-repeat,radial-gradient(circle,transparent 70px,#35ff6a55 71px 73px,transparent 74px),repeating-linear-gradient(#0b4a24 0 10%,#093d1e 10% 20%)}
#d3m .xc{position:absolute;transform:translate(-50%,-50%);height:18%;aspect-ratio:.74;display:flex;flex-direction:column;padding:4px;border:2px solid #7dffa0;border-radius:10px 10px 18px 18px;background:linear-gradient(160deg,#1d8a47,#04200f 70%);color:#fff;cursor:pointer;line-height:1;box-shadow:0 6px 14px #000a}
.xc b{position:absolute;left:6px;top:5px;font-size:18px}.xc small{position:absolute;left:6px;top:24px;font-size:10px}.xc span{flex:1;min-height:0;display:flex;justify-content:flex-end}.xc span img,.xc span svg{width:78%;height:100%;object-fit:cover;fill:#7dffa066}.xc em{font:700 11px Barlow,sans-serif;padding-top:3px;border-top:1px solid #7dffa066}`;
function preview(k,i){const rv=M[k].m[i][0];let h="";
 if(k=="p")h=`<p>Media del equipo: <b>${SQ[rv][0]}</b></p><div class="row3">${squad(rv).map(p=>card(p,11).replace(/<b class="g">\d+/,'<b class="g">'+SQ[rv][0])).join("")}</div>`;
 if(k=="e")return doomXI(i);
 modal(`<h2 class="d">${rv}</h2><span style="font-size:60px">🛡</span>${h}<p><button class="go d" data-d3go="${k}${i}">Salir a la cancha</button></p>`)}
function play(k,i){document.getElementById("d3m").remove();const rv=M[k].m[i][0];on=1;
 const ev={d3:k,i,rv,back:"partidos",dd:k=="g"?[0,1,1,2,2][i]:k=="p"&&i<2?1:2,gap:k=="g"?[-8,-4,0,4,8][i]:4,T:k=="g"?150:300};
 if(k=="e")ev.form="4-3-3";
 if(k=="g")Object.assign(ev,{five:1,beach:"m",n:4});U11.startVs(ev);setTimeout(()=>on=0,15000)}
addEventListener("message",e=>{const d=e.data,ev=window.U11&&U11.getEvc();if(!d||d.k!="end"||!ev||!ev.d3||ev.done)return;ev.done=1;on=0;const{d3:k,i}=ev,[a,b]=d.sc;
 const win=U11W(d)>0,first=win&&D()[k]==i;if(first){D()[k]++;giveRw(M[k].m[i][2]);save();hud()}
 setTimeout(()=>{U11.closeVs();U11.setEvc(null);go("partidos");modal(`<h2 class="d">${win?"🏆 ¡VICTORIA! 🎉":"Derrota"}</h2><h3>${a} a ${b}</h3><p>${first?"Ganaste "+txt(M[k].m[i][2]):win?"Premio ya cobrado":"Podés volver a intentarlo"}</p><button class="go d" data-d3="${k}">Seguir</button>`)},2500)});
document.addEventListener("click",e=>{const t=e.target.closest("[data-d3],[data-d3p],[data-d3go],[data-d3x]");if(!t)return;const s=t.dataset;
 if(s.d3)list(s.d3);else if(s.d3p)preview(s.d3p[0],+s.d3p[1]);else if(s.d3go)play(s.d3go[0],+s.d3go[1]);else document.getElementById("d3m").remove()});
})();
/* tamaño de íconos e imágenes de Desafíos */
document.head.insertAdjacentHTML("beforeend",`<style>.rv .d3 img,#d3m .st img{display:inline-block;width:auto;height:20px;vertical-align:middle;object-fit:contain}
.rv .d3 img[height]{width:calc(50% - 4px);height:110px;object-fit:cover;border-radius:12px}</style>`);
