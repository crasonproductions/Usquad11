/* Brasil 1970, ticket garantizado, iconos de monedas y juego de regalos */
(()=>{
/* k, nombre, pos, grl, prob %, x, y, rol */
const BR=[["felix","Félix","POR",90,9,.5,.05,0],["alberto","Carlos Alberto","LD",90,9,.85,.25,1],["brito","Brito","DFC",88,16,.62,.19,1],["piazza","Piazza","DFC",87,16,.38,.19,1],["everaldo","Everaldo","LI",90,10,.15,.25,1],["clodoaldo","Clodoaldo","MCD",89,12,.4,.4,2],["gerson","Gérson","MC",89,12,.62,.48,2],["rivelino","Rivelino","MCO",93,3,.22,.62,2],["jairzinho","Jairzinho","ED",90,9,.82,.72,3],["tostao","Tostão","SD",91,3,.4,.74,3],["pele","Pelé","DC",95,1,.55,.83,3]];
BR.forEach(([k,name,pos,grl])=>{const id="br70:"+k;P[id]={id,name,sn:name,pos,sec:SEC[pos]||[],rar:"leyenda",grl,max:grl+5,nat:"BR",real:1,box:"br70",art:1};ART.players[id]="assets/br70/"+k+".jpg";ARTF.add(id)});
const base=window.U11CFG,_card=card;
card=function(p,...a){const h=_card(p,...a),n=String(p.id).startsWith("br70:")?trLvl(p):0;return n>0?h.replace(/<\/div>\s*$/,`<em class="br-up">${grlOf(p)} (+${n})</em></div>`):h};
window.U11CFG=(c,ev)=>{base&&base(c,ev);if(!ev||!ev.br70)return;c.br70=1;window.U11DT="Zagallo";c.n1=window.U11RV="BRASIL 1970";c.diff=2;
 c.teams[1]={f:BR.map(b=>[b[5],b[6],b[7]]),pl:BR.map(([k,name,pos,grl],i)=>({id:"br70:"+k,name,sn:name,grl:grl+5,pos,num:[1,4,2,3,16,5,8,11,7,9,10][i],look:null,img:"assets/br70/"+k+".jpg"}))};
 Object.assign(c.kits[1],{m:"#ffd21f",s:"#0b7a3b",sh:"#1d4ed8",so:"#ffffff",pat:"band",gk:"#14233f",gs:"#ffffff"})};
/* Brasil 1970 usa la misma pantalla que las demás cajas */
BX.br70={id:"br70",n:"Brasil 1970",ic:'<img src="assets/br70/escudo.png" alt="" style="height:1.3em">',c:["#ffd21f","#0b7a3b"],list:[]};
const brP=b=>P["br70:"+b[0]];
const brCard=()=>`<div class="bx" style="--a:#ffd21f;--b:#0b7a3b" data-box="br70"><div class="t d">Brasil 1970</div><div class="ic">${BX.br70.ic}</div><div class="fan">${[BR[7],BR[10],BR[1]].map((b,i)=>card(brP(b),11).replace('style="','style="--r:'+(i-1)*7+'deg;')).join("")}</div><div class="rem">Tickets: ${S.br70}</div><div class="pr2">Con tickets</div><button class="go d">VER CAJA</button></div>`;
const brView=()=>`<div class="bg"></div><div class="beams"></div><button class="bk" data-go="giros">‹ Cajas</button><div class="dt" style="--a:#ffd21f66;--b:#0b7a3b"><div class="side" style="max-height:100%;overflow:auto"><div class="d" style="font-size:40px">Brasil 1970</div><div style="font-size:44px">${BX.br70.ic}</div><p class="nt">El once campeón en México.</p><p>Tickets: ${S.br70||0}</p><div style="text-align:left;margin-top:8px"><small>Probabilidad actual</small>${[...BR].sort((a,b)=>b[4]-a[4]).map(b=>`<div class="pb"><span>${b[1]}</span><i style="--c:#ffd21f;width:${b[4]*6}%"></i><span>${b[4].toFixed(1)}%</span></div>`).join("")}</div></div><div class="gridc">${[...BR].sort((a,b)=>b[3]-a[3]).map(b=>card(brP(b),13)).join("")}</div></div>
 <div class="act">${S.br70>0?`<button class="go d" data-brspin>GIRAR CON 1 TICKET (tenés ${S.br70})</button>`:'<p class="nt">No tenés tickets para esta caja.</p>'}</div>`;
const cj0=GO.caja;GO.caja=()=>arg==="br70"?brView():cj0();
document.addEventListener("click",e=>{if(!e.target.closest("[data-brspin]")||!(S.br70>0))return;
 let r=Math.random()*100,b=BR.find(x=>(r-=x[4])<0)||BR[2],dv=dupPay(brP(b));S.br70--;(S.inv.br70=S.inv.br70||[]).push("br70:"+b[0]);save();hud();go("caja","br70");G={res:[brP(b)],i:0,box:"br70",dup:[dv]};gachaPack()});
addEventListener("message",e=>{const d=e.data,ev=d&&d.u11&&d.k==="end"&&U11.getEvc();if(!ev||!ev.br70||ev.brp||U11W(d)<=0)return;ev.brp=1;S.br70=(S.br70||0)+1;save();setTimeout(()=>toast("Ganaste 1 Ticket Brasil 1970. Abrilo en Giros"),2500)});
/* garantizado: solo si ya no quedan tickets por conseguir y nunca salió uno de 86+ */
const altos=()=>BX.n_navidena.list.filter(p=>p.grl>85&&!(S.inv.n_navidena||[]).includes(p.id));
const agotado=()=>{const n=NAVIDAD.state();return !S.gar&&!n.tickets&&NAVIDAD.missions.filter(m=>m.r.tickets).every(m=>n.m[m.id])&&Object.keys(n.cam?.done||{}).length>=50&&!(S.inv.n_navidena||[]).some(i=>P[i]?.grl>85)&&altos().length};
/* garantizado: misma pantalla que las demás cajas */
BX.gar={id:"gar",n:"Garantizado",ic:"🎄",c:["#f87171","#14532d"],list:[]};
const garView=()=>`<div class="bg"></div><div class="beams"></div><button class="bk" data-go="giros">‹ Cajas</button><div class="dt" style="--a:#f8717166;--b:#14532d"><div class="side"><div class="d" style="font-size:34px">Ticket garantizado</div><p class="nt">Un jugador de más de 85. Se usa una sola vez.</p></div><div class="gridc">${altos().map(p=>card(p,13)).join("")}</div></div><div class="act">${agotado()?'<button class="go d" data-garspin>GIRAR · GRATIS</button>':'<p class="nt">No tenés este ticket.</p>'}</div>`;
const cj1=GO.caja;GO.caja=()=>arg==="gar"?garView():cj1();
document.addEventListener("click",e=>{if(!e.target.closest("[data-garspin]")||!agotado())return;const l=altos(),p=l[Math.random()*l.length|0];S.gar=1;(S.inv.n_navidena=S.inv.n_navidena||[]).push(p.id);save();hud();go("caja","gar");G={res:[p],i:0,box:"gar"};gachaPack()});
/* los tickets viven en la pestaña Giros */
const gi=GO.giros,garCard=()=>`<div class="bx" style="--a:#f87171;--b:#14532d" data-box="gar"><div class="t d">Garantizado</div><div class="ic">🎄</div><div class="fan">${altos().slice(0,3).map((p,i)=>card(p,11).replace('style="','style="--r:'+(i-1)*7+'deg;')).join("")}</div><div class="rem">Tickets: 1</div><div class="pr2">86 o más</div><button class="go d">VER CAJA</button></div>`;
GO.giros=()=>gi().replace('<div class="row">','<div class="row">'+(S.br70>0?brCard():"")+(agotado()?garCard():""));
/* escudos en el marcador de todos los partidos */
const b2=window.U11CFG;window.U11CFG=(c,ev)=>{b2(c,ev);c.crest=[escudo(30),rivalCrest(c.n1,30)]};
/* monedas y oro como imagen */
const RX=/(\d)\s*(?:de )?([Uu][Cc][Oo][Ii][Nn][Ss](?: rojas)?|[Oo]ro)(?![\wáéíóú])/g;
const swap=r=>{const w=document.createTreeWalker(r,4),l=[];while(w.nextNode())if(w.currentNode.nodeValue.search(RX)>=0&&!w.currentNode.parentNode.closest("script,style,textarea"))l.push(w.currentNode);
 l.forEach(t=>{const s=document.createElement("span");s.textContent=t.nodeValue;s.innerHTML=s.innerHTML.replace(RX,(m,n,c)=>`${n} <img class="nvic" src="${/coins/i.test(c)?"img/ucoin.png":"assets/navidad/ic-oro.png"}" alt="${c}">`);t.replaceWith(...s.childNodes)})};
new MutationObserver(()=>swap(document.body)).observe(document.body,{childList:true,subtree:true,characterData:true});
/* juego de regalos: atrapar y esquivar */
window.atrapar=(win,lose=()=>{},meta=25)=>{const o=document.createElement("div");o.className="cg-game";o.innerHTML='<p><b class="d">Lluvia de regalos</b><br>Atrapá '+meta+' regalos en 35 s. Cada carbón te saca una de 3 vidas. Mové el mouse o el dedo.</p><canvas width="600" height="700" style="touch-action:none;max-height:65vh"></canvas><button class="nv-b2 d">SALIR</button>';document.body.appendChild(o);
 const c=o.querySelector("canvas"),g=c.getContext("2d");let x=300,n=0,v=3,t=0,prox=0,last=performance.now(),it=[],run=1;
 c.onpointermove=c.onpointerdown=e=>{const r=c.getBoundingClientRect();x=(e.clientX-r.left)*600/r.width};
 const fin=ok=>{run=0;o.remove();ok?win():lose()};o.querySelector("button").onclick=()=>{run=0;o.remove();lose()};
 const f=now=>{if(!run||!o.isConnected)return;const dt=Math.min(.04,(now-last)/1000);last=now;t+=dt;prox-=dt;
  if(prox<=0){prox=Math.max(.3,.65-t*.01);it.push({x:40+Math.random()*520,y:-30,v:260+t*8+Math.random()*120,mal:Math.random()<.32,f:Math.random()*6})}
  g.fillStyle="#08184a";g.fillRect(0,0,600,700);g.font="44px sans-serif";g.textAlign="center";
  it=it.filter(i=>{i.y+=i.v*dt;i.x+=Math.sin(t*3+i.f)*70*dt;g.fillText(i.mal?"🪨":"🎁",i.x,i.y);if(i.y>620&&i.y<660&&Math.abs(i.x-x)<55){i.mal?v--:n++;return false}return i.y<720});
  g.fillText("🧺",x,665);g.fillStyle="#fff";g.font="bold 26px sans-serif";g.fillText(`Regalos ${n}/${meta}   Vidas ${v}   ${Math.ceil(35-t)} s`,300,34);
  if(n>=meta)return fin(1);if(v<1||t>=35)return fin(0);requestAnimationFrame(f)};requestAnimationFrame(f)};
document.head.insertAdjacentHTML("beforeend",`<style>.br-up{position:absolute;right:2px;top:2px;z-index:5;padding:1px 5px;border-radius:6px;background:#ffd21f;color:#111;font:900 11px sans-serif}
body.br70 .atk.pre{background:radial-gradient(circle at 50% 30%,#8a6a00,#04240f 70%)}body.br70 .pre h1{color:#ffd21f;text-shadow:0 0 24px #ffb300;font-size:46px}</style>`);
})();
