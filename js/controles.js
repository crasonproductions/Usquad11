/* Configuración: minimapa en el partido y teclas de PC a elección */
(()=>{
/* acción, nombre, tecla que entiende el partido (también es la de fábrica) */
const A=[["up","Mover arriba","w"],["down","Mover abajo","s"],["left","Mover a la izquierda","a"],["right","Mover a la derecha","d"],["sprint","Correr","shift"],
 ["pass","Pase (mantener: largo)","e"],["lob","Pase por arriba","f"],["shoot","Tiro (mantener: potencia)","k"],["skill","Regate","c"],["switch","Cambiar de jugador","q"],
 ["near","Jugador más cercano","r"],["tackle","Entrada / defender"," "],["curvel","Efecto a la izquierda","z"],["curver","Efecto a la derecha","x"],["pause","Pausa","p"]];
const teclas=()=>Object.fromEntries(A.map(a=>[a[0],(S.keys||{})[a[0]]??a[2]]));
const nom=k=>({" ":"ESPACIO",shift:"SHIFT",enter:"ENTER",arrowup:"↑",arrowdown:"↓",arrowleft:"←",arrowright:"→",backspace:"BORRAR",capslock:"MAYÚS"})[k]||k.toUpperCase();
const PROHIBIDAS=["control","alt","altgraph","meta","tab","escape","contextmenu","dead","process","unidentified"];
const tecla=e=>/^Digit\d$/.test(e.code)?e.code[5]:e.key.toLowerCase();

window.U11CFGUI=()=>`<p class="d" style="margin:14px 0 6px">PARTIDO</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button class="go d${S.minimap?"":" alt"}" data-mini aria-pressed="${!!S.minimap}">🗺 MINIMAPA: ${S.minimap?"SÍ":"NO"}</button><button class="go d" data-teclas>⌨ TECLAS DE PC</button></div>`;

function editor(){
 document.getElementById("u11keys")?.remove();
 const o=document.createElement("div");o.id="u11keys";let espera=null;
 o.style.cssText="position:fixed;inset:0;z-index:100002;background:#07051cf7;color:#fff;overflow:auto;padding:16px;text-align:center";
 const pintar=()=>{const t=teclas();o.innerHTML=`<h2 class="d" style="font-size:30px">Teclas de PC</h2><p>${espera?"Apretá la tecla nueva (Esc cancela)":"Tocá una acción y después apretá la tecla que quieras"}</p><div style="max-width:420px;margin:10px auto;display:grid;gap:6px">${A.map(a=>`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;background:#ffffff12;border-radius:8px;padding:5px 10px"><span>${a[1]}</span><button class="go d${espera===a[0]?"":" alt"}" data-k="${a[0]}" style="font-size:15px;padding:5px 14px;min-width:96px">${espera===a[0]?"…":nom(t[a[0]])}</button></div>`).join("")}</div><p style="color:var(--mut)">El mouse sigue igual: clic izquierdo pasa y clic derecho patea. Las flechas también mueven si no las usás para otra cosa.</p><div style="display:flex;gap:8px;justify-content:center;margin:10px"><button class="go alt d" data-def>RESTABLECER</button><button class="go d" data-ok>LISTO</button></div>`};
 const onKey=e=>{e.preventDefault();e.stopImmediatePropagation();
  if(!espera){if(e.key==="Escape")cerrar();return}
  const k=tecla(e);if(e.key==="Escape"){espera=null;return pintar()}
  if(PROHIBIDAS.includes(k)||/^f\d+$/.test(k))return;
  const t=teclas(),otra=A.find(a=>a[0]!==espera&&t[a[0]]===k);
  if(otra)t[otra[0]]=t[espera]; /* si ya estaba en uso, se intercambian */
  t[espera]=k;S.keys=t;espera=null;save();pintar()};
 const cerrar=()=>{removeEventListener("keydown",onKey,true);o.remove()};
 o.onclick=e=>{const b=e.target.closest("button");if(!b)return;b.blur();
  if(b.dataset.k){espera=b.dataset.k;pintar()}else if("def"in b.dataset){delete S.keys;espera=null;save();pintar()}else if("ok"in b.dataset)cerrar()};
 addEventListener("keydown",onKey,true);document.body.appendChild(o);pintar();
}
document.addEventListener("click",e=>{
 if(e.target.closest("[data-teclas]"))editor();
 else if(e.target.closest("[data-mini]")){S.minimap=!S.minimap;save();drawer("cfg")}
});

/* ---- se ejecuta DENTRO del partido, antes que el motor ---- */
function partido(O){
 if(O.keys){
  const mapa={};O.acciones.forEach(([id,,base])=>mapa[O.keys[id]]=base);
  const propias=new Set([...O.acciones.map(a=>a[2]),"j","l"]);
  const traducir=e=>{
   if(!e.isTrusted||e.ctrlKey||e.metaKey||e.altKey)return;
   const k=/^Digit\d$/.test(e.code)?e.code[5]:e.key.toLowerCase(),base=mapa[k];
   if(base===k)return;
   if(base===undefined&&!propias.has(k))return;
   e.preventDefault();e.stopImmediatePropagation();
   if(base!==undefined)e.target.dispatchEvent(new KeyboardEvent(e.type,{key:base,repeat:e.repeat,bubbles:true,cancelable:true}));
  };
  addEventListener("keydown",traducir,true);addEventListener("keyup",traducir,true);
 }
 addEventListener("DOMContentLoaded",()=>{
  if(O.keys&&O.ayuda){
   const s=document.createElement("style");s.textContent="#u11-hint,#u11-controls{display:none!important}";document.head.appendChild(s);
   [...document.body.children].forEach(d=>{if(d.tagName==="DIV"&&d.textContent.startsWith("C + dirección"))d.remove()});
   const h=document.createElement("div");h.textContent=O.ayuda;h.style.cssText="position:fixed;bottom:8px;left:50%;transform:translateX(-50%);z-index:4;font:600 11px sans-serif;color:#fff;background:#0009;padding:5px 9px;border-radius:10px;white-space:nowrap;pointer-events:none";
   if(matchMedia("(pointer:fine)").matches)document.body.appendChild(h);
  }
  if(!O.mini)return;
  const c=document.createElement("canvas");c.id="u11mini";
  c.style.cssText="position:fixed;left:50%;transform:translateX(-50%);z-index:4;pointer-events:none;opacity:.75;width:clamp(150px,24vw,230px);bottom:calc("+(O.pc?38:8)+"px + env(safe-area-inset-bottom,0px))";
  document.body.appendChild(c);const g=c.getContext("2d");
  const dibujar=()=>{
   requestAnimationFrame(dibujar);
   const ov=document.getElementById("ov");c.style.display=ov&&getComputedStyle(ov).display!=="none"?"none":"block";
   const w=460,h=Math.round(w*W/H);if(c.width!==w){c.width=w;c.height=h}
   g.clearRect(0,0,w,h);g.fillStyle="#06260fdd";g.fillRect(0,0,w,h);
   g.strokeStyle="#ffffff88";g.lineWidth=3;g.strokeRect(2,2,w-4,h-4);g.beginPath();g.moveTo(w/2,2);g.lineTo(w/2,h-2);g.stroke();g.beginPath();g.arc(w/2,h/2,h*.14,0,7);g.stroke();
   g.strokeRect(2,h*.22,w*.15,h*.56);g.strokeRect(w*.85-2,h*.22,w*.15,h*.56);
   /* misma orientación que la cancha: tu arco a la izquierda */
   const punto=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc((H-y)/H*w,x/W*h,r,0,7);g.fill()};
   for(const p of P){if(p.x<0||p.x>W||p.y<0||p.y>H)continue;
    if(typeof ctrl!=="undefined"&&p===ctrl)punto(p.x,p.y,13,"#ffd21f");
    punto(p.x,p.y,9,p.t?"#ff4d4d":"#38bdf8")}
   punto(B.x,B.y,6,"#fff");
  };
  requestAnimationFrame(dibujar);
 });
}
window.U11EXTRA=()=>{
 const t=teclas(),cambiadas=A.some(a=>t[a[0]]!==a[2]),pc=(S.plat||(matchMedia("(pointer:coarse)").matches?"android":"pc"))==="pc";
 if(!cambiadas&&!S.minimap)return"";
 const O={keys:cambiadas?t:null,acciones:A,mini:!!S.minimap,pc,ayuda:cambiadas&&pc?`${["up","left","down","right"].map(k=>nom(t[k])).join(" ")} mover · ${nom(t.sprint)} correr · ${nom(t.pass)} pase · ${nom(t.shoot)} tiro · ${nom(t.skill)} regate · ${nom(t.switch)} cambiar`:""};
 return"<script>("+partido+")("+JSON.stringify(O).replace(/</g,"\\u003c")+")<\/script>";
};
})();
