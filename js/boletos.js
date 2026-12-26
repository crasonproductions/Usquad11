/* Minijuegos del boleto diario + punto rojo de premios para reclamar */
(function(){
"use strict";
function caja(titulo,ayuda,html,seg,[win,lose],init){
  const o=document.createElement("div");o.className="cg-game mbol";
  o.innerHTML=`<p><b class="d">${titulo}</b><br>${ayuda}</p><p class="bg-t d"></p>${html}<button class="nv-b2 d bg-x">SALIR</button>`;
  document.body.appendChild(o);
  let run=1,t=seg,last=performance.now();
  const fin=ok=>{if(!run)return;run=0;if(ok&&titulo==="Armá el árbol"){S.rec=S.rec||{};S.rec.arbol=Math.min(S.rec.arbol||99,seg-t);save()}setTimeout(()=>{if(!o.isConnected)return;o.remove();ok?win():lose()},600)};
  o.querySelector(".bg-x").onclick=()=>{if(!run)return;run=0;o.remove();lose()};
  const paso=init(o,fin);
  const f=now=>{if(!run||!o.isConnected)return;const dt=Math.min(.05,(now-last)/1000);last=now;t-=dt;
    o.querySelector(".bg-t").textContent=`⏱ ${Math.max(0,Math.ceil(t))} s`;paso&&paso(dt);if(t<=0)fin(0);requestAnimationFrame(f)};
  requestAnimationFrame(f);
}
const cohete=(cb,dif)=>caja("Cohetes de Navidad","Mantené apretado y soltá en la zona verde. 3 aciertos de 5.",
 `<div class="bg-sky"><span>🚀</span></div><div class="bg-bar"><u style="${dif?"left:72%;width:9%":""}"></u><i></i></div><p class="bg-m">Aciertos 0/3 · Tiros 5</p><button class="nv-b1 d bg-go">MANTENÉ APRETADO</button>`,40,cb,(o,fin)=>{
  const q=s=>o.querySelector(s),b=q(".bg-go"),r=q(".bg-sky span");let on=0,p=0,d=1,hit=0,left=5,busy=0;
  const soltar=()=>{if(!on)return;on=0;busy=1;left--;const ok=dif?p>=72&&p<=81:p>=68&&p<=86;if(ok)hit++;
    r.textContent=ok?"🎆":"💨";r.style.bottom=ok?"70%":"25%";
    q(".bg-m").textContent=`${ok?"¡Perfecto!":"Fallaste"} · Aciertos ${hit}/3 · Tiros ${left}`;
    if(hit>=3){S.rec=S.rec||{};S.rec.cohete=Math.min(S.rec.cohete||9,5-left);save();return fin(1)}if(hit+left<3)return fin(0);
    setTimeout(()=>{r.textContent="🚀";r.style.bottom="0";p=0;d=1;q(".bg-bar i").style.width="0";busy=0},800)};
  b.onpointerdown=e=>{if(busy)return;b.setPointerCapture(e.pointerId);on=1};
  b.onpointerup=b.onpointercancel=soltar;
  return dt=>{if(!on)return;p+=d*dt*(dif?230:175);if(p>=100){p=100;d=-1}if(p<=0){p=0;d=1}q(".bg-bar i").style.width=p+"%"};
});
const estrellita=(cb,dif)=>caja("Prendé la estrellita","Arrastrá el fósforo hasta la punta y mantenelo ahí. El viento la mueve.",
 `<div class="bg-area"><span class="bg-palo"></span><span class="bg-punta">✨</span><span class="bg-fosf">🔥</span></div><div class="bg-bar"><i></i></div>`,dif?15:20,cb,(o,fin)=>{
  const q=s=>o.querySelector(s),a=q(".bg-area"),f=q(".bg-fosf"),tip=q(".bg-punta"),st=q(".bg-palo");
  let fx=15,fy=80,c=0,t=0,on=0;
  const mover=e=>{const r=a.getBoundingClientRect();fx=(e.clientX-r.left)/r.width*100;fy=(e.clientY-r.top)/r.height*100;f.style.left=fx+"%";f.style.top=fy+"%"};
  a.onpointerdown=e=>{a.setPointerCapture(e.pointerId);on=1;mover(e)};a.onpointermove=e=>on&&mover(e);a.onpointerup=a.onpointercancel=()=>on=0;
  return dt=>{t+=dt*(dif?1.7:1);const x=50+Math.sin(t*1.7)*(dif?26:16)+Math.sin(t*4.1)*(dif?7:4);tip.style.left=st.style.left=x+"%";
    const cerca=on&&Math.hypot(fx-x,fy-30)<11;c=Math.max(0,Math.min(2.5,c+(cerca?dt:-dt*.6)));
    q(".bg-bar i").style.width=c*40+"%";tip.style.transform=`translate(-50%,-50%) scale(${.5+c*(cerca?1.1:.7)})`;
    if(c>=2.5){tip.textContent="🎇";fin(1)}};
});
const COL=["#e11d48","#facc15","#38bdf8","#a855f7"],POS=[[50,32],[40,52],[60,52],[31,73],[50,70],[69,73],[37,94],[63,94]];
const arbol=(v,tocar)=>`<svg viewBox="0 0 100 125"><path d="M50 6L74 42H64L84 72H72L94 108H6L28 72H16L36 42H26Z" fill="#15803d"/><path d="M44 108h12v14H44z" fill="#7c4a21"/><text x="50" y="10" text-anchor="middle" font-size="12" fill="#facc15">★</text>${POS.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="7" fill="${v[i]<0?"#0006":COL[v[i]]}" stroke="#fff" stroke-width="1" ${tocar?`data-i="${i}"`:""}/>`).join("")}</svg>`;
const decorar=(cb,dif)=>caja("Armá el árbol",dif?"Memorizá el modelo: se tapa a los 5 segundos.":"Copiá el modelo: elegí un color y tocá cada lugar.",
 `<div class="bg-trees"></div><div class="bg-cols">${COL.map((c,i)=>`<button data-c="${i}" style="background:${c}" aria-label="Color ${i+1}"></button>`).join("")}</div>`,dif?20:30,cb,(o,fin)=>{
  const meta=POS.map(()=>Math.random()*4|0),mio=POS.map(()=>-1);let color=0,tapado=0;
  const pintar=()=>{o.querySelector(".bg-trees").innerHTML=`<figure>${arbol(tapado?mio.map(()=>-1):meta)}<figcaption>Modelo</figcaption></figure><figure>${arbol(mio,1)}<figcaption>Tu árbol</figcaption></figure>`;
    o.querySelectorAll("[data-c]").forEach(b=>b.classList.toggle("on",+b.dataset.c===color))};
  o.addEventListener("click",e=>{const c=e.target.closest("[data-c]"),i=e.target.getAttribute("data-i");
    if(c)color=+c.dataset.c;else if(i!==null)mio[i]=color;else return;pintar();if(mio.every((v,k)=>v===meta[k]))fin(1)});
  pintar();if(dif)setTimeout(()=>{tapado=1;if(o.isConnected)pintar()},5000);
});
let ult=-1;
window.MINIBOLETO=(win,lose,dif)=>{const g=[()=>atrapar(win,lose,dif?35:25),()=>cohete([win,lose],dif),()=>estrellita([win,lose],dif),()=>decorar([win,lose],dif)];let i;do i=Math.random()*g.length|0;while(i===ult);ult=i;g[i]()};

/* punto rojo: banner del evento y pestaña de misiones */
function pendientes(){
  const N=window.NAVIDAD;if(!N)return 0;const s=N.state(),v=k=>k==="pulls"?Math.max(0,(S.pulls||0)-s.st.pb):s.st[k]||0;
  return N.missions.filter(m=>!s.m[m.id]&&v(m.k)>=m.n).length+N.daily.filter(m=>!s.dc[m.id]&&(s.dm[m.k]||0)>=m.n).length+(s.choice&&!s.final&&s.prog>=100?1:0);
}
setInterval(()=>{
  const n=pendientes(),q=window.PENALES?.state(),pen=q&&(q.goals>=3||q.opens>=3);
  document.querySelector(".evx-b.nav")?.classList.toggle("rojo",n>0);
  document.querySelectorAll(".evx-b[data-evx]").forEach(b=>b.classList.toggle("rojo",!!pen&&/penal/i.test(b.textContent)));
  const tab=document.querySelector('[data-nvs="misiones"]')||document.querySelector('[data-nvs="pueblo"]');
  tab?.classList.toggle("rojo",n>0);
},400);
document.head.insertAdjacentHTML("beforeend",`<style>.evx-b.rojo,.nv-tab.rojo{position:relative}.evx-b.rojo::after,.nv-tab.rojo::after{content:"";position:absolute;top:6px;right:6px;width:14px;height:14px;border-radius:50%;background:#ef1d2f;border:2px solid #fff;box-shadow:0 0 10px #ef1d2f}
.mbol{touch-action:none;user-select:none;-webkit-user-select:none;overflow:auto}.mbol p{margin:0;padding:0 12px}.bg-t{font-size:28px;color:#ffe7a3}
.bg-sky,.bg-area{position:relative;width:min(88vw,380px);height:min(42vh,340px);border:2px solid #e9c25c;border-radius:14px;background:#08184a;overflow:hidden;flex:none}
.bg-sky span{position:absolute;left:calc(50% - 24px);bottom:0;font-size:48px;transition:bottom .5s}
.bg-bar{position:relative;width:min(88vw,380px);height:20px;border-radius:10px;background:#000;overflow:hidden;flex:none}.bg-bar u{position:absolute;left:68%;width:18%;height:100%;background:#16a34a}.bg-bar i{position:absolute;height:100%;width:0;border-right:4px solid #fff;background:#fff5}
.bg-area span{position:absolute;pointer-events:none;transform:translate(-50%,-50%)}.bg-palo{top:65%;left:50%;width:5px;height:70%;background:#aaa}.bg-punta{top:30%;left:50%;font-size:36px}.bg-fosf{left:15%;top:80%;font-size:44px}
.bg-trees{display:flex;gap:8px;width:min(94vw,520px)}.bg-trees figure{margin:0;flex:1}.bg-trees svg{width:100%;max-height:45vh}.bg-trees circle[data-i]{cursor:pointer}
.bg-cols{display:flex;gap:14px}.bg-cols button{width:46px;height:46px;border-radius:50%;border:3px solid #0008}.bg-cols button.on{border-color:#fff;transform:scale(1.2)}</style>`);
})();
