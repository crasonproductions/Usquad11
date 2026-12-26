/* Mis estadísticas en el perfil */
(function(){
"use strict";
function T(){
  if(!S.tot){const r=Object.entries(S.riv||{}).filter(([k])=>k[0]!=="_"),s=k=>r.reduce((a,[,v])=>a+(v[k]||0),0);S.tot={w:s("w"),e:s("e"),l:s("l")};save()}
  return S.tot;
}
T();
addEventListener("message",e=>{const d=e.data;if(!d||!d.u11||d.k!=="end"||!d.sc||window.U11?.getEvc?.()?.rep)return;const t=T(),r=U11W(d);t[r>0?"w":r<0?"l":"e"]++;save()});
function pintar(o){
  const t=T(),best=owned().slice().sort((a,b)=>b.grl-a.grl)[0],rec=S.rec||{},n=t.w+t.e+t.l;
  const dato=(v,l)=>`<div><b class="d">${v}</b><span>${l}</span></div>`;
  o.querySelector("header").insertAdjacentHTML("afterend",`<section class="st"><h3>📊 Mis estadísticas</h3><div class="st-g">${
    dato(fmt(S.pulls||0),"Giros tirados")+dato(t.w,"Ganados")+dato(t.e,"Empatados")+dato(t.l,"Perdidos")+dato(n?Math.round(t.w/n*100)+"%":"–","Victorias")+
    dato(rec.arbol?rec.arbol.toFixed(1)+" s":"–","Récord árbol")+dato(rec.cohete?rec.cohete+" tiros":"–","Récord cohetes")}</div>
    <h3>Mejor carta</h3><div class="st-c">${best?card(best,14):"Todavía no tenés cartas"}</div></section>`);
}
new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(o=>o.id==="pf"&&pintar(o)))).observe(document.body,{childList:true});
document.head.insertAdjacentHTML("beforeend",`<style>#pf .st{text-align:center}.st-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:8px}.st-g div{display:grid;padding:8px 4px;border-radius:10px;background:#07163c}.st-g b{font-size:28px;color:#ffd21f}.st-g span{font-size:13px}.st-c{display:flex;justify-content:center;pointer-events:none}</style>`);
})();
