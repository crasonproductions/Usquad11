/* Arrastre en celular */
(()=>{
addEventListener("touchmove",e=>{if(e.target.closest&&e.target.closest("#fep"))e.preventDefault()},{passive:false,capture:true});
addEventListener("pointercancel",()=>{if(fd){fd=null;if(FE)go("equipo")}});
/* alternativa: tocar un puesto y después tocar la cancha */
document.addEventListener("click",e=>{const p=e.target.closest("#fep");if(!p||!FE||e.target.closest("[data-fe]"))return;
 const r=p.getBoundingClientRect(),i=FE.sel;let x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
 x=i?Math.max(6,Math.min(94,x)):Math.max(35,Math.min(65,x));y=i?Math.max(10,Math.min(84,y)):Math.max(86,Math.min(95,y));
 feName();FE.f[i][1]=Math.round(x);FE.f[i][2]=Math.round(y);go("equipo")});
})();
