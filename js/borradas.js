/* Cartas borradas. LISTA FIJA por identificador: no depende del GRL, así que subir de nivel nunca borra nada.
   A esta lista se suman las que borres a mano desde el editor. */
(()=>{
const FIJAS=["leyendas:0","ultimate:0","ultimate:1","ultimate:3","ultimate:5","ultimate:6"]; /* Pelé 101, Maradona 100, R. Nazário 99, Zidane 98, Messi 100, C. Ronaldo 98 */
let mias=[];try{mias=JSON.parse(localStorage.getItem("u11_del"))||[]}catch(e){}
[...FIJAS,...(window.U11DEL||[]),...mias].forEach(id=>{if(!Object.prototype.propertyIsEnumerable.call(P,id))return;
 const p=P[id],b=BX[p.box],i=b?b.list.indexOf(p):-1;if(i>=0){b.list.splice(i,1);b.tot=Math.max(0,b.tot-1)}
 Object.defineProperty(P,id,{enumerable:false})}); /* sigue existiendo para no romper premios viejos, pero no aparece */
const t=S.team;if(t){const ok=i=>i&&Object.prototype.propertyIsEnumerable.call(P,i);
 if(t.slots)t.slots=t.slots.map(i=>ok(i)?i:null);if(t.subs)t.subs=t.subs.filter(ok);save()}
})();
