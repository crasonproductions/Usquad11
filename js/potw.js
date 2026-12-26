/* POTW: cartas de la semana. No se entrenan. 600 de oro por giro (3000 las 6) y en la caja solo están estas. */
(()=>{
const L=[["moreira","Diego Moreira","Moreira","MD",85,"BE"],["mendes","Nuno Mendes","N. Mendes","LI",86,"PT"],["paz","Nico Paz","Nico Paz","MCO",87,"AR"],["odegaard","Martin Ødegaard","Ødegaard","MCO",88,"NO"],["raphinha","Raphinha","Raphinha","EI",89,"BR"],["correa","Ángel Correa","A. Correa","DC",89,"AR"]];
const list=L.map(([k,name,sn,pos,grl,nat])=>{const id="potw:"+k;P[id]={id,name,sn,pos,sec:SEC[pos]||[],rar:"epica",grl,max:grl,nat,real:1,box:"potw",art:1,noTrain:1,dw:1};ART.players[id]="assets/potw/"+k+".jpg";ARTF.add(id);return P[id]});
const box={id:"potw",n:"POTW Diciembre",c:["#39ff14","#0b3d0b"],ic:"⚡",d:"Cartas de la semana. No se pueden entrenar.",list,tot:list.length};
BX.potw=box;BOXES.splice(1,0,box);
S.config.boxes.potw={one:600,ten:3000};save();
document.head.insertAdjacentHTML("beforeend",`<style>.card[data-p^="potw:"] .g,.card[data-x^="potw:"] .g{display:none}
.dupt{color:#fca5a5;font-weight:800}.dupw{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px}
.dupm{position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:100000;background:#7f1d1d;border:2px solid #fecaca;border-radius:12px;padding:10px 20px;color:#fff;font-weight:800}</style>`);
})();
