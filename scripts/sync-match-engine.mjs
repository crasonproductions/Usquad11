import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const addonPath = path.join(root, 'js', 'match-enhancements.js');
const addon = fs.readFileSync(addonPath, 'utf8').trim();
const targets = [
  path.join(root, 'js', 'app.js'),
  path.resolve(root, '..', 'usquad11-v19.html')
].filter((file, i) => i === 0 || fs.existsSync(file));
const startMarker = '/* U11_MATCH_ENHANCEMENTS_START */';
const endMarker = '/* U11_MATCH_ENHANCEMENTS_END */';

function count(text, value) {
  return text.split(value).length - 1;
}

function replaceOnceOrAlready(text, before, after, file) {
  const beforeCount = count(text, before);
  const afterCount = count(text, after);
  if (beforeCount === 1) return text.replace(before, after);
  if (beforeCount === 0 && afterCount === 1) return text;
  throw new Error(`Unexpected source pattern in ${file}`);
}

function patchRoster(source, file) {
  const edits = [
    [
      'num:NUMS[i],look:lookOf(p)}:{id:null,name:"Jugador "+(i+1),sn:"J"+(i+1),grl:Math.round(avg-6),pos:s[0],num:NUMS[i],look:null}',
      'num:NUMS[i],look:lookOf(p),img:imgOf(p)}:{id:null,name:"Jugador "+(i+1),sn:"J"+(i+1),grl:Math.round(avg-6),pos:s[0],num:NUMS[i],look:null,img:null}'
    ],
    [
      'num:NUMS[i],look:lookOf(best)}}',
      'num:NUMS[i],look:lookOf(best),img:imgOf(best)}}'
    ]
  ];
  for (const [before, after] of edits) source = replaceOnceOrAlready(source, before, after, file);
  return source;
}

function copyShowGoal(source, target, file) {
  const signature = 'function showGoal(d){';
  const boundary = '\n})();';
  const sourceStart = source.indexOf(signature);
  const sourceEnd = source.indexOf(boundary, sourceStart);
  const targetStart = target.indexOf(signature);
  const targetEnd = target.indexOf(boundary, targetStart);
  if (sourceStart < 0 || sourceEnd < 0 || targetStart < 0 || targetEnd < 0)
    throw new Error(`Goal presentation not found in ${file}`);
  const goalFunction = source.slice(sourceStart, sourceEnd);
  if (target.slice(targetStart, targetEnd) === goalFunction) return target;
  return target.slice(0, targetStart) + goalFunction + target.slice(targetEnd);
}

function copyMessageHandler(source, target, file) {
  const signature = 'function onMsg(e){';
  const boundary = '\nfunction showGoal(d){';
  const sourceStart = source.indexOf(signature);
  const sourceEnd = source.indexOf(boundary, sourceStart);
  const targetStart = target.indexOf(signature);
  const targetEnd = target.indexOf(boundary, targetStart);
  if (sourceStart < 0 || sourceEnd < 0 || targetStart < 0 || targetEnd < 0)
    throw new Error(`Match message handler not found in ${file}`);
  const handler = source.slice(sourceStart, sourceEnd);
  if (target.slice(targetStart, targetEnd) === handler) return target;
  return target.slice(0, targetStart) + handler + target.slice(targetEnd);
}

function stripStandaloneGoalStyles(source, file) {
  const marker = '/* goal card layout */';
  const at = source.indexOf(marker);
  if (at < 0) return source;
  const end = source.indexOf('#vsg .vgn{', at);
  if (end < 0) throw new Error(`Goal overlay style boundary not found in ${file}`);
  return source.slice(0, at) + source.slice(end);
}

function patchEngine(source, file) {
  const declaration = 'const ENGINE=';
  const declarationAt = source.indexOf(declaration);
  if (declarationAt < 0) throw new Error(`ENGINE not found in ${file}`);
  let quoteAt = declarationAt + declaration.length;
  while (/\s/.test(source[quoteAt] || '')) quoteAt++;
  if (source[quoteAt] !== '"') throw new Error(`Unexpected ENGINE literal in ${file}`);
  let end = quoteAt + 1, escaped = false;
  while (end < source.length) {
    const ch = source[end];
    if (ch === '"' && !escaped) break;
    if (ch === '\\' && !escaped) escaped = true;
    else escaped = false;
    end++;
  }
  if (end >= source.length) throw new Error(`Unterminated ENGINE literal in ${file}`);
  let engine = vm.runInNewContext(source.slice(quoteAt, end + 1));

  // Se saca el add-on anterior antes de parchear, para que los patrones de abajo no cuenten texto del propio add-on.
  {
    const a = engine.indexOf(startMarker), b = engine.indexOf(endMarker);
    if (a >= 0 || b >= 0) {
      if (a < 0 || b < a) throw new Error(`Corrupt match patch markers in ${file}`);
      const from = engine[a - 1] === '\n' ? a - 1 : a;
      const to = b + endMarker.length + (engine[b + endMarker.length] === '\n' ? 1 : 0);
      engine = engine.slice(0, from) + engine.slice(to);
    }
  }

  const controls = 'if(K.sw){K.sw=0;swi=(swi+1)%3;S.ovT=0}';
  const controlSelection = 'ctrl=B.o&&B.o.t==0&&B.o.r?B.o:(S.ov||mine[Math.min(swi,mine.length-1)]);';
  const selectedControl = 'ctrl=window.u11Select(B.o&&B.o.t==0&&B.o.r!==undefined?B.o:null,mine,dt);';
  engine = replaceOnceOrAlready(engine, controls, "if(K.sw){K.sw=0;window.u11Switch('cycle');S.ovT=0}if(K.near){K.near=0;window.u11Switch('near');S.ovT=0}", file);
  engine = replaceOnceOrAlready(engine, 'ctrl=window.u11Select(B.o&&B.o.t==0&&B.o.r?B.o:null,mine,dt);', selectedControl, file);
  engine = replaceOnceOrAlready(engine, controlSelection, selectedControl, file);
  const keyboardBefore = "const kk={};function kj(){K.jx=(kk.ArrowDown||kk.s?1:0)-(kk.ArrowUp||kk.w?1:0);K.jy=(kk.ArrowLeft||kk.a?1:0)-(kk.ArrowRight||kk.d?1:0)}\naddEventListener('keydown',e=>{if(e.repeat)return;kk[e.key]=1;kj();if(e.key=='j'){K.gd='';K.pass=1}if(e.key=='l'){K.gd='';K.dbl=1}if(e.key=='k')shDn();if(e.key=='Shift')K.spr=1;if(e.key==' ')K.sw=1});\naddEventListener('keyup',e=>{kk[e.key]=0;kj();if(e.key=='k'){K.gd='';shUp()}if(e.key=='Shift')K.spr=0});";
  const keyboardAfter = "const kk={};function kj(){K.jx=(kk.arrowdown||kk.s?1:0)-(kk.arrowup||kk.w?1:0);K.jy=(kk.arrowleft||kk.a?1:0)-(kk.arrowright||kk.d?1:0)}\naddEventListener('keydown',e=>{const key=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(key))e.preventDefault();if(e.repeat)return;kk[key]=1;kj();if(key=='j'){K.gd='';K.pass=1}if(key=='l'){K.gd='';K.dbl=1}if(key=='k')shDn();if(key=='shift')K.spr=1});\naddEventListener('keyup',e=>{const key=e.key.toLowerCase();kk[key]=0;kj();if(key=='k'){K.gd='';shUp()}if(key=='shift')K.spr=0});";
  engine = replaceOnceOrAlready(engine, keyboardBefore, keyboardAfter, file);
  engine = replaceOnceOrAlready(engine,
    "function sf(x,d,t,r,i,o){o=o||{};const h=cv.height,gw=h*1.05,k=(2.5+1.4*d)*h/400*(o.s||1);",
    "function sf(x,d,t,r,i,o){o=o||{};const h=cv.height,gw=window.u11SpCamera(S.sp,h).gw,k=(2.5+1.4*d)*h/400*(o.s||1);", file);
  engine = replaceOnceOrAlready(engine,
    "function spDraw(){const q=S.sp,w=cv.width,h=cv.height,gw=h*1.05,gh=h*.5,cx=w/2,gt=h*.1,gy=gt+gh,fk=q.ty=='fk',bd=fk?.78:.62,tm=q.tm;g.setTransform",
    "function spDraw(){const q=S.sp,w=cv.width,h=cv.height,fk=q.ty=='fk',view=window.u11SpCamera(q,h),gw=view.gw,gh=view.gh,cx=w/2,gt=view.gt,gy=gt+gh,bd=fk?.78:.62,tm=q.tm;g.setTransform", file);
  engine = replaceOnceOrAlready(engine, "if((p.sl>0&&rnd()<.3)||(behind&&rnd()<.35)){", "if(rnd()<window.u11FoulChance(p,o,behind)){", file);
  engine = replaceOnceOrAlready(engine, 'num:d?d.num:i+1,look:d?d.look:null})})}}', "num:d?d.num:i+1,look:d?d.look:null,pos:d?d.pos:'',img:d?d.img:null})})}}", file);
  engine = replaceOnceOrAlready(engine,
    'ps:clampN(.5+q*.5+(r==2?.05:0),.45,1.05),df:clampN(.45+q*.6+(r==1?.15:r==3?-.1:0),.4,1.2)',
    'ps:clampN(.5+q*.5+(r==2?.05:0),.45,1.05),drb:clampN(.5+q*.5+rnd()*.05,.45,1.05),df:clampN(.45+q*.6+(r==1?.15:r==3?-.1:0),.4,1.2)', file);
  engine = replaceOnceOrAlready(engine,
    'ps:clampN(.5+q*.5+(r==2?.05:0),.45,1.05),\n    df:clampN(.45+q*.6+(r==1?.15:r==3?-.1:0),.4,1.2),',
    'ps:clampN(.5+q*.5+(r==2?.05:0),.45,1.05),\n    drb:clampN(.5+q*.5+rnd()*.05,.45,1.05),\n    df:clampN(.45+q*.6+(r==1?.15:r==3?-.1:0),.4,1.2),', file);
  engine = replaceOnceOrAlready(engine, 'p.e=Math.max(0,p.e-.03);', 'p.e=Math.max(0,p.e-(.03+(1-(p.drb||.6))*.02));', file);
  engine = replaceOnceOrAlready(engine, '(o.dr>0?.25:1)', '(o.dr>0?clampN(.16+(o.drb||.6)*.28,.2,.48):1)', file);
  engine = replaceOnceOrAlready(engine, 'sp>150&&Math.abs(B.vy)>60', 'sp>70&&Math.abs(B.vy)>24', file);
  engine = replaceOnceOrAlready(engine, 'p.grt<=0&&tt<1.1&&', 'p.grt<=0&&tt<(sp<300?2.2:1.1)&&', file);

  const celebrationBefore = "else if(ty==3)arms=1;else if(ct>=1.4)arms=2";
  const celebrationAfter = "else if(ty==3)arms=1;else if(ty==4)arms=4;else if(ty==5){arms=3;jump=Math.abs(Math.sin(ct*7))*10}else if(ty==6)arms=6;else if(ct>=1.4)arms=2";
  const armBefore = "else if(arms==3){hx=x+d*8;hy=y-44-(d*Math.sin(ct*12)>0?8:0)}";
  const armAfter = "else if(arms==3){hx=x+d*8;hy=y-44-(d*Math.sin(ct*12)>0?8:0)}else if(arms==4){hx=x-d*2;hy=y-31}else if(arms==6){hx=x+d*12;hy=y-(d>0?53:30)}";
  // Los motores ya sincronizados pueden traer la cadena de brazos repetida: se colapsa a una sola copia.
  const armPair = 'else if(arms==4){hx=x-d*2;hy=y-31}else if(arms==6){hx=x+d*12;hy=y-(d>0?53:30)}';
  while (engine.includes(armPair + armPair)) engine = engine.replaceAll(armPair + armPair, armPair);
  for (const [before, after] of [[celebrationBefore, celebrationAfter], [armBefore, armAfter]]) {
    if (count(engine, after)) continue; // ya aplicado: no volver a expandir
    if (count(engine, before)) engine = engine.replaceAll(before, after);
    else throw new Error(`Expected a celebration hook in ${file}`);
  }

  const payload = `${startMarker}\n${addon}\n${endMarker}`;
  const close = engine.lastIndexOf('</script></body></html>');
  if (close < 0) throw new Error(`Engine closing tag not found in ${file}`);
  engine = engine.slice(0, close) + '\n' + payload + '\n' + engine.slice(close);
  const serialized = JSON.stringify(engine);
  const htmlSafe = path.extname(file).toLowerCase() === '.html'
    ? serialized.replace(/<\/script/gi, '<\\/script')
    : serialized;
  return source.slice(0, quoteAt) + htmlSafe + source.slice(end + 1);
}

for (const target of targets) {
  const original = fs.readFileSync(target, 'utf8');
  let updated = patchRoster(original, target);
  if (target !== targets[0]) {
    const appSource = fs.readFileSync(targets[0], 'utf8');
    updated = copyShowGoal(appSource, updated, target);
    updated = copyMessageHandler(appSource, updated, target);
    updated = stripStandaloneGoalStyles(updated, target);
  }
  updated = patchEngine(updated, target);
  if (updated !== original) fs.writeFileSync(target, updated, 'utf8');
  console.log(`Synced match engine: ${path.relative(root, target)}`);
}
