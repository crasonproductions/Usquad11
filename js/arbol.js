/* NAVIDAD INVERNAL · Parte 7: Árbol Navideño.
   S.nav.tree = {torre: pisos superados}. Más pisos o torres: agregar datos en TOWERS. */
(function(){
"use strict";
const D="assets/navidad/arbol/";
/* [tipo, nombre, desafío, premio] */
const TOWERS=[{n:"Torre 1",bonus:{gold:1000,stars:30},floors:[
 ["street","Fútbol callejero 5 vs. 5","Elegí cinco y ganá en la cancha del barrio.",{reds:5000,stars:5}],
 ["skill","Juego de habilidad","Superá regates, pases, definición y precisión.",{gold:200,stars:5}],
 ["attack","Ataque enfrentado","Marcá más goles que la IA antes del final.",{pp:300,stars:10}],
 ["quiz","Quiz de fútbol","10 preguntas, 15 segundos cada una. Acertá 7.",{gold:400,stars:10}],
 ["final","Partido final","Vencé a Brasil 1970 con tu once.",{reds:15000,stars:20,br:1}]]}];
/* pregunta|correcta|otras tres */
const Q=[[
"¿Cuántos jugadores tiene un equipo en cancha?|11|10|9|12",
"¿Qué selección ganó el Mundial 2022?|Argentina|Francia|Brasil|Croacia",
"¿En qué club se juega de local en el Camp Nou?|Barcelona|Real Madrid|Valencia|Sevilla",
"¿Qué selección tiene más Mundiales?|Brasil|Alemania|Italia|Argentina",
"¿De qué país es Cristiano Ronaldo?|Portugal|España|Brasil|Italia",
"¿Qué color de tarjeta expulsa?|Roja|Amarilla|Azul|Verde"],[
"¿Dónde se jugó el Mundial 2010?|Sudáfrica|Alemania|Brasil|Rusia",
"¿Qué club ganó más Champions League?|Real Madrid|Milan|Liverpool|Bayern",
"¿Quién hizo el gol de la final del Mundial 2010?|Iniesta|Villa|Xavi|Torres",
"¿Qué selección ganó la Eurocopa 2004?|Grecia|Portugal|Francia|Italia",
"¿En qué club argentino se retiró Juan Román Riquelme?|Argentinos Juniors|Boca|Banfield|River"],[
"¿Dónde se jugó el primer Mundial, en 1930?|Uruguay|Italia|Brasil|Francia",
"¿Quién es el máximo goleador en un solo Mundial?|Just Fontaine|Pelé|Gerd Müller|Eusébio",
"¿Qué club ganó la primera Copa Libertadores?|Peñarol|Santos|Independiente|Nacional",
"¿Qué arquero ganó el Balón de Oro?|Lev Yashin|Buffon|Neuer|Zoff",
"¿Qué selección ganó la Copa América 2015?|Chile|Argentina|Uruguay|Perú"]];
const F5=[["POR",50,85],["DFC",24,62],["DFC",76,62],["MC",50,42],["DC",50,17]];
let slot=null,tw=0,sel=null,dlg=null,pick=[],qz=null,tm=0;
const done=()=>(NAVIDAD.state().tree||{})[tw]||0;
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const rt=r=>NAVIDAD.rwT(r)+(r.pack?" + sobre":"")+(r.br?" + 1 giro Brasil 1970":"");
function give(r){NAVIDAD.give(r);if(r.pack)NVX.free(r.pack)}
function win(i){
  if(i!==done())return toast("Piso repetido: el premio ya lo cobraste");
  const n=NAVIDAD.state(),t=TOWERS[tw];(n.tree=n.tree||{})[tw]=i+1;n.prog=Math.min(100,n.prog+2);
  give(t.floors[i][3]);let m="¡Piso "+(i+1)+" superado! "+rt(t.floors[i][3]);
  if(i+1===t.floors.length){give(t.bonus);m+=". Premio de la torre: "+rt(t.bonus)}
  sel=null;save();hud();toast(m);
  if(t.floors[i][3].br)dlg={br:rt(t.floors[i][3])+(i+1===t.floors.length?". Premio de la torre: "+rt(t.bonus):"")};
  NAVIDAD.paint();
}
function view(){
  const t=TOWERS[tw],d=done(),s=sel??Math.min(d,t.floors.length-1),f=t.floors[s];
  const floors=t.floors.map((f,i)=>{const st=i<d?"ok":i>d?"lock":"now";return`<button class="ar-f ${st}${i===s?" sel":""}" data-ar="sel:${i}" aria-label="Piso ${i+1}: ${f[1]}"><img class="ar-p" src="${D}p${i%5+1}.png" alt=""><span><img src="${D}i${i%5+1}.png" alt=""><b>${f[1]}</b></span><em><img src="${D}${st==="now"?"gift":st}.png" alt="">${st==="ok"?"Completado":st==="now"?"Disponible":"Bloqueado"}</em></button>`}).reverse().join("");
  return`<div class="ar"><div class="ar-tw">${floors}</div><aside><h1>Árbol Navideño</h1><p>${t.n}: ${d} de ${t.floors.length} pisos</p><h2>Piso ${s+1}: ${f[1]}</h2><p>${f[2]}</p><p>Premio del piso: ${rt(f[3])}</p><p><img src="${D}cup.png" alt="" width="40"> Premio por completar la torre: ${rt(t.bonus)}</p>${s<=d?`<button class="ar-go" data-ar="play:${s}" aria-label="Jugar"><img src="${D}jugar.png" alt=""></button>`:`<p>Superá el piso ${s} para abrirlo.</p>`}</aside>${dialog()}</div>`;
}
function dialog(){
  if(dlg==="five"){
    const all=owned().slice().sort((a,b)=>grlOf(b)-grlOf(a)).filter((p,i,a)=>a.findIndex(q=>q.name===p.name)===i);
    const slots=F5.map(([pos,x,y],k)=>{const p=P[pick[k]];return`<button class="sl${slot===k?" sel":""}" style="left:${x}%;top:${y}%" data-ar="slot:${k}">${p?card(p,0,"",pos).replace("--s:0px","--s:min(1.5vh,1.8vw)").replace(" data-p="," data-x="):`<span class="gt-empty">${pos}</span>`}</button>`}).join("");
    const side=slot==null?`<h3 class="d">Tu equipo de 5</h3><p>Tocá un puesto de la cancha para cambiar al jugador.</p><div class="gt-row"><button class="gt-b" data-ar="x">Volver</button><button class="gt-b ok" data-ar="street" ${pick.filter(Boolean).length<5?"disabled":""}>Empezar partido</button></div>`
     :`<h3 class="d">Elegí para ${F5[slot][0]}</h3><button class="gt-b" data-ar="slot:">Volver al equipo</button><div class="gt-xi">${all.filter(p=>!pick.some(id=>id&&P[id].name===p.name)).sort((a,b)=>can(b,F5[slot][0])-can(a,F5[slot][0])).map(p=>`<button data-ar="pk:${p.id}">${card(p,9).replace(" data-p="," data-x=")}</button>`).join("")}</div>`;
    return`<div class="gt-ov gt-full ar-five"><div class="gt-pitch">${slots}</div><div class="gt-side">${side}</div></div>`}
  if(dlg==="quiz"){const q=qz.l[qz.i];return`<div class="ar-ov"><div><p>Pregunta ${qz.i+1}/10, ${q.d}. Aciertos: ${qz.ok}. Quedan <b id="ar-t">${qz.t}</b> s</p><h2>${q.q}</h2><div class="ar-l">${q.o.map(o=>`<button data-ar="ans:${o}">${o}</button>`).join("")}</div><button data-ar="x">Abandonar</button></div></div>`}
  if(dlg&&dlg.br)return`<div class="ar-ov"><div><h2>¡Le ganaste a Brasil 1970!</h2><p>${dlg.br}</p><p>El giro trae un jugador de ese Brasil.</p><div class="ar-l"><button data-ar="brgo">Usar mi giro de Brasil</button><button data-ar="x">Después</button></div></div></div>`;
  return"";
}
function quiz(){
  qz={i:0,ok:0,t:15,l:[4,3,3].flatMap((n,k)=>mix(Q[k]).slice(0,n).map(s=>{const[q,...o]=s.split("|");return{q,a:o[0],o:mix(o),d:["fácil","media","difícil"][k]}}))};
  dlg="quiz";clearInterval(tm);
  tm=setInterval(()=>{if(cur!=="navidad"||!document.getElementById("ar-t")){clearInterval(tm);dlg=null;return}if(--qz.t<=0)answer("");else document.getElementById("ar-t").textContent=qz.t},1000);
}
function answer(a){
  if(a===qz.l[qz.i].a)qz.ok++;
  qz.t=15;
  if(++qz.i<10)return NAVIDAD.paint();
  clearInterval(tm);dlg=null;
  if(qz.ok>=7)win(3);else{toast(`Acertaste ${qz.ok}/10. Necesitás 7`);NAVIDAD.paint()}
}
function skills(k){
  const L=[["drib","Regates","Esquivá los conos"],["pass","Pases","Encontrá a tu compañero"],["fin","Definición","Vencé al arquero"],["free","Precisión","Superá la barrera"]][k];
  CAM.skill({t:L[0],name:L[1],goal:L[2],z:1},()=>k<3?skills(k+1):win(1));
}
/* cancha propia: mantené apretado para correr, tocá un compañero para pasar, tocá el arco para patear */
function field(street,team){
  const o=document.createElement("div");o.className="ar-ov";
  o.innerHTML='<div><p>Mantené apretado para correr. Tocá un compañero para pasar o el arco para patear.</p><canvas width="800" height="600"></canvas><button>Salir</button></div>';
  document.body.appendChild(o);
  const cv=o.querySelector("canvas"),g=cv.getContext("2d");
  let me=0,ai=0,left=street?90:75,n=0,U,R,c,ball,aim=null,last=performance.now(),auto=14,msg="",wait=0;
  o.querySelector("button").onclick=()=>o.remove();
  function setup(){
    const [mates,defs,label]=street?[4,4,"5 vs. 5"]:[[0,1,"Uno contra uno"],[0,3,"Contra los defensores"],[2,2,"Con compañeros"],[0,0,"Definición"]][n++%4];
    U=[...Array(mates+1)].map((_,i)=>({x:[300,100,500,180,420][i],y:[690,500,500,620,620][i],grl:team[i%team.length]?.g||70,name:team[i%team.length]?.n||"Pibe"}));
    R=[...Array(defs)].map((_,i)=>({x:[300,150,450,300][i],y:[360,280,280,180][i]+Math.random()*60}));
    c=U[0];ball=null;aim=null;msg=label;
  }
  function end(text,goal){if(goal)me++;else if(street&&Math.random()<.35){ai++;text+=". Gol rival en la contra"}msg=text;wait=1.3;ball=null}
  /* cámara en perspectiva: mundo 600x800 -> pantalla 800x600 */
  const sc=y=>.42+.58*y/800,pr=(x,y)=>{const t=y/800;return[400+(x-300)*sc(y)*1.3,130+440*t*(.6+.4*t)]};
  const at=e=>{const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)*800/r.width,py=(e.clientY-r.top)*600/r.height,
    y=(-.6+Math.sqrt(.36+1.6*Math.max(0,py-130)/440))/.8*800;return{x:300+(px-400)/(sc(y)*1.3),y}};
  cv.onpointerdown=e=>{if(wait>0||ball)return;const p=at(e),m=U.find(u=>u!==c&&Math.hypot(u.x-p.x,u.y-p.y)<45);
    if(m)ball={x:c.x,y:c.y,to:m};
    else if(p.y<100)ball={x:c.x,y:c.y,to:{x:p.x+(Math.random()-.5)*(105-c.grl)*3*(c.y/400),y:40},shot:1};
    else aim=p};
  cv.onpointermove=e=>{if(aim)aim=at(e)};
  cv.onpointerup=cv.onpointercancel=()=>aim=null;
  const step=(u,p,v)=>{const d=Math.hypot(p.x-u.x,p.y-u.y);if(d>2){const k=Math.min(1,v/d);u.x+=(p.x-u.x)*k;u.y+=(p.y-u.y)*k}};
  const dot=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  function draw(now,gk){
    const L=(a,b,w=3,col="#ffffffcc")=>DIB.line(g,pr(...a),pr(...b),w,col);
    const quad=(y0,y1,col)=>{g.fillStyle=col;g.beginPath();[[0,y0],[600,y0],[600,y1],[0,y1]].forEach(p=>g.lineTo(...pr(...p)));g.fill()};
    const sky=g.createLinearGradient(0,0,0,150);sky.addColorStop(0,"#030720");sky.addColorStop(1,"#2745a8");g.fillStyle=sky;g.fillRect(0,0,800,600);
    for(let i=0;i<9;i++){const x=i*95-10,h=60+(i*37)%40;g.fillStyle=street?"#1e1b4b":"#182452";g.fillRect(x,135-h,88,h);
      for(let k=0;k<12;k++){g.fillStyle=(k+i)%3?"#fde68a":"#334155";g.fillRect(x+10+(k%4)*19,145-h+(k/4|0)*17,9,9)}
      DIB.oval(g,x+44,135-h,48,7,"#f1f5f9")}
    g.fillStyle=street?"#475569":"#166534";g.fillRect(0,130,800,470);
    for(let i=0;i<10;i++)quad(i*80,i*80+80,street?(i%2?"#64748b":"#56657c"):(i%2?"#1f8a43":"#24994c"));
    [[10,40,590,40],[10,790,590,790],[10,40,10,790],[590,40,590,790],[130,40,130,230],[470,40,470,230],[130,230,470,230],[10,520,590,520]].forEach(([a,b,c,d])=>L([a,b],[c,d]));
    for(let i=0;i<30;i++){const[x,y]=pr(i%2?-12:612,(i>>1)*55+20);DIB.line(g,[x,y],[x,y-22*sc(y)],4,"#7c2d12");DIB.oval(g,x,y-24*sc(y),5,5,(i+(now/350|0))%3?"#fde047":"#ef4444")}
    const[ax,ay]=pr(190,40),[bx]=pr(410,40),top=ay-70;
    for(let x=ax;x<=bx;x+=12)DIB.line(g,[x,top],[x,ay],.7,"#fff8");for(let y=top;y<ay;y+=12)DIB.line(g,[ax,y],[bx,y],.7,"#fff8");
    [[ax,ay,ax,top],[ax,top,bx,top],[bx,top,bx,ay]].forEach(([a,b,c,d])=>DIB.line(g,[a,b],[c,d],6,"#fff"));
    const man=(u,o)=>{const[x,y]=pr(u.x,u.y);DIB.man(g,x,y,105*sc(u.y),o)};
    man({x:gk,y:55},{c:"#f59e0b",gk:1,arms:1,n:1});
    [...U,...R].sort((a,b)=>a.y-b.y).forEach(u=>{const mine=U.includes(u),[x,y]=pr(u.x,u.y),k=sc(u.y);
      if(mine){g.strokeStyle=u===c?"#fde047":"#7dd3fc";g.lineWidth=u===c?4:2;g.beginPath();g.ellipse(x,y,30*k,10*k,0,0,7);g.stroke()}
      man(u,{c:mine?"#2563eb":"#dc2626",back:mine,run:(u!==c||aim)&&wait<=0?now/90+u.x/40:null,n:mine?U.indexOf(u)+7:U.length+R.indexOf(u)});
      if(mine){g.font="bold 14px Barlow,sans-serif";g.textAlign="center";g.fillStyle="#fff";g.fillText(u.name,x,y+18)}});
    const b=ball||{x:c.x+20,y:c.y-8},[x,y]=pr(b.x,b.y);DIB.ball(g,x,y-9*sc(b.y),11*sc(b.y),now/90);
    DIB.snow(g,now);
    g.fillStyle="#060c2ae6";g.fillRect(230,8,340,42);g.textAlign="center";g.font="italic bold 26px Barlow,sans-serif";g.fillStyle="#fff";g.fillText(`Vos ${me} - ${ai} IA    ${Math.max(0,Math.ceil(left))} s`,400,38);
    g.fillStyle="#fde047";g.fillText(msg,400,80);
  }
  function frame(now){
    if(!o.isConnected)return;
    const dt=Math.min(.05,(now-last)/1000);last=now;left-=dt;
    const gk=300+Math.sin(now/420)*100;
    if(!street&&(auto-=dt)<=0){auto=12+Math.random()*8;ai++}
    if(wait>0){if((wait-=dt)<=0)setup()}
    else{
      if(aim&&!ball)step(c,aim,(130+(c.grl-60)*2)*dt);
      R.forEach((r,i)=>{step(r,ball||c,(75+i*8)*dt);if(!ball&&Math.hypot(r.x-c.x,r.y-c.y)<28)end("Te la robaron")});
      U.forEach(u=>{if(u!==c)u.y=Math.max(180,u.y-40*dt)});
      if(ball){step(ball,ball.to,(ball.shot?800:520)*dt);
        if(R.some(r=>Math.hypot(r.x-ball.x,r.y-ball.y)<22))end(ball.shot?"Tapado":"Pase cortado");
        else if(Math.hypot(ball.to.x-ball.x,ball.to.y-ball.y)<4){
          if(!ball.shot){c=ball.to;ball=null}
          else if(ball.x<190||ball.x>410)end("Afuera");
          else if(Math.abs(ball.x-gk)<42)end("Atajó el arquero");
          else end("¡Gol de "+c.name+"!",1)}}
    }
    draw(now,gk);
    if(left<=0){o.remove();if(me>ai)win(street?0:2);else toast(`Terminó ${me}-${ai}. Tenés que ganar`);return}
    requestAnimationFrame(frame);
  }
  setup();requestAnimationFrame(frame);
}
const card5=id=>({g:grlOf(P[id]),n:P[id].sn||P[id].name});
function play(i){
  const type=TOWERS[tw].floors[i][0];
  if(type==="street"){dlg="five";slot=null;pick=best5()}
  else if(type==="quiz")quiz();
  else if(type==="skill")return skills(0);
  else if(type==="attack"){if(team().slots.filter(Boolean).length<11)return toast("Completá tu once en Mi equipo");return U11.startVs({done:1,arbol:{tw,i},rv:"Rival FC",dd:1,gap:0,half:1,secs:45,drill:"atk",riv:.35,back:"navidad"})}
  else{if(team().slots.filter(Boolean).length<11)return toast("Completá tu once en Mi equipo");
    return U11.startVs({done:1,arbol:{tw,i},br70:1,rv:"Brasil 1970",dd:2,lo:89,hi:101,gap:2,half:1,back:"navidad"})}
  NAVIDAD.paint();
}
addEventListener("message",e=>{const d=e.data,ev=d&&d.u11&&d.k==="end"&&U11.getEvc();
  if(!ev||!ev.arbol||ev.over)return;ev.over=1;tw=ev.arbol.tw;
  if(U11W(d)>0)win(ev.arbol.i);else toast("Tenés que ganar la final. Podés reintentar")});
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-ar]");if(!t||cur!=="navidad")return;
  const[k,...r]=t.dataset.ar.split(":"),v=r.join(":");
  if(k==="sel")sel=+v;
  else if(k==="play")return play(+v);
  else if(k==="ans")return answer(v);
  else if(k==="x"){dlg=null;clearInterval(tm)}
  else if(k==="brgo"){dlg=null;return go("caja","br70")}
  else if(k==="slot")slot=v===""?null:+v;
  else if(k==="pk"){pick[slot]=v;slot=null}
  else if(k==="street"){dlg=null;NAVIDAD.paint();return U11.startVs({done:1,arbol:{tw,i:0},five:1,rv:"Barrio FC",dd:1,lo:70,hi:90,gap:0,half:1,team:{form:team().form,slots:pick.slice(),subs:[]},back:"navidad"})}
  NAVIDAD.paint();
});
window.ARBOL={view};
})();
