/* Pestaña Eventos: banners grandes iguales; al tocar uno se ve su detalle */
(function(){
"use strict";
let open=null;
const orig=GO.eventos;
GO.eventos=()=>{
  const t=document.createElement("template");t.innerHTML=orig();
  const evg=t.content.querySelector(".evg"),w=t.content.querySelector(".evw");
  const cards=[...evg.children];
  t.content.querySelector(".nv-ev")?.remove();
  if(open!==null&&cards[open]){
    cards.forEach((c,i)=>{if(i!==open)c.remove()});
    evg.classList.add("evx-one");
    w.querySelector("h2").insertAdjacentHTML("afterend",'<button class="go alt d evx-back" data-evx="back">‹ VOLVER A EVENTOS</button>');
  }else{
    const ban=(attr,cls,name,sub)=>`<button class="evx-b ${cls}" ${attr}><b class="d">${name}</b><span>${sub}</span><i class="d">ENTRAR ›</i></button>`;
    evg.className="evx-g";
    evg.innerHTML=ban('data-go="navidad"',"nav","NAVIDAD INVERNAL","Evento permanente")+cards.map((c,i)=>{
      const h=c.querySelector("h2,h3,h4"),p=c.querySelector("p");
      return ban(`data-evx="${i}"`,"e"+i%2,h?h.textContent.replace(/[🏆⚡]/gu,"").trim():"EVENTO",p?p.textContent:"")}).join("");
  }
  return t.innerHTML;
};
document.addEventListener("click",e=>{
  if(e.target.closest('[data-go="eventos"]'))open=null;
  const b=e.target.closest("[data-evx]");
  if(b){open=b.dataset.evx==="back"?null:+b.dataset.evx;go("eventos")}
},true);
})();
