/* Recompensas diarias (reemplaza a Amigos) */
(function(){
const R=[[1000,1000,0],[0,500,250],"J",[1000,0,100],[0,1000,350],[2000,0,200],[1000,500,0],[3000,0,150],[0,1500,100],[3000,0,300],[5000,1000,0],[0,2000,200],[4000,500,300],[8000,2000,500]];
const hoy=()=>new Date().toLocaleDateString("sv"),st=()=>S.diario||(S.diario={n:0,last:""});
const DIA=864e5;
const resta=()=>{const d=st();if(!d.t&&d.last===hoy()){d.t=Date.now();save()}return Math.max(0,(d.t||0)+DIA-Date.now())};
const reloj=ms=>{const s=Math.ceil(ms/1000);return[s/3600,s/60%60,s%60].map(v=>String(v|0).padStart(2,"0")).join(":")};
const cartel=()=>resta()?"⏳ Próxima recompensa en "+reloj(resta()):"🎁 ¡Recompensa disponible!";
setInterval(()=>{const e=document.getElementById("dia-cd");if(!e)return;if(!resta()&&e.dataset.w==="1")go("diarias");else e.textContent=cartel()},1000);
const vista=()=>{const d=st(),can=!resta();if(can&&d.n>=14){d.n=0;save()}return{n:d.n,can}};
const txt=r=>r==="J"?"1 jugador de GRL 83-89":[r[0]&&"🔴 "+fmt(r[0])+" UCOINS",r[1]&&"🟡 "+fmt(r[1])+" ORO",r[2]&&"🔵 "+fmt(r[2])+" fichas"].filter(Boolean).join(" · ");
GO.diarias=()=>{const{n,can}=vista(),X=[50,278,510,736,961,1185,1413];
 return`<div class="dia"><h2 class="d" id="dia-cd" data-w="${can?0:1}">${cartel()}</h2><div class="dia-img"><img src="img/diarias.webp" alt="Inicio de sesión de 14 días">${R.map((r,i)=>{const c=i<n?"ok":i===n&&can?"hoy":"lock";return`<button class="dia-c ${c}" data-dia="${i}" title="Día ${i+1}: ${txt(r)}" style="left:${X[i%7]/16.72}%;top:${(i<7?246:540)/9.41}%">${c==="ok"?"<b>✔</b>":c==="lock"?"<i>🔒</i>":""}</button>`}).join("")}</div>
 ${can?`<button class="dia-go d" data-dia="${n}">RECLAMAR DÍA ${n+1}: ${txt(R[n])}</button>`:`<p>✔ Día ${n} reclamado.</p>`}</div>`};
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-dia]");if(!b)return;
 try{const o=JSON.parse(localStorage.getItem(KEY)).diario;if(o&&(o.t||0)>(st().t||0))S.diario=o}catch(x){}
 const{n,can}=vista();
 if(!can||+b.dataset.dia!==n)return toast(+b.dataset.dia<n?"Ya lo reclamaste":"Todavía está bloqueado");
 let msg=txt(R[n]);
 if(R[n]==="J"){const mio=new Set(owned().map(p=>p.name)),l=Object.values(P).filter(p=>p.grl>=83&&p.grl<=89&&!/^(nav|chr|mkt|tienda|bundle|playa|potw):/.test(p.id)&&!mio.has(p.name));
  const p=l[Math.random()*l.length|0];if(!p)return toast("No quedan jugadores nuevos de ese rango");(S.inv.diario=S.inv.diario||[]).push(p.id);msg=p.name+" ("+p.grl+") ya está en tu plantilla"}
 S.diario={n:n+1,last:hoy(),t:Date.now()};save();
 if(R[n]!=="J")giveRw({reds:R[n][0],gold:R[n][1],pp:R[n][2]});save();hud();go("diarias");toast("¡Recibido! "+msg)});
})();
