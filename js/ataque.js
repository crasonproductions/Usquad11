/* Presentación previa al partido: VS, formaciones y cuenta regresiva */
(()=>{
const avg=t=>Math.round(t.pl.reduce((s,p)=>s+p.grl,0)/t.pl.length);
const linea=p=>p==="POR"?0:/^(DFC|LI|LD|CAD|CAI)$/.test(p)?1:p==="MCD"?2:/^(MC|MI|MD)$/.test(p)?3:/^(MCO|SD)$/.test(p)?4:5;
const lado=p=>/^(LI|MI|EI|CAI)$/.test(p)?0:/^(LD|MD|ED|CAD)$/.test(p)?2:1;
window.versus=(c,ev,run)=>{
 document.body.classList.toggle("br70",!!(ev&&ev.br70));
 const o=document.createElement("div");o.className="atk pre";document.body.appendChild(o);
 const nom=[c.n0,c.n1];
 const esc=(i,w)=>i?rivalCrest(nom[1],w)+(w>60?`<small>DT: ${window.U11DT}</small>`:""):escudo(w);
 const form=t=>{const n=[0,0,0,0,0,0];t.pl.forEach(p=>n[linea(p.pos)]++);return n.slice(1).filter(Boolean).join("-")};
 const portada=()=>`<h1>${ev&&ev.br70?"★ LA GRAN FINAL ★":({atk:"ATAQUE ENFRENTADO",ia:"VS IA",calle:"FÚTBOL CALLEJERO"})[ev&&ev.rd]||"PARTIDO"}</h1><div class="duo">${[0,1].map(i=>`<section class="l${i}">${esc(i,110)}<h2>${nom[i]}</h2><b>GRL ${avg(c.teams[i])}</b></section>`).join("<strong>VS</strong>")}</div>`;
 const equipo=i=>{const t=c.teams[i],rows=[5,4,3,2,1,0].map(l=>t.pl.filter(p=>linea(p.pos)===l).sort((a,b)=>lado(a.pos)-lado(b.pos))).filter(r=>r.length);let k=0;
  return`<div class="cancha" style="--cs:min(${(6.4/rows.length).toFixed(2)}vh,2.1vw)">${rows.map(r=>`<div class="fila">${r.map(p=>`<figure style="animation-delay:${k++*.09}s">${P[p.id]?card(P[p.id],10):`<div class="sinc"><b>${p.grl}</b>${p.sn}</div>`}<figcaption>${p.pos}</figcaption></figure>`).join("")}</div>`).join("")}<em>${i?"VISITA":"LOCAL"}</em></div><footer>${esc(i,52)}<div><h2>${nom[i]}</h2>GRL ${avg(t)}</div><b>${form(t)}</b></footer>`};
 let timer,paso=0,fin=false;
 const pasos=[[portada,2500],[()=>equipo(0),3500],[()=>equipo(1),3500],...[3,2,1].map(n=>[()=>`<div class="cta">${n}</div>`,1000])];
 const sigue=()=>{clearTimeout(timer);if(fin)return;const s=pasos[paso++];
  if(!s){fin=true;o.remove();return run()}
  o.innerHTML=s[0]()+(paso<=3?'<button>Saltar ›</button>':"");
  const b=o.querySelector("button");if(b)b.onclick=()=>{paso=3;sigue()};
  timer=setTimeout(sigue,s[1])};
 sigue()};
document.head.insertAdjacentHTML("beforeend",`<style>.atk.pre{position:fixed;inset:0;z-index:90000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;overflow:auto;background:radial-gradient(circle at 50% 30%,#14398f,#030b26 70%);color:#fff;text-align:center;padding:10px}
.pre h1{font-style:italic;margin:0}.pre h2{margin:4px 0}.pre .duo{display:flex;align-items:center;gap:3vw}.pre .duo section{width:min(34vw,300px);padding:24px 8px;border:1px solid #2bb8ff;border-radius:14px;background:#07163ccc;animation:izq .6s both}.pre .duo .l1{animation-name:der}.pre strong{font-size:48px;color:#ffd21f}
.pre .esc{margin:auto;font-weight:900;border:3px solid #fff;border-radius:8px 8px 50% 50%}
.pre .cancha{position:relative;width:min(96vw,900px);height:74vh;flex:none;display:flex;flex-direction:column;justify-content:space-around;border:2px solid #ffffff77;border-radius:14px;background:repeating-linear-gradient(#12662f 0 10%,#177438 10% 20%)}
.pre .fila{display:flex;justify-content:space-evenly}.pre figure{margin:0;animation:sube .5s both}.pre figure .card{--s:var(--cs)!important}.pre figcaption{font-size:11px;line-height:1;font-weight:800}.pre .sinc{width:64px;padding:12px 2px;background:#0c2a6e;border-radius:8px;font-size:11px}.pre .sinc b{display:block;font-size:20px}
.pre .cancha em{position:absolute;left:10px;bottom:4px;font-size:30px;font-weight:900;opacity:.35}
.pre footer{display:flex;align-items:center;gap:14px;width:min(96vw,900px);padding:6px 16px;border-radius:10px;background:#000b;text-align:left}.pre footer>b{margin-left:auto;font-size:22px}
.pre .cta{font-size:40vh;font-weight:900;color:#ffd21f;animation:golpe .9s both}
.pre button{position:fixed;right:12px;top:12px;border:0;border-radius:20px;padding:8px 20px;background:#14d9a0;font-weight:800;cursor:pointer}
@keyframes izq{from{transform:translateX(-60vw);opacity:0}}@keyframes der{from{transform:translateX(60vw);opacity:0}}@keyframes sube{from{transform:translateY(40px) scale(.5);opacity:0}}@keyframes golpe{from{transform:scale(2.2);opacity:0}}</style>`)})();
