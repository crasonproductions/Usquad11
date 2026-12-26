/* Las leyendas nuevas usan la imagen que ese jugador ya tiene en otra caja. */
(()=>{const n=x=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
BX.n_leyendas.list.forEach(p=>{if(imgOf(p)||p.full)return;
 const o=Object.values(P).find(q=>q!==p&&!q.gs&&!q.shop&&n(q.name)===n(p.name)&&(imgOf(q)||q.full));if(!o)return;
 const u=imgOf(o)||o.full;ART.players[p.id]=u;ARTF.add(p.id)})})();
