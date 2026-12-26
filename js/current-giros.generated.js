(function(){
"use strict";
const PGR=[{"name": "Harry Kane", "pos": "DC", "nat": "GB", "art": ""}, {"name": "Jamal Musiala", "pos": "MCO", "nat": "DE", "art": ""}, {"name": "Florian Wirtz", "pos": "MCO", "nat": "DE", "art": "assets/realfaces/florian-wirtz.png"}, {"name": "Alphonso Davies", "pos": "LI", "nat": "CA", "art": ""}, {"name": "Jonathan Tah", "pos": "DFC", "nat": "DE", "art": ""}, {"name": "Manuel Neuer", "pos": "POR", "nat": "DE", "art": ""}, {"name": "Joshua Kimmich", "pos": "MCD", "nat": "DE", "art": ""}, {"name": "Michael Olise", "pos": "ED", "nat": "FR", "art": ""}, {"name": "Serhou Guirassy", "pos": "DC", "nat": "GN", "art": ""}, {"name": "Nico Schlotterbeck", "pos": "DFC", "nat": "DE", "art": ""}, {"name": "Julian Ryerson", "pos": "LD", "nat": "NO", "art": ""}, {"name": "Max Beier", "pos": "DC", "nat": "DE", "art": ""}, {"name": "Robert Andrich", "pos": "MCD", "nat": "DE", "art": ""}, {"name": "Karim Adeyemi", "pos": "ED", "nat": "DE", "art": ""}, {"name": "Patrik Schick", "pos": "DC", "nat": "CZ", "art": ""}, {"name": "Granit Xhaka", "pos": "MCD", "nat": "CH", "art": "assets/realfaces/granit-xhaka.png"}, {"name": "Victor Boniface", "pos": "DC", "nat": "NG", "art": ""}, {"name": "Alejandro Grimaldo", "pos": "LI", "nat": "ES", "art": ""}, {"name": "Jarell Quansah", "pos": "DFC", "nat": "GB", "art": ""}, {"name": "Cole Palmer", "pos": "MCO", "nat": "GB", "art": "assets/realfaces/cole-palmer.png"}, {"name": "Bukayo Saka", "pos": "ED", "nat": "GB", "art": "assets/realfaces/bukayo-saka.png"}, {"name": "Declan Rice", "pos": "MCD", "nat": "GB", "art": "assets/realfaces/declan-rice.png"}, {"name": "Martin Ødegaard", "pos": "MCO", "nat": "NO", "art": "assets/realfaces/martin-ødegaard.png"}, {"name": "Erling Haaland", "pos": "DC", "nat": "NO", "art": "assets/realfaces/erling-haaland.png"}, {"name": "William Saliba", "pos": "DFC", "nat": "FR", "art": "assets/realfaces/william-saliba.png"}, {"name": "Virgil van Dijk", "pos": "DFC", "nat": "NL", "art": "assets/realfaces/virgil-van-dijk.png"}, {"name": "Trent Alexander-Arnold", "pos": "LD", "nat": "GB", "art": "assets/realfaces/trent-alexander-arnold.png"}, {"name": "Mohamed Salah", "pos": "ED", "nat": "EG", "art": ""}, {"name": "Bruno Fernandes", "pos": "MCO", "nat": "PT", "art": "assets/realfaces/bruno-fernandes.png"}, {"name": "Alexander Isak", "pos": "DC", "nat": "SE", "art": "assets/realfaces/alexander-isak.png"}, {"name": "Ollie Watkins", "pos": "DC", "nat": "GB", "art": "assets/realfaces/ollie-watkins.png"}, {"name": "Bryan Mbeumo", "pos": "ED", "nat": "CM", "art": "assets/realfaces/bryan-mbeumo.png"}, {"name": "Gabriel Martinelli", "pos": "EI", "nat": "BR", "art": "assets/realfaces/gabriel-martinelli.png"}, {"name": "Gabriel Jesus", "pos": "DC", "nat": "BR", "art": "assets/realfaces/gabriel-jesus.png"}, {"name": "Bruno Guimarães", "pos": "MC", "nat": "BR", "art": "assets/realfaces/bruno-guimarães.png"}, {"name": "Lucas Paquetá", "pos": "MCO", "nat": "BR", "art": "assets/realfaces/lucas-paquetá.png"}, {"name": "Marquinhos", "pos": "DFC", "nat": "BR", "art": "assets/realfaces/marquinhos.png"}, {"name": "Casemiro", "pos": "MCD", "nat": "BR", "art": "assets/realfaces/casemiro.png"}, {"name": "Richarlison", "pos": "DC", "nat": "BR", "art": "assets/realfaces/richarlison.png"}, {"name": "Antoine Semenyo", "pos": "ED", "nat": "GH", "art": "assets/realfaces/antoine-semenyo.png"}, {"name": "Morgan Rogers", "pos": "MCO", "nat": "GB", "art": "assets/realfaces/morgan-rogers.png"}, {"name": "Ollie Bearman", "pos": "DFC", "nat": "GB", "art": ""}, {"name": "Lautaro Martínez", "pos": "DC", "nat": "AR", "art": "assets/realfaces/lautaro-martínez.png"}, {"name": "Nicolò Barella", "pos": "MC", "nat": "IT", "art": "assets/realfaces/nicolò-barella.png"}, {"name": "Alessandro Bastoni", "pos": "DFC", "nat": "IT", "art": "assets/realfaces/alessandro-bastoni.png"}, {"name": "Federico Dimarco", "pos": "LI", "nat": "IT", "art": "assets/realfaces/federico-dimarco.png"}, {"name": "Scott McTominay", "pos": "MC", "nat": "GB", "art": "assets/realfaces/scott-mctominay.png"}, {"name": "Davide Frattesi", "pos": "MC", "nat": "IT", "art": "assets/realfaces/davide-frattesi.png"}, {"name": "Rasmus Højlund", "pos": "DC", "nat": "DK", "art": "assets/realfaces/rasmus-højlund.png"}, {"name": "Marcus Thuram", "pos": "DC", "nat": "FR", "art": "assets/realfaces/marcus-thuram.png"}, {"name": "Denzel Dumfries", "pos": "LD", "nat": "NL", "art": ""}, {"name": "Bremer", "pos": "DFC", "nat": "BR", "art": ""}, {"name": "Adrien Rabiot", "pos": "MC", "nat": "FR", "art": "assets/realfaces/adrien-rabiot.png"}, {"name": "Moise Kean", "pos": "DC", "nat": "IT", "art": "assets/realfaces/moise-kean.png"}, {"name": "Lorenzo Pellegrini", "pos": "MCO", "nat": "IT", "art": "assets/realfaces/lorenzo-pellegrini.png"}, {"name": "Kenan Yildiz", "pos": "MCO", "nat": "TR", "art": ""}, {"name": "Gianluigi Donnarumma", "pos": "POR", "nat": "IT", "art": "assets/realfaces/gianluigi-donnarumma.png"}, {"name": "Riccardo Calafiori", "pos": "DFC", "nat": "IT", "art": "assets/realfaces/riccardo-calafiori.png"}, {"name": "Andrea Cambiaso", "pos": "LD", "nat": "IT", "art": "assets/realfaces/andrea-cambiaso.png"}, {"name": "Yann Bisseck", "pos": "DFC", "nat": "DE", "art": ""}, {"name": "Lamine Yamal", "pos": "ED", "nat": "ES", "art": "assets/realfaces/lamine-yamal.png"}, {"name": "Jude Bellingham", "pos": "MCO", "nat": "GB", "art": "assets/realfaces/jude-bellingham.png"}, {"name": "Vinícius Júnior", "pos": "EI", "nat": "BR", "art": ""}, {"name": "Rodri", "pos": "MCD", "nat": "ES", "art": "assets/realfaces/rodri.png"}, {"name": "Federico Valverde", "pos": "MC", "nat": "UY", "art": ""}, {"name": "Raphinha", "pos": "ED", "nat": "BR", "art": ""}, {"name": "Pedri", "pos": "MC", "nat": "ES", "art": "assets/realfaces/pedri.png"}, {"name": "Pau Cubarsí", "pos": "DFC", "nat": "ES", "art": "assets/realfaces/pau-cubarsí.png"}, {"name": "Robert Lewandowski", "pos": "DC", "nat": "PL", "art": "assets/realfaces/robert-lewandowski.png"}, {"name": "Ronald Araújo", "pos": "DFC", "nat": "UY", "art": ""}, {"name": "Rodrygo", "pos": "ED", "nat": "BR", "art": ""}, {"name": "Julián Álvarez", "pos": "DC", "nat": "AR", "art": "assets/realfaces/julián-álvarez.png"}, {"name": "Antoine Griezmann", "pos": "SD", "nat": "FR", "art": "assets/realfaces/antoine-griezmann.png"}, {"name": "Álex Baena", "pos": "MCO", "nat": "ES", "art": ""}, {"name": "Nico Williams", "pos": "EI", "nat": "ES", "art": ""}, {"name": "Fermin Lopez", "pos": "MC", "nat": "ES", "art": ""}, {"name": "Marc-André ter Stegen", "pos": "POR", "nat": "DE", "art": ""}, {"name": "Iñaki Peña", "pos": "POR", "nat": "ES", "art": ""}, {"name": "Ousmane Dembélé", "pos": "ED", "nat": "FR", "art": "assets/realfaces/ousmane-dembélé.png"}, {"name": "Désiré Doué", "pos": "ED", "nat": "FR", "art": "assets/realfaces/désiré-doué.png"}, {"name": "Vitinha", "pos": "MC", "nat": "PT", "art": ""}, {"name": "Achraf Hakimi", "pos": "LD", "nat": "MA", "art": "assets/realfaces/achraf-hakimi.png"}, {"name": "Nuno Mendes", "pos": "LI", "nat": "PT", "art": "assets/realfaces/nuno-mendes.png"}, {"name": "João Neves", "pos": "MC", "nat": "PT", "art": "assets/realfaces/joão-neves.png"}, {"name": "Bradley Barcola", "pos": "EI", "nat": "FR", "art": "assets/realfaces/bradley-barcola.png"}, {"name": "Lucas Chevalier", "pos": "POR", "nat": "FR", "art": "assets/realfaces/lucas-chevalier.png"}, {"name": "Khvicha Kvaratskhelia", "pos": "EI", "nat": "GE", "art": "assets/realfaces/khvicha-kvaratskhelia.png"}, {"name": "Warren Zaïre-Emery", "pos": "MC", "nat": "FR", "art": "assets/realfaces/warren-zaïre-emery.png"}, {"name": "Willian Pacho", "pos": "DFC", "nat": "EC", "art": "assets/realfaces/willian-pacho.png"}, {"name": "Lucas Hernández", "pos": "DFC", "nat": "FR", "art": "assets/realfaces/lucas-hernández.png"}, {"name": "Randal Kolo Muani", "pos": "DC", "nat": "FR", "art": "assets/realfaces/randal-kolo-muani.png"}, {"name": "Hugo Ekitike", "pos": "DC", "nat": "FR", "art": ""}, {"name": "Mike Maignan", "pos": "POR", "nat": "FR", "art": "assets/realfaces/mike-maignan.png"}, {"name": "Aurélien Tchouaméni", "pos": "MCD", "nat": "FR", "art": ""}, {"name": "Eduardo Camavinga", "pos": "MC", "nat": "FR", "art": ""}, {"name": "Theo Hernández", "pos": "LI", "nat": "FR", "art": ""}, {"name": "Cody Gakpo", "pos": "EI", "nat": "NL", "art": "assets/realfaces/cody-gakpo.png"}, {"name": "Xavi Simons", "pos": "MCO", "nat": "NL", "art": "assets/realfaces/xavi-simons.png"}, {"name": "Joshua Zirkzee", "pos": "DC", "nat": "NL", "art": "assets/realfaces/joshua-zirkzee.png"}, {"name": "Ryan Gravenberch", "pos": "MC", "nat": "NL", "art": "assets/realfaces/ryan-gravenberch.png"}, {"name": "Virgil Ghiță", "pos": "DFC", "nat": "RO", "art": ""}, {"name": "Tijjani Reijnders", "pos": "MC", "nat": "NL", "art": "assets/realfaces/tijjani-reijnders.png"}, {"name": "Johan Bakayoko", "pos": "ED", "nat": "BE", "art": ""}, {"name": "Ibrahim Maiza", "pos": "MCO", "nat": "DZ", "art": ""}, {"name": "Victor Gyokeres", "pos": "DC", "nat": "SE", "art": ""}, {"name": "Martin Zubimendi", "pos": "MCD", "nat": "ES", "art": ""}, {"name": "Mikel Oyarzabal", "pos": "SD", "nat": "ES", "art": ""}, {"name": "David Raya", "pos": "POR", "nat": "ES", "art": "assets/realfaces/david-raya.png"}, {"name": "Martin Ødegaard", "pos": "MCO", "nat": "NO", "art": "assets/realfaces/martin-ødegaard.png"}, {"name": "Enzo Fernández", "pos": "MC", "nat": "AR", "art": "assets/realfaces/enzo-fernández.png"}, {"name": "Alexis Mac Allister", "pos": "MC", "nat": "AR", "art": "assets/realfaces/alexis-mac-allister.png"}, {"name": "Sofyan Amrabat", "pos": "MCD", "nat": "MA", "art": ""}, {"name": "Moisés Caicedo", "pos": "MCD", "nat": "EC", "art": "assets/realfaces/moisés-caicedo.png"}, {"name": "Mateo Retegui", "pos": "DC", "nat": "IT", "art": "assets/realfaces/mateo-retegui.png"}, {"name": "Giacomo Raspadori", "pos": "SD", "nat": "IT", "art": "assets/realfaces/giacomo-raspadori.png"}, {"name": "Nico Paz", "pos": "MCO", "nat": "AR", "art": "assets/realfaces/nico-paz.png"}, {"name": "Valentín Carboni", "pos": "MCO", "nat": "AR", "art": ""}, {"name": "José María Giménez", "pos": "DFC", "nat": "UY", "art": ""}, {"name": "Lisandro Martínez", "pos": "DFC", "nat": "AR", "art": "assets/realfaces/lisandro-martínez.png"}, {"name": "Enzo Millot", "pos": "MC", "nat": "FR", "art": "assets/realfaces/enzo-millot.png"}, {"name": "Keeper Saar", "pos": "POR", "nat": "DE", "art": ""}];

const excluded=new Set(["bienvenida","bundle","potw","n_regalo","navidad","mkt","tienda","pas","chr","n_golden","n_navidena","n_goats","n_leyendas","n_estrellas"]);
const exactArt={
"Gleison Bremer":"assets/realfaces/gleison-bremer.png","Bremer":"assets/realfaces/gleison-bremer.png",
"Raphinha":"assets/realfaces/raphinha.png","Rodrygo":"assets/realfaces/rodrygo.png",
"Yann Bisseck":"assets/realfaces/yann-bisseck.png","Denzel Dumfries":"assets/realfaces/denzel-dumfries.png",
"Vinícius Júnior":"assets/realfaces/vinicius-junior.png","Harry Kane":"assets/realfaces/harry-kane.png",
"Jamal Musiala":"assets/realfaces/jamal-musiala.png","Alphonso Davies":"assets/realfaces/alphonso-davies.png",
"Jonathan Tah":"assets/realfaces/jonathan-tah.png","Manuel Neuer":"assets/realfaces/manuel-neuer.png",
"Joshua Kimmich":"assets/realfaces/joshua-kimmich.png","Michael Olise":"assets/realfaces/michael-olise.png",
"Serhou Guirassy":"assets/realfaces/serhou-guirassy.png","Nico Schlotterbeck":"assets/realfaces/nico-schlotterbeck.png",
"Julian Ryerson":"assets/realfaces/julian-ryerson.png","Max Beier":"assets/realfaces/max-beier.png",
"Robert Andrich":"assets/realfaces/robert-andrich.png","Karim Adeyemi":"assets/realfaces/karim-adeyemi.png",
"Patrik Schick":"assets/realfaces/patrik-schick.png","Victor Boniface":"assets/realfaces/victor-boniface.png",
"Alejandro Grimaldo":"assets/realfaces/alejandro-grimaldo.png","Jarell Quansah":"assets/realfaces/jarell-quansah.png",
"Mohamed Salah":"assets/realfaces/mohamed-salah.png","Ollie Bearman":"assets/realfaces/ollie-bearman.png",
"Denzel Dumfries":"assets/realfaces/denzel-dumfries.png","Kenan Yildiz":"assets/realfaces/kenan-yildiz.png",
"Max Beier":"assets/realfaces/max-beier.png","Karim Adeyemi":"assets/realfaces/karim-adeyemi.png",
"Michael Olise":"assets/realfaces/michael-olise.png","Alejandro Grimaldo":"assets/realfaces/alejandro-grimaldo.png",
"Serhou Guirassy":"assets/realfaces/serhou-guirassy.png","Álex Baena":"assets/realfaces/alex-baena.png",
"Valentin Carboni":"assets/realfaces/valentin-carboni.png","José María Giménez":"assets/realfaces/jose-maria-gimenez.png",
"Valverde":"assets/realfaces/federico-valverde.png","Federico Valverde":"assets/realfaces/federico-valverde.png"
};
const norm=v=>String(v||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const faceMap=window.U11_REAL_FACES||{};
const faceIndex={};
Object.entries(faceMap).forEach(([n,v])=>{faceIndex[norm(n)]=v});
function faceFor(q){
 const art=exactArt[q.name];
 if(art)return art;
 if(q.art)return q.art;
 return faceIndex[norm(q.name)]||faceIndex[norm(q.sn)]||null;
}
const SAFE=[
["Harry Kane","DC","GB","assets/realfaces/harry-kane.png"],["Jamal Musiala","MCO","DE","assets/realfaces/jamal-musiala.png"],
["Florian Wirtz","MCO","DE","assets/realfaces/florian-wirtz.png"],["Alphonso Davies","LI","CA","assets/realfaces/alphonso-davies.png"],
["Jonathan Tah","DFC","DE","assets/realfaces/jonathan-tah.png"],["Manuel Neuer","POR","DE","assets/realfaces/manuel-neuer.png"],
["Joshua Kimmich","MCD","DE","assets/realfaces/joshua-kimmich.png"],["Michael Olise","ED","FR","assets/realfaces/michael-olise.png"],
["Serhou Guirassy","DC","GN","assets/realfaces/serhou-guirassy.png"],["Nico Schlotterbeck","DFC","DE","assets/realfaces/nico-schlotterbeck.png"],
["Julian Ryerson","LD","NO","assets/realfaces/julian-ryerson.png"],["Max Beier","DC","DE","assets/realfaces/max-beier.png"],
["Robert Andrich","MCD","DE","assets/realfaces/robert-andrich.png"],["Patrik Schick","DC","CZ","assets/realfaces/patrik-schick.png"],
["Victor Boniface","DC","NG","assets/realfaces/victor-boniface.png"],["Cole Palmer","MCO","GB","assets/realfaces/cole-palmer.png"],
["Bukayo Saka","ED","GB","assets/realfaces/bukayo-saka.png"],["Declan Rice","MCD","GB","assets/realfaces/declan-rice.png"],
["Martin Ødegaard","MCO","NO","assets/realfaces/martin-ødegaard.png"],["Erling Haaland","DC","NO","assets/realfaces/erling-haaland.png"],
["William Saliba","DFC","FR","assets/realfaces/william-saliba.png"],["Virgil van Dijk","DFC","NL","assets/realfaces/virgil-van-dijk.png"],
["Trent Alexander-Arnold","LD","GB","assets/realfaces/trent-alexander-arnold.png"],["Bruno Fernandes","MCO","PT","assets/realfaces/bruno-fernandes.png"],
["Alexander Isak","DC","SE","assets/realfaces/alexander-isak.png"],["Ollie Watkins","DC","GB","assets/realfaces/ollie-watkins.png"],
["Bryan Mbeumo","ED","CM","assets/realfaces/bryan-mbeumo.png"],["Gabriel Martinelli","EI","BR","assets/realfaces/gabriel-martinelli.png"],
["Gabriel Jesus","DC","BR","assets/realfaces/gabriel-jesus.png"],["Bruno Guimarães","MC","BR","assets/realfaces/bruno-guimarães.png"],
["Marquinhos","DFC","BR","assets/realfaces/marquinhos.png"],["Casemiro","MCD","BR","assets/realfaces/casemiro.png"],
["Richarlison","DC","BR","assets/realfaces/richarlison.png"],["Morgan Rogers","MCO","GB","assets/realfaces/morgan-rogers.png"],
["Lautaro Martínez","DC","AR","assets/realfaces/lautaro-martínez.png"],["Nicolò Barella","MC","IT","assets/realfaces/nicolò-barella.png"],
["Alessandro Bastoni","DFC","IT","assets/realfaces/alessandro-bastoni.png"],["Federico Dimarco","LI","IT","assets/realfaces/federico-dimarco.png"],
["Scott McTominay","MC","GB","assets/realfaces/scott-mctominay.png"],["Davide Frattesi","MC","IT","assets/realfaces/davide-frattesi.png"],
["Rasmus Højlund","DC","DK","assets/realfaces/rasmus-højlund.png"],["Marcus Thuram","DC","FR","assets/realfaces/marcus-thuram.png"],
["Denzel Dumfries","LD","NL","assets/realfaces/denzel-dumfries.png"],["Gleison Bremer","DFC","BR","assets/realfaces/gleison-bremer.png"],
["Adrien Rabiot","MC","FR","assets/realfaces/adrien-rabiot.png"],["Moise Kean","DC","IT","assets/realfaces/moise-kean.png"],
["Gianluigi Donnarumma","POR","IT","assets/realfaces/gianluigi-donnarumma.png"],["Riccardo Calafiori","DFC","IT","assets/realfaces/riccardo-calafiori.png"],
["Andrea Cambiaso","LD","IT","assets/realfaces/andrea-cambiaso.png"],["Yann Bisseck","DFC","DE","assets/realfaces/yann-bisseck.png"],
["Lamine Yamal","ED","ES","assets/realfaces/lamine-yamal.png"],["Jude Bellingham","MCO","GB","assets/realfaces/jude-bellingham.png"],
["Vinícius Júnior","EI","BR","assets/realfaces/vinicius-junior.png"],["Rodri","MCD","ES","assets/realfaces/rodri.png"],
["Raphinha","ED","BR","assets/realfaces/raphinha.png"],["Pedri","MC","ES","assets/realfaces/pedri.png"],
["Pau Cubarsí","DFC","ES","assets/realfaces/pau-cubarsí.png"],["Robert Lewandowski","DC","PL","assets/realfaces/robert-lewandowski.png"],
["Rodrygo","ED","BR","assets/realfaces/rodrygo.png"],["Julián Álvarez","DC","AR","assets/realfaces/julián-álvarez.png"],
["Antoine Griezmann","SD","FR","assets/realfaces/antoine-griezmann.png"],["Álex Baena","MCO","ES","assets/realfaces/alex-baena.png"],
["Ousmane Dembélé","ED","FR","assets/realfaces/ousmane-dembélé.png"],["Achraf Hakimi","LD","MA","assets/realfaces/achraf-hakimi.png"],
["Nuno Mendes","LI","PT","assets/realfaces/nuno-mendes.png"],["João Neves","MC","PT","assets/realfaces/joão-neves.png"],
["Bradley Barcola","EI","FR","assets/realfaces/bradley-barcola.png"],["Lucas Chevalier","POR","FR","assets/realfaces/lucas-chevalier.png"],
["Khvicha Kvaratskhelia","EI","GE","assets/realfaces/khvicha-kvaratskhelia.png"],["Warren Zaïre-Emery","MC","FR","assets/realfaces/warren-zaïre-emery.png"],
["Willian Pacho","DFC","EC","assets/realfaces/willian-pacho.png"],["Lucas Hernández","DFC","FR","assets/realfaces/lucas-hernández.png"],
["Mike Maignan","POR","FR","assets/realfaces/mike-maignan.png"],["Cody Gakpo","EI","NL","assets/realfaces/cody-gakpo.png"],
["Xavi Simons","MCO","NL","assets/realfaces/xavi-simons.png"],["Joshua Zirkzee","DC","NL","assets/realfaces/joshua-zirkzee.png"],
["Ryan Gravenberch","MC","NL","assets/realfaces/ryan-gravenberch.png"],["Tijjani Reijnders","MC","NL","assets/realfaces/tijjani-reijnders.png"],
["David Raya","POR","ES","assets/realfaces/david-raya.png"],["Enzo Fernández","MC","AR","assets/realfaces/enzo-fernández.png"],
["Alexis Mac Allister","MC","AR","assets/realfaces/alexis-mac-allister.png"],["Moisés Caicedo","MCD","EC","assets/realfaces/moisés-caicedo.png"],
["Mateo Retegui","DC","IT","assets/realfaces/mateo-retegui.png"],["Giacomo Raspadori","SD","IT","assets/realfaces/giacomo-raspadori.png"],
["Nico Paz","MCO","AR","assets/realfaces/nico-paz.png"],["Lisandro Martínez","DFC","AR","assets/realfaces/lisandro-martínez.png"],
["Enzo Millot","MC","FR","assets/realfaces/enzo-millot.png"]
].map(([name,pos,nat,art])=>({q:{name,pos,nat,sn:name.split(" ").slice(-1)[0]},art}));
const POP=SAFE;
let i=0;
Object.values(BX).forEach(b=>{
 if(!Array.isArray(b.list)||excluded.has(b.id))return;
 b.list.forEach(p=>{
  if(p.grl<75||p.grl>84)return;
  const entry=POP.length?POP[(i++)%POP.length]:null;
  if(!entry)return;
  const q=entry.q;
  p.name=q.name;p.sn=q.name.split(" ").slice(-1)[0];p.pos=q.pos;p.sec=SEC[q.pos]||[];
  p.nat=q.nat;p.real=1;p.slug=q.name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const art=entry.art;
  if(art){ART.players[p.id]=art;ARTF.add(p.id)}
  else{delete ART.players[p.id];ARTF.delete(p.id)}
 });
});
})();
