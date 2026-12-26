/* ===== ECONOMÍA DE CAJAS =====
   Precios, probabilidades, garantía y repetidos de las 21 cajas. Solo datos y funciones puras:
   el estado (S.cajas) y los giros están en app.js. */
const ECO=(()=>{
 /* precio por giro (one), pack x10 (ten) y ORO por ticket sobrante al completar (tk, mitad del giro del pack) */
 const CAT={
  elite:{n:"Élite",p:.01,one:200,ten:1800,tk:90},
  premium:{n:"Premium",p:.015,one:150,ten:1350,tk:67.5},
  basica:{n:"Básica",p:.02,one:100,ten:900,tk:45},
  global:{n:"Global",p:.015,one:100,ten:900,tk:45}};
 const CAJAS={
  n_goats:"elite",n_leyendas:"elite",d_noche:"elite",d_psg:"elite",d_arsenal:"elite",n_medio:"elite",d_world:"elite",
  n_estrellas:"premium",n_elite:"premium",n_barca:"premium",n_ac_milan:"premium",n_inter_milan:"premium",n_hala_madrid:"premium",n_boca:"premium",n_river:"premium",n_tiki:"premium",d_city:"premium",d_eng:"premium",
  n_global:"global",n_golden:"basica",d_atac:"basica",d_nat:"basica",n_navidena:"premium"};
 /* precio del pack x10 y nivel de cada caja (1 = la más cara). Es individual: no depende de la categoría */
 const X10={
  n_goats:[1,3000],n_estrellas:[2,2500],n_leyendas:[3,2250],d_psg:[4,2000],n_barca:[5,1900],n_ac_milan:[5,1900],n_inter_milan:[6,1850],
  n_medio:[7,1800],d_noche:[7,1800],d_world:[8,1750],n_boca:[9,1700],n_river:[9,1700],n_hala_madrid:[10,1650],d_arsenal:[11,1600],
  d_eng:[12,1550],n_elite:[13,1500],d_nat:[14,1400],n_tiki:[15,1300],d_atac:[16,1200],d_city:[17,1100],n_golden:[18,900],n_global:[18,900]};
 const nivel=id=>X10[id]?X10[id][0]:0;
 const LIMITE=100; /* giros válidos (ORO o ticket) sin destacado antes del giro gratis */
 const grl=p=>p.originalGrl??p.grl;
 /* peso de un destacado según GRL */
 const wd=g=>g<=87?35:g<=89?28:({90:24,91:20,92:17,93:14,94:10,95:7,96:5,97:3})[g]??3;
 /* peso de un común según GRL */
 const wc=g=>g<=74?10:g<=79?8:g<=82?6:g<=84?4.5:g<=87?3.5:g<=89?3.2:({90:3,91:2.8,92:2.6})[g]??2.4;
 /* probabilidades iniciales (en %) de toda la caja: Map id -> {prob,d} */
 function base(cat,lista,nombres){
  const T=CAT[cat].p*100,D=lista.filter(p=>nombres.includes(p.name)),C=lista.filter(p=>!nombres.includes(p.name)),
   sw=D.reduce((a,p)=>a+wd(grl(p)),0),min=Math.min(...D.map(grl)),out=new Map(),com=new Map();
  D.forEach(p=>out.set(p.id,{prob:T*wd(grl(p))/sw,d:true}));
  const mx=Math.max(...[...out.values()].map(x=>x.prob));
  /* un común con GRL dentro del rango de destacados sale como un destacado de su mismo GRL */
  const fijos=C.filter(p=>grl(p)>=min);
  fijos.forEach(p=>com.set(p.id,T*wd(grl(p))/sw));
  const resto=100-T-[...com.values()].reduce((a,x)=>a+x,0),libres=C.filter(p=>grl(p)<min),sc=libres.reduce((a,p)=>a+wc(grl(p)),0);
  libres.forEach(p=>com.set(p.id,resto*wc(grl(p))/sc));
  /* ningún común de GRL menor puede ser más difícil que un destacado */
  const bajos=libres.filter(p=>com.get(p.id)<mx);
  if(bajos.length){const set=new Set(bajos.map(p=>p.id)),otros=libres.filter(p=>!set.has(p.id));
   const extra=bajos.reduce((a,p)=>a+mx*1.01-com.get(p.id),0),so=otros.reduce((a,p)=>a+com.get(p.id),0);
   bajos.forEach(p=>com.set(p.id,mx*1.01));otros.forEach(p=>com.set(p.id,com.get(p.id)*(1-extra/so)))}
  com.forEach((prob,id)=>out.set(id,{prob,d:false}));
  return out}
 /* probabilidades actuales: cada destacado conserva la suya; la parte de los ya obtenidos pasa a los comunes.
    Caja completada -> lista vacía. */
 function actuales(cat,lista,nombres,obtenidos){
  const b=base(cat,lista,nombres),got=new Set(obtenidos);
  if(![...b].some(([id,x])=>x.d&&!got.has(id)))return[];
  let salio=0,sc=0;b.forEach((x,id)=>{if(!x.d)sc+=x.prob;else if(got.has(id))salio+=x.prob});
  const s=1+salio/sc;
  return lista.filter(p=>!(b.get(p.id).d&&got.has(p.id))).map(p=>{const x=b.get(p.id);return{p,d:x.d,prob:x.d?x.prob:x.prob*s}})}
 /* elección ponderada; u en [0,1) */
 function elegir(items,peso,u){let x=u*items.reduce((a,i)=>a+peso(i),0);for(const i of items){x-=peso(i);if(x<0)return i}return items[items.length-1]}
 const tirar=(odds,u)=>elegir(odds,o=>o.prob,u).p;
 /* giro de garantía: solo destacados pendientes, ponderados por GRL */
 const garantia=(pendientes,u)=>elegir(pendientes,p=>wd(grl(p)),u);
 /* UCoins por una carta repetida obtenida en una de estas cajas */
 const repetido=g=>g>=92?500:g>=90?350:g>=88?200:g>=85?100:g>=83?40:g>=80?25:g>=75?15:10;
 const categoria=id=>CAT[CAJAS[id]];
 function precios(cfg){for(const id in CAJAS){if(!X10[id])continue;/* Navideña: solo tickets */const c=CAT[CAJAS[id]];cfg[id]=Object.assign({},cfg[id],{one:c.one,ten:X10[id][1]})}}
 return{CAT,CAJAS,LIMITE,grl,base,actuales,tirar,garantia,repetido,categoria,precios,nivel};
})();
if(typeof module!=="undefined")module.exports=ECO;
