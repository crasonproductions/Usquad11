/* Embedded into both match engines by scripts/sync-match-engine.mjs. */
(()=>{
const PREFIX='u11-match';
let selected=null,manualLock=false,manualAt=0,switchCooldown=0,autoTimer=0,lastOwner=null;
let bindingCapture='',bindings={short:'e',long:'f',switch:'q',near:'r',defend:' '};
let leftPress=null,rightPress=null,pendingPass=null,pendingShot=null;
const chordKeys=new Map(),DOUBLE_CLICK_MS=300,HOLD_PASS_MS=280;
const actions=[
 ['short','Pase corto'],['long','Pase largo'],['switch','Cambiar jugador'],['near','Compañero cercano'],['defend','Entrada defensiva']
];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function spCamera(q,h){
 const distance=q&&q.k?Math.abs((q.t?H:0)-q.k.y):0;
 const zoom=q&&q.ty==='fk'?clamp(1.12-distance/3500,.72,1.08):1;
 const gh=h*.5*zoom;
 return{gw:h*1.05*zoom,gh,gt:h*.1+(h*.5-gh)/2,distance};
}
window.u11SpCamera=spCamera;
const keyName=k=>k===' '?'Espacio':k.length===1?k.toUpperCase():k;
const validPlayer=p=>p&&p.t===0&&Number.isInteger(p.r)&&p.r>=0;
const roster=()=>P.filter(validPlayer);
const findClosest=(arr,point)=>arr.slice().sort((a,b)=>d2(a,point)-d2(b,point));
const playerAtBall=()=>validPlayer(B.o)?B.o:null;

function chooseManual(mode){
 if(switchCooldown>0)return;
 const arr=findClosest(roster().filter(p=>p.r),B);
 if(!arr.length)return;
 let next=arr[0];
 if(mode==='cycle'&&next===selected&&arr.length>1)next=arr[1];
 selected=next;manualLock=true;manualAt=performance.now();autoTimer=0;
 S.ov=null;S.ovT=0;switchCooldown=.28;
}
function selectStable(holder,mine,dt){
 switchCooldown=Math.max(0,switchCooldown-dt);
 const candidates=mine.filter(validPlayer);
 if(!selected||!validPlayer(selected)||!candidates.includes(selected))selected=candidates[0]||null;
 if(holder){
  if(!lastOwner||lastOwner!==holder){
   selected=holder;manualLock=false;autoTimer=0;
  }
  lastOwner=holder;
 }else{
  lastOwner=null;
  if(S.ov&&validPlayer(S.ov)&&S.ovT>0&&performance.now()-manualAt>950){
   selected=S.ov;manualLock=false;autoTimer=0;
  }
  if(!manualLock&&selected&&candidates.length>1){
   const current=d2(selected,B),near=candidates[0],nearest=d2(near,B);
   if(current>500*500&&nearest+220*220<current)autoTimer+=dt;
   else autoTimer=0;
   if(autoTimer>1.15&&switchCooldown<=0){selected=near;autoTimer=0;switchCooldown=.65}
  }
 }
 return selected;
}
window.u11Switch=chooseManual;
window.u11Select=selectStable;

function clearInputs(){
 K.jx=K.jy=0;K.spr=0;K.sh=0;K.fire=-1;K.pass=0;K.dbl=0;K.sw=0;K.near=0;
 if(pendingPass)clearTimeout(pendingPass.timer);
 if(pendingShot)clearTimeout(pendingShot.timer);
 pendingPass=pendingShot=leftPress=rightPress=null;chordKeys.clear();
 for(const k of Object.keys(kk))kk[k]=0;
 if(kn)kn.style.transform='none';
}
function setBinding(action,key){
 const other=Object.keys(bindings).find(k=>k!==action&&bindings[k]===key);
 if(other)bindings[other]=bindings[action];
 bindings[action]=key;bindingCapture='';
 refreshBindings();
}
function refreshBindings(){
 document.querySelectorAll('[data-bind]').forEach(b=>b.textContent=keyName(bindings[b.dataset.bind]));
 const hint=$('u11-bind-hint');
 if(hint)hint.textContent=bindingCapture?'Presiona una tecla nueva para '+actions.find(a=>a[0]===bindingCapture)[1]+'.':'WASD mover · Shift correr · '+keyName(bindings.short)+' pase · '+keyName(bindings.long)+' pase largo · clic: pase · clic derecho: tiro';
}
function addControlsHelp(){
 const go=$('go');
 if(!go||$('u11-controls'))return;
 const panel=document.createElement('section');panel.id='u11-controls';
 panel.innerHTML='<b>CONTROLES DE PC</b><div class="u11-bindings"></div><small id="u11-bind-hint"></small><small class="u11-help-note">Clic izquierdo: pase · mantenlo para alargarlo · doble clic para picarla. Clic derecho: tiro · doble clic para picarla. Mantén Z + clic derecho para trivela izquierda; X + clic derecho para derecha. En faltas y penales, mueve el mouse para apuntar y mantén el tiro para cargar.</small>';
 const style=document.createElement('style');style.textContent=
  '#u11-controls{width:min(420px,92vw);margin:7px 0;padding:10px 12px;border:1px solid #ffffff30;border-radius:12px;background:#0007;text-align:left;font-size:12px}'+
  '#u11-controls>b{display:block;color:#ffd23f;margin-bottom:6px}#u11-controls .u11-bindings{display:flex;flex-wrap:wrap;gap:4px}'+
  '#u11-controls button{border:1px solid #ffffff30;border-radius:8px;background:#ffffff18;color:#fff;padding:5px 8px;font-size:11px}'+
  '#u11-controls small{display:block;color:#ddd;margin-top:6px;line-height:1.35}'+
  '#u11-select-card{position:absolute;z-index:5;left:10px;top:108px;display:flex;align-items:center;gap:8px;padding:6px 9px;border-radius:10px;background:#06130ce8;border:1px solid #ffd23f88;color:white;font:700 12px system-ui;pointer-events:none;max-width:min(240px,55vw)}'+
  '#u11-select-card img{width:34px;height:46px;object-fit:cover;border-radius:5px}#u11-select-card .u11-stamina{height:4px;background:#ffffff30;border-radius:4px;overflow:hidden;margin-top:4px}'+
  '#u11-select-card .u11-stamina i{display:block;height:100%;background:#4bd37b}'+
  '#u11-hint{position:absolute;z-index:4;bottom:8px;left:50%;transform:translateX(-50%);padding:5px 9px;border-radius:10px;background:#0009;color:#fff;font:600 11px system-ui;white-space:nowrap;pointer-events:none}'+
  '#u11-power-label{position:absolute;z-index:5;left:50%;top:calc(44px + env(safe-area-inset-top,0px));transform:translateX(-50%);padding:5px 9px;border-radius:9px;background:#000b;color:#ffd23f;font:700 12px system-ui;pointer-events:none}'+
  '@media(max-width:700px){#u11-hint{font-size:9px;bottom:4px}#u11-select-card{top:104px;max-width:48vw}#u11-controls{font-size:11px}}';
 document.head.appendChild(style);go.parentNode.insertBefore(panel,go);
 const buttons=panel.querySelector('.u11-bindings');
 for(const [id,label] of actions){
  const b=document.createElement('button');b.type='button';b.dataset.bind=id;b.textContent=keyName(bindings[id]);b.title='Configurar '+label;buttons.appendChild(b);
  b.addEventListener('click',()=>{bindingCapture=id;refreshBindings()});
 }
 panel.addEventListener('click',e=>{if(e.target.closest('[data-bind]'))e.preventDefault()});
 const info=document.createElement('div');info.id='u11-select-card';
 info.innerHTML='<img alt="" hidden><div><div class="u11-name"></div><div class="u11-meta"></div><div class="u11-stamina"><i></i></div></div>';
 document.body.appendChild(info);
 const hint=document.createElement('div');hint.id='u11-hint';document.body.appendChild(hint);
 const power=document.createElement('div');power.id='u11-power-label';power.hidden=true;document.body.appendChild(power);
 refreshBindings();
}

function currentAim(e){
 const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*cv.width/r.width,y=(e.clientY-r.top)*cv.height/r.height;
 if(S.sp){
  const q=S.sp,h=cv.height,{gw,gt,gh}=spCamera(q,h),cx=cv.width/2;
  q.rx=clamp((x-cx)/(gw/2),-1.2,1.2);q.ry=clamp(1-(y-gt)/gh,-.2,1.2);q.mouseAim=true;
  return null;
 }
 const wx=camX+(x-cv.width/2)/(sc*Z),wy=camY+(y-cv.height/2)/(sc*Z);
 return{x:wy,y:H-wx};
}
function pickToward(p,target,charge=0){
 const dx=target.x-p.x,dy=target.y-p.y,d=hyp(dx,dy)||1,ux=dx/d,uy=dy/d;
 let best=null,score=-1e9;
 for(const q of P){
  if(q.t!==p.t||q===p||!q.r)continue;
  const x=q.x-p.x,y=q.y-p.y,len=hyp(x,y);
  if(len<55||len>700+charge*500)continue;
  const alignment=(x*ux+y*uy)/len;if(alignment<.48)continue;
  const pressure=Math.min(...P.filter(o=>o.t!==p.t).map(o=>hyp(o.x-q.x,o.y-q.y)));
  const value=alignment*2.2+Math.min(1,pressure/180)+(charge*2.2-1)*len/950+(p.t?y:-y)/1200;
  if(value>score){score=value;best=q}
 }
 return best;
}
function passToward(p,target,charge=0,loft=false){
 const best=pickToward(p,target,charge),dx=target.x-p.x,dy=target.y-p.y;
 if(best)passTo(p,best,'p',loft?'u':'');
 else if(loft)lob(p,target.x,target.y,'p');
 else kick(p,Math.atan2(dy,dx),clamp(240+hyp(dx,dy)*.38,240,900),'p',0);
 if(!B.lob){B.vx*=1+charge*.7;B.vy*=1+charge*.7}
}
function kickToward(p,target,chip=false,curveSide=0){
 const dx=target.x-p.x,dy=target.y-p.y,d=hyp(dx,dy)||1;
 const quality=clamp(p.sh||.65,.35,1.1),error=(1-quality)*.16+(rnd()-.5)*.045;
 const power=clamp(580+quality*210+(p.e||0)*80,520,850);
 const height=chip?260:target.y<(p.t?H:0)?180:70,curve=curveSide*.9;
 kick(p,Math.atan2(dy,dx)+error-curve*.16,power,'s',height,curve);
}
function curveModifier(){
 const active=Array.from(chordKeys.entries()).filter(([,state])=>state);
 if(!active.length)return 0;
 active.sort((a,b)=>b[1].at-a[1].at);
 const [key,state]=active[0];state.used=true;
 return key==='z'?-1:1;
}
function schedulePass(p,target){
 const tap={p,target,at:performance.now(),timer:0};
 tap.timer=setTimeout(()=>{
  if(pendingPass===tap){pendingPass=null;if(S.run&&B.o===p)passToward(p,target)}
 },DOUBLE_CLICK_MS);
 pendingPass=tap;
}
function scheduleShot(p,target,curveSide){
 const tap={p,target,curveSide,at:performance.now(),timer:0};
 tap.timer=setTimeout(()=>{
  if(pendingShot===tap){pendingShot=null;if(S.run&&B.o===p)kickToward(p,target,false,curveSide)}
 },DOUBLE_CLICK_MS);
 pendingShot=tap;
}
function scheduleSetPieceShot(p,curveSide,power){
 const tap={p,curveSide,power,at:performance.now(),timer:0};
 tap.timer=setTimeout(()=>{
  if(pendingShot===tap){
   pendingShot=null;
   if(S.sp&&S.sp.k===p){S.sp.curve=curveSide;S.sp.chip=false;K.fire=power}
  }
 },DOUBLE_CLICK_MS);
 pendingShot=tap;
}
function mouseStart(e){
 if(e.target!==cv||e.pointerType!=='mouse'||!S.run)return;
 if(S.sp){
  if(e.button===2){
   e.preventDefault();currentAim(e);
   const p=S.sp.k,second=!!(pendingShot&&pendingShot.p===p&&performance.now()-pendingShot.at<=DOUBLE_CLICK_MS);
   if(second){clearTimeout(pendingShot.timer);pendingShot=null}
   rightPress={p,started:performance.now(),second,curveSide:curveModifier(),setPiece:true};
   K.sh=1;K.ch=0;return;
  }
  if(e.button===0){currentAim(e);return}
  return;
 }
 const p=playerAtBall()||ctrl;
 if(!p||e.button>2)return;
 if(B.o!==p)return;
 aimPt=currentAim(e);
 if(e.button===0){
  e.preventDefault();
  const second=!!(pendingPass&&pendingPass.p===p&&performance.now()-pendingPass.at<=DOUBLE_CLICK_MS);
  if(second){clearTimeout(pendingPass.timer);pendingPass=null}
  leftPress={p,started:performance.now(),second};return;
 }
 if(e.button===2){
  e.preventDefault();
  const second=!!(pendingShot&&pendingShot.p===p&&performance.now()-pendingShot.at<=DOUBLE_CLICK_MS);
  if(second){clearTimeout(pendingShot.timer);pendingShot=null}
  rightPress={p,started:performance.now(),second,curveSide:curveModifier()};
 }
}
let aimPt=null;
function mouseMove(e){if(!S.sp&&S.run)aimPt=currentAim(e);if(S.sp&&S.sp.ph===0)currentAim(e)}
function mouseEnd(e){
 if(e.button===0&&leftPress){
  const press=leftPress;leftPress=null;
  if(!S.run||B.o!==press.p)return;
  const target=currentAim(e);if(!target)return;
  const held=(performance.now()-press.started)/1000;
  if(press.second)passToward(press.p,target,0,true);
  else if(held*1000>=HOLD_PASS_MS)passToward(press.p,target,clamp(held/1.2,0,1));
  else schedulePass(press.p,target);
  return;
 }
 if(e.button!==2)return;
 if(rightPress&&rightPress.setPiece){
  const press=rightPress;rightPress=null;
  if(!S.sp||S.sp.k!==press.p){K.sh=0;K.ch=0;return}
  currentAim(e);
  const power=Math.min(1,K.ch||.45),held=performance.now()-press.started;
  K.sh=0;K.ch=0;
  if(press.second){S.sp.curve=press.curveSide;S.sp.chip=true;K.fire=power}
  else if(held>=DOUBLE_CLICK_MS){S.sp.curve=press.curveSide;S.sp.chip=false;K.fire=power}
  else scheduleSetPieceShot(press.p,press.curveSide,power);
  return;
 }
 if(S.sp&&K.sh){
  currentAim(e);K.sh=0;K.fire=Math.min(1,K.ch||.45);K.ch=0;return;
 }
 if(!rightPress)return;
 const press=rightPress;rightPress=null;
 if(!S.run||B.o!==press.p)return;
 const target=currentAim(e);if(!target)return;
 if(press.second)kickToward(press.p,target,true,press.curveSide);
 else scheduleShot(press.p,target,press.curveSide);
}
function runBoundAction(act){
 if(act==='short'){K.gd='';K.pass=1}
 else if(act==='long'){K.gd='u';K.pass=1}
 else if(act==='switch')K.sw=1;
 else if(act==='near')K.near=1;
 else if(act==='defend'){K.gd='';K.pass=1}
}
function handleKeyDown(e){
 if(bindingCapture){
  e.preventDefault();e.stopImmediatePropagation();
  const k=e.key==='Space'?' ':e.key.toLowerCase();
  if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift','escape','p'].includes(k))return;
  setBinding(bindingCapture,k);return;
 }
 if(!S.run&&!S.sp)return;
 const key=e.key.toLowerCase(),act=Object.keys(bindings).find(k=>bindings[k]===key);
 if(key==='z'||key==='x'){
  e.preventDefault();e.stopImmediatePropagation();
  if(!e.repeat)chordKeys.set(key,{act,used:false,at:performance.now()});
  return;
 }
 if(!act){
  if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(key))e.preventDefault();
  return;
 }
 e.preventDefault();e.stopImmediatePropagation();
 if(e.repeat)return;
 if(act==='short'){K.pt=performance.now();return}
 runBoundAction(act);
}
function handleKeyUp(e){
 const key=e.key.toLowerCase();
 if(K.pt&&key===bindings.short){K.pc=Math.min(1,(performance.now()-K.pt)/1200);K.pt=0;runBoundAction('short')}
 const chord=chordKeys.get(key);
 if(chord){
  e.preventDefault();e.stopImmediatePropagation();chordKeys.delete(key);
  if(!chord.used&&chord.act)runBoundAction(chord.act);
  return;
 }
 if(Object.values(bindings).includes(key)||['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(key)){e.preventDefault();if(Object.values(bindings).includes(key))e.stopImmediatePropagation()}
}
function renderSelected(){
 const p=ctrl,el=$('u11-select-card');if(!el)return;
 el.hidden=!S.run||!p;
 if(!p)return;
 const img=el.querySelector('img');
 if(p.img){img.src=p.img;img.hidden=false}else{img.removeAttribute('src');img.hidden=true}
 el.querySelector('.u11-name').textContent=p.name||p.sn||'Jugador';
 el.querySelector('.u11-meta').textContent='GRL '+(p.grl||'—')+' · '+(p.pos||'—')+' · '+(TN[p.t]||'Equipo');
 el.querySelector('.u11-stamina i').style.width=Math.round((p.e||0)*100)+'%';
}
function aimLine(to,color){
 const p=ctrl,S2=(x,y)=>[cv.width/2+(H-y-camX)*sc*Z,cv.height/2+(x-camY)*sc*Z],a=S2(p.x,p.y),b=S2(to.x,to.y);
 g.save();g.setTransform(1,0,0,1,0,0);g.strokeStyle=color;g.lineWidth=4;g.setLineDash([12,8]);
 g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.setLineDash([]);g.beginPath();g.arc(b[0],b[1],14,0,7);g.stroke();g.restore();
}
function drawAims(){
 const p=ctrl;if(S.sp||!S.run||!p||B.o!==p)return;
 const now=performance.now(),m=hyp(K.jx,K.jy);
 if(leftPress&&aimPt){const c=clamp((now-leftPress.started)/1200,0,1),q=pickToward(p,aimPt,c);aimLine(q||aimPt,'#ffd23f')}
 else if(K.pt){const c=clamp((now-K.pt)/1200,0,1),ax=m>.2?K.jx/m:p.dx,ay=m>.2?K.jy/m:p.dy,q=passPick(p,ax,ay,c);aimLine(q||{x:p.x+ax*300,y:p.y+ay*300},'#ffd23f')}
 if(rightPress&&aimPt)aimLine(aimPt,'#ff4d4d');
 else if(K.sh)aimLine({x:W/2+(TOUCH?K.am||0:K.jx)*GW*(TOUCH?.46:.42),y:0},'#ff4d4d');
}
function renderAim(){
 drawAims();
 const q=S.sp,el=$('u11-power-label');if(!el)return;
 el.hidden=!q||q.ph!==0||q.t!==0;
 const view=q&&spCamera(q,cv.height);
 if(q&&q.ph===0&&q.t===0)el.textContent=(q.ty==='pen'?'PENAL':'TIRO LIBRE · '+Math.round(view.distance/22)+' m')+' · POTENCIA '+Math.round((K.ch||0)*100)+'% · mueve el mouse para apuntar';
 if(!q||q.ph!==0||q.t!==0)return;
 const h=cv.height,{gw,gt,gh}=view,cx=cv.width/2,gy=gt+gh;
 const fk=q.ty==='fk',bd=fk?.78:.62,sx=cx-(fk?.05:0)*gw/2,sy=gy+bd*h*.4-h*.008;
 const tx=cx+q.rx*gw/2,ty=gt+(1-q.ry)*gh;
 g.save();g.setTransform(1,0,0,1,0,0);g.strokeStyle='#ffd23f';g.fillStyle='#ffd23f';g.lineWidth=Math.max(2,h*.004);g.setLineDash([8,6]);
 g.beginPath();g.moveTo(sx,sy);g.lineTo(tx,ty);g.stroke();g.setLineDash([]);
 const a=Math.atan2(ty-sy,tx-sx),head=Math.max(9,h*.018);g.beginPath();g.moveTo(tx,ty);g.lineTo(tx-head*Math.cos(a-.45),ty-head*Math.sin(a-.45));g.lineTo(tx-head*Math.cos(a+.45),ty-head*Math.sin(a+.45));g.closePath();g.fill();
 g.beginPath();g.arc(tx,ty,Math.max(7,h*.013),0,Math.PI*2);g.stroke();g.restore();
}

const originalAiPass=aiPass;
aiPass=function(p,mode){
 /* mode 'carry' = pase opcional del que lleva la pelota: no vale tocar para atrás si puede seguir avanzando */
 const opponents=P.filter(q=>q.t!==p.t&&q.r),carry=mode==='carry',
  press=opponents.length?Math.min(...opponents.map(q=>hyp(q.x-p.x,q.y-p.y))):999;
 let best=null,bestScore=-1e9;
 for(const m of P){
  if(m.t!==p.t||m===p||!m.r)continue;
  const dx=m.x-p.x,dy=m.y-p.y,d=hyp(dx,dy);
  if(d<80||d>850)continue;
  const forward=p.t?dy:-dy,back=forward<-35;
  /* pase hacia atrás: solo si lo están ahogando; si no, conduce hacia adelante */
  if(back&&carry&&(press>58||(p.t?H-p.y:p.y)<H*.62))continue;
  let laneRisk=0;
  for(const q of opponents){
   const vx=dx,vy=dy,len2=vx*vx+vy*vy||1;
   const u=clamp(((q.x-p.x)*vx+(q.y-p.y)*vy)/len2,0,1);
   const gap=hyp(q.x-(p.x+u*vx),q.y-(p.y+u*vy));
   laneRisk=Math.max(laneRisk,clamp((95-gap)/95,0,1)*(1-u*.25));
  }
  const space=Math.min(...opponents.map(q=>hyp(q.x-m.x,q.y-m.y)));
  const skill=(p.ps||.6)*.55+(m.ps||.6)*.2;
  const score=forward*.62+clamp(space/200,0,1.4)*145-d*.19-laneRisk*210+skill*45+(rnd()-.5)*(diff===2?18:diff===0?70:38)-(back?170+(-forward)*.45:0);
  if(score>bestScore){bestScore=score;best=m}
 }
 if(best&&bestScore>-120){passTo(p,best,'p',bestScore>250?'r':'');return true}
 if(carry)return false; /* sin buen pase: sigue avanzando con la pelota */
 originalAiPass(p);return true;
};
window.u11FoulChance=function(tackler,carrier,behind){
 if(!(tackler.sl>0))return 0;
 const inBox=Math.abs(carrier.x-W/2)<BX&&(tackler.t?carrier.y<BD:carrier.y>H-BD);
 const goalDistance=Math.abs((tackler.t?0:H)-carrier.y);
 const lastMoment=inBox&&goalDistance<155&&hyp(tackler.x-carrier.x,tackler.y-carrier.y)<54;
 let chance=(tackler.sl>0?.11:.045)+(behind?.07:0);
 chance*=1-clamp((tackler.df||.5)*.25,0,.3);
 if(inBox)chance*=lastMoment?.55:.07;
 return clamp(chance,.004,.22);
};
const originalAiOff=aiOff;
aiOff=function(p,dt,f){
 p.aiSlideCd=Math.max(0,(p.aiSlideCd||0)-dt);
 const carrier=B.o;
 if(carrier&&carrier.t!==p.t&&carrier.r&&p.aiSlideCd<=0&&p.sl<=0&&p.dn<=0){
  const dx=carrier.x-p.x,dy=carrier.y-p.y,d=hyp(dx,dy)||1;
  const goalDistance=Math.abs((p.t?0:H)-carrier.y);
  const inBox=Math.abs(carrier.x-W/2)<BX&&(p.t?carrier.y<BD:carrier.y>H-BD);
  const lastMoment=inBox&&goalDistance<145&&d<72;
  const safeToSlide=!inBox||goalDistance>330||lastMoment;
  const closing=p.vx*dx+p.vy*dy>-25||d<32;
  const skill=clamp(.16+(p.df||.6)*.24+(diff-1)*.07,.08,.56);
  if(d<48+(p.df||.6)*12&&safeToSlide&&closing&&rnd()<skill*dt*1.25){
   p.aiSlideCd=2.8+rnd()*.8+(1-(p.df||.6))*.8;
   p.sl=.24;p.sc=Math.max(p.sc||0,3.5);
   p.vx=dx/d*250;p.vy=dy/d*250;
  }
 }
 originalAiOff(p,dt,f);
};
aiOwn=function(p,dt,f){
 const dir=p.t?1:-1,goalY=p.t?H:0,distGoal=Math.abs(goalY-p.y);
 const opponents=P.filter(q=>q.t!==p.t&&q.r);
 const pressure=Math.min(...opponents.map(q=>hyp(q.x-p.x,q.y-p.y)));
 p.aiDribbleCd=Math.max(0,(p.aiDribbleCd||0)-dt);
 p.aiDribbleT=Math.max(0,(p.aiDribbleT||0)-dt);
 const urgency=p.t&&S.t>T*.72&&S.sc[1]<S.sc[0]?1:0;
 p.at-=dt;
 if(p.at<=0){
  p.at=.32+rnd()*.22;
  const lane=Math.abs(p.x-W/2),inside=distGoal<490&&lane<GW*.95+distGoal*.15;
  const shotChance=clamp(.12+(490-distGoal)/490*.28+(p.sh||.55)*.24+
   (pressure>100?.08:-.1)+(diff-1)*.055+urgency*.18,.06,.72);
  if(inside&&rnd()<shotChance){
   const targetX=W/2+(rnd()-.5)*GW*.68;
   const precision=clamp(p.sh||.55,.35,1.1),error=(1-precision)*.22+(diff===0?.12:diff===2?.025:.06);
   kick(p,Math.atan2(goalY-p.y,targetX-p.x)+(rnd()-.5)*error*2,620+precision*250+rnd()*100,'s',rnd()<.15?180:0);
   return;
  }
  const wide=lane>GW*.9&&distGoal<660;
  if(wide&&rnd()<.5){
   const runners=P.filter(q=>q.t===p.t&&q.r&&q!==p&&Math.abs(q.y-goalY)<620)
    .sort((a,b)=>Math.abs(a.y-goalY)-Math.abs(b.y-goalY));
   if(runners[0]){passTo(p,runners[0],'p','u');return}
  }
  if(pressure<112||rnd()<clamp(.2+(p.ps||.55)*.24+(diff-1)*.08+urgency*.12,.12,.62)){
   if(aiPass(p,'carry'))return;
  }
 }
 let ax=W/2-p.x,ay=goalY-p.y;const n=hyp(ax,ay)||1;
 ax/=n;ay/=n;
 const dribbling=clamp(p.drb||p.sh||.6,.35,1.08);
 let tx=p.x+ax*120,ty=p.y+ay*120;
 for(const q of opponents){
  const dx=p.x-q.x,dy=p.y-q.y,d=hyp(dx,dy);
  if(d<125&&d>0){const weight=(125-d)/125*(.45+dribbling*.7);tx+=dx/d*weight*100;ty+=dy/d*weight*55}
 }
 if(pressure>72&&pressure<152&&p.aiDribbleCd<=0&&rnd()<clamp(.1+(dribbling-.5)*.45,.04,.32)*dt*1.8){
  const left=opponents.reduce((m,q)=>Math.min(m,hyp(q.x-(p.x-ay*78),q.y-(p.y+ax*78))),1e6);
  const right=opponents.reduce((m,q)=>Math.min(m,hyp(q.x-(p.x+ay*78),q.y-(p.y-ax*78))),1e6);
  p.aiDribbleSide=left>right?1:-1;p.aiDribbleT=.34;
  p.aiDribbleCd=1.8+(1-dribbling)*2.1+rnd()*.7;
 }
 if(p.aiDribbleT>0){
  const side=p.aiDribbleSide||1;
  tx+=-ay*side*62;ty+=ax*side*62;
 }
 mv(p,tx,ty,spd(p)*(.86+dribbling*.08)*f,dt);
};
spUpd=function(dt){
 const q=S.sp;if(!q)return;
 q.tm+=dt;
 if(q.ph===0){
  if(q.t===0){
   if(K.sh)K.ch=Math.min(1.15,K.ch+dt*1.1);
   if(K.sh&&!q.mouseAim){q.rx=clamp((K.bx||0)/95,-1,1);q.ry=clamp(.5-(K.by||0)/100,0,1)}
   if(K.fire>=0){
    q.pw=clamp(K.fire,.12,1);K.fire=-1;
    const skill=clamp(q.k&&q.k.sh||.55,.35,1.05),spread=(1-skill)*.2+Math.max(0,q.pw-.82)*.36;
    q.fx=clamp(q.rx+(rnd()-.5)*spread-(q.curve||0)*.1,-1.25,1.25);
    q.fy=clamp(q.ry+(rnd()-.5)*spread*.72+(q.chip?.18:0),-.25,1.25);
    q.curve=0;q.chip=false;
    q.gx=(rnd()-.5)*1.5;q.gy=.25+rnd()*.5;q.dv=q.gy>.58?1:0;q.ph=1;q.tm=0;
   }
  }else if(K.pass||q.tm>2.2){
   if(K.pass){q.dive=K.gd==='r'?1:K.gd==='l'?-1:0;q.dv=K.gd==='u'?1:0}
   K.pass=0;
   const skill=clamp(q.k&&q.k.sh||.55,.35,1.05),targets=[-.78,-.42,0,.42,.78];
   q.rx=targets[Math.floor(rnd()*targets.length)];q.ry=rnd()<.22?(.76+rnd()*.2):(.08+rnd()*.42);
   q.pw=.62+skill*.24;q.fx=clamp(q.rx+(rnd()-.5)*(1-skill)*.17,-1,1);q.fy=q.ry;
   q.gx=q.dive*.68;q.gy=q.dv?.86:.22;q.ph=1;q.tm=0;
  }
 }else if(q.ph===1&&q.tm>1.05){
  const outside=Math.abs(q.fx)>1||q.fy<0||q.fy>1;
  const keeper=P.find(p=>p.t!==q.t&&!p.r),keeperSkill=keeper?gkSt(keeper).q:.5;
  const covered=Math.abs(q.gx-q.fx)<.14+keeperSkill*.26&&
   Math.abs(q.gy-q.fy)<(q.fy>.68?.15+keeperSkill*.24:.17+keeperSkill*.16);
  const saveChance=clamp(.24+keeperSkill*.42+(q.pw<.8?.08:0),.2,.72);
  const wall=q.ty==='fk'&&q.fy>.27&&q.fy<.7&&Math.abs(q.fx)<.72&&rnd()<.3;
  q.res=outside?'out':wall?'wall':covered&&rnd()<saveChance?'save':'goal';
  q.ph=2;q.tm=0;
 }else if(q.ph===2&&q.tm>1.65){
  S.sp=null;
  if(q.res==='goal'){B.kp=q.k||null;B.lastTouch=q.k||null;B.type=q.ty;goal(q.t)}
  else restart(1-q.t,W/2,q.t?H-90:90,q.res==='save'?'¡Atajada!':'Tiro perdido',1);
 }
};
const originalDraw=draw;
draw=function(){originalDraw();renderAim()};
const originalHud=hud;
hud=function(){originalHud();renderSelected();const h=$('u11-hint');if(h)h.textContent=S.sp?'Mueve el mouse para apuntar · mantén TIRO para cargar · suelta para disparar':'WASD mover · clic pase (mantén: largo, doble: bombeado) · clic derecho tiro (doble: picada) · Z/X + clic derecho: trivela'};
const originalStart=start;
start=function(){selected=null;manualLock=false;manualAt=0;lastOwner=null;autoTimer=0;switchCooldown=0;clearInputs();originalStart();};
const originalPause=pauseGame;
pauseGame=function(v){if(v)clearInputs();originalPause(v)};
const originalUpdate=upd;
upd=function(dt){
 const speed=B.o?0:hyp(B.vx||0,B.vy||0),steps=!S.sp&&speed*dt>18?Math.min(5,Math.ceil(speed*dt/18)):1;
 for(let i=0;i<steps;i++){gkPre();originalUpdate(dt/steps)}
};

/* ===== ARQUEROS v18 · activos: salen, achican el ángulo, cortan pases y centros, le sacan la pelota al delantero y atajan según su nivel ===== */
const gkcl=(v,a,b)=>v<a?a:v>b?b:v;
/* Estadísticas del arquero a partir de su GRL (60 = flojo, 78 = bueno, 96+ = élite). Todo escala con q. */
gkSt=function(p){
 if(p._gs&&p._gg===p.grl)return p._gs;
 const q=gkcl((p.grl-60)/36,0,1.15);p._gg=p.grl;
 return p._gs={q,
  rt:.37-.18*q,            /* tiempo de reacción ante un tiro (s) */
  vp:118+62*q,             /* velocidad al acomodarse (px/s) */
  vc:140+55*q,             /* velocidad al salir a buscar / achicar (px/s) */
  vd:220+140*q,            /* velocidad de la lanzada */
  dmax:42+36*q,            /* distancia lateral máxima de una lanzada */
  rs:R+15+5*q,             /* alcance parado */
  rd:R+20+16*q,            /* alcance estirado */
  zs:30+9*q, zd:42+15*q,   /* altura alcanzable parado / lanzado */
  err:78-58*q,             /* error al leer hacia dónde va el tiro (px) */
  rec:.95-.4*q,            /* recuperación tras lanzarse (s) */
  aggr:.25+.75*Math.min(1,q)}; /* cuánto se anima a salir */
};
/* trayectoria de la pelota suelta (misma física que el motor) */
function gkBallAt(tmax,step){
 const out=[];let x=B.x,y=B.y,vx=B.vx,vy=B.vy,z=B.z||0,vz=B.vz||0,cu=B.cu||0;
 for(let t=step;t<=tmax+1e-6;t+=step){
  x+=vx*step;y+=vy*step;
  if(z>0||vz>0){z+=vz*step;vz-=900*step;if(z<=0){z=0;vz=vz<-220?-vz*.4:0}}
  const f=Math.exp(-(z>0?.35:1.3)*step);vx*=f;vy*=f;
  if(cu){const a=cu*step,c=Math.cos(a),n=Math.sin(a),w=vx;vx=w*c-vy*n;vy=w*n+vy*c;cu*=Math.exp(-.7*step)}
  out.push({t,x,y,z})}
 return out;
}
/* primer punto de la trayectoria al que el arquero llega a tiempo (y antes que un rival) */
function gkIntercept(p,gs,f,oy,s){
 const cx=W/2,vc=gs.vc*f,zone=BD+20+70*gs.aggr,pts=[{t:0,x:B.x,y:B.y,z:B.z||0}].concat(gkBallAt(2.4,.1));
 for(const q of pts){
  const din=(q.y-oy)*s;
  if(din<2)break;
  if(din>zone||Math.abs(q.x-cx)>BX+50||q.z>gs.zd-3)continue;
  const ta=gs.rt*.4+Math.max(0,hyp(q.x-p.x,q.y-p.y)-gs.rs*.8)/vc;
  if(ta>q.t+.03)continue;
  let ot=9,mt=9;
  for(const m of P){
   if(!m.r)continue;
   const tt=Math.max(0,hyp(m.x-q.x,m.y-q.y)-R-4)/(spd(m)*(m.t==p.t?1:1.12)+25);
   if(m.t==p.t){if(tt<mt)mt=tt}else if(tt<ot)ot=tt;
  }
  return ta<=ot+.22+.2*gs.q&&ta<=mt+.35?{x:q.x,y:q.y,t:q.t,ta}:null;
 }
 return null;
}
/* sale jugando: pase al compañero más libre, o despeje largo si lo aprietan */
function gkDistribute(p){
 const s=p.t?1:-1,opp=P.filter(q=>q.t!==p.t&&q.r),mates=P.filter(m=>m.t===p.t&&m.r>0);
 const press=Math.min(...opp.map(q=>hyp(q.x-p.x,q.y-p.y)));
 let best=null,bs=-1e9;
 for(const m of mates){
  const dx=m.x-p.x,dy=m.y-p.y,d=hyp(dx,dy);
  if(d<130||d>900)continue;
  let risk=0;
  for(const q of opp){
   const len2=dx*dx+dy*dy||1,u=clamp(((q.x-p.x)*dx+(q.y-p.y)*dy)/len2,0,1),gap=hyp(q.x-(p.x+u*dx),q.y-(p.y+u*dy));
   risk=Math.max(risk,clamp((90-gap)/90,0,1));
  }
  const space=Math.min(...opp.map(q=>hyp(q.x-m.x,q.y-m.y)));
  const sc=clamp(space/220,0,1.3)*150+dy*s*.12-d*.08-risk*260+(rnd()-.5)*30;
  if(sc>bs){bs=sc;best=m}
 }
 if(best&&bs>-30&&press>170){passTo(p,best,'g',hyp(best.x-p.x,best.y-p.y)>520?'u':'');return}
 const far=mates.filter(m=>m.r>1).sort((a,b)=>(b.y-a.y)*s-(0))[0];
 const tx=far?far.x:W/2+(rnd()-.5)*500;
 kick(p,Math.atan2(s*600,(tx-p.x)*.8+(rnd()-.5)*160),760+rnd()*140,'g',320,0);
}
/* tira el cuerpo a los pies del delantero y se queda con la pelota */
function gkSmother(p,op){
 const sg=Math.sign(op.x-p.x)||1;
 op.cd=.8;op.vx*=.2;op.vy*=.2;B.o=null;take(p);
 p.dvk=1;p.dvT=.36;p.dv=p.dvT;p.dvx=p.x+sg*12;p.dvd=sg;p.recA=.3;p.rec=p.dvT+p.recA;
}
/* contacto del arquero con la pelota: la agarra, la rechaza o se le escapa según el nivel y la dureza del remate */
function gkPre(){
 if(!S.run||S.sp||S.pause>0||(typeof GX!=='undefined'&&GX))return;
 const holder=B.o&&!B.o.r?B.o:null;
 for(const p of P){
  if(p.r){if(holder&&p.t!==holder.t)p.tk=Math.max(p.tk,.06);continue}
  p.tk=Math.max(p.tk,.06); /* el arquero no hace entradas: ataja o achica */
  if(B.o||p.cd>0||B.lt===p.t)continue;
  const gs=gkSt(p),[r0,zr]=gkReach(p),rr=r0*(p.rec>0&&!(p.dv>0)?.7:1);
  if(B.z>zr)continue;
  const d=hyp(p.x-B.x,p.y-B.y);if(d>rr)continue;
  const sp=hyp(B.vx,B.vy),q=gs.q,s=p.t?1:-1,hard=clamp((sp-280)/720,0,1),edge=d/rr;
  let pc=.98-hard*(.66-.3*q)-edge*(.28-.12*q)-(p.dv>0?.05:0);
  if(sp<300&&edge<.9)pc=.99;
  pc=clamp(pc,.06,.97);
  const hold=sp<=520?pc:pc*(.45+.4*q),r=rnd();
  if(r<hold){take(p);p.cd=.25;break}
  if(r<pc+(1-pc)*(.35+.3*q)){ /* rechazo */
   const side=(B.x>=p.x?1:-1)*(rnd()<.8?1:-1);
   if(sp>600&&Math.abs(B.x-W/2)<GW/2+20&&rnd()<.28*(.6+.4*q)){B.vx=side*(80+rnd()*80);B.vy=-s*(150+rnd()*60);B.vz=540;B.z=Math.max(B.z||0,6)} /* la manda al córner por arriba del travesaño */
   else{B.vx=side*(140+rnd()*160+sp*.12);B.vy=s*(90+sp*.2*(.5+.5*q));B.vz=rnd()<.3?180:0;B.z=0}
   B.cu=0;B.lt=p.t;B.type=0;B.off=[];p.cd=.45;S.msg='¡Atajada!';break;
  }
  B.vx*=.85;B.vy*=.85;B.vx+=(rnd()-.5)*120;p.cd=.28;break; /* se le escapa */
 }
}
const gkPrevMan=man;
man=function(p){
 if(!p.r&&p.gready&&p.arm==null&&!(p.dv>0)&&!(p.sl>0)&&!(p.dn>0))p=Object.assign({},p,{arm:1}); /* brazos abiertos cuando está en alerta */
 gkPrevMan(p);
};
aiGK=function(p,dt){
 const oy=p.t?0:H,s=p.t?1:-1,f=p.t?[.82,1,1.12][diff]:1,o=B.o,gs=gkSt(p),cx=W/2,q=gs.q;
 p.gready=0;
 if(SPM.hold&&S.pause<=0&&B.o===SPM.c&&p.tx!=null){mv(p,p.tx,p.ty,200,dt);return}
 if(o===p){ /* con la pelota en las manos */
  p.hold+=dt;mv(p,p.x,p.y,0,dt);
  if(!p.hl)p.hl=.7+rnd()*.6;
  if(p.hold>p.hl){p.hold=0;p.hl=0;gkDistribute(p)}
  return;
 }
 p.hold=0;p.hl=0;
 const sp=hyp(B.vx,B.vy);
 if(p.dv>0){mv(p,p.dvx,oy+s*20,gs.vd*f*1.1,dt);return}   /* lanzada en curso */
 if(p.rec>0){mv(p,p.x,oy+s*24,gs.vp*.15,dt);return}      /* levantándose */
 /* ---- lectura del tiro ---- */
 const sh=!o&&B.type=='s'&&B.lt!=p.t&&sp>70&&Math.abs(B.vy)>24&&(oy-B.y)*B.vy>0;
 if(!sh)p.gsh=0;
 if(sh&&p.gsh!=2){
  p.gready=1;
  if(!p.gsh){p.gsh=1;p.grt=gs.rt*(.85+rnd()*.3)/f;p.gerr=(rnd()-.5)*2*(p.t?[1.25,1,.8][diff]:1)}
  p.grt-=dt;
  const dist=Math.abs(oy-B.y),dr=(B.z>8||B.vz>0)?.35:1.3,ratio=dist*dr/Math.abs(B.vy);
  if(ratio<.97){
   const tt=-Math.log(1-ratio)/dr,px=B.x+B.vx*(oy-B.y)/B.vy;
   if(p.grt<=0&&tt<(sp<300?2.2:1.1)&&Math.abs(px-cx)<GW/2+25){
    const tx=gkcl(px+p.gerr*gs.err*(.2+.8*gkcl(Math.abs(px-p.x)/110,0,1)),cx-GW/2-8,cx+GW/2+8),disp=tx-p.x;
    const ef=.75+.5*rnd(),reach=Math.min(gs.dmax*ef,gs.vd*f*Math.max(0,tt-.12)),mvx=Math.sign(disp)*Math.min(Math.abs(disp),reach); /* ef: no todas las lanzadas salen igual de bien */
    const need=Math.max(0,Math.abs(disp)-gs.rs),zp=B.z+B.vz*tt-450*tt*tt;
    let k=need<6?0:need<gs.dmax*.5?1:2;if(zp>gs.zs*.9&&k<1)k=1;if(zp>gs.zs*1.15)k=2;
    p.dvk=k;p.dvT=[.38,.58,.82][k];p.dv=p.dvT;p.dvx=p.x+mvx;p.dvd=Math.sign(mvx);
    p.recA=gs.rec*[.3,.75,1.25][k];p.rec=p.dvT+p.recA;p.gsh=2;return;
   }
   mv(p,cx+gkcl((B.x-cx)*.3,-GW*.3,GW*.3),oy+s*26,gs.vp*.6*f,dt);return; /* todavía reaccionando */
  }
 }
 /* ---- pelota suelta o pase al área: ir a buscarla si llega primero ---- */
 if(!o){
  const hit=gkIntercept(p,gs,f,oy,s);
  if(hit){p.gready=1;mv(p,hit.x,hit.y,hyp(hit.x-p.x,hit.y-p.y)>20?gs.vc*f:gs.vp*f,dt);return}
 }
 /* ---- rival con la pelota: achicar y quitársela ---- */
 const op=o&&o.t!=p.t?o:null;
 if(op){
  const dIn=(op.y-oy)*s,lat=Math.abs(op.x-cx),dk=hyp(op.x-p.x,op.y-p.y);
  if(dk<2*R+14&&dIn<BD+60){
   const rate=(.9+1.9*q)*(op.dr>0?.45:1)*(1.12-.3*(op.drb||.6));
   if(rnd()<rate*dt){gkSmother(p,op);return}
  }
  if(dIn<BD+30+60*gs.aggr&&lat<BX+70){
   p.gready=1;p.gct=(p.gct||0)-dt;
   if(p.gct<=0){p.gct=.45+rnd()*.35;p.gcg=dk<430&&rnd()<gkcl(gs.aggr*(.45+.9*(1-dk/430)),0,.95)}
   if(p.gcg&&dk<470){
    const gx=cx-op.x,gy=oy-op.y,n=hyp(gx,gy)||1;
    mv(p,op.x+op.vx*.2+gx/n*16,op.y+op.vy*.2+gy/n*16,gs.vc*f*(dk>110?1:.85),dt);return;
   }
  }else p.gcg=0;
 }
 /* ---- posición: sobre la línea pelota-arco; cuanto más cerca el peligro, más sale ---- */
 const ref=op||{x:B.x+B.vx*.2,y:B.y+B.vy*.2},dx=ref.x-cx,dy=Math.max(10,(ref.y-oy)*s),D=hyp(dx,dy);
 const th=op?gkcl(1-D/760,0,1):gkcl(1-D/1100,0,1)*.55;
 let r=24+th*(30+100*gs.aggr);
 r=Math.min(r,Math.max(26,D*.55));
 if(!op&&(!o||o.t==p.t)&&dy>H*.55)r+=gs.aggr*gkcl((dy-H*.55)/(H*.3),0,1)*60; /* su equipo ataja arriba: adelanta la línea */
 if(th>.28||(op&&D<900))p.gready=1;
 const tx=cx+gkcl(dx/D*r+dx*.09,-GW*.4,GW*.4),ty=oy+s*(dy/D*r),dd=hyp(tx-p.x,ty-p.y);
 mv(p,tx,ty,(dd>90?gs.vc*.85:gs.vp*1.15)*f,dt);
};

addControlsHelp();
window.addEventListener('keydown',handleKeyDown,true);
window.addEventListener('keyup',handleKeyUp,true);
window.addEventListener('keydown',e=>{if(e.key==='p'||e.key==='Escape')clearInputs()},true);
cv.addEventListener('pointerdown',mouseStart);
cv.addEventListener('contextmenu',e=>e.preventDefault());
window.addEventListener('pointermove',mouseMove,true);
window.addEventListener('pointerup',mouseEnd,true);
window.addEventListener('blur',clearInputs);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInputs()});
if($('pz'))$('pz').addEventListener('click',clearInputs);

/* ===== GOL: carta, festejo a elección y repetición ===== */
const REC_SEC=5,CEL_SEC=4.2,AUTO_HOLD=2.6,REP_TAIL=.9,REP_SLOW=1.6,REP_MIN=24;
let GT=0,REC=[],LKP=null,LKT=-99,ASSIST=null,GX=null,GOALX=null;
function recSnap(){
 const ps=P.map(q=>Object.assign({},q)),b=Object.assign({},B);
 b.bo=B.o?P.indexOf(B.o):-1;b.o=null;
 REC.push({at:GT,p:ps,b});
 while(REC.length&&REC[0].at<GT-REC_SEC)REC.shift();
}
const kickBeforeGoalFx=kick;
kick=function(p,a,pw,ty,vz,cu){
 if(p&&p.r){
  const fresh=LKP&&LKP!==p&&LKP.t===p.t&&LKP.r&&GT-LKT<8;
  if(fresh)ASSIST=LKP;else if(LKP!==p)ASSIST=null;
  if(ty==='s')LKP=null;else{LKP=p;LKT=GT}
 }else{ASSIST=null;LKP=null}
 kickBeforeGoalFx(p,a,pw,ty,vz,cu);
};
const restartBeforeGoalFx=restart;
restart=function(){REC.length=0;LKP=null;ASSIST=null;restartBeforeGoalFx.apply(null,arguments)};
const kickoffBeforeGoalFx=kickoff;
kickoff=function(t){REC.length=0;LKP=null;ASSIST=null;kickoffBeforeGoalFx(t)};
const hostBeforeGoalFx=host;
host=function(o){
 if(o&&o.k==='goal'&&GOALX){o.as=GOALX.as?{id:GOALX.as.pid,name:GOALX.as.name}:null;o.opt=o.t===0&&!o.own;o.rep=GOALX.rep}
 hostBeforeGoalFx(o);
};
const goalBeforeGoalFx=goal;
goal=function(t){
 const k=B.kp,setPiece=B.type==='pen'||B.type==='fk',sc0=k&&k.r?k:null,own=!!(sc0&&sc0.t!==t);
 GOALX={as:!own&&!setPiece&&sc0&&ASSIST&&ASSIST!==sc0&&ASSIST.t===t?ASSIST:null,rep:!setPiece&&REC.length>=REP_MIN};
 goalBeforeGoalFx(t);
 const rep=GOALX.rep;GOALX=null;
 clearInputs();
 GX={t,own,user:t===0&&!own,scorer:S.cs,after:S.after,ph:'hold',tm:0,c:0,i:0,frames:rep?REC.slice():[]};
 REC.length=0;S.after=null;S.cs=null;S.pause=1e9;S.ct=0;
};
function gxNext(){
 const g=GX;if(!g)return;
 if(g.frames.length<REP_MIN){gxFinish();return}
 g.ph='replay';g.realP=P;g.realB=B;g.c=0;g.i=0;
 g.t0=g.frames[0].at;g.dur=g.frames[g.frames.length-1].at-g.t0;
 S.pause=0;S.cs=null;S.gt=-1;S.ct=0;
 gxShow(0);for(let i=0;i<50;i++)draw();
 host({k:'greplay'});
}
function gxShow(i){
 const f=GX.frames[i];P=f.p;B=f.b;B.o=B.bo>=0?P[B.bo]:null;
}
function gxReplay(dt){
 const g=GX,left=g.dur-g.c;
 g.c+=dt*(left<REP_SLOW&&left>0?.5:1);
 while(g.i<g.frames.length-1&&g.frames[g.i+1].at-g.t0<=g.c)g.i++;
 gxShow(g.i);
 if(g.c>g.dur+REP_TAIL)gxFinish();
}
function gxFinish(){
 const g=GX;if(!g)return;
 if(g.realP){P=g.realP;B=g.realB}
 GX=null;REC.length=0;
 S.pause=0;S.cs=null;S.gt=-1;S.ct=0;
 host({k:'gend'});
 if(g.after)g.after();
}
function gxStep(dt,base){
 const g=GX;
 if(g.ph==='hold'){if(!g.user){g.tm+=dt;if(g.tm>AUTO_HOLD)gxNext()}return}
 if(g.ph==='celeb'){if(S.pause<=0){gxNext();return}base(dt);return}
 if(g.ph==='replay')gxReplay(dt);
}
const updBeforeGoalFx=upd;
upd=function(dt){
 GT+=dt;
 if(GX){gxStep(dt,updBeforeGoalFx);return}
 updBeforeGoalFx(dt);
 if(GX)return;
 if(B.o&&LKP&&B.o.t!==LKP.t)LKP=null;
 if(S.sp){REC.length=0;return}
 if(S.run&&S.pause<=0)recSnap();
};
window.addEventListener('message',e=>{
 const d=e.data;if(!d||!d.u11cmd||e.source!==window.parent||!GX)return;
 if(d.u11cmd==='skip'){if(GX.ph==='hold')gxFinish();else if(GX.ph==='celeb')gxNext();else if(GX.ph==='replay')gxFinish()}
 else if(d.u11cmd==='pick'&&GX.ph==='hold'&&GX.user){
  const n=Math.max(0,Math.min(GCEL_N-1,d.n|0));
  GX.ph='celeb';S.ctp=n;S.cs=GX.scorer;S.ct=0;S.pause=CEL_SEC;
  host({k:'gcel'});
 }
});
const GCEL_N=7;
window.u11GoalState=()=>GX?{ph:GX.ph,user:GX.user,frames:GX.frames.length}:null;

/* ===== SAQUE INICIAL: el partido no arranca hasta que hagas el primer pase ===== */
let koWait=null;
const KO_MSG='\u00a1Hac\u00e9 un pase para empezar!';
const updBeforeKo=upd;
upd=function(dt){
 /* durante la pausa del saque inicial de tu equipo, se arma la espera */
 if(!S.sp&&!GX&&S.pause>0&&S.msg==='\u00a1Saque inicial!'&&B.o&&B.o.t===0&&B.o.r)koWait=B.o;
 if(koWait&&(S.sp||GX||B.o!==koWait))koWait=null;
 if(!koWait||S.pause>0){updBeforeKo(dt);return}
 /* esperando el primer pase: todos quietos y el reloj no corre */
 const snap=P.map(q=>[q.x,q.y]),t0=S.t,pos0=S.pos?S.pos.slice():null,holder=koWait;
 updBeforeKo(dt);
 if(B.o===holder){
  P.forEach((q,i)=>{q.x=snap[i][0];q.y=snap[i][1];q.vx=q.vy=0});
  B.x=holder.x+holder.dx*(R+3);B.y=holder.y+holder.dy*(R+3);B.vx=B.vy=0;
  S.t=t0;if(pos0)S.pos=pos0;
 }else koWait=null;
};
const hudBeforeKo=hud;
hud=function(){hudBeforeKo();if(koWait&&S.pause<=0&&!S.sp&&!GX)$('msg').textContent=KO_MSG};
/* el foco del teclado tiene que estar en el partido desde el primer momento */
try{window.focus()}catch(e){}
})();
