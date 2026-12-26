/* Música de fondo: volumen, favoritas y bloqueadas. Se pausa en los partidos */
(()=>{
const T=["Canción 1", "Canción 2", "Canción 3", "On Your Own", "Love Me Again", "Feet Don’t Fail Me Now", "Phone", "Big Talk", "On Top Of The World", "Worms", "Recordé", "Swing Lynn", "Adventure Of A Lifetime"],N=T.length,a=new Audio();let cur=0,on=false;
const M=()=>{const m=S.mus=S.mus||{};if(!m.d15){m.v=15;m.d15=1}m.b??={};m.f??={};return m};
const next=()=>{const m=M(),l=[];for(let i=1;i<=N;i++)if(!m.b[i])for(let k=0;k<(m.f[i]?4:1);k++)l.push(i);
 if(!l.length){a.pause();cur=0;return}
 const o=l.filter(i=>i!==cur),p=o.length?o:l;cur=p[Math.floor(Math.random()*p.length)];a.src=`assets/musica/tema${cur}.m4a`;play()};
const enPartido=()=>S.musPartido!==true&&!!document.querySelector("#vs,.atk");
const ask=()=>{if(S.musPartido!==undefined)return;const o=document.createElement("div");o.id="musask";o.style.cssText="position:fixed;inset:0;z-index:998;display:grid;place-content:center;gap:12px;text-align:center;background:#07051cf5;color:#fff;padding:16px";o.innerHTML=`<h2 class="d">¿Querés escuchar la música durante los partidos?</h2><button class="go d">SÍ</button><button class="go d alt">NO</button>`;o.onclick=e=>{const b=e.target.closest("button");if(!b)return;S.musPartido=!b.classList.contains("alt");save();o.remove()};document.body.appendChild(o)};
if(document.readyState==="loading")addEventListener("DOMContentLoaded",ask);else ask();
const play=()=>{if(on&&!enPartido()){a.volume=M().v/100;a.play().catch(()=>{})}};
a.onended=next;
setInterval(()=>{if(!on)return;if(enPartido())a.pause();else if(a.paused&&cur)play()},400);
document.addEventListener("pointerdown",()=>{if(on)return;on=true;next()},true);
window.musUI=()=>{const m=M();return`<div id="musb"><p class="d" style="margin:14px 0 6px">MÚSICA</p><label>Volumen <b>${m.v}</b>% <input type="range" min="0" max="100" value="${m.v}" data-vol></label>${T.map((_,k)=>k+1).map(i=>`<p>${T[i-1]} <button class="tab" data-mf="${i}">${m.f[i]?"★ Suena más":"☆ Que suene más"}</button> <button class="tab" data-mb="${i}">${m.b[i]?"🚫 Bloqueada":"Bloquear"}</button></p>`).join("")}<button class="tab" data-mp>Música en partidos: ${m&&S.musPartido?"SÍ":"NO"}</button><button class="tab" data-ms>Siguiente canción ›</button></div>`};
document.addEventListener("input",e=>{if(!e.target.matches("[data-vol]"))return;M().v=+e.target.value;a.volume=M().v/100;e.target.parentNode.querySelector("b").textContent=M().v;save()});
document.addEventListener("click",e=>{if(e.target.closest("[data-mp]")){S.musPartido=!S.musPartido;save();document.getElementById("musb").outerHTML=musUI();return}const t=e.target.closest("[data-mf],[data-mb],[data-ms]");if(!t)return;const m=M(),f=t.dataset.mf,b=t.dataset.mb;
 if(f){m.f[f]=!m.f[f];delete m.b[f]}if(b){m.b[b]=!m.b[b];delete m.f[b]}
 save();if(t.hasAttribute("data-ms")||(b&&(+b===cur||!cur)))next();document.getElementById("musb").outerHTML=musUI()},true);
})();
