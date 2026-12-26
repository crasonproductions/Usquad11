/* Celebraciones de victoria y ascenso en Division Rivals */
window.celebra=({a,b,delta,from,to,premio="",extra=""})=>{
 document.getElementById("cel")?.remove();
 const o=document.createElement("div");o.id="cel";
 const col=["#ffd21f","#22e57a","#2bb8ff","#ff4d8d","#fff"],img=d=>`img/rivals/d${d}.webp?v=2`;
 const conf=()=>{for(let i=0;i<90;i++){const c=document.createElement("i");c.style.cssText=`left:${Math.random()*100}%;background:${col[i%5]};animation-delay:${Math.random()*1.2}s;animation-duration:${2+Math.random()*2}s`;o.appendChild(c)}};
 const btn=()=>{if(!o.querySelector("button")){o.querySelector("main").insertAdjacentHTML("beforeend",'<button>CONTINUAR</button>');o.querySelector("button").onclick=()=>{o.remove();window.U11.closeVs();go("partidos")}}};
 o.innerHTML=`<main>${window.escudo(90)}<h1>${a>b?"¡VICTORIA!":a<b?"DERROTA":"EMPATE"}</h1><p class="sc">${a} - ${b}</p><p>${delta>0?"+":""}${delta} puntos</p><p>${premio}</p><p>${extra}</p></main>`;
 document.body.appendChild(o);if(a>b)conf();
 if(to>=from){btn();return}
 const sube=()=>{if(!o.isConnected)return;
  o.innerHTML=`<main class="asc"><img class="cel-bdg glow" src="${img(from)}" alt="División ${from}"></main>`;
  setTimeout(()=>{if(!o.isConnected)return;
   o.classList.add("cel-flash");
   o.innerHTML=`<div class="ray"></div><main class="asc"><img class="cel-bdg pop" src="${img(to)}" alt="División ${to}"><div class="txt"><h1>¡FELICIDADES!</h1><p>HAS ASCENDIDO A LA DIVISIÓN ${to}</p><p>${premio}</p></div></main>`;
   setTimeout(()=>{if(!o.isConnected)return;o.querySelector(".asc").classList.add("up");conf();btn();o.scrollTop=0;navigator.vibrate?.([80,60,200])},1400)},2400)};
 setTimeout(sube,2000)};
document.head.insertAdjacentHTML("beforeend",`<style>
#cel{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,#123a9ef5,#02071cfa 75%);color:#fff;text-align:center;overflow-x:hidden;overflow-y:auto;touch-action:pan-y}
#cel main{position:relative;z-index:2;padding:20px;margin:auto;flex:none}
#cel h1{font-size:clamp(34px,6vw,72px);font-style:italic;margin:10px 0;color:#ffd21f;text-shadow:0 0 24px #ffb300;animation:cpop .7s cubic-bezier(.2,1.8,.4,1) both}
#cel p{font-size:22px;margin:6px}#cel .sc{font-size:60px;font-weight:900}
#cel button{margin-top:20px;border:0;border-radius:30px;padding:14px 48px;background:#14d9a0;color:#022;font-size:20px;font-weight:800;cursor:pointer}
#cel .cel-bdg{display:block;width:min(300px,60vw,35vh);margin:auto;background:none;transition:translate .8s ease}
#cel .asc{display:flex;flex-direction:column;align-items:center}
#cel .txt{width:90vw;opacity:0;transition:opacity .6s .5s}
#cel .up .txt{opacity:1}
#cel .glow{animation:cglow 2.4s ease-in forwards}#cel .pop{animation:cpop 1s cubic-bezier(.2,1.8,.4,1) both;filter:drop-shadow(0 0 30px #ffd21f)}
#cel.cel-flash{animation:cflash .7s}
#cel>i{position:fixed;top:-20px;width:9px;height:16px;animation:cfall linear forwards}
#cel .ray{position:fixed;left:calc(50% - 100vmax);top:calc(50% - 100vmax);pointer-events:none;width:200vmax;height:200vmax;background:repeating-conic-gradient(#ffd21f22 0 8deg,#0000 8deg 20deg);animation:cspin 14s linear infinite}
@keyframes cfall{to{transform:translateY(110vh) rotate(720deg)}}
@keyframes cpop{from{transform:scale(0);opacity:0}}
@keyframes cglow{0%{filter:drop-shadow(0 0 0 #fff)}70%{transform:scale(1.15);filter:drop-shadow(0 0 40px #fff) brightness(1.5)}100%{transform:scale(1.4);filter:drop-shadow(0 0 80px #fff) brightness(5)}}
@keyframes cflash{from{background:#fff}}
@keyframes cspin{to{transform:rotate(360deg)}}
</style>`);
