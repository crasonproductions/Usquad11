/* Tocar tu arquero: sale a buscar la pelota; tocarlo de nuevo: vuelve a su posición */
(function(){
function patch(){
 let out=false;const u0=upd,d0=draw,gk=()=>P.find(p=>p.t==0&&p.r==0);
 upd=dt=>{
  const k=gk(),x=k&&k.x,y=k&&k.y;u0(dt);
  if(!out||!k)return;
  if(B.o===k){out=false;return}
  if(!S.run||S.sp||S.pause>0||dt<=0)return;
  const dx=B.x-x,dy=B.y-y,d=Math.hypot(dx,dy)||1,v=Math.min(d,190*(k.sp>0&&k.sp<2?k.sp:1)*dt);
  k.x=x+dx/d*v;k.y=y+dy/d*v;k.vx=dx/d*190;k.vy=dy/d*190;k.dx=dx/d;k.dy=dy/d;
  if(d<R*2.2&&!(k.cd>0)&&!(B.z>45)){B.o=k;B.vx=B.vy=B.vz=0;B.z=0;out=false}
 };
 draw=()=>{d0();const k=gk();if(!out||!k||S.sp)return;g.save();g.setTransform(1,0,0,1,0,0);g.translate(cv.width/2,cv.height/2);g.scale(sc*Z,sc*Z);g.translate(-camX,-camY);g.strokeStyle='#ffd400';g.lineWidth=5;g.beginPath();g.arc(H-k.y,k.x,R*2,0,7);g.stroke();g.restore()};
 addEventListener('pointerdown',e=>{
  const k=gk();if(e.target!==cv||!k||!S.run||S.sp)return;
  const r=cv.getBoundingClientRect(),f=cv.width/r.width,sx=(cv.width/2+(H-k.y-camX)*sc*Z)/f+r.left,sy=(cv.height/2+(k.x-camY)*sc*Z)/f+r.top;
  if(Math.hypot(e.clientX-sx,e.clientY-sy)>Math.max(34,R*2.5*sc*Z/f))return;
  e.preventDefault();e.stopImmediatePropagation();out=!out;
 },true);
 window.u11Gk=()=>out;
}
const pc=window.platCss;
window.platCss=()=>pc()+`<script>addEventListener("DOMContentLoaded",${patch.toString()})<\/script>`;
})();
