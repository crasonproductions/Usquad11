/* Actualización 2: plantilla inicial, sobre de bienvenida, contadores y tickets por ascenso */
(()=>{
const V=()=>{const m=S.mst=S.mst||{};return m.v=m.v||{}};
let abajo=0,sc=[0,0];
addEventListener("message",e=>{const f=document.getElementById("vsf"),m=e.data;if(!f||e.source!==f.contentWindow||!m)return;
 if(m.k==="goal"){sc[m.t?1:0]++;if(sc[1]>sc[0])abajo=1;return}
 if(m.k!=="end")return;const ev=U11.getEvc()||{},[a,b]=m.sc,w=U11W(m)>0,v=V(),add=(k,n=1)=>v[k]=(v[k]||0)+n,rem=abajo;abajo=0;sc=[0,0];
 if(ev.rep||ev.oro||(ev.drill&&!ev.rd))return;
 if(w&&rem){add("com");if(b>a)return}
 if(w){v.seg=(v.seg||0)+1;if(v.seg%5===0)add("r5");if(v.seg%10===0)add("r10")}else v.seg=0;
 if(ev.rd){const d=((S.riv||{})[ev.rd]||{}).d||10;if(d<=8){v.seg8=w?(v.seg8||0)+1:0;if(v.seg8===5)add("b5");if(v.seg8===8)add("b8")}
  if(ev.rd==="calle"&&w){add("rwin");if(!b)add("rcs")}
  if(ev.rd==="ia"&&w&&a>=4&&ev.dd===2)add("ia4")}
 if(ev.evt){const L=S.inv2=S.inv2||{},id=ev.evt.id;if(!ev.i)L[id]=0;if(!w)L[id]=1;
  if(w&&ev.i===ev.evt.st.length-1){add("fin");v.fs=(v.fs||0)+1;if(v.fs===3)add("f3");if(!L[id])add("tor")}else if(!w)v.fs=0}
 save()});
/* 1 ticket por cada división nueva; lo ya pagado no se repite */
const ascensos=()=>{const p=S.asc=S.asc||{};let n=0;for(const k of["atk","ia","calle"]){const r=(S.riv||{})[k];if(!r)continue;const up=10-Math.min(r.d,r.best||10),x=up-(p[k]||0);if(x>0){p[k]=up;n+=x}}
 if(n){NAVIDAD.state().tickets+=n;save();hud();toast("¡Ascenso! +"+n+" ticket navideño")}};
/* plantilla inicial: 11 inventados de 60-65 según la formación */
const NOM=["Tomás Ríos","Bruno Vega","Lautaro Paz","Iván Soler","Dante Moreno","Nicolás Funes","Thiago Ledesma","Franco Ibarra","Julián Acosta","Mateo Quiroga","Ramiro Luna","Joaquín Sosa","Agustín Ferreyra","Santiago Roldán","Valentín Ojeda","Benjamín Castro","Emiliano Duarte","Facundo Maidana","Lucas Peralta","Gonzalo Vera","Matías Cabral"];
/* los 11 primeros arman un 4-3-3; el resto cubre las posiciones de las demás formaciones */
const POS="POR LI DFC DFC LD MC MCD MC EI DC ED MC MCD MCO DFC DC MI MD SD CAI CAD".split(" ");
POS.forEach((pos,i)=>{const id="ini:"+i,n=NOM[i];P[id]={id,name:n,sn:n.split(" ")[1],pos,sec:[],rar:"normal",grl:60+i%6,max:75,nat:"AR",box:"inicial"}});
/* partidas ya empezadas (o tutorial saltado): se completan los que faltan */
{const t=S.tut||{},l=S.inv.inicial||[];if(l.includes("ini:0")||t.done||t.skip||t.visto){const q=S.inv.inicial=l;POS.forEach((_,i)=>{if(!q.includes("ini:"+i))q.push("ini:"+i)});save()}}
let abierto=0;
setInterval(()=>{if(document.getElementById("vsf"))return;ascensos();
 },1200);
go(cur,arg);
})();
