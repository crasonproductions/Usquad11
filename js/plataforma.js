/* Plataforma de juego (S.plat: "pc" | "android") y copias de futbolistas. */
const PLAT_CSS={pc:"#joy,#kn,.b,#rot{display:none!important}",android:"#u11-hint,#u11-bindings,#u11-controls{display:none!important}"};
function platCss(){const p=S.plat||(matchMedia("(pointer:coarse)").matches?"android":"pc");return"<style>"+PLAT_CSS[p]+"</style>"}
function platBtns(){return ["pc","android"].map(k=>`<button class="go d${S.plat===k?"":" alt"}" data-plat="${k}" aria-pressed="${S.plat===k}">${k==="pc"?"PC · teclado y mouse":"ANDROID · táctil"}</button>`).join("")}
function platUI(){return `<p class="d" style="margin:14px 0 6px">PLATAFORMA DE JUEGO</p><div style="display:flex;gap:8px;flex-wrap:wrap">${platBtns()}</div>`}
function platAsk(){
  if(S.plat)return;
  const o=document.createElement("div");o.id="plat";
  o.style.cssText="position:fixed;inset:0;z-index:999;display:grid;place-content:center;gap:12px;text-align:center;background:#07051cf5;color:#fff;padding:16px";
  o.innerHTML=`<h2 class="d" style="font-size:34px">¿Dónde vas a jugar?</h2>${platBtns()}<small>Lo podés cambiar en Configuración.</small>`;
  document.body.appendChild(o);
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button[data-plat]");if(!b)return;
  S.plat=b.dataset.plat;save();
  const o=document.getElementById("plat");if(o)o.remove();else drawer("cfg");
});
/* copias: cada aparición en el inventario es una copia, con ID propio */
function copiesOf(p){
  const out=[];if(!p||!S||!S.inv)return out;
  for(const[src,list]of Object.entries(S.inv)){const n={};list.forEach(id=>{if(P[id]&&ck(P[id])===ck(p)){n[id]=(n[id]||0)+1;out.push({uid:id+"#"+n[id],src})}})}
  return out;
}
/* las repetidas ya no muestran contador: se pagan en UCOINS al salir */
function copyBadge(){return""}
function copyList(){return""}
addEventListener("DOMContentLoaded",()=>{platAsk()});

/* Celular: se dibuja en un lienzo más grande y el navegador lo achica (todo más chico y separado). PC no cambia. */
function vistaPlat(){
  const m=document.querySelector("meta[name=viewport]");if(!m)return;
  /* se activa en cualquier celular, aunque haya quedado guardado "PC" */
  const tel=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<600;
  const movil=tel||(typeof S!=="undefined"&&S.plat==="android");
  let v="width=device-width, initial-scale=1";
  if(movil){
    const largo=Math.max(screen.width,screen.height),corto=Math.min(screen.width,screen.height);
    const w=matchMedia("(orientation:portrait)").matches?520:Math.round(Math.max(1100,Math.min(1450,480*largo/Math.max(1,corto-80))));
    v="width="+w;
  }
  m.content=v+", viewport-fit=cover";
  document.documentElement.classList.toggle("u11-movil",movil);
}
document.head.insertAdjacentHTML("beforeend",`<style>
.u11-movil #tu{justify-content:flex-end;align-items:flex-end}
.u11-movil #tu>img{height:min(46vh,300px)!important;max-width:18vw}
.u11-movil #tu .d1{width:520px;max-width:46vw;max-height:70vh;padding:14px}
.u11-movil #tu .d1>b{font-size:22px}
.u11-movil #tu p{font-size:18px;margin:6px 0}
.u11-movil #tu button{font-size:16px;margin:4px}
.u11-movil #tu .once .card{zoom:.7}
</style>`);
addEventListener("DOMContentLoaded",vistaPlat);
addEventListener("orientationchange",()=>setTimeout(vistaPlat,300));
document.addEventListener("click",e=>{if(e.target.closest("button[data-plat]"))setTimeout(vistaPlat,0)});
vistaPlat();
/* editor de controles táctiles: posición (%) y tamaño (vmin) */
window.U11CTL=()=>{const D={joy:[11,73,36,"JOY"],bs:[91,62,25,"TIRO"],bp:[80,80,23,"PASE"],br:[93,88,17,"CORRER"],bd:[69,83,17,"REGATE"],bc:[80,55,15,"CAMBIAR"]};
 const v={};for(const k in D)v[k]=((S.ctl||{})[k]||D[k]).slice(0,3);let sel="bs";
 const o=document.createElement("div");o.style.cssText="position:fixed;inset:0;z-index:100001;background:#35599a;color:#fff;touch-action:none;user-select:none";
 o.innerHTML=`<div style="position:absolute;top:10px;left:50%;transform:translateX(-50%);text-align:center;background:#000b;padding:10px;border-radius:12px;width:min(520px,80vw)">Arrastrá cada botón. Tamaño: <input type="range" min="10" max="50" style="width:45%;vertical-align:middle"><br><button data-a="ok">Guardar</button> <button data-a="def">Restablecer</button> <button data-a="no">Cancelar</button></div>`+Object.keys(D).map(k=>`<div data-k="${k}" style="position:absolute;border-radius:50%;background:#000a;display:grid;place-items:center;font-weight:800;transform:translate(-50%,-50%)">${D[k][3]}</div>`).join("");
 document.body.append(o);const r=o.querySelector("input");
 const draw=()=>{for(const k in v){const[x,y,s]=v[k];Object.assign(o.querySelector(`[data-k=${k}]`).style,{left:x+"%",top:y+"%",width:s+"vmin",height:s+"vmin",border:k===sel?"4px solid #ffd21f":"2px solid #fff8"})}r.value=v[sel][2]};
 let drag=0;r.oninput=()=>{v[sel][2]=+r.value;draw()};
 o.onpointerdown=e=>{const t=e.target.closest("[data-k]");if(t){sel=t.dataset.k;drag=1;draw()}};
 o.onpointermove=e=>{if(!drag)return;v[sel][0]=Math.max(5,Math.min(95,e.clientX/o.clientWidth*100));v[sel][1]=Math.max(8,Math.min(92,e.clientY/o.clientHeight*100));draw()};
 o.onpointerup=o.onpointercancel=()=>drag=0;
 o.onclick=e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;if(a==="def"){for(const k in D)v[k]=D[k].slice(0,3);return draw()}if(a==="ok"){S.ctl=v;save()}o.remove()};draw()};
document.head.insertAdjacentHTML("beforeend",`<style>
.u11-movil .nv-pueblo{position:absolute;inset:0;display:grid;grid-template-columns:1.1fr 1fr .9fr;grid-template-rows:minmax(0,1fr) auto;gap:8px;padding:8px;overflow:hidden}
.u11-movil .nv-pueblo>.nv-pn,.u11-movil .nv-pueblo>.nv-prog{position:relative;inset:auto;width:auto;min-width:0;max-height:none;min-height:0}
.u11-movil .nv-mp,.u11-movil .nv-md{display:flex;flex-direction:column;grid-row:1}.u11-movil .nv-mp{grid-column:1}.u11-movil .nv-md{grid-column:2}
.u11-movil .nv-pueblo .nv-list{flex:1;min-height:0;max-height:none;overflow-y:auto;touch-action:pan-y}
.u11-movil .nv-leg{grid-column:3;grid-row:1;overflow-y:auto}.u11-movil .nv-pueblo>.nv-prog{grid-column:1/-1;grid-row:2;height:44px}
.pbn-av:has(svg){width:58px!important;height:58px!important;min-width:58px;border:0!important;border-radius:0!important;background:none!important;overflow:visible!important}.pbn-av svg{width:auto;height:100%}
</style>`);
