/* ===== ÁLBUM DE COLECCIÓN: registro permanente, países, GRL y premios (una sola vez) ===== */
(()=>{
const A=()=>{const a=S.album=S.album||{};a.d=a.d||{};a.r=a.r||{};a.n=a.n||{};return a};
const G=p=>p.grl,K=p=>nz(p.name)+"|"+G(p),NAT=p=>p.nat==="EN"?"GB":p.nat;
let DN;try{DN=new Intl.DisplayNames(["es"],{type:"region"})}catch(e){}
const pais=c=>c==="GB"?"Reino Unido":DN?.of(c)||c;
/* catálogo real: cartas obtenibles (sin cajas retiradas ni jugadores sacados de su caja); 1 por jugador + GRL */
let cat,cols;
function armar(){
 const listas={};for(const id in BX)listas[id]=new Set((BX[id].list||[]).map(p=>p.id));
 cat=new Map();for(const p of Object.values(P)){const b=BX[p.box];if(b&&(b.hid||p.box==="n_leyendas"&&!listas[p.box].has(p.id)))continue;if(!cat.has(K(p)))cat.set(K(p),p)}
 const c={},g={};for(const[k,p]of cat){(c[NAT(p)]=c[NAT(p)]||[]).push(k);(g[G(p)]=g[G(p)]||[]).push(k)}
 const tam=n=>n<=7?[500,100]:n<=20?[1000,200]:n<=60?[1500,300]:[2000,500];
 const gr=v=>v<70?[100,0]:v<75?[200,0]:v<80?[300,0]:v<85?[500,0]:v<88?[700,300]:v<90?[900,500]:({90:[1000,700],91:[1200,900],92:[1500,1200],93:[1800,1500],94:[2200,2000],95:[2800,2500],96:[3500,3500],97:[5000,5000]})[v];
 cols=[...Object.entries(c).map(([x,ks])=>({id:"c:"+x,t:"c",n:pais(x),ic:flag(x),ks,rw:tam(ks.length)})).sort((a,b)=>a.n.localeCompare(b.n)),
  ...Object.entries(g).filter(([v])=>v>=60&&v<=97).map(([v,ks])=>({id:"g:"+v,t:"g",n:"GRL "+v,ic:"⭐",ks,rw:gr(+v)}))];
}
const tiene=k=>!!A().d[k],cuenta=ks=>ks.filter(tiene).length;
const finales=()=>[
 {id:"f:c",n:"Todos los países",ic:"🌍",ks:cols.filter(c=>c.t==="c").flatMap(c=>c.ks),rw:[5000,1000]},
 {id:"f:g",n:"Todos los GRL 60–97",ic:"🏅",ks:cols.filter(c=>c.t==="g").flatMap(c=>c.ks),rw:[10000,0]},
 {id:"f:t",n:"Álbum completo",ic:"👑",ks:[...cat.keys()],rw:[0,0],tit:1}];
const todas=()=>[...cols,...finales()];
const lista=c=>cuenta(c.ks)===c.ks.length,pend=c=>lista(c)&&!A().r[c.id];
const premio=c=>c.tit?"Título COLECCIONISTA SUPREMO + marco exclusivo":[c.rw[0]&&fmt(c.rw[0])+" UCoins",c.rw[1]&&fmt(c.rw[1])+" ORO"].filter(Boolean).join(" + ");
const pct=(d,t)=>t?Math.floor(d/t*1000)/10:0;
/* registrar: lo llama save(), así entra cualquier fuente (cajas, premios, eventos, Rivals, mercado, tienda, bundles) */
function reg(){
 if(!cat)return;const a=A();let nuevo=0;
 const add=p=>{if(!p)return;const k=K(p);if(a.d[k])return;a.d[k]=1;nuevo=1;if(listo&&cat.has(k)){cola.push(k);(a.u=a.u||{})[k]=1}};
 owned().forEach(add);(S.buy?.players||[]).forEach(i=>add(P[i]));Object.values(S.cajas||{}).forEach(c=>(c.got||[]).forEach(i=>add(P[i])));
 if(!nuevo)return;
 const x=todas().filter(c=>lista(c)&&!a.n[c.id]);x.forEach(c=>a.n[c.id]=1);
 if(x.length)setTimeout(()=>toast(x.length>1?`📒 ¡Completaste ${x.length} colecciones! Reclamá en el Álbum`:`📒 ¡Colección ${x[0].n} completada! Premio: ${premio(x[0])}`),1800);
}
const titulo=()=>document.body.classList.toggle("al-sup",!!A().r["f:t"]);
let tab="c",sel=null,fil="t",pg=0;
const bar=(d,t)=>`<div class="al-bar"><i style="width:${pct(d,t)}%"></i></div>`;
const btn=c=>A().r[c.id]?`<em>✔ Reclamada</em>`:pend(c)?`<button class="al-claim" data-al="r:${c.id}">RECLAMAR</button>`:"";
const fila=(c,abrir)=>{const d=cuenta(c.ks),t=c.ks.length;return`<div class="al-c${d===t?" full":""}"><button class="al-open" ${abrir?`data-al="o:${c.id}"`:""}><b>${c.ic} ${c.n}</b><span>${d}/${t} · ${pct(d,t)}%</span>${bar(d,t)}<small>Premio: ${premio(c)}</small>${rojo(c)}</button>${btn(c)}</div>`};
const chips=(o,act,pre)=>`<div class="al-chips">${o.map(([v,n])=>`<button class="${v===act?"on":""}" data-al="${pre}:${v}">${n}</button>`).join("")}</div>`;
const orden=c=>[...c.ks].sort((a,b)=>G(cat.get(b))-G(cat.get(a))||a.localeCompare(b));
const porHoja=()=>innerWidth>=900?18:9;
let giro="";
function detalle(){
 const c=cols.find(x=>x.id===sel),todo=orden(c),ks=todo.filter(k=>fil==="t"||tiene(k)===(fil==="s")),N=porHoja(),max=Math.max(1,Math.ceil(ks.length/N));pg=Math.max(0,Math.min(pg,max-1));
 const u=A().u=A().u||{};
 const hueco=k=>{const p=cat.get(k),nro=todo.indexOf(k)+1;let cl="";if(k===recien){cl=" pega";recien=""}
  if(u[k])return`<div class="al-s"><i>N.º ${nro}</i><button class="al-sil al-pegar" data-al="g:${k}">✨<b>${G(p)}</b><span>PEGAR</span></button><small>${p.name}</small></div>`;
  return`<div class="al-s${tiene(k)?" ok":""}${cl}"><i>N.º ${nro}</i>${tiene(k)?card(p,14.5):`<div class="al-sil">${window.sil||"👤"}<b>${G(p)}</b><span>${p.pos}</span></div>`}<small>${p.name}</small></div>`};
 const vista=ks.slice(pg*N,pg*N+N),hojas=[];for(let i=0;i<N;i+=9)hojas.push(`<div class="al-page"><header>${c.ic} ${c.n}<span>Pág. ${pg*(N/9)+i/9+1}</span></header><div class="al-grid">${vista.slice(i,i+9).map(hueco).join("")}</div></div>`);
 const g=giro;giro="";
 return`<button class="al-back" data-al="v">‹ Álbum</button><h2 class="d">${c.ic} ${c.n}</h2>${botonTodas()}${fila(c)}<p>${lista(c)?"🏆 ¡Álbum completo!":`Te faltan ${c.ks.length-cuenta(c.ks)} figuritas`}</p>
 ${chips([["t","Todas"],["s","Pegadas"],["n","Faltan"]],fil,"f")}<div class="al-book ${g}">${hojas.join("")}</div>
 <div class="al-chips al-nav"><button data-al="p:-1" ${pg?"":"disabled"}>‹ Anterior</button><span>${pg+1} / ${max}</span><button data-al="p:1" ${pg<max-1?"":"disabled"}>Siguiente ›</button></div>`;
}
/* aviso NUEVA FIGURITA: espera a que termine la animación del giro o el partido */
let listo=0,cola=[],recien="";
const porPegar=()=>Object.keys(A().u||{}).filter(k=>cat.has(k));
const sinPegar=c=>{const u=A().u||{};return c.ks.filter(k=>u[k]).length};
const rojo=c=>{const n=sinPegar(c);return n?`<mark class="al-rojo">🔴 ${n} para pegar</mark>`:""};
function avisos(){const g=(t,titulo)=>{const l=cols.filter(c=>c.t===t&&sinPegar(c));return l.length?`<p>${titulo}</p><div class="al-chips">${l.map(c=>`<button data-al="o:${c.id}">${c.ic} ${c.n} (${sinPegar(c)})</button>`).join("")}</div>`:""};
 return porPegar().length?`<div class="al-aviso"><h3>🔴 Tenés para pegar</h3>${g("c","Por nacionalidad:")}${g("g","Por GRL:")}<small>Cada figurita figura en su país y en su GRL: la pegás una sola vez.</small></div>`:""}
const botonTodas=()=>porPegar().length?`<button class="al-todas" data-al="all">✨ PEGAR TODAS (${porPegar().length})</button>`:"";
function marca(sec,n){const b=document.querySelector(`#dock [data-go="${sec}"]`);if(!b)return;let i=b.querySelector("i");if(!n)return i?.remove();if(!i){i=document.createElement("i");i.className="al-n";b.append(i)}if(i.textContent!=n)i.textContent=n}
function eventosListos(){let n=0;const N=window.NAVIDAD;if(N){const s=N.state(),v=k=>k==="pulls"?Math.max(0,(S.pulls||0)-s.st.pb):s.st[k]||0;
  n+=N.missions.filter(m=>!s.m[m.id]&&v(m.k)>=m.n).length+N.daily.filter(m=>!s.dc[m.id]&&(s.dm[m.k]||0)>=m.n).length+(s.choice&&!s.final&&s.prog>=100?1:0)}
 const q=window.PENALES?.state();if(q)n+=(q.goals>=3)+(q.opens>=3);return n}
setInterval(()=>{if(document.getElementById("vsf"))return;
 marca("coleccion",porPegar().length);marca("eventos",eventosListos());marca("pase",window.PASE?PASE.status().count:0);
 const g=document.getElementById("gacha");if(!cola.length||g&&getComputedStyle(g).display!=="none")return;
 const n=cola.splice(0).length;toast(n>1?`✨ ${n} figuritas nuevas para pegar`:"✨ Nueva figurita para pegar")},800);
/* la carta vuela hasta su hueco */
function pegar(el,k){const r=el.getBoundingClientRect(),d=document.createElement("div");d.className="al-vuela";d.innerHTML=card(cat.get(k),14.5);
 Object.assign(d.style,{left:r.left+"px",top:r.top+"px",width:r.width+"px"});document.body.appendChild(d);el.disabled=true;
 d.animate([{transform:`translate(${innerWidth/2-r.left-r.width/2}px,${innerHeight-r.top}px) scale(1.4) rotate(-25deg)`},{transform:"translate(0,-30px) scale(1.9) rotate(8deg)",offset:.6},{transform:"none"}],{duration:900,easing:"ease-in-out"}).onfinish=()=>{
  d.remove();delete A().u[k];recien=k;save();const y=document.querySelector(".al")?.scrollTop||0;go("album");document.querySelector(".al").scrollTop=y}}
function pegarTodas(){const ks=porPegar();if(!ks.length)return;ks.forEach(k=>delete A().u[k]);save();
 const d=document.createElement("div");d.id="al-todo";d.innerHTML=`<h2 class="d">¡PEGANDO ${ks.length} ${ks.length>1?"FIGURITAS":"FIGURITA"}!</h2><div>${ks.slice(0,12).map((k,i)=>`<span style="animation-delay:${i*.25}s">${card(cat.get(k),11)}</span>`).join("")}</div>${ks.length>12?`<p>y ${ks.length-12} más</p>`:""}<button class="al-todas">LISTO</button>`;
 d.querySelector("button").onclick=()=>{d.remove();go("album")};document.body.appendChild(d)}
let x0=null;
document.addEventListener("touchstart",e=>{x0=e.target.closest(".al-book")?e.touches[0].clientX:null},{passive:true});
document.addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>60)document.querySelector(`[data-al="p:${dx<0?1:-1}"]:not([disabled])`)?.click()},{passive:true});
function portada(){
 const t=cat.size,d=cuenta([...cat.keys()]),p=todas().filter(pend),listas=cols.filter(lista).length;
 return`<button class="al-back" data-go="coleccion">‹ Colección</button><h2 class="d">📒 ÁLBUM USQUAD11</h2>${A().r["f:t"]?'<p class="al-tit">👑 COLECCIONISTA SUPREMO</p>':""}
 ${botonTodas()}${avisos()}<div class="al-hero"><strong>${pct(d,t)}%</strong><p>${d} descubiertas · faltan ${t-d} · ${t} en total</p>${bar(d,t)}<small>Colecciones completas: ${listas}/${cols.length}</small></div>
 ${p.length?`<h3>🎁 Premios para reclamar (${p.length})</h3><div class="al-list">${p.map(c=>fila(c)).join("")}</div>`:""}
 <h3>Objetivos finales</h3><div class="al-list">${finales().map(c=>fila(c)).join("")}</div>
 ${chips([["c","🌍 Por países"],["g","⭐ Por GRL"]],tab,"t")}${chips([["t","Todas"],["n","En curso"],["s","Completas"]],fil,"f")}
 <div class="al-list">${cols.filter(c=>c.t===tab&&(fil==="t"||lista(c)===(fil==="s"))).sort((a,b)=>!!sinPegar(b)-!!sinPegar(a)).map(c=>fila(c,1)).join("")||"<p>Todavía no hay colecciones acá.</p>"}</div>`;
}
GO.album=()=>{reg();return`<div class="al">${sel?detalle():portada()}</div>`};
const col=GO.coleccion;GO.coleccion=()=>{reg();const n=todas().filter(pend).length;return col().replace('<div class="col">',`<div class="col"><button class="al-entry" data-al="in">📒 ÁLBUM · ${pct(cuenta([...cat.keys()]),cat.size)}%${n?` · 🎁 ${n} para reclamar`:""} ›</button>`)};
document.addEventListener("click",e=>{const b=e.target.closest("[data-al]");if(!b)return;const s=b.dataset.al,i=s.indexOf(":"),a=i<0?s:s.slice(0,i),v=s.slice(i+1);
 if(a==="in"){sel=null;fil="t";return go("album")}
 if(a==="g")return pegar(b,v);if(a==="all")return pegarTodas();
 const y=document.querySelector(".al")?.scrollTop||0;let top=0;
 if(a==="o"){sel=v;fil="t";top=1;const c=cols.find(x=>x.id===v),j=c?orden(c).findIndex(k=>A().u?.[k]):-1;pg=j<0?0:Math.floor(j/porHoja())}else if(a==="v"){sel=null;fil="t";top=1}else if(a==="t")tab=v;else if(a==="f"){fil=v;pg=0}else if(a==="p"){pg+=+v;giro=+v>0?"next":"prev"}
 else if(a==="r"){const c=todas().find(x=>x.id===v);if(!c||!pend(c))return;A().r[c.id]=1;giveRw({reds:c.rw[0],gold:c.rw[1]});save();hud();titulo();toast("Premio reclamado: "+premio(c))}
 go("album");const q=document.querySelector(".al");if(q)q.scrollTop=top?0:y});
document.head.insertAdjacentHTML("beforeend",`<style>.al{position:absolute;inset:0;overflow:auto;padding:84px 12px 120px;color:#fff;text-align:center;background:linear-gradient(#04140a,#020503)}.al>*{max-width:1100px;margin-left:auto;margin-right:auto}.al h2,.al h3,.al-tit{color:#39ff88}
.al button{cursor:pointer;color:#fff;font:inherit}.al-back,.al-chips button,.al-entry{background:#0b2416;border:1px solid #39ff88;border-radius:99px;padding:8px 14px}.al-entry{display:block;width:100%;margin:0 0 12px;color:#39ff88;font-weight:800;cursor:pointer}
.al-hero,.al-c{background:#08180f;border:1px solid #1d6b3f;border-radius:14px;padding:10px}.al-hero strong{font-size:48px;color:#39ff88}.al-bar{height:9px;border-radius:9px;background:#000;overflow:hidden;margin:5px 0}.al-bar i{display:block;height:100%;background:#39ff88;box-shadow:0 0 8px #39ff88;transition:width .6s}
.al-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}.al-open{display:grid;width:100%;background:none;border:0;padding:0;text-align:left}.al-c.full{border-color:#39ff88;box-shadow:0 0 14px #39ff8877;animation:al-in .6s}.al-claim{background:#39ff88;color:#021!important;border:0;border-radius:8px;padding:8px 20px;font-weight:800!important;margin-top:6px}
.al-chips{display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;margin:12px auto}.al-chips .on{background:#39ff88;color:#021}.al-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(105px,1fr));gap:10px;justify-items:center}.al-s{display:grid;justify-items:center;gap:3px;pointer-events:none}
.al-sil{width:88px;max-width:100%;height:122px;display:grid;place-content:center;justify-items:center;border:2px dashed #2b6b45;border-radius:10px;background:#06100a;filter:grayscale(1) brightness(.7)}.al-sil svg{width:56px;fill:#1f4d33}.al-sil b,.al-sil span{font-size:15px}
body.al-sup .pbn-av{outline:3px solid #39ff88;box-shadow:0 0 16px #39ff88,0 0 30px #ffd21f}body.al-sup .pbn::after{content:"👑 COLECCIONISTA SUPREMO";color:#ffd21f;font-size:11px;font-weight:800}
.al-book{display:flex;gap:4px;justify-content:center;perspective:1200px}.al-page{flex:1;min-width:0;max-width:450px;padding:8px 6px;border:2px solid #39ff88;border-radius:6px 14px 14px 6px;background:repeating-linear-gradient(135deg,#0a2415 0 18px,#0c2a19 18px 36px);box-shadow:inset 14px 0 18px -10px #000,0 8px 24px #000}
.al-page header{display:flex;justify-content:space-between;font-weight:800;color:#39ff88;border-bottom:2px solid #39ff88;margin-bottom:8px;font-size:13px}.al-page .al-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px 4px;min-height:480px;align-content:start}
.al-s i{font:700 10px sans-serif;color:#7dffb0;font-style:normal}.al-s small{font-size:11px;line-height:1.1;max-width:100%;overflow-wrap:anywhere}.al-s.ok{filter:drop-shadow(0 3px 4px #000)}.al-s.pega{animation:al-pega .9s cubic-bezier(.2,1.5,.4,1)}
.al-book.next{animation:al-next .35s}.al-book.prev{animation:al-prev .35s}.al-nav button:disabled{opacity:.35}
#al-new{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:99700;width:min(94vw,380px);display:flex;gap:10px;align-items:center;padding:10px;color:#fff;background:#06140c;border:2px solid #39ff88;border-radius:14px;box-shadow:0 0 24px #39ff8899;animation:al-pega .7s}#al-new>.card{pointer-events:none}#al-new div:last-child{display:flex;flex-direction:column;gap:5px;flex:1}#al-new b{color:#39ff88}#al-new button{background:#0b2416;color:#fff;border:1px solid #39ff88;border-radius:8px;padding:5px 8px;cursor:pointer}#al-new .x{position:absolute;right:5px;top:5px}
@keyframes al-pega{from{transform-origin:center;scale:1.8;rotate:-12deg;opacity:0}}@keyframes al-next{from{transform:rotateY(35deg);opacity:.2}}@keyframes al-prev{from{transform:rotateY(-35deg);opacity:.2}}
.al-todas{background:linear-gradient(#5dffa6,#14c964);color:#021!important;border:0;border-radius:12px;padding:12px 22px;font-weight:900!important;margin:8px auto;display:block;box-shadow:0 0 20px #39ff88}
button.al-pegar{pointer-events:auto;border:2px solid #39ff88;filter:none;color:#39ff88!important;animation:al-late 1.1s infinite}@keyframes al-late{50%{box-shadow:0 0 18px #39ff88;transform:scale(1.04)}}
.al-vuela{position:fixed;z-index:99800;display:grid;justify-content:center;pointer-events:none;filter:drop-shadow(0 12px 14px #000)}
#al-todo{position:fixed;inset:0;z-index:99800;overflow:auto;padding:60px 12px;text-align:center;color:#39ff88;background:#020a05f5}#al-todo>div{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;pointer-events:none}#al-todo span{animation:al-pega .6s cubic-bezier(.2,1.5,.4,1) both}
#dock button{position:relative}.al-n{position:absolute;top:0;right:2px;min-width:18px;height:18px;border-radius:9px;background:#e11d2e;color:#fff;font:800 12px/18px sans-serif;font-style:normal;text-align:center;padding:0 3px}
@media(max-width:820px){#dock{gap:2px!important;padding-left:3px;padding-right:3px}#dock button{min-width:53px!important;padding:6px 1px!important;font-size:11px!important}#dock b{width:38px;height:38px}}
.al-aviso{background:#2a0508;border:2px solid #ff3b4e;border-radius:14px;padding:4px 10px 10px;margin-top:10px;margin-bottom:10px}.al .al-aviso h3,.al-aviso p{color:#ff6b78;margin:8px 0 0;font-weight:800}.al-aviso .al-chips{margin:6px auto}.al .al-aviso button{background:#c8102e;border-color:#ff6b78}
.al-rojo{display:block;justify-self:start;background:#e11d2e;color:#fff;border-radius:6px;padding:2px 8px;margin-top:4px;font-weight:800;font-size:13px}
@keyframes al-in{from{transform:scale(.92);opacity:.3}}</style>`);
armar();window.ALBUM={reg,cat:()=>cat,cols:()=>cols};reg();listo=1;titulo();save();
})();
