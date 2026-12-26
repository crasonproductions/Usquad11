/* Editor de apariencia USQUAD11: usa los jugadores y el dibujo del juego */
(()=>{
const lookOf=U11.lookOf,apk=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,""),K="u11_ap",COL=/^#[0-9a-f]{6}$/i,OK={st:38,bd:5,vol:2,len:2,hair:COL,skin:COL};
const mios=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}};
const borr=()=>{try{return JSON.parse(localStorage.getItem("u11_del"))||[]}catch(e){return[]}};
const limpio=l=>{const o={};for(const k in OK){const v=l&&l[k],r=OK[k];if(r===COL?COL.test(v):Number.isInteger(v)&&v>=0&&v<=r)o[k]=v}return o};
const all=()=>{const m=new Map();Object.values(P).filter(p=>p.grl>=80&&!p.shop).sort((a,b)=>b.grl-a.grl).forEach(p=>m.has(apk(p.name))||m.set(apk(p.name),p));return[...m.values()]};
const hecho=()=>Object.assign({},window.U11AP,mios());
const club=p=>clubsOf(p).map(c=>(CLUBS[c]||[c])[0]);
let id=null,draft={},vista=0;
const V=[["Frente",false,0],["Perfil izq.",false,-3],["Perfil der.",false,3],["Espalda",true,0]];
const d=document.createElement("div");d.id="edap";
d.innerHTML=`<style>#edap{position:fixed;inset:0;z-index:2147483647;background:#0c0a22;color:#fff;overflow:auto;padding:12px;font:14px Barlow,sans-serif}#edap button,#edap select,#edap input{background:#1c1840;color:#fff;border:1px solid #5b4bb5;border-radius:6px;padding:6px 8px;margin:2px;cursor:pointer}#edap button.on{border-color:#facc15;background:#5b21b6}#edap .g{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start}#edl{width:260px;max-height:75vh;overflow:auto}#edl button{display:block;width:100%;text-align:left}#edf{flex:1;min-width:300px}#edf canvas{background:#2e8b3d;border-radius:10px;max-width:100%}#edf .sw{width:30px;height:30px}</style>
<h2>Editor de apariencia · USQUAD11</h2><div><input id="edq" placeholder="Buscar nombre"><select id="edc"></select><select id="edp"></select><select id="edg">${[80,83,85,88,90,93,95].map(n=>`<option value="${n}">GRL ${n}+</option>`).join("")}</select><select id="ede"><option value="">Todos</option><option value="1">Personalizados</option><option value="0">Pendientes</option></select>
<button id="edj">Descargar base (JSON)</button><button id="eds">Descargar apariencias.js</button><button id="edi">Importar</button><input type="file" id="edx" accept=".json,.js" hidden> <b id="edn"></b></div><div id="edb"></div><div class="g"><div id="edl"></div><div id="edf">Elegí un jugador.</div></div>`;
document.body.appendChild(d);
const $=s=>d.querySelector(s);
const opts=(t,a)=>`<option value="">${t}</option>`+[...new Set(a)].sort().map(x=>`<option>${x}</option>`).join("");
$("#edc").innerHTML=opts("Club",all().flatMap(club));$("#edp").innerHTML=opts("Posición",all().map(p=>p.pos));
function lista(){const bs=borr().filter(x=>P[x]);$("#edb").innerHTML=bs.length?"<p>Cartas borradas (tocá una para recuperarla):</p>"+bs.map(x=>`<button data-res="${x}">↩ ${P[x].name} ${P[x].grl}</button>`).join(""):"";
const h=hecho(),a=all(),q=apk($("#edq").value),c=$("#edc").value,po=$("#edp").value,g=+$("#edg").value,e=$("#ede").value;
 $("#edn").textContent=`${a.filter(p=>h[apk(p.name)]).length} personalizados · ${a.filter(p=>!h[apk(p.name)]).length} pendientes`;
 $("#edl").innerHTML=a.filter(p=>apk(p.name).includes(q)&&(!c||club(p).includes(c))&&(!po||p.pos===po)&&p.grl>=g&&(!e||!!h[apk(p.name)]==+e)).map(p=>`<button data-id="${p.id}" class="${p.id===id?"on":""}">${h[apk(p.name)]?"✅":"⏳"} ${p.name} · ${p.pos} ${p.grl}</button>`).join("")||"Sin resultados"}
const look=()=>Object.assign({},lookOf(P[id]),draft);
function modelo(){const cv=$("#edm"),g=cv.getContext("2d"),L=look(),[,back,dx]=V[vista];g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,300,380);g.scale(9,9);g.translate(0,5);
 const r=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},an=dx?5:8;
 r(L.skin,14.5,27,2,7);r(L.skin,17.5,27,2,7);r("#111",14.5,33,2,3);r("#111",17.5,33,2,3);r("#fff",17-an,24,an*2,4);r((S.kit||{}).m||"#7c3aed",17-an,13,an*2,12);r(L.skin,15,10,4,4);
 window.drawHead(g,17,8,L,back,dx)}
function ficha(){const p=P[id],L=look(),st=L.st??UQH.LEG[L.hs|0],bd=L.bd??(L.beard?2:0),vol=L.vol??1,len=L.len??(st==9?2:0);
 const ch=(a,k,c)=>a.map((n,i)=>`<button class="${i===c?"on":""}" data-k="${k}" data-v="${i}">${n}</button>`).join("");
 const sw=(a,k)=>a.map(x=>`<button class="sw ${x[1]===L[k]?"on":""}" style="background:${x[1]}" title="${x[0]}" data-k="${k}" data-v="${x[1]}"></button>`).join("");
 $("#edf").innerHTML=`<h3>${p.name} · ${p.pos} · GRL ${p.grl}</h3><p>${club(p).join(", ")||"Sin club cargado"} · ${p.nat||""}</p><div class="g"><div title="Carta original (solo para identificar)">${card(p,14)}</div><div><canvas id="edm" width="300" height="380"></canvas><br>${V.map((v,i)=>`<button class="${i===vista?"on":""}" data-w="${i}">${v[0]}</button>`).join("")}</div></div>
 <p>Cartas de ${p.name} (todas comparten el peinado)</p><div class="g">${Object.values(P).filter(q=>apk(q.name)===apk(p.name)).map(q=>`<div>${card(q,9)}<br><button data-del="${q.id}">🗑 Borrar ${q.grl}</button></div>`).join("")}</div>
 <p>Peinado</p>${ch(UQH.ST,"st",st)}<p>Color de pelo</p>${sw(UQH.HC,"hair")}<p>Piel</p>${sw(UQH.SKT,"skin")}<p>Volumen</p>${ch(["Poco","Normal","Mucho"],"vol",vol)}<p>Largo</p>${ch(["Corto","Medio","Largo"],"len",len)}<p>Barba y bigote</p>${ch(UQH.BDN,"bd",bd)}<p><button data-a="ok">💾 Guardar</button><button data-a="no">Descartar cambios</button></p>`;modelo()}
function guardar(cambios){const m=mios();for(const n in cambios){m[n]=cambios[n];Object.values(P).filter(p=>apk(p.name)===n).forEach(p=>{if(S.looks)delete S.looks[p.id]})}localStorage.setItem(K,JSON.stringify(m));save()}
function bajar(nombre,txt){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt]));a.download=nombre;a.click()}
function base(){const h=hecho(),o={};all().forEach(p=>{const n=apk(p.name);if(h[n])o[n]={nombre:p.name,look:h[n]}});for(const n in h)o[n]=o[n]||{nombre:n,look:h[n]};return o}
d.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("button");if(!b)return;const s=b.dataset;
 if(s.del){if(confirm(`¿Borrar SOLO ${P[s.del].name} ${P[s.del].grl}? Sus otras versiones se quedan. Después podés recuperarla.`)){localStorage.setItem("u11_del",JSON.stringify([...borr(),s.del]));location.reload()}}
 else if(s.res){localStorage.setItem("u11_del",JSON.stringify(borr().filter(x=>x!==s.res)));location.reload()}
 else if(s.id){id=s.id;draft={};ficha();lista()}
 else if(s.w){vista=+s.w;ficha()}
 else if(s.k){draft[s.k]=COL.test(s.v)?s.v:+s.v;ficha()}
 else if(s.a==="ok"){const L=look();L.st??=UQH.LEG[L.hs|0];L.bd??=L.beard?2:0;L.vol??=1;L.len??=L.st==9?2:0;guardar({[apk(P[id].name)]:limpio(L)});draft={};ficha();lista()}
 else if(s.a==="no"){draft={};ficha()}
 else if(b.id==="edj")bajar("usquad11-apariencias.json",JSON.stringify({formato:"usquad11-apariencias",version:1,jugadores:base(),borradas:borr()},null,1));
 else if(b.id==="eds"){const o={};for(const[n,v]of Object.entries(base()))o[n]=v.look;bajar("apariencias.js","window.U11AP="+JSON.stringify(o)+";\nwindow.U11DEL="+JSON.stringify([...new Set([...(window.U11DEL||[]),...borr()])])+";\n")}
 else if(b.id==="edi")$("#edx").click()});
$("#edx").onchange=async e=>{try{const t=(await e.target.files[0].text()).trim(),j=JSON.parse(t.startsWith("window.")?t.split("\n")[0].replace(/^window\.U11AP\s*=\s*/,"").replace(/;\s*$/,""):t),del=j.borradas||JSON.parse((t.match(/U11DEL\s*=\s*(\[.*?\])/)||[0,"[]"])[1]),src=j.jugadores||j,ok={},known=new Set(Object.values(P).map(p=>apk(p.name)));let no=[];
 for(const[k,v]of Object.entries(src)){const n=apk(v.nombre||k),l=limpio(v.look||v);if(known.has(n)&&Object.keys(l).length)ok[n]=Object.assign({},hecho()[n],l);else no.push(v.nombre||k)}
 guardar(ok);localStorage.setItem("u11_del",JSON.stringify([...new Set([...borr(),...del.filter(x=>typeof x==="string")])]));draft={};lista();if(id)ficha();alert(`Actualizados: ${Object.keys(ok).length}. Sin reconocer: ${no.length?no.join(", "):"ninguno"}`)}catch(x){alert("No se pudo leer el archivo: "+x.message)}e.target.value=""};
["input","change"].forEach(v=>d.addEventListener(v,e=>{if(/^ed[qcpge]$/.test(e.target.id))lista()}));
["keydown","keyup"].forEach(v=>d.addEventListener(v,e=>e.stopPropagation()));
lista();
})();
