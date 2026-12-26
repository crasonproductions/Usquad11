/* Las imágenes de cartas destacadas solo las usan las destacadas. El resto lleva la cara o, si no hay, la silueta. */
(()=>{
const VIEJAS=["leyendas","estrellas","elite","bienvenida","navidena","ultimate"];
const destacada=p=>ECO.CAJAS[p.box]?DEST[p.box].includes(p.name):p.box==="n_navidena"?p.grl>=89:!VIEJAS.includes(p.box);
const esCara=i=>/^(img\/caras|(assets\/)?comunes)\//.test(i),todos=Object.values(P);
const arte=new Set(todos.filter(destacada).map(imgOf).filter(i=>i&&!esCara(i)));
todos.forEach(p=>{if(!p.full&&!destacada(p)&&arte.has(imgOf(p)))p.retrato=(window.U11FACES||{})[p.name]||""});
go(cur,arg);
})();
