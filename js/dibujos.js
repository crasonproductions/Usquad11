/* Dibujos de los juegos de habilidad (coordenadas 600x420) */
window.DIB=(function(){
"use strict";
const path=(g,p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
const oval=(g,x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
const line=(g,a,b,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()};
/* estadio nevado de noche; top = donde empieza el césped */
function scene(g,s,top,scroll=0){
  const sky=g.createLinearGradient(0,0,0,top||1);sky.addColorStop(0,"#030720");sky.addColorStop(1,"#2745a8");g.fillStyle=sky;g.fillRect(0,0,600,top);
  if(top){for(let r=0;r<5;r++){const y=top-72+r*13;g.fillStyle=r%2?"#111a3d":"#182452";g.fillRect(0,y,600,13);
      for(let i=0;i<60;i++)oval(g,i*10+(r%2)*5,y+6+Math.sin(s/180+i*7+r)*1.2,3,3.6,["#f87171","#fde68a","#93c5fd","#e2e8f0","#34d399"][(i*7+r*3)%5])}
    g.fillStyle="#b91c1c";g.fillRect(0,top-10,600,10);line(g,[0,top-11],[600,top-11],3,"#fff");
    for(let i=0;i<40;i++)oval(g,i*16,top-80+Math.sin(i)*3,2.5,2.5,(i+(s/400|0))%2?"#fde047":"#ef4444")}
  const gr=g.createLinearGradient(0,top,0,420);gr.addColorStop(0,"#14532d");gr.addColorStop(1,"#22a04a");g.fillStyle=gr;g.fillRect(0,top,600,420-top);
  for(let i=-2;i<12;i++){const y=k=>top+(420-top)*Math.pow(Math.max(0,k)/10,1.4),o=(scroll/70)%2;if(i%2===0)path(g,[[0,y(i+o)],[600,y(i+o)],[600,y(i+1+o)],[0,y(i+1+o)]],"#ffffff14")}
  for(const x of[30,570]){line(g,[x,top],[x,18],4,"#64748b");oval(g,x,18,15,8,"#fff");const l=g.createRadialGradient(x,18,0,x,18,220);l.addColorStop(0,"#fff8");l.addColorStop(1,"#fff0");g.fillStyle=l;g.fillRect(0,0,600,250)}
}
const snow=(g,s)=>{for(let i=0;i<70;i++)oval(g,(i*83+Math.sin(s/900+i)*14)%600,(i*59+s*(.02+(i%3)*.012))%420,1.4,1.4,"#ffffffb0")};
function goal(g){
  g.fillStyle="#0006";g.fillRect(90,40,420,140);
  for(let x=90;x<=510;x+=14)line(g,[x,40],[x,180],.6,"#ffffff66");
  for(let y=40;y<=180;y+=14)line(g,[90,y],[510,y],.6,"#ffffff66");
  [[[90,182],[90,40]],[[90,40],[510,40]],[[510,40],[510,182]]].forEach(([a,b])=>line(g,a,b,7,"#f8fafc"));
  line(g,[0,181],[600,181],3,"#ffffffcc");g.strokeStyle="#ffffffcc";g.lineWidth=3;g.strokeRect(40,181,520,120);oval(g,300,388,16,5,"#fff9");
}
/* futbolista: (x,y)=pies, h=altura; o={c camiseta, arms abiertos, run fase, back de espaldas, n número} */
function man(g,x,y,h,o={}){
  g.save();g.translate(x,y);g.scale(h/100,h/100);oval(g,0,0,26,6,"#0005");
  const r=o.run!=null?Math.sin(o.run)*11:0,c=o.c||"#dc2626",skin="#e8b088";
  [[-1,r],[1,-r]].forEach(([d,m])=>{line(g,[d*8,-42],[d*12+m*.4,-22],11,"#f1f5f9");line(g,[d*12+m*.4,-22],[d*12+m,-5],9,c);oval(g,d*13+m,-3,8,5,"#111827")});
  path(g,[[-16,-52],[16,-52],[18,-37],[3,-37],[0,-44],[-3,-37],[-18,-37]],"#0f172a");
  const hand=o.arms?[[-42,-86],[42,-86]]:[[-25,-46+r],[25,-46-r]];
  hand.forEach(([hx,hy],i)=>{const d=i?1:-1;line(g,[d*15,-74],[hx,hy],9,skin);line(g,[d*15,-74],[d*15+(hx-d*15)*.45,-74+(hy+74)*.45],12,c);oval(g,hx,hy,o.gk?7:4.5,o.gk?8:4.5,o.gk?"#f8fafc":skin)});
  path(g,[[-18,-79],[-8,-83],[8,-83],[18,-79],[14,-50],[-14,-50]],c);path(g,[[4,-83],[18,-79],[14,-50],[4,-50]],"#0003");path(g,[[-17,-78],[-9,-81],[-8,-52],[-13,-52]],"#fff3");line(g,[-8,-82],[0,-78],2.5,"#fff");line(g,[0,-78],[8,-82],2.5,"#fff");g.strokeStyle="#0008";g.lineWidth=1.5;g.stroke();
  g.fillStyle="#fff";g.font="bold 15px Barlow,sans-serif";g.textAlign="center";g.fillText(o.n||9,0,-61);
  oval(g,0,-93,11,12,skin);oval(g,0,o.back?-94:-101,11.5,o.back?11:6,"#3b2414");
  if(!o.back){oval(g,-4,-93,1.6,1.8,"#111");oval(g,4,-93,1.6,1.8,"#111")}
  g.restore();
}
function ball(g,x,y,r,rot=0){
  oval(g,x,y+r,r,r*.3,"#0005");const gr=g.createRadialGradient(x-r*.4,y-r*.4,1,x,y,r);gr.addColorStop(0,"#fff");gr.addColorStop(1,"#b6bfd0");oval(g,x,y,r,r,gr);
  const pent=(cx,cy,s)=>path(g,[0,1,2,3,4].map(i=>[cx+Math.cos(rot+i*1.257)*s,cy+Math.sin(rot+i*1.257)*s]),"#111827");
  pent(x,y,r*.38);g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();for(let i=0;i<5;i++)pent(x+Math.cos(rot+.63+i*1.257)*r,y+Math.sin(rot+.63+i*1.257)*r,r*.3);g.restore();
}
function cone(g,x,y){
  oval(g,x,y+14,19,6,"#0006");path(g,[[x-18,y+13],[x+18,y+13],[x+13,y+8],[x-13,y+8]],"#d97706");
  path(g,[[x-11,y+10],[x-3,y-20],[x+3,y-20],[x+11,y+10]],"#f59e0b");
  path(g,[[x-9,y+2],[x-7,y-6],[x+7,y-6],[x+9,y+2]],"#fff");path(g,[[x-5,y-12],[x-3.5,y-18],[x+3.5,y-18],[x+5,y-12]],"#fff");
}
function hud(g,title,info){
  g.fillStyle="#060c2ae6";g.fillRect(10,8,580,26);g.fillStyle="#f5c542";g.fillRect(10,8,5,26);
  g.font="italic bold 15px Barlow,sans-serif";g.textAlign="left";g.fillStyle="#fff";g.fillText(title,24,26);g.textAlign="right";g.fillStyle="#fde68a";g.fillText(info,580,26);g.textAlign="left";
}
return{scene,snow,goal,man,ball,cone,hud,line,oval};
})();
