
/* ===== ARTE: pegá acá las URLs de tus imágenes definitivas ===== */
const MBI="assets/hero.webp";
/* ARTE · retratos por jugador. Clave = slug del nombre (ej. "pele", "kylian-mbappe"); valor = URL o data-URI.
   Para sumar un retrato: agregá "slug":"https://…" en ART.players. Si falta, la carta muestra la silueta.
   Los 6 retratos de Leyendas son recortes de las cartas originales (sin texto, escudo ni estrellas incrustados). */
const ART={hero:MBI,players:{"tienda:best":"assets/tienda-best.jpg","tienda:adams":"assets/tienda-adams.jpg","tienda:casillas":"assets/tienda-casillas.jpg","kylian-mbappe":MBI,"pele":"assets/pele.jpg","garrincha":"assets/garrincha.webp","johan-cruyff":"assets/johan-cruyff.jpg","michel-platini":"assets/michel-platini.jpg","franz-beckenbauer":"assets/franz-beckenbauer.jpg","alfredo-di-stefano":"assets/alfredo-di-stefano.jpg"}};
/* ===== DATOS (única fuente de jugadores y cajas) ===== */
const R=["leyenda","epica","especial","normal"],RL={normal:"Común",especial:"Especial",epica:"Épico",leyenda:"Leyenda",ultimate:"Élite"},W={normal:55,especial:30,epica:11,leyenda:3.5,ultimate:1.8},RK={ultimate:5,leyenda:4,epica:3,especial:2,normal:1};
const BOXES=[{"id":"leyendas","n":"Leyendas","c":["#facc15","#713f12"],"ic":"👑","comp":[15,25,35,25],"hl":[["Pelé","DC","leyenda",101,101,"BR"],["Alfredo Di Stéfano","DC","leyenda",93,97,"AR"],["Garrincha","ED","leyenda",92,96,"BR"],["Johan Cruyff","DC","leyenda",94,97,"NL"],["Michel Platini","MCO","leyenda",92,96,"FR"],["Franz Beckenbauer","DFC","leyenda",94,98,"DE"]]},{"id":"estrellas","n":"Estrellas","c":["#38bdf8","#312e81"],"ic":"⭐","comp":[3,12,35,50],"hl":[["Kylian Mbappé","DC","leyenda",94,98,"FR"],["Erling Haaland","DC","leyenda",93,98,"NO"],["Lamine Yamal","ED","leyenda",91,98,"ES"],["Khvicha Kvaratskhelia","EI","epica",86,94,"GE"],["Jude Bellingham","MC","epica",89,94,"GB"],["Pau Cubarsí","DFC","epica",85,93,"ES"]]},{"id":"elite","n":"Élite","c":["#ef4444","#450a0a"],"ic":"🔥","comp":[10,15,15,10],"hl":[["Romário","DC","leyenda",94,98,"BR"],["Karl-Heinz Rummenigge","DC","leyenda",92,96,"DE"],["Clarence Seedorf","MC","epica",87,91,"NL"],["Fernando Redondo","MCD","epica",87,91,"AR"],["Alessandro Nesta","DFC","leyenda",93,98,"IT"]]},{"id":"bienvenida","n":"Bienvenida","c":["#34d399","#064e3b"],"ic":"🎉","comp":[3,5,12,10],"hl":[["Dida","POR","especial",82,87,"BR"],["Carles Puyol","DFC","leyenda",91,94,"ES"],["Javier Zanetti","LD","epica",86,91,"AR"],["David Silva","MCO","leyenda",90,94,"ES"],["Samuel Eto’o","DC","leyenda",91,96,"CM"]]},{"id":"navidena","n":"Navideña","c":["#f87171","#14532d"],"ic":"🎄","comp":[8,12,12,8],"hl":[["Gianluigi Buffon","POR","leyenda",93,96,"IT"],["Sergio Ramos","DFC","leyenda",92,95,"ES"],["Juninho Pernambucano","MCO","epica",87,91,"BR"],["Mesut Özil","MCO","epica",87,93,"DE"],["Gabriel Batistuta","DC","leyenda",93,97,"AR"],["Francesco Totti","MCO","leyenda",93,97,"IT"]]},{"id":"ultimate","n":"Ultimate","c":["#fde68a","#27272a"],"ic":"💎","comp":[15,7,3,0],"hl":[["Diego Maradona","MCO","leyenda",100,101,"AR"],["Ronaldo Nazário","DC","leyenda",99,101,"BR"],["Neymar Jr.","EI","leyenda",96,98,"BR"],["Zinedine Zidane","MCO","leyenda",98,98,"FR"],["Paolo Maldini","DFC","leyenda",97,98,"IT"]]}];
const REAL={"leyendas":{"leyenda":"Lev Yashin|POR|RU|91|95;Bobby Charlton|MCO|GB|91|96;Eusébio|DC|PT|92|96;Ferenc Puskás|DC|HU|92|97;Gerd Müller|DC|DE|93|96;Lothar Matthäus|MC|DE|91|96;Marco van Basten|DC|NL|92|95;Roberto Baggio|SD|IT|91|95;Paolo Rossi|DC|IT|90|95","epica":"Franco Baresi|DFC|IT|88|92;Cafu|LD|BR|87|92;Roberto Carlos|LI|BR|87|93;Gaetano Scirea|DFC|IT|87|91;Rui Costa|MCO|PT|86|90;Deco|MCO|PT|86|90;Gianfranco Zola|SD|IT|86|90;Patrick Kluivert|DC|NL|85|90;Edgar Davids|MCD|NL|85|89;Steven Gerrard|MC|GB|88|92;Frank Lampard|MC|GB|87|93;Dennis Bergkamp|SD|NL|88|94;Rivaldo|MCO|BR|88|92;Raúl|DC|ES|87|91;Hristo Stoichkov|DC|BG|87|91;George Best|ED|GB|88|93;Kenny Dalglish|SD|GB|86|90;Michael Laudrup|MCO|DK|87|92;Matthias Sammer|DFC|DE|86|91;Peter Schmeichel|POR|DK|87|92;Iker Casillas|POR|ES|88|92;Oliver Kahn|POR|DE|88|94;Claude Makélélé|MCD|FR|85|90;Lilian Thuram|DFC|FR|85|90;Patrick Vieira|MC|FR|86|91","especial":"Ruud Gullit|MCO|NL|84|90;Rudi Völler|DC|DE|81|87;Gary Lineker|DC|GB|82|87;Zico|MCO|BR|84|90;Sócrates|MC|BR|83|89;Jairzinho|ED|BR|82|87;Rivellino|MI|BR|83|89;Carlos Alberto Torres|LD|BR|82|86;Gianni Rivera|MCO|IT|82|87;Dino Zoff|POR|IT|83|89;Gordon Banks|POR|GB|83|88;Bobby Moore|DFC|GB|84|89;Jürgen Klinsmann|DC|DE|82|88;Andreas Brehme|LI|DE|81|86;Paul Breitner|LI|DE|81|87;Sepp Maier|POR|DE|81|86;Hugo Sánchez|DC|MX|82|86;Enzo Francescoli|SD|UY|82|86;Obdulio Varela|MCD|UY|80|86;Mario Kempes|DC|AR|83|88;Daniel Passarella|DFC|AR|82|86;Osvaldo Ardiles|MC|AR|80|84;Ubaldo Fillol|POR|AR|80|84;Juan Román Riquelme|MCO|AR|83|87;Hernán Crespo|DC|AR|81|87;Juan Sebastián Verón|MC|AR|80|86;Diego Simeone|MC|AR|81|87;Pablo Aimar|MCO|AR|81|87;Roberto Ayala|DFC|AR|82|88;Carlos Valderrama|MCO|CO|82|86;René Higuita|POR|CO|80|86;Iván Zamorano|DC|CL|81|85;Elías Figueroa|DFC|CL|83|89;Teófilo Cubillas|MCO|PE|81|86;George Weah|DC|LR|83|87","normal":"Fernando Hierro|DFC|ES|78|84;Emilio Butragueño|DC|ES|77|84;Pep Guardiola|MCD|ES|77|83;Luis Enrique|MC|ES|76|83;Gaizka Mendieta|MD|ES|72|79;Fernando Morientes|DC|ES|73|79;Roy Keane|MCD|IE|78|84;Peter Beardsley|SD|GB|74|80;Ian Rush|DC|GB|76|81;Alan Shearer|DC|GB|78|83;Ryan Giggs|MI|GB|79|84;Paul Scholes|MC|GB|79|84;Gianluca Zambrotta|LD|IT|74|80;Fabio Cannavaro|DFC|IT|79|84;Gennaro Gattuso|MCD|IT|73|79;Alessandro Del Piero|SD|IT|79|84;Christian Vieri|DC|IT|75|80;Gianluca Vialli|DC|IT|74|81;Roberto Mancini|SD|IT|73|80;Dejan Savićević|MCO|ME|74|80;Predrag Mijatović|DC|ME|72|79;Davor Šuker|DC|HR|74|80;Zvonimir Boban|MCO|HR|71|76;Robert Prosinečki|MC|HR|70|76;Jari Litmanen|SD|FI|73|78"},"estrellas":{"epica":"Vinícius Júnior|EI|BR|88|94;Rodri|MCD|ES|88|93;Florian Wirtz|MCO|DE|86|94;Jamal Musiala|MCO|DE|87|94;Bukayo Saka|ED|GB|86|94;Pedri|MC|ES|86|94;Phil Foden|MCO|GB|86|94;Rúben Dias|DFC|PT|87|91;Federico Valverde|MC|UY|87|94","especial":"Cole Palmer|MCO|GB|84|90;Vitinha|MC|PT|82|89;Lautaro Martínez|DC|AR|84|90;Julián Álvarez|DC|AR|83|90;Victor Osimhen|DC|NG|82|89;William Saliba|DFC|FR|84|90;Achraf Hakimi|LD|MA|83|89;Alphonso Davies|LI|CA|82|90;Mohamed Salah|ED|EG|84|88;Harry Kane|DC|GB|84|89;Kevin De Bruyne|MCO|BE|84|90;Virgil van Dijk|DFC|NL|84|88;Thibaut Courtois|POR|BE|84|88;Alisson Becker|POR|BR|84|89;Raphinha|ED|BR|83|88;Rodrygo|ED|BR|82|89;Bernardo Silva|MCO|PT|83|87;Bruno Fernandes|MCO|PT|82|87;Rafael Leão|EI|PT|82|90;Martin Ødegaard|MCO|NO|83|89;Declan Rice|MCD|GB|83|87;Joshua Kimmich|MCD|DE|83|87;Antonio Rüdiger|DFC|DE|81|85;Marc-André ter Stegen|POR|DE|82|86;Alexis Mac Allister|MC|AR|82|90;Enzo Fernández|MC|AR|81|89;Emiliano Martínez|POR|AR|83|89;Cristian Romero|DFC|AR|82|88;Nico Williams|EI|ES|82|90;Dani Olmo|MCO|ES|81|89;Gavi|MC|ES|80|89;Frenkie de Jong|MC|NL|81|85;Théo Hernández|LI|FR|80|84;Ousmane Dembélé|ED|FR|82|87;Jules Koundé|LD|FR|80|86","normal":"Alexander Isak|DC|SE|79|84;Ollie Watkins|DC|GB|74|81;Bryan Mbeumo|ED|CM|76|84;Rasmus Højlund|DC|DK|68|76;Gabriel Martinelli|EI|BR|75|80;Gabriel Jesus|DC|BR|73|78;Gabriel Magalhães|DFC|BR|79|84;Bruno Guimarães|MC|BR|77|82;Lucas Paquetá|MCO|BR|75|84;Éder Militão|DFC|BR|76|82;Marquinhos|DFC|BR|78|83;Casemiro|MCD|BR|75|82;Ederson|POR|BR|78|84;Richarlison|DC|BR|72|79;Federico Chiesa|ED|IT|72|78;Nicolò Barella|MC|IT|78|84;Gianluigi Donnarumma|POR|IT|79|84;Alessandro Bastoni|DFC|IT|78|84;Sandro Tonali|MC|IT|74|83;Mateo Retegui|DC|IT|69|77;Dušan Vlahović|DC|RS|72|77;Sergej Milinković-Savić|MC|RS|74|79;Aleksandar Mitrović|DC|RS|67|72;Luka Modrić|MC|HR|79|84;Joško Gvardiol|DFC|HR|78|84;Mateo Kovačić|MC|HR|75|82;Robert Lewandowski|DC|PL|79|84;Wojciech Szczęsny|POR|PL|70|77;Piotr Zieliński|MC|PL|73|79;Son Heung-min|EI|KR|78|84;Kim Min-jae|DFC|KR|76|81;Takefusa Kubo|ED|JP|72|81;Kaoru Mitoma|EI|JP|71|76;Takehiro Tomiyasu|DFC|JP|68|73;Christian Pulisic|ED|US|73|78;Weston McKennie|MC|US|66|72;Sadio Mané|EI|SN|76|81;Kalidou Koulibaly|DFC|SN|74|81;Édouard Mendy|POR|SN|72|79;Riyad Mahrez|ED|DZ|74|80;Luis Díaz|EI|CO|77|82;James Rodríguez|MCO|CO|71|76;Darwin Núñez|DC|UY|73|82;Ronald Araújo|DFC|UY|77|84;Rodrigo Bentancur|MC|UY|72|77;Mikel Oyarzabal|DC|ES|76|83;Álvaro Morata|DC|ES|72|77;Unai Simón|POR|ES|74|79;Dani Carvajal|LD|ES|77|82;Rodrigo De Paul|MC|AR|75|81"},"elite":{"leyenda":"Andriy Shevchenko|DC|UA|91|94;Eric Cantona|SD|FR|90|95;Giorgio Chiellini|DFC|IT|91|96;Philipp Lahm|LD|DE|92|96;Xabi Alonso|MCD|ES|91|94;Didier Drogba|DC|CI|91|96;John Terry|DFC|GB|90|93","epica":"Sergio Busquets|MCD|ES|88|92;Gerard Piqué|DFC|ES|86|91;Dani Alves|LD|BR|88|92;Marcelo|LI|BR|87|91;Toni Kroos|MC|DE|89|94;Bastian Schweinsteiger|MC|DE|86|92;Arjen Robben|ED|NL|88|94;Wesley Sneijder|MCO|NL|86|92;Robin van Persie|DC|NL|86|90;Nemanja Vidić|DFC|RS|86|91;Edwin van der Sar|POR|NL|86|92;Petr Čech|POR|CZ|87|91;Carlos Tevez|SD|AR|85|89","especial":"Javier Mascherano|MCD|AR|83|88;Esteban Cambiasso|MC|AR|81|85;Diego Milito|DC|AR|82|87;Walter Samuel|DFC|AR|82|86;Gonzalo Higuaín|DC|AR|82|86;Ángel Di María|ED|AR|84|88;Sergio Agüero|DC|AR|84|90;Edinson Cavani|DC|UY|83|87;Luis Suárez|DC|UY|84|89;Diego Godín|DFC|UY|83|88;Diego Forlán|SD|UY|82|88;Fernando Torres|DC|ES|83|88;David Villa|DC|ES|83|87;Cesc Fàbregas|MC|ES|82|86;Juan Mata|MCO|ES|80|86","normal":"Yaya Touré|MC|CI|79|84;Vincent Kompany|DFC|BE|78|84;Eden Hazard|EI|BE|79|84;Samir Nasri|MCO|FR|74|79;Franck Ribéry|EI|FR|78|83;Karim Benzema|DC|FR|79|84;Hugo Lloris|POR|FR|75|82;Patrice Evra|LI|FR|72|78;Gareth Bale|ED|GB|77|84;Joe Hart|POR|GB|68|73"},"bienvenida":{"epica":"Manuel Neuer|POR|DE|88|94;Thomas Müller|SD|DE|85|89;Marco Reus|MCO|DE|85|90;Thiago Silva|DFC|BR|87|92","especial":"Antoine Griezmann|SD|FR|83|87;Olivier Giroud|DC|FR|80|86;N'Golo Kanté|MCD|FR|83|89;Paul Pogba|MC|FR|81|86;Raphaël Varane|DFC|FR|82|88;Aurélien Tchouaméni|MCD|FR|80|87;Eduardo Camavinga|MC|FR|80|89;Mike Maignan|POR|FR|81|87;Ferland Mendy|LI|FR|80|84;Marcus Rashford|EI|GB|80|84;Kyle Walker|LD|GB|81|87","normal":"Jordan Pickford|POR|GB|72|79;John Stones|DFC|GB|76|83;Trent Alexander-Arnold|LD|GB|78|83;Jack Grealish|EI|GB|74|81;Mason Mount|MCO|GB|70|77;Jordan Henderson|MC|GB|71|76;Raheem Sterling|EI|GB|73|80;Kieran Trippier|LD|GB|72|78;Jarrod Bowen|ED|GB|72|77;Luke Shaw|LI|GB|71|76"},"navidena":{"leyenda":"Michael Ballack|MC|DE|90|93;Jean-Pierre Papin|DC|FR|90|94;Lúcio|DFC|BR|90|93;Bebeto|DC|BR|90|93","epica":"Rafael Márquez|DFC|MX|85|89;Claudio Taffarel|POR|BR|85|90;Dunga|MCD|BR|85|91;Cuauhtémoc Blanco|SD|MX|85|91;Álvaro Recoba|SD|UY|86|90;Ariel Ortega|MCO|AR|86|91;Claudio Caniggia|ED|AR|85|90;Gabriel Heinze|LI|AR|85|90;Javier Saviola|DC|AR|85|90;Paolo Montero|DFC|UY|85|91","especial":"Martín Palermo|DC|AR|82|86;Pablo Zabaleta|LD|AR|82|87;Gabriel Milito|DFC|AR|81|85;Fernando Gago|MC|AR|80|85;Éver Banega|MCO|AR|81|87;Lucho González|MC|AR|80|85;Roque Santa Cruz|DC|PY|80|86;José Luis Chilavert|POR|PY|83|89;Keylor Navas|POR|CR|82|88;Javier Hernández|DC|MX|82|86;Hirving Lozano|EI|MX|82|88;Giovani dos Santos|SD|MX|80|85","normal":"Guillermo Ochoa|POR|MX|72|78;Edson Álvarez|MCD|MX|73|79;Raúl Jiménez|DC|MX|72|77;Santiago Giménez|DC|MX|74|84;Alexis Sánchez|EI|CL|76|81;Arturo Vidal|MC|CL|74|79;Claudio Bravo|POR|CL|70|76;Gary Medel|DFC|CL|68|74"},"ultimate":{"ultimate":"Lionel Messi|ED|AR|100|101;Cristiano Ronaldo|DC|PT|98|98;Ronaldinho|MCO|BR|97|98;Xavi Hernández|MC|ES|96|98;Andrés Iniesta|MC|ES|96|98;Thierry Henry|DC|FR|96|98;Andrea Pirlo|MCD|IT|95|97;Kaká|MCO|BR|95|98;Zlatan Ibrahimović|DC|SE|95|98;Wayne Rooney|SD|GB|95|98","epica":"Gheorghe Hagi|MCO|RO|87|92;Jay-Jay Okocha|MCO|NG|86|90;Nwankwo Kanu|DC|NG|85|91;Roger Milla|DC|CM|85|91;Abedi Pelé|MCO|GH|86|90;Michael Owen|DC|GB|87|91;Rio Ferdinand|DFC|GB|88|93","especial":"Fabien Barthez|POR|FR|82|88;Marcel Desailly|DFC|FR|83|88;Emmanuel Petit|MC|FR|80|84"}};
const rng=s=>{let a=0;for(const c of s)a=Math.imul(a^c.charCodeAt(0),16777619);return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};

const RR=g=>g>=95?"ultimate":g>=90?"leyenda":g>=85?"epica":g>=80?"especial":"normal",L=x=>x.split(";").filter(Boolean).length;
const POOL=[];BOXES.forEach(b=>b.hl.forEach(h=>POOL.push({n:h[0],p:h[1],t:h[5],g:h[3],s:b.id})));
Object.entries(REAL).forEach(([k,o])=>Object.values(o).forEach(str=>str.split(";").filter(Boolean).forEach(x=>{const a=x.split("|");POOL.push({n:a[0],p:a[1],t:a[2],g:+a[3],s:k})})));
const FN="Alex,Bruno,Carlos,Diego,Emilio,Fabio,Gonzalo,Hugo,Iván,Joaquín,Kevin,Luca,Mateo,Nicolás,Óscar,Pablo,Rafa,Sergio,Tomás,Víctor".split(","),LN="Acosta,Barrios,Castro,Duarte,Escobar,Fuentes,Galván,Herrera,Ibarra,Juárez,Lemos,Molina,Nieto,Ortega,Paredes,Quiroga,Rivas,Salinas,Torres,Vega".split(","),FP=["POR","DFC","DFC","LI","LD","MCD","MC","MC","MCO","MI","MD","SD","DC","DC","EI","ED"],FNAT=["AR","BR","ES","FR","IT","DE","NL","PT","UY","GB"],MED=["MC","MCD","MCO","MI","MD"];
const mk=(id,n,ic,c,d,cnt,price,dr,feat,f)=>{const r=rng(id),used=new Set(),hl=[],add=(nm,ps,t,g,fi)=>{if(used.has(nm)||hl.length>=cnt)return;used.add(nm);g=Math.min(101,g);hl.push([nm,ps,RR(g),g,Math.min(101,g+(fi?2:3+Math.floor(r()*3))),t,fi===0?0:1])};
 feat.split(";").filter(Boolean).forEach(x=>{const a=x.split("|");add(a[0],a[1],a[2],+a[3],1)});
 for(const flt of [f?(q=>q.g<=84&&f(q)):null,q=>q.g<=84]){if(!flt)continue;for(const q of POOL.filter(flt).sort(()=>r()-.5)){if(hl.length>=cnt)break;add(q.n,q.p,q.t,Math.max(60,Math.min(84,q.g)-Math.floor(r()*3)))}}
 let i=0;while(hl.length<cnt){add(FN[Math.floor(r()*20)]+" "+LN[Math.floor(r()*20)],FP[i++%16],FNAT[Math.floor(r()*10)],62+Math.floor(r()*17),0)}
 NEWCFG[id]={one:price,ten:price*9};return{id,n,ic,c,d,nw:1,dr,comp:[0,0,0,0],hl}};
const NEWCFG={};
const DFE={
cm:"Sergio Agüero|DC|AR|94;Edin Džeko|DC|BA|89;Joe Hart|POR|GB|89",
ar:"Thierry Henry|DC|FR|96;Patrick Vieira|MCD|FR|94;Robert Pirès|MI|FR|91",
ps:"Lionel Messi|ED|AR|95;Kylian Mbappé|DC|FR|96;Neymar Jr.|EI|BR|94",
ng:"Gianluigi Buffon|POR|IT|95;Gareth Bale|ED|GB|94;Vinícius Jr.|EI|BR|94;Thibaut Courtois|POR|BE|94",
at:"Wayne Rooney|DC|GB|90;Philippe Coutinho|MCO|BR|88;Arjen Robben|ED|NL|89",
en:"David Beckham|MD|GB|93;David Silva|MCO|ES|92;Roy Keane|MCD|IE|92",
ww:"Zlatan Ibrahimović|DC|SE|95;Manuel Neuer|POR|DE|95;Sergio Busquets|MCD|ES|92",
ns:"Florian Wirtz|MCO|DE|92;Maghnes Akliouche|MCO|FR|86;Federico Dimarco|LI|IT|89"};
const DFL={
cm:"Vincent Kompany|DFC|BE|86;Joleon Lescott|DFC|GB|82;Pablo Zabaleta|LD|AR|83;Gaël Clichy|LI|FR|81;Yaya Touré|MC|CI|86;Nigel de Jong|MCD|NL|82;Samir Nasri|MCO|FR|84;Carlos Tevez|DC|AR|86;Mario Balotelli|DC|IT|82;Gareth Barry|MCD|GB|80",
ar:"Jens Lehmann|POR|DE|84;Lauren|LD|CM|82;Sol Campbell|DFC|GB|85;Kolo Touré|DFC|CI|84;Ashley Cole|LI|GB|85;Gilberto Silva|MCD|BR|84;Freddie Ljungberg|MD|SE|85;Dennis Bergkamp|SD|NL|88;José Antonio Reyes|EI|ES|82;Sylvain Wiltord|DC|FR|81",
ps:"Gianluigi Donnarumma|POR|IT|87;Achraf Hakimi|LD|MA|86;Marquinhos|DFC|BR|86;Sergio Ramos|DFC|ES|85;Presnel Kimpembe|DFC|FR|83;Nuno Mendes|LI|PT|82;Marco Verratti|MC|IT|88;Georginio Wijnaldum|MC|NL|83;Danilo Pereira|MCD|PT|80;Ángel Di María|ED|AR|87;Mauro Icardi|DC|AR|82",
ng:"Edwin van der Sar|POR|NL|86;Paolo Maldini|DFC|IT|90;Carles Puyol|DFC|ES|88;Roberto Carlos|LI|BR|88;Dani Alves|LD|BR|87;Xavi Hernández|MC|ES|90;Andrés Iniesta|MC|ES|90;Steven Gerrard|MC|GB|88;Kaká|MCO|BR|90;Samuel Eto'o|DC|CM|88;Raúl|DC|ES|87",
at:"Karim Benzema|DC|FR|91;Robert Lewandowski|DC|PL|92;Harry Kane|DC|GB|91;Mohamed Salah|ED|EG|90;Sadio Mané|EI|SN|88;Antoine Griezmann|SD|FR|88;Luis Suárez|DC|UY|90;Didier Drogba|DC|CI|88;Fernando Torres|DC|ES|88;Ruud van Nistelrooy|DC|NL|89;Andriy Shevchenko|DC|UA|90;Franck Ribéry|EI|FR|88;Eden Hazard|EI|BE|90",
en:"Frank Lampard|MC|GB|90;Paul Scholes|MC|GB|90;Kevin De Bruyne|MCO|BE|92;N'Golo Kanté|MCD|FR|90;Cesc Fàbregas|MC|ES|88;Declan Rice|MCD|GB|86;Bruno Fernandes|MCO|PT|87;Ryan Giggs|MI|GB|88;Claude Makélélé|MCD|FR|87;Juan Mata|MCO|ES|85;Rodri|MCD|ES|91",
ww:"Son Heung-min|ED|KR|89;Alphonso Davies|LI|CA|84;Edinson Cavani|DC|UY|88;James Rodríguez|MCO|CO|87;Radamel Falcao|DC|CO|88;Alexis Sánchez|EI|CL|87;Keisuke Honda|MCO|JP|82;Christian Pulisic|ED|US|82;Hirving Lozano|ED|MX|80;George Weah|DC|LR|88;Didier Drogba|DC|CI|88",
ns:"Fabio Cannavaro|DFC|IT|90;Iker Casillas|POR|ES|91;Lothar Matthäus|MC|DE|91;Luka Modrić|MC|HR|90;Declan Rice|MCD|GB|86;Jamal Musiala|MCO|DE|88;Pedri|MC|ES|88"};
const DCL=new Set(),DNM=x=>x.split(";").map(y=>y.split("|")[0]);
Object.values(DFE).forEach(x=>DNM(x).forEach(n=>DCL.add(n)));
const DFF={};Object.keys(DFE).forEach(k=>{DFF[k]=DFE[k]+";"+DFL[k].split(";").filter(x=>{const n=x.split("|")[0];if(+x.split("|")[3]>=85||DCL.has(n))return false;DCL.add(n);return true}).join(";")});
const DX={"en":"Michael Carrick|MC|GB|82;Owen Hargreaves|MCD|GB|80;Joe Cole|MI|GB|80;Scott Parker|MCD|GB|77;Michael Essien|MCD|GH|84;Mikel Arteta|MC|ES|82;Santi Cazorla|MCO|ES|84;Emmanuel Petit|MC|FR|83;Stewart Downing|MI|GB|76;James Milner|MC|GB|80;Fernandinho|MCD|BR|84;İlkay Gündoğan|MC|DE|84;Jack Wilshere|MC|GB|77;Aaron Ramsey|MC|GB|82;Nemanja Matić|MCD|RS|82;Mousa Dembélé|MC|BE|82;Christian Eriksen|MCO|DK|84;Dele Alli|MCO|GB|80;Jorginho|MCD|IT|82;Thiago Alcântara|MC|ES|84;Naby Keïta|MC|GN|78;James Maddison|MCO|GB|80;Kai Havertz|MCO|DE|82;Moisés Caicedo|MCD|EC|82;Idrissa Gueye|MCD|SN|78;Wilfred Ndidi|MCD|NG|79;Youri Tielemans|MC|BE|80;Danny Murphy|MC|GB|76;Paul Ince|MC|GB|82;Marouane Fellaini|MC|BE|78;Oscar|MCO|BR|80;Willian|ED|BR|80;Juan Cuadrado|MD|CO|78;Yohan Cabaye|MC|FR|78;Cheick Tioté|MCD|CI|76","at":"Emmanuel Adebayor|DC|TG|80;Peter Crouch|DC|GB|74;Dimitar Berbatov|DC|BG|84;Michael Owen|DC|GB|82;Jermain Defoe|DC|GB|79;Louis Saha|DC|FR|78;Nicolas Anelka|DC|FR|82;Robbie Keane|DC|IE|78;Dwight Yorke|DC|TT|80;Andy Cole|DC|GB|80;Teddy Sheringham|DC|GB|78;Ole Gunnar Solskjær|DC|NO|79;Jimmy Floyd Hasselbaink|DC|NL|82;Pierre-Emerick Aubameyang|DC|GA|84;Romelu Lukaku|DC|BE|84;Alexandre Lacazette|DC|FR|80;Mario Gómez|DC|DE|82;Klaas-Jan Huntelaar|DC|NL|82;Miroslav Klose|DC|DE|84;Lukas Podolski|EI|DE|80;Filippo Inzaghi|DC|IT|83;Luca Toni|DC|IT|82;Antonio Di Natale|DC|IT|81;Diego Costa|DC|ES|83;Iago Aspas|DC|ES|78;Memphis Depay|EI|NL|80;Wilfried Zaha|EI|CI|78;Roberto Firmino|SD|BR|83;Luis García|SD|ES|76;Carlos Bacca|DC|CO|78","ng":"Pepe|DFC|PT|83;Fábio Coentrão|LI|PT|78;Pepe Reina|POR|ES|82;Sami Khedira|MCD|DE|82;Cristian Chivu|DFC|RO|80;Júlio César|POR|BR|84;Maicon|LD|BR|83;Mario Mandžukić|DC|HR|83;Ivan Rakitić|MC|HR|83;Marco Materazzi|DFC|IT|82;Lucas Vázquez|ED|ES|78;Isco|MCO|ES|83;Branislav Ivanović|LD|RS|81;Ramires|MC|BR|79;Salomon Kalou|ED|CI|76;Jamie Carragher|DFC|GB|82;Dietmar Hamann|MCD|DE|78;Vladimír Šmicer|MD|CZ|76;Mario Götze|MCO|DE|82;Jérôme Boateng|DFC|DE|83;David Alaba|LI|AT|84;Javi Martínez|MCD|ES|82;Dante|DFC|BR|79;Andy Robertson|LI|GB|83;Fabinho|MCD|BR|83;Joël Matip|DFC|CM|78","ww":"Asamoah Gyan|DC|GH|78;Samuel Kuffour|DFC|GH|78;Emmanuel Eboué|LD|CI|74;Gervinho|ED|CI|77;Seydou Keita|MC|ML|80;Mahamadou Diarra|MCD|ML|79;Frédéric Kanouté|DC|ML|80;Papiss Cissé|DC|SN|77;El Hadji Diouf|ED|SN|77;Hakim Ziyech|MCO|MA|82;Noussair Mazraoui|LD|MA|80;Yassine Bounou|POR|MA|83;Sofyan Amrabat|MCD|MA|80;Victor Moses|ED|NG|77;John Obi Mikel|MCD|NG|79;Shinji Kagawa|MCO|JP|82;Shunsuke Nakamura|MCO|JP|78;Hidetoshi Nakata|MCO|JP|80;Park Ji-sung|MD|KR|80;Ki Sung-yueng|MC|KR|76;Wataru Endo|MCD|JP|77;Mehdi Taremi|DC|IR|80;Carlos Vela|ED|MX|79;Clint Dempsey|SD|US|78;Landon Donovan|ED|US|78;Tim Howard|POR|US|80;Jefferson Farfán|ED|PE|77;Paolo Guerrero|DC|PE|78;Claudio Pizarro|DC|PE|77;Marcelo Salas|DC|CL|82;Tim Cahill|MCO|AU|78;Mark Viduka|DC|AU|79;Harry Kewell|EI|AU|80;Jonathan David|DC|CA|80","ns":"Jan Vertonghen|DFC|BE|82;Toby Alderweireld|DFC|BE|82;Axel Witsel|MCD|BE|80;Dries Mertens|EI|BE|82;Yannick Carrasco|EI|BE|79;Ivan Perišić|EI|HR|82;Granit Xhaka|MC|CH|82;Xherdan Shaqiri|ED|CH|80;Yann Sommer|POR|CH|82;Manuel Akanji|DFC|CH|82;Kasper Schmeichel|POR|DK|80;Pierre-Emile Højbjerg|MCD|DK|80;Simon Kjær|DFC|DK|78;Marcel Sabitzer|MC|AT|80;Marko Arnautović|DC|AT|78;Jakub Błaszczykowski|MD|PL|77;Emil Forsberg|MCO|SE|78;Victor Lindelöf|DFC|SE|78;Dejan Kulusevski|ED|SE|80;Tomáš Souček|MCD|CZ|78;Patrik Schick|DC|CZ|80;Oleksandr Zinchenko|LI|UA|80;Hakan Çalhanoğlu|MCO|TR|83;Arda Güler|MCO|TR|82;Seamus Coleman|LD|IE|77;Dominik Szoboszlai|MCO|HU|82;Kostas Manolas|DFC|GR|80;Teemu Pukki|DC|FI|75;Alexander Isak|DC|SE|83;Rasmus Højlund|DC|DK|78"};
const PSG80="Lionel Messi|ED|AR|95;Kylian Mbappé|DC|FR|96;Neymar Jr.|EI|BR|94;Zlatan Ibrahimović|DC|SE|93;Thiago Silva|DFC|BR|89;Edinson Cavani|DC|UY|88;Ousmane Dembélé|ED|FR|88;Marco Verratti|MC|IT|88;Raí|MCO|BR|88;Gianluigi Donnarumma|POR|IT|87;Ángel Di María|ED|AR|87;Pauleta|DC|PT|87;Marquinhos|DFC|BR|86;Achraf Hakimi|LD|MA|86;Jay-Jay Okocha|MCO|NG|86;Sergio Ramos|DFC|ES|85;Dani Alves|LD|BR|85;Keylor Navas|POR|CR|85;Vitinha|MC|PT|85;João Neves|MC|PT|85;Thiago Motta|MCD|IT|85;George Weah|DC|LR|85;David Ginola|EI|FR|85;Ronaldinho|MCO|BR|89;David Luiz|DFC|BR|84;Milan Škriniar|DFC|SK|84;Nuno Mendes|LI|PT|84;Fabián Ruiz|MC|ES|84;Blaise Matuidi|MC|FR|84;Javier Pastore|MCO|AR|84;Désiré Doué|ED|FR|84;Nicolas Anelka|DC|FR|84;Presnel Kimpembe|DFC|FR|83;Lucas Hernández|LI|FR|83;Georginio Wijnaldum|MC|NL|83;Adrien Rabiot|MC|FR|83;Claude Makélélé|MCD|FR|83;Bradley Barcola|EI|FR|83;Ezequiel Lavezzi|EI|AR|83;Willian Pacho|DFC|EC|82;Maxwell|LI|BR|82;Warren Zaïre-Emery|MC|FR|82;Julian Draxler|MCO|DE|82;Marco Asensio|MCO|ES|82;Bernard Lama|POR|FR|82;Mauro Icardi|DC|AR|82;Gonçalo Ramos|DC|PT|82;Lucas Moura|ED|BR|82;Ludovic Giuly|ED|FR|81;Mamadou Sakho|DFC|FR|80;Alex|DFC|BR|80;Serge Aurier|LD|CI|80;Danilo Pereira|MCD|PT|80;Manuel Ugarte|MCD|UY|80;Leandro Paredes|MCD|AR|80;Idrissa Gueye|MCD|SN|80;Ander Herrera|MC|ES|80;Xavi Simons|MCO|NL|80;Lee Kang-in|MCO|KR|80;Jérémy Ménez|SD|FR|80;Hatem Ben Arfa|EI|FR|80;Randal Kolo Muani|DC|FR|80;Alphonse Areola|POR|FR|80;Thomas Meunier|LD|BE|79;Layvin Kurzawa|LI|FR|79;Gabriel Heinze|LI|AR|79;Carlos Soler|MC|ES|79;Jérôme Rothen|MI|FR|79;Pablo Sarabia|MD|ES|79;Salvatore Sirigu|POR|IT|79;Lucas Chevalier|POR|FR|79;Juan Bernat|LI|ES|78;Kevin Trapp|POR|DE|78;Eric Choupo-Moting|DC|CM|78;Kevin Gameiro|DC|FR|78;Thilo Kehrer|DFC|DE|77;Lucas Beraldo|DFC|BR|77;Gregory van der Wiel|LD|NL|77;Grzegorz Krychowiak|MCD|PL|77;Abdou Diallo|DFC|SN|76";
const NB=[
mk("n_regalo","Regalo de bienvenida","🎁",["#34d399","#064e3b"],"Abrilo y te llevás 1 de estos 4 jugadores.",4,0,0,"Andrea Pirlo|MCD|IT|86;Adriano|DC|BR|85;Rio Ferdinand|DFC|GB|84;David Seaman|POR|GB|83"),
mk("n_leyendas","Leyendas","👑",["#facc15","#713f12"],"Las grandes leyendas de todos los tiempos.",100,120,0,"Ronaldo Nazário|DC|BR|96;Johan Cruyff|MCO|NL|95;Franz Beckenbauer|DFC|DE|94;Alfredo Di Stéfano|DC|AR|93;Garrincha|ED|BR|92;Michel Platini|MCO|FR|93",q=>q.g<=85),
mk("n_estrellas","Estrellas","⭐",["#38bdf8","#312e81"],"Las figuras actuales del fútbol mundial.",80,100,0,"Erling Haaland|DC|NO|95;Lamine Yamal|ED|ES|91;Kylian Mbappé|DC|FR|96;Khvicha Kvaratskhelia|EI|GE|91;Pau Cubarsí|DFC|ES|86;Jude Bellingham|MCO|GB|95",q=>q.g<=85),
mk("n_elite","Élite","🔥",["#ef4444","#450a0a"],"Selección de élite: pocas cartas, mucho nivel.",80,250,0,"Romário|DC|BR|94;Karl-Heinz Rummenigge|DC|DE|94;Alessandro Nesta|DFC|IT|93;Philipp Lahm|LD|DE|92;Petr Čech|POR|CZ|92",q=>q.g>=80),
((b)=>{b.hl.splice(60,2,["Lilian Thuram","DFC",RR(93),93,95,"FR",1],["Xavi","MC",RR(92),92,94,"ES",1]);return b})(mk("n_barca","Visca Barça","🔵",["#2563eb","#7f1d1d"],"Historia blaugrana.",70,120,0,"Deco|MCO|PT|89;Carles Puyol|DFC|ES|93;Samuel Eto'o|DC|CM|93",q=>q.t==="ES"||q.g>=80)),
((b)=>{b.hl.forEach(h=>{if(h[3]>=89){h[3]=Math.max(89,Math.min(93,h[3]));h[4]=Math.min(93,Math.max(h[3],h[4]))}});return b})(mk("n_navidena","Navideña","🎄",["#f87171","#14532d"],"Edición especial de fiestas.",100,0,0,"Gabriel Batistuta|DC|AR|91;Francesco Totti|MCO|IT|92;Gianluigi Buffon|POR|IT|92;Sergio Ramos|DFC|ES|93;Bebeto|DC|BR|89;Paolo Maldini|DFC|IT|93",q=>q.g>=78)),
mk("n_goats","Ultimate GOATs","🐐",["#fde68a","#27272a"],"Los mejores de la historia.",200,180,0,"Lionel Messi|ED|AR|96;Cristiano Ronaldo|ED|PT|96;Pelé|DC|BR|97;Diego Maradona|MCO|AR|97;Neymar Jr.|EI|BR|95;Johan Cruyff|MCO|NL|97",q=>q.g>=88),
mk("n_golden","Golden Fantasía","✨",["#fbbf24","#78350f"],"Cartas doradas de fantasía.",30,100,0,"Takashi Usami|EI|JP|86;Adel Taarabt|MCO|MA|85;Mehmet Scholl|MCO|DE|89",q=>q.g>=80&&q.g<=88),
mk("n_tiki","Tiki Taka Side A","⚽",["#a78bfa","#1e1b4b"],"Posesión, pase corto y toque.",50,120,0,"Neymar Jr.|EI|BR|94;Víctor Valdés|POR|ES|91;Fermín López|MC|ES|87;Anthony Gordon|EI|GB|87",q=>q.t==="ES"||MED.includes(q.p)),
mk("n_medio","Mejor Mediocampo Mundial","🧠",["#22d3ee","#164e63"],"Los mejores mediocampistas del planeta.",70,150,0,"Luka Modrić|MC|HR|95;Pavel Nedvěd|MI|CZ|93;Lothar Matthäus|MC|DE|95;Ronaldinho|MCO|BR|92;Gabriel Jesus|DC|BR|82;Paulo Dybala|SD|AR|87;Virgil van Dijk|DFC|NL|83;Julio Enciso|MCO|PY|80;Marquinhos|DFC|BR|84;Alisson|POR|BR|84",q=>MED.includes(q.p)),
mk("d_city","Manchester City 2011-2012","🩵",["#38bdf8","#0c4a6e"],"Caja del City campeón de la Premier 2011-12.",50,100,1,DFF.cm),
mk("d_arsenal","Invincible Arsenal","🔴",["#ef4444","#450a0a"],"Caja del Arsenal invicto 2003-04.",75,120,1,DFF.ar),
mk("d_psg","PSG Histórico","🗼",["#1e3a8a","#7f1d1d"],"80 jugadores del PSG de ayer y hoy.",80,200,1,PSG80),
mk("d_noche","European Champions: Night of Glory","🏆",["#fcd34d","#1e1b4b"],"Héroes de las grandes noches europeas.",50,180,1,DFF.ng+";"+DX.ng),
mk("d_atac","European Club Attackers","🎯",["#f97316","#431407"],"Los delanteros más letales de Europa.",60,120,1,DFF.at+";"+DX.at,q=>["DC","SD","EI","ED"].includes(q.p)),
mk("d_eng","English League Midfielders","🏴",["#e5e7eb","#7f1d1d"],"Mediocampistas de la liga inglesa.",80,120,1,DFF.en+";"+DX.en,q=>MED.includes(q.p)),
mk("d_world","Worldwide","🌍",["#22c55e","#052e16"],"Figuras de todos los continentes.",100,100,1,DFF.ww+";"+DX.ww,q=>!["ES","IT","DE","FR","GB","NL","PT"].includes(q.t)),
mk("d_nat","National Selection","🚩",["#60a5fa","#172554"],"Íconos de las selecciones nacionales.",70,120,1,DFF.ns+";"+DX.ns),
((b)=>{b.hl.splice(87,3,["Ruud Gullit","MCO",RR(94),94,96,"NL",1],["Kaká","MCO",RR(91),91,93,"BR",1],["Andriy Shevchenko","DC",RR(92),92,94,"UA",1]);return b})(mk("n_ac_milan","Forza Milan","🔴⚫",["#dc2626","#111827"],"90 cartas de la historia del AC Milan.",90,180,0,"Paolo Maldini|DFC|IT|93;Rui Costa|MCO|PT|91;Gennaro Gattuso|MCD|IT|92",q=>q.t==="IT")),
((b)=>{b.hl.splice(72,3,["Giuseppe Bergomi","LD",RR(91),91,93,"IT",1],["Riccardo Ferri","DFC",RR(90),90,92,"IT",1],["Christian Vieri","DC",RR(88),88,90,"IT",1]);return b})(mk("n_inter_milan","Internazionale Milan","🔵⚫",["#2563eb","#111827"],"75 cartas de la historia del Inter de Milán.",75,160,0,"Javier Zanetti|LD|AR|93;Dennis Bergkamp|SD|NL|92;Lothar Matthäus|MC|DE|92",q=>["IT","AR","NL","DE"].includes(q.t))),
mk("n_hala_madrid","Hala Madrid","⚪🟡",["#f5f5f4","#b45309"],"Leyendas del Real Madrid.",70,120,0,"Roberto Carlos|LI|BR|92;Pepe|DFC|PT|93;Xabi Alonso|MCD|ES|90;Raúl|DC|ES|93;Guti|MC|ES|92",q=>q.t==="ES"||q.t==="PT")];
NEWCFG.n_golden.ten=900;Object.assign(NEWCFG.n_goats||{},{one:180,ten:1620});
["bienvenida","leyendas","estrellas","elite","navidena","ultimate"].forEach(i=>{const o=BOXES.find(b=>b.id===i);if(o)o.hid=1});
/* cajas Boca y River */
const ARG={"boca": [["riquelme", "Juan Román Riquelme", "MCO", 94, "AR"], ["maradona", "Diego Maradona", "MCO", 92, "AR"], ["palermo", "Martín Palermo", "DC", 93, "AR"], ["abbondanzieri", "Roberto Abbondanzieri", "POR", 91, "AR"], ["cavani", "Edinson Cavani", "DC", 90, "UY"]], "river": [["quintero", "Juan Fernando Quintero", "MCO", 94, "CO"], ["pratto", "Lucas Pratto", "DC", 92, "AR"], ["labruna", "Ángel Labruna", "SD", 91, "AR"], ["francescoli", "Enzo Francescoli", "SD", 93, "UY"], ["passarella", "Daniel Passarella", "DFC", 90, "AR"]]};
[["boca","Boca Juniors",["#facc15","#0b2a6b"],"💙"],["river","River Plate",["#ef4444","#7f1d1d"],"🤍"]].forEach(([k,n,c,ic])=>{
 const b=mk("n_"+k,n,ic,c,"Ídolos de "+n+": 100 cartas.",10,150,0,"");NEWCFG[b.id]={one:150,ten:1200};
 b.hl.unshift(...ARG[k].map(a=>[a[1],a[2],"leyenda",a[3],a[3]+3,a[4],1]));b.hl.push(...{"boca": [["Leandro Paredes", "MC", "epica", 81, 84, "AR"], ["Agustín Marchesín", "POR", "especial", 77, 80, "AR"], ["Esteban Andrada", "POR", "especial", 76, 79, "AR"], ["Agustín Rossi", "POR", "especial", 78, 81, "AR"], ["Luis Advíncula", "LD", "especial", 74, 77, "AR"], ["Marcelo Weigandt", "LD", "especial", 71, 74, "AR"], ["Marcos Rojo", "DFC", "especial", 75, 78, "AR"], ["Lautaro Di Lollo", "DFC", "especial", 76, 79, "AR"], ["Ayrton Costa", "DFC", "especial", 74, 77, "AR"], ["Nicolás Figal", "DFC", "especial", 72, 75, "AR"], ["Carlos Izquierdoz", "DFC", "especial", 74, 77, "AR"], ["Lisandro López", "DFC", "especial", 71, 74, "AR"], ["Lautaro Blanco", "LI", "especial", 77, 80, "AR"], ["Frank Fabra", "LI", "especial", 73, 76, "CO"], ["Rodrigo Battaglia", "MCD", "especial", 75, 78, "AR"], ["Pol Fernández", "MC", "especial", 73, 76, "AR"], ["Cristian Medina", "MC", "especial", 76, 79, "AR"], ["Alan Varela", "MCD", "epica", 81, 84, "AR"], ["Ander Herrera", "MC", "especial", 74, 77, "ES"], ["Tomás Belmonte", "MC", "especial", 72, 75, "AR"], ["Milton Delgado", "MCD", "especial", 72, 75, "AR"], ["Guillermo Fernández", "MC", "especial", 72, 75, "AR"], ["Kevin Zenón", "MI", "especial", 75, 78, "AR"], ["Exequiel Zeballos", "EI", "especial", 76, 79, "AR"], ["Óscar Romero", "MCO", "especial", 73, 76, "AR"], ["Alan Velasco", "EI", "especial", 74, 77, "AR"], ["Brian Aguirre", "ED", "especial", 73, 76, "AR"], ["Miguel Merentiel", "DC", "especial", 77, 80, "AR"], ["Milton Giménez", "DC", "especial", 73, 76, "AR"], ["Luis Vázquez", "DC", "especial", 71, 74, "AR"], ["Darío Benedetto", "DC", "especial", 74, 77, "AR"], ["Carlos Tevez", "SD", "epica", 85, 88, "AR"], ["Fernando Gago", "MCD", "epica", 80, 83, "AR"], ["Nahitan Nández", "MD", "especial", 78, 81, "AR"], ["Leonardo Balerdi", "DFC", "epica", 80, 83, "AR"], ["Nahuel Molina", "LD", "epica", 82, 85, "AR"], ["Aaron Anselmino", "DFC", "especial", 73, 76, "AR"], ["Valentín Barco", "LI", "especial", 76, 79, "AR"], ["Ian Arce", "POR", "normal", 67, 78, "AR", 0], ["Valentín Peralta", "DFC", "normal", 62, 73, "AR", 0], ["Ian Ocampos", "DFC", "normal", 61, 71, "AR", 0], ["Elián Maidana", "LI", "normal", 61, 72, "AR", 0], ["Thiago Berrueta", "LD", "normal", 69, 78, "AR", 0], ["Lautaro Aldana", "MCD", "normal", 68, 72, "AR", 0], ["Alan Berrueta", "MC", "normal", 63, 69, "AR", 0], ["Thiago Arce", "MC", "normal", 65, 75, "AR", 0], ["Lautaro Peralta", "MCO", "normal", 68, 74, "AR", 0], ["Mateo Villalba", "MI", "normal", 67, 70, "AR", 0], ["Mateo Cardozo", "MD", "normal", 67, 74, "AR", 0], ["Gael Cardozo", "EI", "normal", 64, 72, "AR", 0], ["Thiago Robledo", "ED", "normal", 68, 75, "AR", 0], ["Alan Cardozo", "SD", "normal", 69, 73, "AR", 0], ["Gael Ledesma", "DC", "normal", 64, 73, "AR", 0], ["Bruno Aldana", "POR", "normal", 70, 73, "AR", 0], ["Dante Peralta", "DFC", "normal", 60, 70, "AR", 0], ["Gael Funes", "DFC", "normal", 66, 70, "AR", 0], ["Thiago Sosaya", "LI", "normal", 65, 69, "AR", 0], ["Elián Quiroga", "LD", "normal", 60, 69, "AR", 0], ["Thiago Ledesma", "MCD", "normal", 62, 68, "AR", 0], ["Nahuel Ledesma", "MC", "normal", 60, 63, "AR", 0], ["Ian Toledo", "MC", "normal", 62, 73, "AR", 0], ["Dante Arce", "MCO", "normal", 68, 74, "AR", 0], ["Nahuel Maidana", "MI", "normal", 66, 75, "AR", 0], ["Bruno Funes", "MD", "normal", 66, 72, "AR", 0], ["Alan Sosaya", "EI", "normal", 69, 76, "AR", 0], ["Bautista Aldana", "ED", "normal", 63, 68, "AR", 0], ["Alan Maidana", "SD", "normal", 63, 73, "AR", 0], ["Elián Aldana", "DC", "normal", 69, 77, "AR", 0], ["Valentín Villalba", "POR", "normal", 66, 70, "AR", 0], ["Bruno Cardozo", "DFC", "normal", 63, 75, "AR", 0], ["Mateo Robledo", "DFC", "normal", 60, 72, "AR", 0], ["Franco Barrios", "LI", "normal", 69, 79, "AR", 0], ["Ciro Toledo", "LD", "normal", 69, 74, "AR", 0], ["Valentín Funes", "MCD", "normal", 62, 67, "AR", 0], ["Elián Robledo", "MC", "normal", 69, 75, "AR", 0], ["Nahuel Peralta", "MC", "normal", 62, 73, "AR", 0], ["Dante Funes", "MCO", "normal", 67, 79, "AR", 0], ["Bruno Leguizamón", "MI", "normal", 60, 64, "AR", 0], ["Bruno Berrueta", "MD", "normal", 68, 75, "AR", 0], ["Elián Leguizamón", "EI", "normal", 69, 79, "AR", 0], ["Elián Ocampos", "ED", "normal", 61, 66, "AR", 0], ["Dante Toledo", "SD", "normal", 68, 80, "AR", 0], ["Lautaro Cardozo", "DC", "normal", 64, 70, "AR", 0], ["Bautista Peralta", "POR", "normal", 60, 64, "AR", 0], ["Ian Robledo", "DFC", "normal", 60, 63, "AR", 0]], "river": [["Franco Armani", "POR", "especial", 79, 82, "AR"], ["Fernando Muslera", "POR", "especial", 77, 80, "UY"], ["Jeremías Ledesma", "POR", "especial", 74, 77, "AR"], ["Gonzalo Montiel", "LD", "especial", 77, 80, "AR"], ["Fabricio Bustos", "LD", "especial", 75, 78, "AR"], ["Nicolás Otamendi", "DFC", "especial", 78, 81, "AR"], ["Lucas Martínez Quarta", "DFC", "especial", 75, 78, "AR"], ["Germán Pezzella", "DFC", "especial", 76, 79, "AR"], ["Paulo Díaz", "DFC", "especial", 76, 79, "AR"], ["Marcos Acuña", "LI", "especial", 76, 79, "AR"], ["Milton Casco", "LI", "especial", 72, 75, "AR"], ["Enzo Pérez", "MCD", "especial", 75, 78, "AR"], ["Kevin Castaño", "MCD", "especial", 75, 78, "CO"], ["Aníbal Moreno", "MCD", "especial", 78, 81, "AR"], ["Giuliano Galoppo", "MC", "especial", 74, 77, "AR"], ["Ignacio Fernández", "MCO", "especial", 74, 77, "AR"], ["Maximiliano Meza", "MD", "especial", 73, 76, "AR"], ["Manuel Lanzini", "MCO", "especial", 77, 80, "AR"], ["Gonzalo Martínez", "MCO", "especial", 75, 78, "AR"], ["Franco Mastantuono", "ED", "epica", 80, 83, "AR"], ["Claudio Echeverri", "MCO", "especial", 76, 79, "AR"], ["Santiago Simón", "MD", "especial", 73, 76, "AR"], ["Exequiel Palacios", "MC", "epica", 83, 86, "AR"], ["Nicolás De La Cruz", "MC", "epica", 80, 83, "UY"], ["Julián Álvarez", "DC", "epica", 85, 88, "AR"], ["Lucas Beltrán", "DC", "especial", 77, 80, "AR"], ["Facundo Colidio", "SD", "especial", 76, 79, "AR"], ["Sebastián Driussi", "SD", "especial", 77, 80, "AR"], ["Maximiliano Salas", "DC", "especial", 76, 79, "AR"], ["Miguel Borja", "DC", "especial", 76, 79, "CO"], ["Ian Subiabre", "EI", "especial", 71, 74, "AR"], ["Matías Suárez", "DC", "especial", 75, 78, "AR"], ["Rafael Santos Borré", "DC", "especial", 79, 82, "CO"], ["Robert Rojas", "DFC", "especial", 72, 75, "AR"], ["Javier Pinola", "DFC", "especial", 74, 77, "AR"], ["Leonardo Ponzio", "MCD", "especial", 75, 78, "AR"], ["Rodrigo Aliendro", "MC", "especial", 72, 75, "AR"], ["Gonzalo Tapia", "SD", "especial", 71, 74, "AR"], ["Ciro Villalba", "POR", "normal", 65, 76, "AR", 0], ["Lautaro Maidana", "DFC", "normal", 61, 69, "AR", 0], ["Ciro Arce", "DFC", "normal", 65, 76, "AR", 0], ["Lautaro Berrueta", "LI", "normal", 60, 70, "AR", 0], ["Bautista Barrios", "LD", "normal", 64, 67, "AR", 0], ["Ian Cardozo", "MCD", "normal", 64, 72, "AR", 0], ["Ciro Cardozo", "MC", "normal", 61, 71, "AR", 0], ["Julián Barrios", "MC", "normal", 60, 65, "AR", 0], ["Thiago Quiroga", "MCO", "normal", 65, 69, "AR", 0], ["Mateo Toledo", "MI", "normal", 61, 70, "AR", 0], ["Thiago Aldana", "MD", "normal", 67, 79, "AR", 0], ["Alan Funes", "EI", "normal", 66, 78, "AR", 0], ["Mateo Ledesma", "ED", "normal", 64, 73, "AR", 0], ["Nahuel Quiroga", "SD", "normal", 66, 78, "AR", 0], ["Julián Aldana", "DC", "normal", 64, 76, "AR", 0], ["Bruno Toledo", "POR", "normal", 60, 66, "AR", 0], ["Franco Villalba", "DFC", "normal", 62, 74, "AR", 0], ["Dante Ocampos", "DFC", "normal", 65, 75, "AR", 0], ["Franco Funes", "LI", "normal", 70, 77, "AR", 0], ["Dante Leguizamón", "LD", "normal", 63, 69, "AR", 0], ["Gael Robledo", "MCD", "normal", 69, 77, "AR", 0], ["Dante Maidana", "MC", "normal", 62, 72, "AR", 0], ["Franco Berrueta", "MC", "normal", 61, 68, "AR", 0], ["Valentín Ocampos", "MCO", "normal", 61, 71, "AR", 0], ["Ian Sosaya", "MI", "normal", 63, 72, "AR", 0], ["Gael Toledo", "MD", "normal", 70, 78, "AR", 0], ["Nahuel Arce", "EI", "normal", 65, 69, "AR", 0], ["Valentín Berrueta", "ED", "normal", 64, 76, "AR", 0], ["Lautaro Barrios", "SD", "normal", 64, 76, "AR", 0], ["Gael Arce", "DC", "normal", 63, 66, "AR", 0], ["Ian Ledesma", "POR", "normal", 70, 81, "AR", 0], ["Mateo Barrios", "DFC", "normal", 61, 67, "AR", 0], ["Nahuel Aldana", "DFC", "normal", 67, 78, "AR", 0], ["Nahuel Berrueta", "LI", "normal", 62, 68, "AR", 0], ["Elián Barrios", "LD", "normal", 68, 79, "AR", 0], ["Julián Ocampos", "MCD", "normal", 66, 72, "AR", 0], ["Bautista Funes", "MC", "normal", 62, 72, "AR", 0], ["Ian Peralta", "MC", "normal", 70, 73, "AR", 0], ["Gael Quiroga", "MCO", "normal", 67, 75, "AR", 0], ["Mateo Peralta", "MI", "normal", 61, 65, "AR", 0], ["Dante Robledo", "MD", "normal", 66, 70, "AR", 0], ["Franco Cardozo", "EI", "normal", 60, 70, "AR", 0], ["Franco Leguizamón", "ED", "normal", 64, 74, "AR", 0], ["Dante Cardozo", "SD", "normal", 66, 69, "AR", 0], ["Ciro Quiroga", "DC", "normal", 70, 75, "AR", 0], ["Ian Maidana", "POR", "normal", 68, 79, "AR", 0], ["Valentín Arce", "DFC", "normal", 67, 79, "AR", 0]]}[k]);NB.push(b)});
BOXES.push(...NB);
/* Leyendas: 50 jugadores más (100 → 150). Van al final para no cambiar los ids de los que ya tenés. */
NB.find(b=>b.id==="n_leyendas").hl.push(...`Bobby Charlton|MCO|GB|91;Lothar Matthäus|MC|DE|91;Marco van Basten|DC|NL|92;Franco Baresi|DFC|IT|91;Roberto Carlos|LI|BR|90;Rui Costa|MCO|PT|88;Steven Gerrard|MC|GB|89;Dennis Bergkamp|SD|NL|90;Raúl|DC|ES|89;Hristo Stoichkov|DC|BG|89;George Best|ED|GB|92;Kenny Dalglish|SD|GB|89;Peter Schmeichel|POR|DK|90;Iker Casillas|POR|ES|90;Fernando Redondo|MCD|AR|88;Andriy Shevchenko|DC|UA|91;Eric Cantona|SD|FR|90;Philipp Lahm|LD|DE|91;Xabi Alonso|MCD|ES|89;Edwin van der Sar|POR|NL|89;Petr Čech|POR|CZ|89;Javier Zanetti|LD|AR|89;Gianluigi Buffon|POR|IT|92;Gabriel Batistuta|DC|AR|91;Francesco Totti|MCO|IT|91;Jean-Pierre Papin|DC|FR|88;Paolo Maldini|DFC|IT|93;Kaká|MCO|BR|91;Zlatan Ibrahimović|DC|SE|91;Wayne Rooney|DC|GB|90;Andrea Pirlo|MC|IT|90;Romário|DC|BR|93;Karl-Heinz Rummenigge|DC|DE|91;Alessandro Nesta|DFC|IT|91;Carles Puyol|DFC|ES|90;Samuel Eto'o|DC|CM|90;Lilian Thuram|DFC|FR|90;Xavi|MC|ES|91;Pavel Nedvěd|MI|CZ|90;Thierry Henry|DC|FR|93;Patrick Vieira|MCD|FR|90;David Beckham|MD|GB|90;Ruud Gullit|MCO|NL|93;Luís Figo|ED|PT|91;Andrés Iniesta|MC|ES|92;Zico|MCO|BR|93;Fabio Cannavaro|DFC|IT|91;Didier Drogba|DC|CI|89;Cafú|LD|BR|91;Juan Román Riquelme|MCO|AR|90`.split(";").map(x=>{const[n,p,t,g]=x.split("|");return[n,p,RR(+g),+g,+g+3,t,1]}));
const P={},BX={},SEC={POR:[],DFC:[],LI:["CAI"],LD:["CAD"],CAI:["LI","MI"],CAD:["LD","MD"],MCD:["MC"],MC:["MCD","MCO"],MCO:["MC","SD"],MI:["EI","MC"],MD:["ED","MC"],SD:["DC","MCO"],DC:["SD"],EI:["MI"],ED:["MD"]},POS=["POR","DFC","LI","LD","CAI","CAD","MCD","MC","MCO","MI","MD","SD","DC","EI","ED"],NAT=["AR","BR","ES","FR","IT","DE","NL","PT","UY","GB"];
BOXES.forEach(b=>{BX[b.id]=b;b.list=[];const top=b.id==="ultimate"?"ultimate":"leyenda",tiers=[top,"epica","especial","normal"],cnt=b.comp.slice();
 const add=(o)=>{o.id=b.id+":"+b.list.length;o.box=b.id;P[o.id]=o;b.list.push(o)};
 b.hl.forEach(h=>{const r=h[2]==="leyenda"?top:h[2];cnt[tiers.indexOf(r)]--;add({name:h[0],pos:h[1],sec:SEC[h[1]]||[],rar:r,grl:h[3],max:h[4],nat:h[5],real:h[6]===0?0:1})});
 tiers.forEach(r=>{((REAL[b.id]||{})[r]||"").split(";").filter(Boolean).forEach(s=>{const[nm,ps,nt,gr,mx]=s.split("|");add({name:nm,pos:ps,sec:SEC[ps]||[],rar:r,grl:+gr,max:+mx,nat:nt,real:1})})});
 b.tot=b.list.length});
/* Ronaldinho no sale en Mejor Mediocampo: la carta sigue definida para quien ya la tiene */
BX.n_medio.list=BX.n_medio.list.filter(p=>p.name!=="Ronaldinho");BX.n_medio.tot=BX.n_medio.list.length;
/* Leyendas: 6 destacadas + 144 de GRL 60-84. Las de 85+ salen de la caja pero siguen definidas para quien ya las tiene */
(function(){const b=BX.n_leyendas,n=b.list.length;b.list=b.list.filter(p=>+p.id.split(":")[1]<6||p.grl<=84);
"Mauro Arambarri|MC|UY|78;Nicolò Barella|MC|IT|78;Joško Gvardiol|DFC|HR|78;Marcus Rashford|EI|GB|79;John Stones|DFC|GB|76;Roy Keane|MCD|IE|77;Lucas Chevalier|POR|FR|79;Lucas Vázquez|ED|ES|78;Casemiro|MCD|BR|75;Adrián Martínez|DC|AR|78;Wataru Endo|MCD|JP|77;Ederson|POR|BR|77;Roberto Donadoni|MD|IT|77;Emil Forsberg|MCO|SE|78;Bryan Mbeumo|ED|CM|75;Demetrio Albertini|MCD|IT|77;Agustín Rossi|POR|AR|78;Lautaro Di Lollo|DFC|AR|76;Lautaro Blanco|LI|AR|77;Exequiel Zeballos|EI|AR|76;Nahitan Nández|MD|AR|78;Fernando Muslera|POR|UY|77;Gonzalo Montiel|LD|AR|77;Nicolás Otamendi|DFC|AR|78;Paulo Díaz|DFC|AR|76;Kevin Castaño|MCD|CO|75;Aníbal Moreno|MCD|AR|78;Gonzalo Martínez|MCO|AR|75;Lucas Beltrán|DC|AR|77;Sebastián Driussi|SD|AR|77;Rio Ferdinand|DFC|GB|84;Hugo Ekitiké|DC|FR|82;Michael Olise|ED|FR|82;Virgil van Dijk|DFC|NL|83;Julio Enciso|MCO|PY|80;Alan Hansen|DFC|GB|84;Lucas Hernández|LI|FR|83;Warren Zaïre-Emery|MC|FR|82;Leandro Paredes|MCD|AR|80;Alphonse Areola|POR|FR|80;David Alaba|LI|AT|84;Nemanja Matić|MCD|RS|82;Kai Havertz|MCO|DE|82;Hakim Ziyech|MCO|MA|82;Jaap Stam|DFC|NL|83;Paco Gento|EI|ES|82;Patrik Schick|DC|CZ|80;Filippo Inzaghi|DC|IT|81;Daniele Massaro|DC|IT|82;Nahuel Molina|LD|AR|82".split(";").forEach((x,i)=>{const[name,pos,nat,g]=x.split("|"),id=b.id+":"+(n+i),p={id,box:b.id,name,pos,nat,sec:SEC[pos]||[],rar:RR(+g),grl:+g,max:+g+3,real:1};P[id]=p;b.list.push(p)});b.tot=b.list.length})();
/* ===== Retirados de 70-85 en los giros → jugador creado de GRL bajo (no afecta Bienvenida ni TOTW). Se mantienen id, GRL, posición y rareza. ===== */
(function(){
 const RET=new Set("Joe Hart;Alex;Robert Prosinečki;Aaron Ramsey;Adel Taarabt;Alan Shearer;Alessandro Del Piero;Andreas Brehme;Andy Cole;Antonio Di Natale;Asamoah Gyan;Bernard Lama;Blaise Matuidi;Bobby Moore;Branislav Ivanović;Carlos Alberto Torres;Carlos Valderrama;Carlos Vela;Cesc Fàbregas;Cheick Tioté;Christian Eriksen;Christian Vieri;Claude Makélélé;Claudio Bravo;Claudio Pizarro;Clint Dempsey;Cristian Chivu;Dani Alves;Daniel Passarella;Danny Murphy;Dante;David Ginola;David Villa;Davor Šuker;Dejan Savićević;Dida;Diego Costa;Diego Forlán;Diego Godín;Diego Milito;Diego Simeone;Dietmar Hamann;Dimitar Berbatov;Dino Zoff;Dries Mertens;Dwight Yorke;Eden Hazard;El Hadji Diouf;Elías Figueroa;Emilio Butragueño;Emmanuel Adebayor;Emmanuel Eboué;Emmanuel Petit;Enzo Francescoli;Esteban Cambiasso;Ezequiel Lavezzi;Fabien Barthez;Fabio Cannavaro;Fernandinho;Fernando Gago;Fernando Hierro;Fernando Morientes;Fernando Torres;Filippo Inzaghi;Franck Ribéry;Frédéric Kanouté;Fábio Coentrão;Gabriel Heinze;Gabriel Milito;Gaizka Mendieta;Gareth Bale;Gareth Barry;Gary Lineker;Gaël Clichy;Gennaro Gattuso;George Weah;Gervinho;Gianluca Vialli;Gianluca Zambrotta;Gianni Rivera;Gilberto Silva;Gonzalo Higuaín;Gordon Banks;Gregory van der Wiel;Guillermo Ochoa;Harry Kewell;Hatem Ben Arfa;Hernán Crespo;Hidetoshi Nakata;Hugo Sánchez;Ian Rush;Iker Casillas;Ivan Rakitić;Iván Zamorano;Jack Wilshere;Jairzinho;Jakub Błaszczykowski;James Milner;Jamie Carragher;Jan Vertonghen;Jari Litmanen;Javi Martínez;Javier Mascherano;Javier Pastore;Jefferson Farfán;Jens Lehmann;Jermain Defoe;Jimmy Floyd Hasselbaink;Joe Cole;John Obi Mikel;Joleon Lescott;José Antonio Reyes;José Luis Chilavert;Joël Matip;Juan Mata;Juan Román Riquelme;Juan Sebastián Verón;Jérémy Ménez;Jérôme Boateng;Jérôme Rothen;Júlio César;Jürgen Klinsmann;Kasper Schmeichel;Kevin Gameiro;Klaas-Jan Huntelaar;Kolo Touré;Kostas Manolas;Landon Donovan;Lauren;Louis Saha;Luca Toni;Lucho González;Ludovic Giuly;Luis Enrique;Luis García;Lukas Podolski;Mahamadou Diarra;Maicon;Mamadou Sakho;Marcel Desailly;Marcelo Salas;Marco Materazzi;Mario Gómez;Mario Kempes;Mario Mandžukić;Mark Viduka;Marouane Fellaini;Martín Palermo;Maxwell;Michael Carrick;Michael Essien;Michael Owen;Mikel Arteta;Miroslav Klose;Mousa Dembélé;Nicolas Anelka;Nigel de Jong;Obdulio Varela;Ole Gunnar Solskjær;Oscar;Osvaldo Ardiles;Owen Hargreaves;Pablo Aimar;Pablo Zabaleta;Papiss Cissé;Park Ji-sung;Patrice Evra;Paul Breitner;Paul Ince;Paul Scholes;Pep Guardiola;Pepe;Pepe Reina;Peter Beardsley;Peter Crouch;Predrag Mijatović;Ramires;Raphaël Varane;René Higuita;Rivellino;Robbie Keane;Roberto Ayala;Roberto Mancini;Roque Santa Cruz;Roy Keane;Rudi Völler;Ruud Gullit;Ryan Giggs;Salomon Kalou;Salvatore Sirigu;Sami Khedira;Samir Nasri;Samuel Kuffour;Santi Cazorla;Scott Parker;Sepp Maier;Sergio Agüero;Seydou Keita;Shunsuke Nakamura;Simon Kjær;Stewart Downing;Sylvain Wiltord;Sócrates;Teddy Sheringham;Teemu Pukki;Teófilo Cubillas;Thiago Alcântara;Thiago Motta;Tim Cahill;Tim Howard;Toby Alderweireld;Tony Adams;Ubaldo Fillol;Vincent Kompany;Vladimír Šmicer;Walter Samuel;Yaya Touré;Yohan Cabaye;Zico;Zvonimir Boban;Éver Banega".split(";"));
 const NOM={es:["Alan,Bruno,Ciro,Dante,Elián,Franco,Gael,Ian,Julián,Lautaro","Aldana,Berrueta,Cardozo,Ledesma,Maidana,Ocampos,Peralta,Robledo,Sosaya,Villalba"],br:["Caio,Davi,Enzo,Iago,Kauan,Luan,Murilo,Otávio,Renan,Vitor","Amaral,Bastos,Coutelo,Farias,Lacerda,Moreira,Peixoto,Sampaio,Teles,Valadão"],en:["Callum,Dylan,Ethan,Finley,Harvey,Kieran,Liam,Mason,Owen,Reece","Ashford,Brayton,Colwell,Denholm,Fairclough,Hartley,Kingsley,Merrick,Pembrook,Stanway"],fr:["Adrien,Bastien,Clément,Enzo,Florian,Killian,Loïc,Mathis,Nolan,Yanis","Aubert,Brossard,Chevrier,Delmas,Fauchon,Garnier,Lacombe,Marchal,Perrin,Vasseur"],it:["Alessio,Christian,Davide,Elia,Filippo,Giulio,Luca,Manuel,Nicolò,Simone","Bellandi,Carbone,Ferraris,Galimberti,Lorenzin,Marchetti,Pavanello,Rinaldi,Sartori,Vitale"],de:["Anton,Finn,Jannik,Lennart,Luis,Moritz,Niklas,Paul,Tim,Yannick","Ahrens,Brandner,Dorfmann,Eichholz,Falkner,Hartwig,Kessler,Lindemann,Reuter,Seidel"],nl:["Bram,Daan,Jelle,Lars,Milan,Niels,Ruben,Sem,Stijn,Thijs","van Aalst,de Boerman,van Dalen,Hoekstra,Jansma,Kuipers,de Lange,Mulder,Veenstra,van Wijk"],ot:["Amir,Boris,Emil,Ivo,Kenji,Luka,Milos,Nabil,Samir,Yuto","Adeyo,Barkov,Dravic,Halvorsen,Kimura,Lorenc,Mensah,Novak,Petrak,Zoric"]};
 const GR={AR:"es",UY:"es",ES:"es",CL:"es",CO:"es",MX:"es",PE:"es",PY:"es",EC:"es",VE:"es",BR:"br",PT:"br",GB:"en",IE:"en",US:"en",AU:"en",FR:"fr",IT:"it",DE:"de",AT:"de",CH:"de",NL:"nl",BE:"nl"};
 const usados=new Set(Object.values(P).map(p=>p.name)),map={};
 Object.values(BX).forEach(b=>{if(b.hid||b.id==="n_regalo"||b.id==="potw")return;(b.list||[]).forEach(p=>{
  if(p.grl>85||!RET.has(p.name)||["n_golden|Adel Taarabt","d_arsenal|Roy Keane","d_world|Sergio Agüero"].includes(b.id+"|"+p.name))return;
  const k=p.name;
  if(!map[k]){const[n,a]=NOM[GR[p.nat]||"ot"].map(x=>x.split(","));const r=rng("creado:"+k);let x,i=0;do{x=n[Math.floor(r()*n.length)]+" "+a[Math.floor(r()*a.length)]}while(usados.has(x)&&++i<200);usados.add(x);map[k]=x}
  p.name=map[k];p.real=0})});
})();
const playerKey=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const midfield=BX.n_medio,midfieldSource=Object.values(P).find(p=>p.box!=="n_medio"&&p.name==="Cesc Fàbregas"&&p.real);
if(!midfieldSource)throw new Error("Falta el jugador de reemplazo para completar Mejor Mediocampo Mundial");
const midfieldId=midfield.id+":"+midfield.list.length;
/* Al sacar a Ronaldinho la lista se acorta y ese id ya lo tiene el último jugador: se lo pasa a uno libre. Berrueta conserva el suyo (partidas guardadas). */
const clash=midfield.list.find(p=>p.id===midfieldId);if(clash){clash.id=midfield.id+":"+(midfield.list.length+1);P[clash.id]=clash}
const midfieldPlayer=Object.assign({},midfieldSource,{id:midfieldId,box:midfield.id,name:"Iker Berrueta",real:0});
P[midfieldId]=midfieldPlayer;midfield.list.push(midfieldPlayer);midfield.tot=midfield.list.length;
const goats=BX.n_goats,goatNames=new Set(goats.list.map(p=>playerKey(p.name)));
const goatSources=[...new Map(Object.values(P).filter(p=>p.box!=="n_goats"&&p.real&&p.grl>=85&&!goatNames.has(playerKey(p.name))).map(p=>[playerKey(p.name),p])).values()]
 .sort((a,b)=>b.grl-a.grl||a.name.localeCompare(b.name));
const goatExtras=goatSources.slice(0,200-goats.list.length);
if(goatExtras.length!==200-goats.list.length)throw new Error("No hay suficientes jugadores reales para completar Ultimate GOATs");
goatExtras.forEach(p=>{const id=goats.id+":"+goats.list.length,copy=Object.assign({},p,{id,box:goats.id});P[id]=copy;goats.list.push(copy)});
goats.tot=goats.list.length;
/* ===== Trezeguet en River: va al final de la caja para no mover los ids de las partidas guardadas ===== */
(function(){const b=BX.n_river,id=b.id+":"+b.list.length,p={id,box:b.id,name:"David Trezeguet",pos:"DC",sec:SEC.DC||[],rar:"leyenda",grl:92,max:95,nat:"FR",real:1,full:"img/arg/trezeguet.jpg"};P[id]=p;b.list.push(p);b.tot=b.list.length;b.d=b.d.replace("100 cartas",b.tot+" cartas")})();
/* ===== Reemplazos con cara propia (etapa 2): cada carta conserva id, GRL, potencial y rareza ===== */
[
 ["d_eng:60","Joe Cole","MCO","GB"],
 ["n_elite:21","Michael Olise","ED","FR"],
 ["n_estrellas:6","Mauro Arambarri","MC","UY"],
 ["n_leyendas:70","Santiago Ascacíbar","MCD","AR"],
 ["d_noche:10","César Azpilicueta","LD","ES"],
 ["d_arsenal:5","Sol Campbell","DFC","GB"],
 ["n_elite:41","Ricardo Carvalho","DFC","PT"],
 ["d_noche:9","Ray Clemence","POR","GB"],
 ["n_estrellas:64","Ashley Cole","LI","GB"],
 ["n_ac_milan:80","Daniele Massaro","DC","IT"],
 ["n_ac_milan:47","Demetrio Albertini","MCD","IT"],
 ["n_ac_milan:26","Filippo Galli","DFC","IT"],
 ["d_arsenal:53","Alan Hansen","DFC","GB"],
 ["n_ac_milan:46","Marek Jankulovski","LI","CZ"],
 ["d_world:94","Massimo Oddo","LD","IT"],
 ["d_world:7","Adrián Martínez","DC","AR"],
 ["d_nat:6","Paco Gento","EI","ES"],
 ["d_world:68","Christian Panucci","LD","IT"],
 ["d_eng:13","Frank Rijkaard","MCD","NL"],
 ["d_eng:22","Bryan Robson","MC","GB"],
 ["d_world:63","Jaap Stam","DFC","NL"],
 ["n_hala_madrid:8","Ruud van Nistelrooy","DC","NL"],
 ["n_elite:27","Massimo Ambrosini","MCD","IT"],
 ["d_arsenal:7","John Barnes","EI","GB"],
 ["n_ac_milan:52","Alessandro Costacurta","DFC","IT"],
 ["n_estrellas:40","Hugo Ekitiké","DC","FR"],
 ["d_world:25","Stefano Eranio","MD","IT"],
 ["n_ac_milan:83","Alberto Gilardino","DC","IT"],
 ["n_ac_milan:40","Filippo Inzaghi","DC","IT"],
 ["n_elite:78","Phil Neal","LD","GB"],
 ["n_ac_milan:60","Marco Simone","DC","IT"],
 ["d_nat:18","Roberto Donadoni","MD","IT"],
 ["d_noche:12","Graeme Souness","MC","GB"],
 ["d_world:23","Thiago Almada","MCO","AR"]
].forEach(([id,name,pos,nat])=>Object.assign(P[id],{name,pos,nat,sec:SEC[pos]||[],real:1}));
/* ===== GLOBAL STARS: 7 destacados + comunes. Va después de GOATs para no cambiar la composición de otras cajas. No reordenar la lista (ids guardados). ===== */
(function(){const b={id:"n_global",n:"Global Stars",ic:"🌐",c:["#2dd4bf","#134e4a"],d:"Estrellas mundiales a un precio accesible.",nw:1,dr:0,comp:[0,0,0,0],hl:[],list:[]};
const add=(name,pos,grl,nat,full)=>{const p={id:b.id+":"+b.list.length,box:b.id,name,pos,sec:SEC[pos]||[],rar:RR(grl),grl,max:grl+3,nat,real:1,gs:1};if(full)p.full=full;P[p.id]=p;b.list.push(p)};
[["Karim Benzema", "DC", 88, "FR", "img/global/benzema.jpg"], ["Robert Lewandowski", "DC", 90, "PL", "img/global/lewandowski.jpg"], ["Gianluca Mancini", "DFC", 88, "IT", "img/global/mancini.jpg"], ["Cole Palmer", "MCO", 88, "GB", "img/global/palmer.jpg"], ["Vitinha", "MC", 89, "PT", "img/global/vitinha.jpg"], ["Gianluigi Donnarumma", "POR", 87, "IT", "img/global/donnarumma.jpg"], ["Harry Maguire", "DFC", 87, "GB", "img/global/maguire.jpg"]].forEach(a=>add(...a));
"Marcus Rashford|EI|GB|80;Gavi|MC|ES|80;Nuno Mendes|LI|PT|82;Axel Witsel|MCD|BE|80;Bryan Mbeumo|ED|CM|76;Danilo Pereira|MCD|PT|80;Hirving Lozano|EI|MX|82;Lucas Moura|ED|BR|82;Alexis Sánchez|EI|CL|76;Santiago Giménez|DC|MX|74;Kai Havertz|MCO|DE|82;Dejan Kulusevski|ED|SE|80;Alexis Mac Allister|MC|AR|82;Arda Güler|MCO|TR|82;Jack Grealish|EI|GB|74;Idrissa Gueye|MCD|SN|78;Alphonse Areola|POR|FR|80;Emil Forsberg|MCO|SE|78;Rodrigo De Paul|MC|AR|75;Leandro Paredes|MCD|AR|80;Rasmus Højlund|DC|DK|78;Thomas Meunier|LD|BE|79;Lucas Chevalier|POR|FR|79;Bruno Fernandes|MCO|PT|82;Dominik Szoboszlai|MCO|HU|82;Manuel Ugarte|MCD|UY|80;Mateo Kovačić|MC|HR|75;Théo Hernández|LI|FR|80;Nemanja Matić|MCD|RS|82;Moisés Caicedo|MCD|EC|82;Youri Tielemans|MC|BE|80;Iago Aspas|DC|ES|78;Marquinhos|DFC|BR|78;Memphis Depay|EI|NL|80;Sadio Mané|EI|SN|76;Bruno Guimarães|MC|BR|77;Gabriel Martinelli|EI|BR|75;Randal Kolo Muani|DC|FR|80;Ousmane Dembélé|ED|FR|82;Gabriel Jesus|DC|BR|82;Manuel Akanji|DFC|CH|82;Sergej Milinković-Savić|MC|RS|74;Wataru Endo|MCD|JP|77".split(";").forEach(x=>{const[n,p,t,g]=x.split("|");add(n,p,+g,t)});
b.tot=b.list.length;BOXES.push(b);NB.push(b);BX[b.id]=b;NEWCFG[b.id]={one:100,ten:900}})();
/* River · Show Time (al final de la lista: no mueve ids guardados) */
(function(){const b=BX.n_river;[["Espíndola","MCD",87,["MC"],"espindola"],["Andrada","ED",86,["EI","MD"],"andrada"]].forEach(([name,pos,grl,sec,f])=>{const p={id:b.id+":"+b.list.length,box:b.id,name,sn:name,pos,sec,rar:RR(grl),grl,max:grl+3,nat:"AR",real:1,full:`img/arg/${f}.jpg`};P[p.id]=p;b.list.push(p)});b.tot=b.list.length})();
/* ===== BALANCE: rangos por rareza, excepcionales, dificultad de obtención y valor de referencia =====
   GRL base por rareza (guía): normal 65-79 · especial 80-84 · épica 85-89 · leyenda 90-94 · ultimate 95-98 · excepcional 99-101 (máx. absoluto 101).
   Los GRL y potenciales están escritos jugador por jugador en BOXES/REAL. El valor de referencia (p.val) es el dato de balance central: de él parten los precios de la Tienda (ver ECON y SHOPDEF más abajo). */
const RB={normal:[65,79],especial:[80,84],epica:[85,89],leyenda:[90,94],ultimate:[95,98]},
 BAND=[[65,74,500,1500],[75,79,1500,3000],[80,84,3000,7000],[85,89,8000,15000],[90,94,18000,35000],[95,98,40000,70000],[99,101,80000,120000]],
 RMUL={normal:.95,especial:1,epica:1.03,leyenda:1.06,ultimate:1.08},DIFL=["Muy fácil","Fácil","Media","Difícil","Muy difícil"],
 SV={leyendas:150,estrellas:100,elite:450,bienvenida:150,navidena:150,ultimate:750}, /* oro por giro (las cajas con tickets se valúan en 150) → dificultad = oro esperado hasta conseguir esa carta */

 exc=p=>p.grl>=99,tierL=p=>exc(p)?"Excepcional":RL[p.rar];
const slug=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),PS={},
 PART=new Set(["de","del","della","di","da","do","dos","das","van","von","der","den","ter","le","la","el","al","mac"]),
 DN={"Neymar Jr.":"Neymar","Vinícius Júnior":"Vinícius Jr.","Ronaldo Nazário":"R. Nazário","Cristiano Ronaldo":"C. Ronaldo","Xavi Hernández":"Xavi","Juninho Pernambucano":"Juninho","Son Heung-min":"Son","Kim Min-jae":"Kim","Carlos Alberto Torres":"Carlos Alberto","Roberto Carlos":"Roberto Carlos","Abedi Pelé":"Abedi Pelé","Lucho González":"Lucho González","Trent Alexander-Arnold":"Alexander-Arnold","James Rodríguez":"James"},
 valOf=p=>{const bd=BAND.find(b=>p.grl>=b[0]&&p.grl<=b[1])||BAND[BAND.length-1],base=bd[2]+(bd[3]-bd[2])*Math.min(1,(p.grl-bd[0])/Math.max(1,bd[1]-bd[0])),
  x=Math.min(1,Math.max(0,(Math.log10(p.ef)-3.4)/2.2)),fd=.88+.24*x,fp=Math.min(1.1,Math.max(.94,1+.02*(p.max-p.grl-4))),
  v=Math.min(bd[3]*1.2,Math.max(bd[2]*.85,base*fd*fp*RMUL[p.rar])),st=v<2000?50:v<10000?100:v<50000?500:1000;return Math.round(v/st)*st};
/* ===== TIENDA · datos centralizados =====
   Jugadores de la Tienda: compra directa y garantizada en monedas rojas. Precio fijado acá; p.val sigue siendo el valor de referencia por GRL/rareza. */
const SHOPDEF=[
 {id:"tienda:adams",n:"Tony Adams",pos:"DFC",grl:83,max:86,nat:"GB",rar:"especial",price:18000},
 {id:"tienda:best",n:"George Best",pos:"ED",grl:87,max:90,nat:"GB",rar:"epica",price:40000},
 {id:"tienda:casillas",n:"Iker Casillas",pos:"POR",grl:85,max:88,nat:"ES",rar:"epica",price:30000},
 {id:"tienda:tagliafico",n:"Nicolás Tagliafico",pos:"LI",grl:81,max:84,nat:"AR",rar:"especial",price:11000,full:"img/global/tagliafico.jpg"},
 {id:"tienda:otamendi",n:"Nicolás Otamendi",pos:"DFC",grl:81,max:84,nat:"AR",rar:"especial",price:11000,full:"img/global/otamendi.jpg"},
 {id:"tienda:firmino",n:"Roberto Firmino",pos:"MCO",grl:82,max:85,nat:"BR",rar:"especial",price:14000,full:"img/global/firmino.jpg"},
 {id:"tienda:baena",n:"Álex Baena",pos:"MI",grl:83,max:86,nat:"ES",rar:"especial",price:15000,full:"img/global/baena.jpg"},
 {id:"tienda:ferran",n:"Ferran Torres",pos:"DC",grl:83,max:86,nat:"ES",rar:"especial",price:17000,full:"img/global/ferran.jpg"},
 {id:"tienda:emiliano",n:"Emiliano Martínez",pos:"POR",grl:84,max:87,nat:"AR",rar:"especial",price:22000,full:"img/global/emiliano.jpg"},
 {id:"tienda:modric",n:"Luka Modrić",pos:"MC",grl:84,max:87,nat:"HR",rar:"especial",price:23000,full:"img/global/modric.jpg"},
 {id:"tienda:pedro",n:"Pedro",pos:"DC",grl:84,max:87,nat:"BR",rar:"especial",price:24000,full:"img/global/pedro.jpg"},
 {id:"tienda:lisandro",n:"Lisandro Martínez",pos:"DFC",grl:86,max:89,nat:"AR",rar:"epica",price:31000,full:"img/global/lisandro.jpg"},
 {id:"tienda:stones",n:"John Stones",pos:"DFC",grl:86,max:89,nat:"GB",rar:"epica",price:32000,full:"img/global/stones.jpg"},
 {id:"tienda:yildiz",n:"Kenan Yıldız",pos:"EI",grl:87,max:90,nat:"TR",rar:"epica",price:42000,full:"img/global/yildiz.jpg"},
 {id:"tienda:salah",n:"Mohamed Salah",pos:"ED",grl:88,max:91,nat:"EG",rar:"epica",price:55000,full:"img/global/salah.jpg"},
 {id:"tienda:espindola",n:"Espíndola",pos:"MCD",grl:87,max:90,nat:"AR",rar:"epica",price:40000,full:"img/arg/espindola.jpg"},
 {id:"tienda:andrada",n:"Andrada",pos:"ED",grl:86,max:89,nat:"AR",rar:"epica",price:35000,full:"img/arg/andrada.jpg"}
];
BX.tienda={id:"tienda",n:"Tienda",list:[],tot:SHOPDEF.length,c:["#38bdf8","#0c4a6e"],ic:"🛒"};
SHOPDEF.forEach(d=>{const p={id:d.id,name:d.n,pos:d.pos,sec:SEC[d.pos]||[],rar:d.rar,grl:d.grl,max:d.max,nat:d.nat,real:1,box:"tienda",shop:1,price:d.price};if(d.full)p.full=d.full;P[p.id]=p;BX.tienda.list.push(p)});
/* NAVIDAD INVERNAL: leyendas de recompensa final (se entregan desde js/navidad-invernal.js a S.inv.navidad) */
BX.navidad={id:"navidad",n:"Navidad Invernal",list:[],tot:2,c:["#7dd3fc","#0c4a6e"],ic:"❄️"};
[{id:"nav:forlan",n:"Diego Forlán",pos:"DC",nat:"UY"},{id:"nav:ozil",n:"Mesut Özil",pos:"MCO",nat:"DE"}].forEach(d=>{P[d.id]={id:d.id,name:d.n,pos:d.pos,sec:SEC[d.pos]||[],rar:"leyenda",grl:92,max:95,nat:d.nat,real:1,box:"navidad",nv:1}});

const BUNDLES=[
{id:"ronaldinho",n:"Ronaldinho Legacy",ic:"🇧🇷",c:"#facc15",price:180000,d:"8 jugadores garantizados, incluido Ronaldinho (GRL 92).",pl:"Ronaldinho|MCO|BR|92;Gabriel Jesus|DC|BR|82;Rivaldo|MCO|BR|88;Paulo Dybala|SD|AR|87;Virgil van Dijk|DFC|NL|83;Julio Enciso|MCO|PY|80;Marquinhos|DFC|BR|84;Alisson|POR|BR|84",rw:[["🔷 500 puntos de mejora","pp",500],["🎟 2 giros de draft a elección","drafts",2]]},
{id:"ballon",n:"Ballon d'Or 2026",ic:"🏅",c:"#fde68a",price:100000,d:"Harry Kane (GRL 91) y 500 de oro.",pl:"Harry Kane|DC|GB|91",rw:[["🟡 500 de oro","gold",500]]},
{id:"moriyasu",n:"Hajime Moriyasu",ic:"🇯🇵",c:"#38bdf8",price:75000,d:"Hajime Moriyasu (GRL 90), 500 puntos y 2 giros de draft.",pl:"Hajime Moriyasu|DFC|JP|90",rw:[["🔷 500 puntos de mejora","pp",500],["🎟 2 giros de draft a elección","drafts",2]]},
{id:"vanpersie",n:"Van Persie 2010",ic:"🇳🇱",c:"#f97316",price:120000,d:"Robin van Persie (GRL 92), 500 puntos y 2 giros de draft.",pl:"Robin van Persie|DC|NL|92",rw:[["🔷 500 puntos de mejora","pp",500],["🎟 2 giros de draft a elección","drafts",2]]}];
BX.bundle={id:"bundle",n:"Bundles",list:[],tot:0,c:["#facc15","#713f12"],ic:"📦"};
BUNDLES.forEach(b=>{b.pl=b.pl.split(";").filter(Boolean).map((x,i)=>{const a=x.split("|"),g=+a[3],o={id:"bundle:"+b.id+i,name:a[0],pos:a[1],sec:SEC[a[1]]||[],rar:RR(g),grl:g,max:Math.min(101,g+2),nat:a[2],real:1,box:"bundle",bd:1};P[o.id]=o;BX.bundle.list.push(o);return o.id})});BX.bundle.tot=BX.bundle.list.length;
Object.values(P).forEach(p=>{if(p.originalGrl==null)p.originalGrl=p.grl});
NB.forEach(b=>SV[b.id]=NEWCFG[b.id].one||150);
(function(){const all=Object.values(P),cnt={};
 all.forEach(p=>{p.slug=slug(p.name);if(!PS[p.slug])PS[p.slug]=p;const w=p.name.split(" ");let i=w.length-1;while(i>0&&PART.has(w[i-1].toLowerCase()))i--;p.d0=DN[p.name]||w.slice(i).join(" ");cnt[p.d0]=(cnt[p.d0]||0)+1;
  if(exc(p))p.dw=.2;else{const[a,b]=RB[p.rar],q=(p.grl-a)/(b-a);p.dw=q>=.75?.7:q>=.5?.85:1}});
 all.forEach(p=>{p.sn=cnt[p.d0]>1&&p.name.includes(" ")&&!DN[p.name]?p.name[0]+". "+p.d0:p.d0});
 BOXES.forEach(b=>{const tw=b.list.reduce((a,p)=>a+W[p.rar]*p.dw,0);b.list.forEach(p=>{p.dp=W[p.rar]*p.dw/tw;p.ef=Math.round(SV[b.id]/p.dp);p.dif=p.ef<3e3?1:p.ef<1e4?2:p.ef<3e4?3:p.ef<1e5?4:5;p.val=valOf(p)})})})();
SHOPDEF.forEach(d=>{const p=P[d.id];p.ef=d.price;p.dp=0;p.dif=0;p.val=valOf(p)});BX.bundle.list.forEach(p=>{p.ef=60000;p.dp=0;p.dif=0;p.val=valOf(p)});
/* Jugadores destacados de cada caja (solo la definición: todavía no cambia giros ni probabilidades). */
const DEST={
 n_navidena:[], /* se llena con los 89+ más abajo */
 n_leyendas:["Ronaldo Nazário", "Johan Cruyff", "Franz Beckenbauer", "Alfredo Di Stéfano", "Garrincha", "Michel Platini"],
 n_estrellas:["Erling Haaland", "Lamine Yamal", "Kylian Mbappé", "Khvicha Kvaratskhelia", "Pau Cubarsí", "Jude Bellingham"],
 n_elite:["Romário", "Karl-Heinz Rummenigge", "Alessandro Nesta", "Philipp Lahm", "Petr Čech"],
 n_barca:["Carles Puyol", "Samuel Eto'o", "Lilian Thuram", "Xavi", "Deco"],
 n_goats:["Lionel Messi", "Cristiano Ronaldo", "Pelé", "Diego Maradona", "Neymar Jr.", "Johan Cruyff"],
 n_golden:["Takashi Usami", "Adel Taarabt", "Mehmet Scholl"],
 n_tiki:["Neymar Jr.", "Víctor Valdés", "Fermín López", "Anthony Gordon"],
 n_medio:["Luka Modrić", "Lothar Matthäus", "Pavel Nedvěd"],
 d_city:["Sergio Agüero", "Edin Džeko", "Joe Hart"],
 d_arsenal:["Thierry Henry", "Patrick Vieira", "Robert Pirès"],
 d_psg:["Lionel Messi", "Kylian Mbappé", "Neymar Jr."],
 d_noche:["Gianluigi Buffon", "Gareth Bale", "Vinícius Jr.", "Thibaut Courtois"],
 d_atac:["Wayne Rooney", "Philippe Coutinho", "Arjen Robben"],
 d_eng:["David Beckham", "David Silva", "Roy Keane"],
 d_world:["Zlatan Ibrahimović", "Manuel Neuer", "Sergio Busquets"],
 d_nat:["Florian Wirtz", "Maghnes Akliouche", "Federico Dimarco"],
 n_ac_milan:["Ruud Gullit", "Paolo Maldini", "Gennaro Gattuso", "Andriy Shevchenko", "Rui Costa", "Kaká"],
 n_inter_milan:["Javier Zanetti", "Dennis Bergkamp", "Lothar Matthäus", "Giuseppe Bergomi", "Riccardo Ferri", "Christian Vieri"],
 n_hala_madrid:["Roberto Carlos", "Pepe", "Xabi Alonso", "Raúl", "Guti"],
 n_boca:["Juan Román Riquelme", "Diego Maradona", "Martín Palermo", "Roberto Abbondanzieri", "Edinson Cavani"],
 n_river:["Juan Fernando Quintero", "Lucas Pratto", "Ángel Labruna", "Enzo Francescoli", "Daniel Passarella", "Espíndola", "Andrada"],
 n_global:["Karim Benzema", "Robert Lewandowski", "Gianluca Mancini", "Cole Palmer", "Vitinha", "Gianluigi Donnarumma", "Harry Maguire"]};
/* Economía de UCOINS, puntos de mejora, experiencia y oro. Sin dinero real. */
const ECON={
 pts:[{id:"pp100",pts:100,price:2000},{id:"pp300",pts:300,price:5000},{id:"pp700",pts:700,price:10000}],
 xp:[{id:"xp300",n:"Paquete de experiencia S",xp:300,price:2000,ic:"⭐"},{id:"xp1000",n:"Paquete de experiencia M",xp:1000,price:6000,ic:"🌟"},{id:"xp3000",n:"Paquete de experiencia L",xp:3000,price:16000,ic:"💫"}],xpLimit:3,
 gold:[{id:"gold50",n:"Bolsa de oro S",gold:50,price:2500,limit:2,ic:"🪙"},{id:"gold200",n:"Bolsa de oro L",gold:200,price:9000,limit:2,ic:"💰"}]};
const ARTF=new Set(['tienda:best','tienda:adams','tienda:casillas','michel-platini','garrincha','johan-cruyff','pele','franz-beckenbauer','alfredo-di-stefano']);
const imgOf=p=>p.retrato!==undefined?p.retrato||null:(p.full||ART.players[p.id]||ART.players[p.slug]||null);
/* control de imágenes: avisa por consola si un retrato está repetido entre jugadores o su clave no corresponde a nadie */
(function(){const seen={};Object.keys(ART.players).forEach(k=>{if(!PS[k]&&!P[k])console.warn("uSquad11 · retrato sin jugador:",k);const v=ART.players[k];if(seen[v])console.warn("uSquad11 · imagen repetida en",k,"y",seen[v]);seen[v]=k})})();
window.uSquadAudit=()=>Object.values(P).map(p=>({id:p.id,nombre:p.name,pos:p.pos,rareza:tierL(p),caja:p.box,grl:p.grl,potencial:p.max,valor:p.val,obtencion:DIFL[p.dif-1]||"Compra directa (Tienda)",prob_por_giro_pct:+((p.dp||0)*100).toFixed(3),oro_esperado:p.ef,precio_tienda:p.price||null,retrato:imgOf(p)?"sí":"pendiente"}));
const flag=c=>[...c].map(x=>String.fromCodePoint(127397+x.charCodeAt(0))).join("");
/* ===== ESTADO / GUARDADO / ECONOMÍA ===== */
const KEY="usquad11_save_v1";let S,cur="inicio",arg=null,G=null;
const clone=o=>JSON.parse(JSON.stringify(o));
const freeSpinInventory=()=>{S.inv=S.inv||{};S.inv.giros=S.inv.giros||[];S.freeSpinClaims=S.freeSpinClaims||{};return S.inv.giros};
function grantFreeSpin(box,count=1,source=""){
 if(!BX[box]||count<1)return false;
 if(source&&S.freeSpinClaims[source])return false;
 const inv=freeSpinInventory();
 for(let i=0;i<count;i++)inv.push({key:(source||("spin-"+Date.now()+"-"+Math.random())).replace(/[^a-z0-9_-]/gi,"")+"-"+i,box});
 if(source)S.freeSpinClaims[source]=true;
 save();ticketSobrante(box);return true;
}
function claimFreeSpin(box){
 if(cajaCompleta(box)){toast("Esa caja ya está completada");return false}
 const inv=freeSpinInventory(),i=inv.findIndex(x=>typeof x==="object"?x.box===box:false);
 if(i<0)return false;
 inv.splice(i,1);S.spins=S.spins||{};S.spins[box]=(S.spins[box]||0)+1;save();hud();return true;
}
function claimFreeSpinChoice(key,box){
 if(!BX[box])return false;
 if(cajaCompleta(box)){toast("Esa caja ya está completada");return false}
 const inv=freeSpinInventory(),i=inv.findIndex(x=>typeof x==="object"&&x.key===key&&x.box==="choice");
 if(i<0)return false;
 inv.splice(i,1);S.spins=S.spins||{};S.spins[box]=(S.spins[box]||0)+1;save();hud();return true;
}
Object.assign(NEWCFG);const DEF={v:1,name:"Jugador",level:1,xp:0,reds:5000,gold:500,spins:{},freeDrafts:0,welcomeDone:false,inv:{},cajas:{},pulls:0,pp:0,items:{},up:{},buy:{players:[],log:[],daily:{d:"",n:{}}},mail:[{id:"welcome",title:"Bienvenido a uSquad11",reds:2000,gold:300,xp:100,tickets:1,claimed:false}],lastLogin:"",loginStreak:0,
 config:{xpBase:500,xpStep:100,boxes:{estrellas:{one:100,ten:900},leyendas:{one:150,ten:1350},elite:{one:450,ten:4000},bienvenida:{one:0,ten:0},navidena:{one:0,ten:0},ultimate:{one:750,ten:6750},potw:{one:600,ten:3000},...NEWCFG}}};
function load(){
 try{
  const s=JSON.parse(localStorage.getItem(KEY));
  if(s&&s.v===1){
   s.inv=s.inv||{};s.inv.giros=s.inv.giros||[];s.freeSpinClaims=s.freeSpinClaims||{};
   s.welcomeDone=!!s.welcomeDone;s.freeDrafts=Math.max(0,Math.floor(Number(s.freeDrafts)||0));
   if(s.freeDrafts>0){for(let i=0;i<s.freeDrafts;i++)s.inv.giros.push({key:"legacy-choice-"+i,box:"choice"});s.freeDrafts=0}
   s.pulls=s.pulls||0;s.pp=s.pp||0;s.items=s.items||{};s.up=s.up||{};
   s.buy=Object.assign({players:[],log:[],daily:{d:"",n:{}}},s.buy||{});if(!s.buy.daily)s.buy.daily={d:"",n:{}};
   /* se eliminaron los tickets de la caja vieja "Estrellas" */
   if(s.spins)delete s.spins.estrellas;s.inv.giros=s.inv.giros.filter(x=>x.box!=="estrellas");
   (s.mail||[]).forEach(m=>{if(m.spins&&m.spins.estrellas){delete m.spins.estrellas;if(/dos giros/.test(m.title))m.title=m.title.replace(": dos giros","")}});
   migTrain(s);s.config.boxes=Object.assign({},NEWCFG,s.config.boxes);
   (s.buy.players||[]).forEach(id=>{if(P[id]){s.inv.tienda=s.inv.tienda||[];if(!s.inv.tienda.includes(id))s.inv.tienda.push(id)}});
   s.config=Object.assign(clone(DEF.config),s.config);
   if(s.config.boxes.n_goats)Object.assign(s.config.boxes.n_goats,{one:180,ten:1620});
   for(const k in DEF.config.boxes)s.config.boxes[k]=Object.assign({one:0,ten:0},DEF.config.boxes[k],s.config.boxes[k]);
   if(s.boxPriceVersion!==1){for(const k in NEWCFG)s.config.boxes[k]=Object.assign({},s.config.boxes[k],NEWCFG[k]);s.boxPriceVersion=1}
   ECO.precios(s.config.boxes);
   return s;
  }
 }catch(e){}
 const fresh=clone(DEF);fresh.boxPriceVersion=1;ECO.precios(fresh.config.boxes);return fresh;
}
const save=()=>{try{window.ALBUM?.reg()}catch(e){console.error(e)}try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const xpN=l=>S.config.xpBase+(l-1)*S.config.xpStep;
function addXp(n){S.xp+=n;let u=0;while(S.xp>=xpN(S.level)){S.xp-=xpN(S.level);S.level++;u++}return u}
function spend(c,n){if(S[c]<n){toast("No te alcanza el "+(c==="gold"?"oro":"saldo"));return false}S[c]-=n;save();hud();return true}
function claim(id){const m=S.mail.find(x=>x.id===id);if(!m||m.claimed)return;m.claimed=true;S.reds+=m.reds||0;S.gold+=m.gold||0;for(const[b,n]of Object.entries(m.spins||{}))for(let i=0;i<n;i++)grantFreeSpin(b,1,"mail:"+m.id+":"+b);if(m.tickets)NAVIDAD.state().tickets+=m.tickets;const u=addXp(m.xp||0);save();hud();toast(u?"¡Nivel "+S.level+"!":"Recompensa reclamada")}
const diaLocal=(t=Date.now())=>new Date(t-new Date(t).getTimezoneOffset()*6e4).toISOString().slice(0,10);
function daily(){const t=diaLocal();if(S.lastLogin===t)return;const y=diaLocal(Date.now()-864e5);S.loginStreak=S.lastLogin===y?S.loginStreak+1:1;S.lastLogin=t;const m={id:"login"+t,title:"Inicio de sesión, día "+S.loginStreak,reds:300,gold:50,xp:30,claimed:false};S.mail.unshift(m);save()}
/* ===== CAJAS: inventario, probabilidades, giros ===== */
const shopNames=()=>new Set((S.inv.tienda||[]).map(i=>P[i]&&nz(P[i].name)).filter(Boolean));
/* Estado por caja: destacados descubiertos, contador de garantía e historial. Los premios externos (Rivals, etc.) no pasan por acá. */
const esEco=id=>!!ECO.CAJAS[id];
const limiteDe=id=>id==="n_navidena"?40:id==="n_goats"?150:ECO.LIMITE;
const ticketsDe=id=>id==="n_navidena"?(window.NAVIDAD?NAVIDAD.state().tickets:0):(S.spins[id]||0)+(BX[id].dr?S.freeDrafts||0:0);
const caja=id=>{const c=S.cajas=S.cajas||{};return c[id]=c[id]||{got:[],n:0,h:[]}};
/* lo comprado en la Tienda ya no sale en ninguna caja */
const comprado=p=>(S.inv.tienda||[]).some(i=>P[i]&&nz(P[i].name)===nz(p.name));
const destDe=id=>BX[id].list.filter(p=>DEST[id].includes(p.name));
const pendientes=id=>{const g=new Set(caja(id).got);return destDe(id).filter(p=>!g.has(p.id)&&!comprado(p))};
function cajaCompleta(id){return esEco(id)&&!pendientes(id).length}
const oddsDe=id=>ECO.actuales(ECO.CAJAS[id],BX[id].list,DEST[id],[...caja(id).got,...destDe(id).filter(comprado).map(p=>p.id)]).filter(o=>!comprado(o.p));
const left=id=>{if(esEco(id))return oddsDe(id).map(o=>o.p);const got=new Set(S.inv[id]||[]);return BX[id].list.filter(p=>!got.has(p.id)&&!comprado(p))}; /* en las 21 cajas los comunes se repiten; en el resto cada caja descuenta lo que ya salió */
function probs(id){if(esEco(id)){const c={},s={};oddsDe(id).forEach(o=>{const r=o.p.rar;c[r]=(c[r]||0)+1;s[r]=(s[r]||0)+o.prob});return Object.keys(RK).sort((a,b)=>RK[b]-RK[a]).filter(r=>c[r]).map(r=>({r,n:c[r],p:s[r]}))}if(id==="n_navidena"){const c={},s={};navOdds().forEach(o=>{const r=o.p.rar;c[r]=(c[r]||0)+1;s[r]=(s[r]||0)+o.prob});return Object.keys(RK).sort((a,b)=>RK[b]-RK[a]).filter(r=>c[r]).map(r=>({r,n:c[r],p:s[r]}))}const l=left(id),c={},s={};l.forEach(p=>{c[p.rar]=(c[p.rar]||0)+1;s[p.rar]=(s[p.rar]||0)+W[p.rar]*p.dw});const t=Object.values(s).reduce((a,b)=>a+b,0);return Object.keys(RK).sort((a,b)=>RK[b]-RK[a]).filter(r=>c[r]).map(r=>({r,n:c[r],p:s[r]/t*100}))}
/* repetida (mismo nombre y GRL que una que ya tenés): se paga en UCOINS. Llamar ANTES de agregar la carta */
const dupVal=g=>g>=93?12000:g>=90?8000:g>=88?6500:g>=86?5000:g>=83?600:g>=80?300:100;
function dupPay(p){if(!owned().some(q=>ck(q)===ck(p)))return 0;const v=dupVal(p.grl);S.reds+=v;return v}
/* Caja Navideña: los de 89+ suman NAV_PCT % por giro (no sube al sacar otras cartas) y el giro NAV_MAX sin ninguno lo garantiza */
const NAV_PCT=ECO.CAT[ECO.CAJAS.n_barca].p*100,NAV_MAX=50,NAV_SH={89:28,90:24,91:20,92:17,93:14,94:10,95:7,96:5,97:3}, /* igual que Visca Barça: mismo total y mismo peso por GRL */navTop=p=>p.grl>=89;
function navOdds(){const l=left("n_navidena"),hi=l.filter(navTop),lo=l.length-hi.length,w=p=>NAV_SH[p.grl]||3,sw=hi.reduce((a,p)=>a+w(p),0),T=hi.length?(lo?NAV_PCT:100):0;
 return l.map(p=>({p,prob:navTop(p)?T*w(p)/sw:(100-T)/lo}))}
function navPull(){const o=navOdds(),hi=o.filter(x=>navTop(x.p)),pool=hi.length&&(S.navSin||0)>=NAV_MAX-1?hi:o;let x=Math.random()*pool.reduce((a,i)=>a+i.prob,0),p=pool[pool.length-1].p;for(const i of pool){x-=i.prob;if(x<0){p=i.p;break}}S.navSin=navTop(p)?0:(S.navSin||0)+1;window.U11DUP=dupPay(p);(S.inv.n_navidena=S.inv.n_navidena||[]).push(p.id);return p}
function pullOne(id){if(id==="n_navidena")return navPull();const l=left(id),pr=probs(id);let x=Math.random()*100,r=pr[pr.length-1].r;for(const q of pr){if(x<q.p){r=q.r;break}x-=q.p}const pool=l.filter(p=>p.rar===r);let y=Math.random()*pool.reduce((a,p)=>a+p.dw,0),p=pool[pool.length-1];for(const c of pool){if(y<c.dw){p=c;break}y-=c.dw}window.U11DUP=dupPay(p);(S.inv[id]=S.inv[id]||[]).push(p.id);return p}
function FREE1(id){if(id==="n_navidena")return false;return id==="n_regalo"||id==="n_leyendas"||(S.config.boxes[id]&&S.config.boxes[id].one<=150)}
/* carta obtenida en una de las 21 cajas: repetida -> UCoins; destacado -> queda descubierto en esta caja */
function darCarta(id,p,via){const g=ECO.grl(p),d=DEST[id].includes(p.name),st=caja(id);let v=0;
 if(owned().some(q=>ck(q)===ck(p))){v=ECO.repetido(g);S.reds+=v}
 const inv=S.inv[id]=S.inv[id]||[];if(!inv.includes(p.id))inv.push(p.id);
 if(d&&!st.got.includes(p.id))st.got.push(p.id);
 st.h.push({t:Date.now(),id:p.id,g,v:via,d:d?1:0});if(st.h.length>500)st.h.splice(0,st.h.length-500);
 return v}
/* un ticket que llega para una caja ya completada se convierte en ORO en el momento */
function ticketSobrante(id){if(!cajaCompleta(id))return;const t=compensarTickets(id);if(!t)return;save();hud();setTimeout(()=>toast("Caja completada: "+t.k+" ticket(s) convertido(s) en +"+fmt(t.oro)+" de oro"),50)}
/* al completar la caja: los tickets sin usar de esa caja se convierten en ORO */
function compensarTickets(id){const inv=freeSpinInventory(),mio=x=>x&&typeof x==="object"&&x.box===id,pend=inv.filter(mio).length,nv=id==="n_navidena"?NAVIDAD.state().tickets:0,k=((S.spins||{})[id]||0)+pend+nv;
 if(nv)NAVIDAD.state().tickets=0;
 if(!k)return null;S.spins=S.spins||{};if(pend)S.inv.giros=inv.filter(x=>!mio(x));S.spins[id]=0;const oro=Math.round(k*ECO.categoria(id).tk);S.gold+=oro;return{k,oro}}
function girarCaja(id,n,tk){const c=S.config.boxes[id];if(cajaCompleta(id)){toast("Caja completada: ya conseguiste todos sus destacados");return}
 if(id==="n_navidena")tk=true;
 if(tk){n=Math.min(n,ticketsDe(id));if(n<1){toast("No te quedan tickets para esta caja");return}}
 else{n=n===1?1:10;if(!spend("gold",n===1?c.one:c.ten))return}
 const res=[],dup=[],gar=[],msg=[],dar=(p,via)=>{res.push(p);dup.push(darCarta(id,p,via))};let hechos=0;
 while(hechos<n&&!cajaCompleta(id)){
  if(tk){if(id==="n_navidena")NAVIDAD.state().tickets--;else if((S.spins[id]||0)>0)S.spins[id]--;else S.freeDrafts--}
  const p=ECO.tirar(oddsDe(id),Math.random()),st=caja(id);dar(p,tk?"ticket":"oro");hechos++;
  st.n=DEST[id].includes(p.name)?0:st.n+1;
  if(st.n>=limiteDe(id)&&!cajaCompleta(id)){gar.push(res.length);dar(ECO.garantia(pendientes(id),Math.random()),"garantia");st.n=0}
 }
 if(cajaCompleta(id)){msg.push("¡CAJA COMPLETADA!");
  if(!tk&&hechos<n){const oro=(n-hechos)*c.ten/10;S.gold+=oro;msg.push("Se devolvieron "+fmt(oro)+" de oro por "+(n-hechos)+" giros no realizados.")}
  const t=compensarTickets(id);if(t)msg.push(t.k+" tickets sin usar: +"+fmt(t.oro)+" de oro.")}
 S.pulls+=res.length;addXp(20*res.length);save();hud();G={res,i:0,box:id,dup,gar,msg:msg.join(" ")};gachaPack()}
function spin(id,n,tk){if(esEco(id))return girarCaja(id,n,tk);const c=S.config.boxes[id],rem=left(id).length;S.fu=S.fu||{};if(id==="n_regalo"){if(S.welcomeDone){toast("Ya reclamaste tu regalo de bienvenida");go("giros");return}n=1}if(!rem){toast("Ya conseguiste todos los jugadores de esta caja");return}n=Math.min(n,rem);
 if(tk&&id!=="n_navidena"){const sp=S.spins[id]||0,dr=BX[id].dr?S.freeDrafts||0:0;n=Math.min(n,sp+dr);if(n<1){toast("No te quedan tickets para esta caja");return}const u=Math.min(n,sp);if(u)S.spins[id]-=u;if(n>u)S.freeDrafts-=n-u}
 else if(id==="n_navidena"){const nv=NAVIDAD.state();n=Math.max(1,Math.min(n,nv.tickets));if(nv.tickets<n){toast("Te faltan Tickets Navideños: se consiguen en misiones");return}nv.tickets-=n}
 else if(n===1){if(id==="n_regalo"){}else if(c.one>0){if(!spend("gold",c.one))return}else{toast("Esta caja se abre con tickets");return}}
 else{if(!(c.one>0)){toast("Esta caja solo se abre con tickets");return}const cost=n===10?c.ten:Math.max(c.one,c.one*(n-1));if(!spend("gold",cost))return}
 const res=[],dup=[];for(let i=0;i<n;i++){res.push(pullOne(id));dup.push(window.U11DUP)}S.pulls+=n;if(id==="n_regalo")S.welcomeDone=true;addXp(20*n);save();hud();G={res,i:0,box:id,dup};gachaPack()}
/* ===== UI ===== */
const $=s=>document.querySelector(s),fmt=n=>(n||0).toLocaleString("es-AR");
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("show"),2200)}
const SIL='<svg viewBox="0 0 200 260" fill="currentColor"><circle cx="100" cy="70" r="42"/><path d="M8 260C8 170 48 135 100 135S192 170 192 260Z"/></svg>';
/* banner del jugador: abre el Pase Estelar y avisa cuántas recompensas hay */
function lvlBanner(){const q=window.PASE?PASE.status():{level:0,pct:0,count:0};return`<button class="pbn" data-go="pase" aria-label="Abrir Pase Estelar${q.count?", "+q.count+" recompensas para reclamar":""}"><span class="pbn-av d">${S.foto?`<img src="${S.foto}" alt="Mi perfil">`:window.escudo?escudo(46):S.name[0].toUpperCase()}</span><span class="pbn-i"><b>${S.name} <em>Nv. ${S.level}</em></b><span class="pbn-bar"><i style="width:${S.xp/xpN(S.level)*100}%"></i></span><span class="pbn-ps">★ Pase Estelar ${q.level}/100<span class="pbn-bar g"><i style="width:${q.pct}%"></i></span></span></span><img src="assets/navidad/pase/emblema.png" alt="">${q.count?`<u>${q.count>99?"99+":q.count}</u>`:""}</button>`}
function hud(){const p=S.mail.filter(m=>!m.claimed).length;$("#hud").dataset.s=cur;$("#hud").innerHTML=`<div class="logo d">uSquad<b>11</b></div>${lvlBanner()}<div class="cur"><div class="chip"><span class="coin" style="background:#ef4444;color:#ef4444"></span>${fmt(S.reds)}</div><div class="chip"><span class="coin" style="background:var(--gold);color:var(--gold)"></span>${fmt(S.gold)}</div><div class="chip" title="Puntos de mejora"><span class="coin" style="background:#38bdf8;color:#38bdf8"></span>${fmt(S.pp)}</div></div><button class="ib dib" data-go="diarias" title="Recompensas diarias">📅${"\n"}RECOMPENSAS${"\n"}DIARIAS</button><button class="ib" data-act="drawer-mail" title="Buzón">✉${p?`<span class="bdg">${p}</span>`:""}</button><button class="ib" data-act="drawer-cfg" title="Configuración">⚙</button>`;
 const D=[["inicio","Inicio","🏠"],["equipo","Mi equipo","🛡"],["giros","Giros","🎁"],["tienda","Tienda","🛒"],["partidos","Partidos","⚽"],["eventos","Eventos","🏆"],["misiones","Misiones","✔"],["pase","Pase","🎟"],["apariencia","Apariencia","💇"],["coleccion","Colección","🗂"]];
 $("#dock").innerHTML=D.map(d=>`<button data-go="${d[0]}" class="${cur===d[0]||(cur==="caja"&&d[0]==="giros")?"on":""}"><b>${d[2]}</b>${d[1]}</button>`).join("")}
const GO={inicio:()=>{const m=P["estrellas:0"],h=P["estrellas:1"],pen=S.mail.filter(x=>!x.claimed).length;
 return`<div class="bg"></div><div class="beams"></div><div class="grass"></div><div class="bign d">MBAPPÉ</div><div class="fig" style="color:#8b5cf6">${ART.hero?`<img src="${ART.hero}" alt="">`:SIL}</div><div class="plate d">KYLIAN MBAPPÉ · DC · ${m.grl}</div>
 <div class="hl"><div class="logo d">uSquad<b>11</b></div><p class="d">Juntá figuras, jugá y hacé historia</p><button class="cta d" data-go="giros">GIRAR AHORA ›</button><button class="nvb" data-go="navidad"><span class="d">NUEVO EVENTO</span><b class="d">NAVIDAD INVERNAL</b><i>❄</i></button></div>
 <div class="rcol"><button class="ban hb ev" data-go="tut"><small class="d">EVENTO ESPECIAL</small><h3 class="d">CAMINO DEL NOVATO</h3><p>Aprendé a jugar y ganá premios</p></button>
 ${featHTML()}
 <button class="ban hb pr" data-go="partidos"><small class="d">MODO CLÁSICO</small><h3 class="d">PARTIDO RÁPIDO</h3><p>Jugá ahora</p><em class="d">JUGAR ›</em></button></div>
 ${pen?`<button class="mailb" data-act="drawer-mail" style="display:block;font-size:30px;animation:shk 1s infinite">✉<span class="bdg">${pen}</span></button>`:""}`},
giros:()=>{const inv=(S.inv.giros=S.inv.giros||[]).filter(x=>typeof x==="object"),free=inv.filter(x=>x.box!=="choice").map(x=>BX[x.box]?`<button class="go d" data-fspin="${x.box}">${BX[x.box].n} · 1 giro gratis</button>`:"").join("");const choices=inv.filter(x=>x.box==="choice");const choice=choices.length?`<div class="nt" style="padding:10px 24px;color:var(--gold)"><b>GIROS GRATIS PARA ELEGIR:</b><br>${BOXES.filter(b=>b.dr&&!b.hid&&!cajaCompleta(b.id)).map(b=>`<button class="go alt d" data-fchoice="${choices[0].key}|${b.id}" style="margin:5px">Elegir ${b.n}</button>`).join("")}</div>`:"";return`<div class="bg"></div><div class="beams"></div><div class="sp"><h2 class="d">GIROS</h2>${free||choice?`<div class="nt" style="padding:8px 24px;color:var(--gold)">${free}${choice}</div>`:""}<div class="car"><button class="cav l" data-cs="-1">‹</button><button class="cav r" data-cs="1">›</button><div class="row">${porNivel(BOXES.filter(b=>!b.hid&&!(b.id==="n_regalo"&&S.welcomeDone))).map(b=>{const c=S.config.boxes[b.id],r=left(b.id).length,t=S.spins[b.id]||0,hl=b.list.slice(0,3);return`<div class="bx" style="--a:${b.c[0]};--b:${b.c[1]}" data-box="${b.id}"><div class="t d">${b.n}</div><small>${etqNivel(b.id)}</small><div class="ic">${b.ic}</div><div class="fan">${hl.map((p,i)=>card(p,11).replace('style="','style="--r:'+(i-1)*7+'deg;'))}</div><div class="rem">${esEco(b.id)?cajaCompleta(b.id)?"✔ COMPLETADA":`Destacados ${destDe(b.id).length-pendientes(b.id).length} de ${destDe(b.id).length}`:`Quedan ${r} de ${b.tot}`}</div><div class="pr2">${b.id==="n_regalo"?"Gratis":c.one?"🟡 "+fmt(c.one)+" por giro":"Con tickets"}${t?" · 🎟 "+t:""}</div><button class="go d">VER CAJA</button></div>`}).join("")}</div></div></div>`},
caja:()=>{const b=BX[arg],c=S.config.boxes[arg],l=left(arg).length,t=S.spins[arg]||0,pr=probs(arg),own=new Set(owned().map(ck)),packN=Math.min(10,l),packCost=packN===10?c.ten:Math.max(c.one,c.one*(packN-1)),cl={normal:"#cbd5e1",especial:"#38bdf8",epica:"#c084fc",leyenda:"#facc15",ultimate:"#fde68a"};
 const ls=b.list.slice().sort((x,y)=>RK[y.rar]-RK[x.rar]||y.grl-x.grl);
 return`<div class="bg"></div><div class="beams"></div><button class="bk" data-go="giros">‹ Cajas</button><div class="dt" style="--a:${b.c[0]}66;--b:${b.c[1]}"><div class="side"><div class="d" style="font-size:40px">${b.n}</div><div style="font-size:56px">${b.ic}</div><p class="nt">${b.d||""}</p>${esEco(arg)?panelCaja(arg):`<p>Quedan ${l} de ${b.tot}</p>`}<div style="text-align:left;margin-top:10px"><small>Probabilidad actual</small>${pr.map(q=>`<div class="pb"><span>${RL[q.r]}</span><i style="--c:${cl[q.r]};width:${q.p}%"></i><span>${q.p.toFixed(1)}%</span></div>`).join("")}</div></div><div class="gridc">${ls.map(p=>card(p,13,(esEco(arg)?DEST[arg].includes(p.name)&&caja(arg).got.includes(p.id):(S.inv[p.box]||[]).includes(p.id))||comprado(p)?"got":"")).join("")}</div></div>
 ${actHTML(b,c,l,packN,packCost)}`},
coleccion:()=>{const all=owned().sort((a,b)=>RK[b.rar]-RK[a.rar]||b.grl-a.grl),tot=new Set(BOXES.flatMap(b=>b.list.map(ck))).size+shopExtra();
 return`<div class="bg"></div><div class="col"><h2 class="d">COLECCIÓN <span style="color:var(--gold)">${all.length}/${tot}</span></h2>${all.length?`<div class="cg">${all.map(p=>card(p,17)).join("")}</div>`:`<div class="empty"><div style="font-size:70px">🗂</div><p>Todavía no tenés cartas. Abrí una caja y tu primer jugador aparecerá acá.</p><br><button class="go d" data-go="giros">IR A LOS GIROS</button></div>`}</div>`}};
/* ===== TIENDA ===== */
let SHT="jugadores";
const today=()=>diaLocal();
function dayN(k){const d=S.buy.daily;if(d.d!==today()){d.d=today();d.n={}}return d.n[k]||0}
const dayAdd=k=>{dayN(k);S.buy.daily.n[k]=(S.buy.daily.n[k]||0)+1};
function logBuy(type,id,name,cost,cur){S.buy.log.unshift({t:Date.now(),type,id,name,cost,cur});if(S.buy.log.length>200)S.buy.log.length=200}
const owner=p=>owned().find(q=>nz(q.name)===nz(p.name));
const shopExtra=()=>{const bn=new Set(BOXES.flatMap(b=>b.list.map(p=>nz(p.name))));return SHOPDEF.filter(d=>!bn.has(nz(d.n))).length};
const short=n=>"Te faltan "+fmt(n)+" monedas rojas";
function buyPlayer(id){const d=SHOPDEF.find(x=>x.id===id),p=P[id];if(!d||!p)return;
 if(owns(id)||S.buy.players.includes(id)){toast("Ya tenés a "+p.name);return}
 const o=owner(p);if(o){toast("Ya tenés a "+o.name+" en tu colección");return}
 if(S.reds<d.price){toast(short(d.price-S.reds));return}
 S.reds-=d.price;(S.inv.tienda=S.inv.tienda||[]).push(id);S.buy.players.push(id);logBuy("jugador",id,p.name,d.price,"reds");for(const c in ECO.CAJAS)ticketSobrante(c);save();hud();team();toast("¡"+p.name+" ya es tuyo! Lo tenés en Mi equipo");go("tienda")}
function buyPts(id){const k=ECON.pts.find(x=>x.id===id);if(!k)return;if(S.reds<k.price){toast(short(k.price-S.reds));return}
 S.reds-=k.price;S.pp+=k.pts;logBuy("puntos",id,fmt(k.pts)+" puntos de mejora",k.price,"reds");save();hud();toast("+"+fmt(k.pts)+" puntos de mejora");go("tienda")}
function buyXp(id){const k=ECON.xp.find(x=>x.id===id);if(!k)return;
 if(dayN("xp:"+id)>=ECON.xpLimit){toast("Límite diario alcanzado ("+ECON.xpLimit+")");return}
 if(S.reds<k.price){toast(short(k.price-S.reds));return}
 S.reds-=k.price;dayAdd("xp:"+id);S.items[id]=(S.items[id]||0)+1;logBuy("articulo",id,k.n,k.price,"reds");save();hud();toast(k.n+" · guardado en tu inventario");go("tienda")}
function buyGold(id){const k=ECON.gold.find(x=>x.id===id);if(!k)return;
 if(dayN("gd:"+id)>=k.limit){toast("Límite diario alcanzado ("+k.limit+")");return}
 if(S.reds<k.price){toast(short(k.price-S.reds));return}
 S.reds-=k.price;dayAdd("gd:"+id);S.gold+=k.gold;logBuy("articulo",id,k.n,k.price,"reds");save();hud();toast("+"+k.gold+" de oro");go("tienda")}
function useXp(id){const k=ECON.xp.find(x=>x.id===id);if(!k||!(S.items[id]>0))return;S.items[id]--;const u=addXp(k.xp);save();hud();toast("+"+fmt(k.xp)+" XP"+(u?" · ¡Nivel "+S.level+"!":""));go("tienda")}
function buyAct(s){const i=s.indexOf(":"),t=s.slice(0,i),id=s.slice(i+1);({bd:buyBundle,pl:buyPlayer,pp:buyPts,xp:id=>{const n=S.items[id]||0;buyXp(id);if((S.items[id]||0)>n)useXp(id)},gd:buyGold})[t]?.(id)}
const shopPlayers=()=>`<p style="color:var(--mut);margin-top:8px">Compra directa y garantizada: pagás con monedas rojas y el jugador entra a tu colección y a Mi equipo.</p><div class="shg">${SHOPDEF.map(d=>{const p=P[d.id],mine=owns(d.id),o=!mine&&owner(p),ok=S.reds>=d.price;
 return`<div class="sht ${mine?"own":""}">${card(p,17)}<div class="pn d">${p.name}</div><div class="pps"><span class="pp m">${p.pos}</span>${p.sec.map(x=>`<span class="pp">${x}</span>`).join("")}</div><small class="sub">${tierL(p)} · GRL ${p.grl} → potencial ${capOf(p)}</small><small class="lim">Valor de referencia 🔴 ${fmt(p.val)}</small>${mine?'<span class="bd tit">✔ ADQUIRIDO</span>':o?`<span class="bd sup">YA TENÉS A ${o.name.toUpperCase()}</span>`:`<button class="go d" data-buy="pl:${p.id}">COMPRAR · 🔴 ${fmt(d.price)}</button>${ok?"":`<small class="lim">${short(d.price-S.reds)}</small>`}`}<button class="pf" data-eprof="${p.id}">Perfil</button></div>`}).join("")}</div>`;
const shopPts=()=>`<p style="color:var(--mut);margin-top:8px">Los puntos de mejora se gastan en entrenar atributos. Saldo: 🔷 <b style="color:#fff">${fmt(S.pp)}</b></p><div class="shg">${ECON.pts.map(k=>`<div class="sht"><div class="ico" style="--a:#38bdf8">🔷</div><div class="pn d">${fmt(k.pts)} puntos</div><small class="sub">🔴 ${(k.price/k.pts).toFixed(1).replace(".",",")} por punto</small><button class="go d" data-buy="pp:${k.id}">COMPRAR · 🔴 ${fmt(k.price)}</button>${S.reds>=k.price?"":`<small class="lim">${short(k.price-S.reds)}</small>`}</div>`).join("")}</div><div class="d shh">EXPERIENCIA DE CUENTA</div><p style="color:var(--mut);margin-top:4px">Los paquetes de XP suben tu nivel; no son puntos para entrenar atributos.</p><div class="shg">${ECON.xp.map(k=>{const n=dayN("xp:"+k.id),full=n>=ECON.xpLimit;return`<div class="sht"><div class="ico">${k.ic}</div><div class="pn d">${k.n}</div><small class="sub">+${fmt(k.xp)} XP · tenés ${S.items[k.id]||0}</small><button class="go d" data-buy="xp:${k.id}" ${full?"disabled":""}>${full?"LÍMITE DIARIO":"COMPRAR · 🔴 "+fmt(k.price)}</button><small class="lim">Hoy ${n}/${ECON.xpLimit}</small></div>`}).join("")}</div>`;
function shopArt(){return`<div class="d shh">RECURSOS</div><div class="shg">${ECON.gold.map(k=>{const n=dayN("gd:"+k.id),full=n>=k.limit;return`<div class="sht"><div class="ico">${k.ic}</div><div class="pn d">${k.n}</div><small class="sub">+${k.gold} de oro</small><button class="go d" data-buy="gd:${k.id}" ${full?"disabled":""}>${full?"LÍMITE DIARIO":"COMPRAR · 🔴 "+fmt(k.price)}</button><small class="lim">Hoy ${n}/${k.limit}</small></div>`}).join("")}</div>`}
const D0=id=>destDe(id).filter(comprado).map(p=>p.id);
function panelCaja(id){const st=caja(id),D=destDe(id).sort((x,y)=>ECO.grl(y)-ECO.grl(x)),got=new Set([...st.got,...D0(id)]),od=new Map(oddsDe(id).map(o=>[o.p.id,o.prob])),ok=D.filter(p=>got.has(p.id)).length,full=ok===D.length;
 return`<p>${full?"<b style='color:var(--gold)'>✔ CAJA COMPLETADA</b>":"Categoría "+ECO.categoria(id).n}</p><p>${etqNivel(id)}</p><p>Destacados: ${ok} de ${D.length}</p>${full?"":`<p>Garantía: ${st.n}/${limiteDe(id)} · faltan ${limiteDe(id)-st.n} giros</p>`}<div style="text-align:left">${D.map(p=>`<div>${p.sn} ${ECO.grl(p)} · ${got.has(p.id)?"✔":od.get(p.id).toFixed(3)+"%"}</div>`).join("")}</div>`}
function actHTML(b,c,l,packN,packCost){
 if(cajaCompleta(b.id))return`<div class="act"><p class="nt">✔ Caja completada. Queda bloqueada.</p></div>`;
 const nav=b.id==="n_navidena",T=nav?NAVIDAD.state().tickets:(S.spins[b.id]||0)+(b.dr?S.freeDrafts||0:0),k=Math.min(10,T,l),free=false;
 let h="";
 if(b.id==="n_regalo"){
  h=S.welcomeDone?"":`<button class="go d" data-spin="1">GIRAR · GRATIS</button>`;
  return`<div class="act">${h}</div>`;
 }
 if(free)h+=`<button class="go d" data-spin="1" ${l?"":"disabled"}>GIRAR · GRATIS</button>`;
 else if(c.one>0)h+=`<button class="go d" data-spin="1" ${l?"":"disabled"}>GIRAR · 🟡 ${fmt(c.one)}</button>`;
 if(c.one>0)h+=`<button class="go alt d" data-spin="10" ${l>1?"":"disabled"}>×${packN} · 🟡 ${fmt(packCost)}</button>`;
 if(k>0)h+=`<button class="go d" data-spin="1" data-tk="1">GIRAR CON 1 TICKET (tenés ${T})</button>`;
 if(k>1)h+=`<button class="go alt d" data-spin="${k}" data-tk="1">USAR ${k} TICKETS DE UNA</button>`;
 if(!h)h=`<p class="nt">No tenés tickets para esta caja.${nav?" Se consiguen en las misiones de Navidad Invernal.":""}</p>`;
 return`<div class="act">${h}</div>`}
function shopInv(){const tk=BOXES.filter(b=>(S.spins[b.id]||0)>0),xp=ECON.xp.filter(k=>(S.items[k.id]||0)>0),pl=S.buy.players.map(i=>P[i]).filter(Boolean),lg=S.buy.log.slice(0,15),
 sec=(t,a,e)=>`<div class="d shh">${t}</div>${a.length?`<div class="shg">${a.join("")}</div>`:`<p class="nt" style="margin-top:6px">${e}</p>`}`,
 dt=t=>new Date(t).toLocaleString("es-AR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
 return sec("TICKETS DE GIROS",tk.map(b=>`<div class="sht" style="--a:${b.c[0]}"><div class="ico">${b.ic}</div><div class="pn d">Ticket ${b.n}</div><small class="sub">🎟 ${S.spins[b.id]}</small><button class="go d" data-box="${b.id}">IR A LA CAJA</button></div>`).concat(NAVIDAD.state().tickets?[`<div class="sht" style="--a:#f87171"><div class="ico">🎄</div><div class="pn d">Ticket Navideño</div><small class="sub">🎟 ${NAVIDAD.state().tickets}</small><button class="go d" data-box="n_navidena">IR A LA CAJA</button></div>`]:[]),"No tenés tickets.")
 +sec("EXPERIENCIA",xp.map(k=>`<div class="sht"><div class="ico">${k.ic}</div><div class="pn d">${k.n}</div><small class="sub">+${fmt(k.xp)} XP · x${S.items[k.id]}</small><button class="go d" data-use="${k.id}">USAR</button></div>`),"No tenés paquetes de experiencia.")
 +sec("JUGADORES COMPRADOS",pl.map(p=>`<div class="sht own">${card(p,14)}<div class="pn d">${p.name}</div><span class="bd tit">✔ ADQUIRIDO</span></div>`),"Todavía no compraste jugadores.")
 +`<div class="d shh">ÚLTIMAS COMPRAS</div>${lg.length?lg.map(l=>`<div class="hl2"><span>${l.name}</span><span>${l.cur==="gold"?"🟡":"🔴"} ${fmt(l.cost)} · ${dt(l.t)}</span></div>`).join(""):'<p class="nt" style="margin-top:6px">Sin compras todavía.</p>'}`}
GO.tienda=()=>{const tabs=[["jugadores","Jugadores"],["bundles","Bundles"],["puntos","Puntos de mejora"],["inventario","Inventario"]],
 body=SHT==="bundles"?shopBd():SHT==="puntos"?shopPts():SHT==="articulos"?shopArt():SHT==="inventario"?shopInv():shopPlayers();
 return`<div class="bg"></div><div class="beams"></div><div class="shop"><h2 class="d">TIENDA</h2><div class="shw"><div class="chip">🔴 ${fmt(S.reds)}</div><div class="chip">🟡 ${fmt(S.gold)}</div><div class="chip">🔷 ${fmt(S.pp)} puntos de mejora</div></div><div class="stabs">${tabs.map(([k,l])=>`<button class="ch ${SHT===k?"on":""}" data-st="${k}">${l}</button>`).join("")}</div>${body}</div>`};
/* ===== MI EQUIPO: posiciones, compatibilidad, titulares / suplentes / reservas ===== */
const FM={"4-3-3":[["POR",50,92],["LI",14,72],["DFC",38,76],["DFC",62,76],["LD",86,72],["MC",28,52],["MCD",50,56],["MC",72,52],["EI",18,26],["DC",50,20],["ED",82,26]],
"4-4-2":[["POR",50,92],["LI",14,72],["DFC",38,76],["DFC",62,76],["LD",86,72],["MI",14,48],["MC",38,52],["MC",62,52],["MD",86,48],["DC",38,22],["DC",62,22]],
"4-2-3-1":[["POR",50,92],["LI",14,72],["DFC",38,76],["DFC",62,76],["LD",86,72],["MCD",38,58],["MCD",62,58],["EI",18,36],["MCO",50,38],["ED",82,36],["DC",50,18]],
"4-4-1-1":[["POR",50,92],["LI",14,72],["DFC",38,76],["DFC",62,76],["LD",86,72],["MI",14,50],["MC",38,54],["MC",62,54],["MD",86,50],["SD",50,34],["DC",50,17]],
"3-5-2":[["POR",50,92],["DFC",25,76],["DFC",50,78],["DFC",75,76],["CAI",10,52],["MC",32,54],["MCD",50,58],["MC",68,54],["CAD",90,52],["DC",38,22],["DC",62,22]],
"3-4-3":[["POR",50,92],["DFC",25,76],["DFC",50,78],["DFC",75,76],["CAI",10,52],["MC",38,54],["MC",62,54],["CAD",90,52],["EI",18,26],["DC",50,20],["ED",82,26]]};
const NSUB=7,TVER=3,PEN0=new Set(["EI>MI","ED>MD","LI>CAI","LD>CAD","CAI>LI","CAD>LD"]),PEN2=new Set(["SD>MCO","MI>MC","MD>MC","CAI>MI","CAD>MD"]);
/* penalización de GRL: 0 = posición principal o equivalente directo, 1-2 = secundaria, null = incompatible (prohibido) */
const pen=(p,pos)=>{if(p.pos===pos||/Messi$|Cristiano Ronaldo/.test(p.name)&&/^(DC|SD|EI|ED)$/.test(pos))return 0;if(!(p.sec||[]).includes(pos))return null;const k=p.pos+">"+pos;return PEN0.has(k)?0:PEN2.has(k)?2:1};
const can=(p,pos)=>pen(p,pos)!==null,grlAt=(p,pos)=>can(p,pos)?grlOf(p)-pen(p,pos):grlOf(p);
/* Misma carta = mismo jugador + mismo GRL base, aunque salga en cajas distintas. Si un guardado viejo tiene copias, se muestra una sola (prefiere la que está en el equipo o tiene mejoras). */
const ck=p=>nz(p.name)+"|"+p.grl,
owned=()=>{const t=S.team||{},pref=new Set([...(t.slots||[]),...(t.subs||[])]),arr=[...new Set(Object.values(S.inv).flat())].filter(i=>Object.prototype.propertyIsEnumerable.call(P,i)).map(i=>P[i]).filter(Boolean),best=new Map();
 arr.forEach(p=>{const k=ck(p),sc=(pref.has(p.id)?2:0)+(S.up&&S.up[p.id]?1:0),c=best.get(k);if(!c||sc>c.sc)best.set(k,{p,sc})});
 return arr.filter(p=>best.get(ck(p)).p===p)},
mine=()=>owned().sort((a,b)=>grlOf(b)-grlOf(a)),owns=id=>owned().some(p=>p.id===id);
const nz=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
/* asignación máxima jugador→puesto (solo pares compatibles, prefiere la menor penalización) */
function assignTo(pl,sp){const m=Array(sp.length).fill(null),adj=p=>sp.map((s,i)=>[i,pen(p,s)]).filter(x=>x[1]!==null).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
 const tr=(p,seen)=>{const a=adj(p);for(const i of a)if(!m[i]){m[i]=p;return true}for(const i of a){if(seen.has(i))continue;seen.add(i);if(tr(m[i],seen)){m[i]=p;return true}}return false};
 pl.forEach(p=>tr(p,new Set()));return m}
/* suplentes: si el banco está lleno, entra quien supere al más flojo (sin dejarlo sin arquero) */
function alBanco(t,p){if(!p||t.slots.includes(p.id)||t.subs.includes(p.id))return;if(t.subs.length<NSUB){t.subs.push(p.id);return}
 const s=t.subs.map(i=>P[i]),arqueros=s.filter(q=>q.pos==="POR").length;
 const w=s.filter(q=>p.pos==="POR"||q.pos!=="POR"||arqueros>1).sort((a,b)=>grlOf(a)-grlOf(b))[0];
 if(w&&grlOf(p)>grlOf(w))t.subs[t.subs.indexOf(w.id)]=p.id}
/* una carta nueva toma el puesto del titular al que más mejora; devuelve quién queda afuera */
function ascender(t,p){const F=FM[t.form];let k=-1,g=0;
 t.slots.forEach((id,i)=>{if(!id||!can(p,F[i][0]))return;if(t.slots.some((o,j)=>j!==i&&o&&P[o].name===p.name))return;const d=grlAt(p,F[i][0])-grlAt(P[id],F[i][0]);if(d>g){g=d;k=i}});
 if(k<0)return p;const sale=P[t.slots[k]];t.slots[k]=p.id;const j=t.subs.indexOf(p.id);if(j>=0)t.subs.splice(j,1);return sale}
/* mejores cinco para los modos reducidos (orden de F5): primero el ataque, el arco solo para un arquero */
function best5(){const pool=mine(),s=Array(5).fill(null),usados=new Set();
 [4,3,1,2,0].forEach(i=>{const pos=["POR","DFC","DFC","MC","DC"][i],val=p=>can(p,pos)?grlAt(p,pos):grlOf(p)-4,libres=pool.filter(p=>!usados.has(p.name));
  const c=libres.filter(p=>(p.pos==="POR")===(pos==="POR")).sort((a,b)=>val(b)-val(a))[0]||libres[0];if(c){s[i]=c.id;usados.add(c.name)}});
 return s}
function team5(){const form=team().form,slots=best5(),rest=mine().filter(p=>!slots.includes(p.id)),gk=rest.find(p=>p.pos==="POR");
 return{form,slots,subs:[...(gk?[gk]:[]),...rest.filter(p=>p!==gk)].slice(0,NSUB).map(p=>p.id)}}
/* equipo: sanea (propios, sin duplicados, compatibles), completa vacíos y migra guardados anteriores */
function team(){const t=S.team=S.team||{},own=new Map(owned().map(p=>[p.id,p])),before=JSON.stringify(t);
 if(!FM[t.form])t.form="4-3-3";const F=FM[t.form],used=new Set();
 t.slots=Array.from({length:11},(_,i)=>{const id=(t.slots||[])[i],p=own.get(id);if(!p||used.has(id)||!can(p,F[i][0]))return null;used.add(id);return id});
 t.subs=[...new Set(Array.isArray(t.subs)?t.subs:[])].filter(id=>own.has(id)&&!used.has(id)).slice(0,NSUB);
 const em=t.slots.map((s,i)=>s?-1:i).filter(i=>i>=0);
 if(em.length&&!(window.U11NOFILL&&U11NOFILL())){const r=assignTo(mine().filter(p=>!used.has(p.id)),em.map(i=>F[i][0]));r.forEach((p,k)=>{if(p){t.slots[em[k]]=p.id;used.add(p.id);const j=t.subs.indexOf(p.id);if(j>=0)t.subs.splice(j,1)}})}
 const seen=new Set(t.ver===TVER&&Array.isArray(t.seen)?t.seen:[]);
 if(t.ver!==TVER)t.subs=[]; /* una sola vez: se rearman los suplentes de guardados anteriores */
 mine().forEach(p=>{if(!seen.has(p.id)){seen.add(p.id);if(!t.slots.includes(p.id))alBanco(t,ascender(t,p))}});
 t.seen=[...seen];t.ver=TVER;if(JSON.stringify(t)!==before)save();return t}
const stat=(t,id)=>t.slots.includes(id)?"Titular":t.subs.includes(id)?"Suplente":"Reserva";
/* cambio de formación: se quedan los que encajan; quien no tiene puesto compatible pasa a reservas */
function setForm(f){if(!FM[f])return;const t=team(),old=t.slots.filter(Boolean).map(id=>P[id]).sort((a,b)=>grlOf(b)-grlOf(a));
 t.slots=assignTo(old,FM[f].map(x=>x[0])).map(p=>p?p.id:null);t.form=f;t.subs=t.subs.filter(id=>!t.slots.includes(id));old.forEach(p=>alBanco(t,p));save();team();go("equipo")}
/* colocar jugador en un puesto: valida compatibilidad, evita duplicados e intercambia con el titular */
function place(i,id){const t=team(),F=FM[t.form],p=P[id],pos=F[i]&&F[i][0];
 if(!p||!owns(id)||!pos||!can(p,pos)){toast((p?p.name:"Ese jugador")+" no puede jugar de "+(pos||"ese puesto"));return false}
 const j=t.slots.indexOf(id),b=t.slots[i];if(j===i)return true;
 if(j>=0){if(b&&!can(P[b],F[j][0])){toast(P[b].name+" no puede jugar de "+F[j][0]);return false}t.slots[j]=b||null;t.slots[i]=id}
 else{t.slots[i]=id;const k=t.subs.indexOf(id);if(k>=0){if(b)t.subs[k]=b;else t.subs.splice(k,1)}else if(b)alBanco(t,P[b])}
 save();return true}
function benchSet(id,k){const t=team();if(t.slots.includes(id))return;const i=t.subs.indexOf(id);
 if(k==="sub"){if(i>=0)return;if(t.subs.length>=NSUB){toast("Ya tenés "+NSUB+" suplentes");return}t.subs.push(id)}else if(i>=0)t.subs.splice(i,1);save()}
GO.equipo=()=>{const t=team(),F=FM[t.form],sl=t.slots,own=mine(),st=new Set(sl),sub=t.subs.map(i=>P[i]),res=own.filter(p=>!st.has(p.id)&&!t.subs.includes(p.id)),tot=sl.reduce((a,id,i)=>a+(id?grlAt(P[id],F[i][0]):0),0),bc=p=>card(p,12).replace(' data-p=',' data-bp=');
 return`<div class="bg"></div><div class="beams"></div><div class="eq"><div class="pitch"><i class="pa"></i><i class="pa b"></i>${F.map(([pos,x,y],i)=>{const p=sl[i];return`<div class="sl" style="left:${x}%;top:${y}%" data-slot="${i}">${p?card(P[p],0,"",pos).replace("--s:0px","--s:min(1.35vh,2.2vw)").replace(' data-p=',' data-x=')+`<span class="spl ${P[p].pos===pos?"":"alt"}">${pos}</span>`:`<div class="em">${pos}</div>`}</div>`}).join("")}</div>
 <div class="panel"><div class="tg"><b class="d">${Math.round(tot/11)}</b><span>GRL del equipo<br><small>${sl.filter(Boolean).length}/11 titulares</small></span></div><div class="fm">${Object.keys(FM).map(f=>`<button class="go alt d ${f===t.form?"cur":""}" data-form="${f}">${f}</button>`).join("")}</div>
 <p style="color:var(--mut)">${own.length?"Tocá un puesto de la cancha para elegir quién juega ahí. Solo aparecen los jugadores que pueden ocupar esa posición.":"Conseguí jugadores en Giros para armar tu equipo"}</p>
 <small>Suplentes (${sub.length}/${NSUB})</small><div class="bn">${sub.map(bc).join("")||'<small style="color:var(--mut)">Sin suplentes</small>'}</div>
 <small>Reservas (${res.length})</small><div class="bn">${res.map(bc).join("")||'<small style="color:var(--mut)">Sin reservas</small>'}</div></div></div>`};
/* ===== SELECTOR DE JUGADORES POR POSICIÓN ===== */
let PK=null;
const closePk=()=>{$("#picker").style.display="none";PK=null};
function pickOpen(i){PK={m:"slot",i,pos:"all",st:"all",sort:"grl",q:""};pickDraw()}
function pickPlayer(id){PK={m:"player",id};pickDraw()}
function cands(i){const t=team(),F=FM[t.form],pos=F[i][0],b=t.slots[i];
 return owned().filter(p=>{if(!can(p,pos))return false;const j=t.slots.indexOf(p.id);return !(j>=0&&j!==i&&b&&!can(P[b],F[j][0]))})}
function pickDraw(){const el=$("#picker");el.style.display="grid";
 if(PK.m==="slot"){const t=team(),pos=FM[t.form][PK.i][0],cur=t.slots[PK.i]?P[t.slots[PK.i]]:null;
  el.innerHTML=`<div class="pk"><div class="pkh"><span class="ptag d">${pos}</span><div><div class="d" style="font-size:28px;line-height:1">ELEGÍ UN JUGADOR</div><small style="color:var(--mut)">${cur?"Ahora juega "+cur.name+" · ":"Puesto libre · "}solo se muestran jugadores compatibles</small></div><button class="pkx" data-pa="close" aria-label="Cerrar">✕</button></div><div class="pkf"><input id="pq" placeholder="Buscar jugador…" autocomplete="off" value="${PK.q.replace(/"/g,"&quot;")}"><div id="pkf"></div></div><div class="pkl" id="pklist"></div></div>`;pickFilters();pickList()}
 else el.innerHTML=playerHTML()}
function pickFilters(){const t=team(),pos=FM[t.form][PK.i][0],all=cands(PK.i),pc={},sc={Titular:0,Suplente:0,Reserva:0};all.forEach(p=>{pc[p.pos]=(pc[p.pos]||0)+1;sc[stat(t,p.id)]++});
 const ps=Object.keys(pc).sort((a,b)=>(b===pos)-(a===pos)||pc[b]-pc[a]),ch=(a,v,l,n)=>`<button class="ch ${PK[a]===v?"on":""}" data-pa="${a}:${v}">${l}${n!=null?`<i>${n}</i>`:""}</button>`;
 $("#pkf").innerHTML=`<div class="chips"><span class="cl">Posición</span>${ch("pos","all","Todos",all.length)}${ps.map(x=>ch("pos",x,x,pc[x])).join("")}</div><div class="chips"><span class="cl">Estado</span>${ch("st","all","Todos")}${[["Titular","Titulares"],["Suplente","Suplentes"],["Reserva","Reservas"]].map(([v,l])=>ch("st",v,l,sc[v])).join("")}<span class="cl" style="margin-left:10px">Orden</span>${ch("sort","grl","GRL ↓")}${ch("sort","rar","Rareza")}${ch("sort","name","A–Z")}</div>`}
function pickList(){const t=team(),pos=FM[t.form][PK.i][0];let l=cands(PK.i).map(p=>({p,e:grlAt(p,pos)})),q=nz(PK.q.trim());
 if(PK.pos!=="all")l=l.filter(x=>x.p.pos===PK.pos);if(PK.st!=="all")l=l.filter(x=>stat(t,x.p.id)===PK.st);if(q)l=l.filter(x=>nz(x.p.name).includes(q));
 const C={grl:(a,b)=>b.e-a.e||RK[b.p.rar]-RK[a.p.rar],rar:(a,b)=>RK[b.p.rar]-RK[a.p.rar]||b.e-a.e,name:(a,b)=>a.p.name.localeCompare(b.p.name)};l.sort(C[PK.sort]);
 const none=!cands(PK.i).length;
 $("#pklist").innerHTML=l.length?l.map((x,k)=>tile(t,x.p,k)).join(""):`<div class="empty" style="grid-column:1/-1;margin:6vh auto"><div style="font-size:54px">${none?"🗂":"🔎"}</div><p>${none?"Todavía no tenés jugadores que puedan jugar de "+pos+". Conseguilos en las cajas.":"Ningún jugador coincide con esos filtros."}</p>${none?'<br><button class="go d" data-pa="giros">IR A LOS GIROS</button>':""}</div>`;$("#pklist").scrollTop=0}
function tile(t,p,k){const F=FM[t.form],pos=F[PK.i][0],pn=pen(p,pos),e=grlOf(p)-pn,s=stat(t,p.id),j=t.slots.indexOf(p.id),cur=j===PK.i,sc=s==="Titular"?"tit":s==="Suplente"?"sup":"res";
 return`<div class="pt ${cur?"cur":""}" style="--i:${k}">${card(p,17,"",pos).replace(' data-p=',' data-x=')}<div class="pn d">${p.name}</div><div class="pg"><b class="d">${e}</b><span>GRL de ${pos}${pn?` <em class="pw">(−${pn})</em>`:""}</span></div><div class="pps"><span class="pp m" title="Posición principal">${p.pos}</span>${p.sec.map(x=>`<span class="pp ${x===pos?"h":""}" title="Posición secundaria">${x}</span>`).join("")}</div><small class="nt">${p.pos===pos?"Posición natural":"Posición secundaria"}</small><span class="bd ${sc}">${s==="Titular"?"Titular · "+F[j][0]:s}</span><div class="pbt"><button class="go d" data-pa="place:${p.id}" ${cur?"disabled":""}>${cur?"EN ESTE PUESTO":j>=0?"INTERCAMBIAR":"COLOCAR AQUÍ"}</button><button class="pf" data-eprof="${p.id}">Perfil</button></div></div>`}
function playerHTML(){const t=team(),F=FM[t.form],p=P[PK.id],s=stat(t,p.id),opts=F.map((x,i)=>[i,x[0]]).filter(([i,ps])=>can(p,ps)).sort((a,b)=>grlAt(p,b[1])-grlAt(p,a[1]));
 return`<div class="pk sm"><div class="pkh"><div class="d" style="font-size:28px">${p.name}</div><button class="pkx" data-pa="close" aria-label="Cerrar">✕</button></div><div class="pkb">${card(p,20).replace(' data-p=',' data-x=')}<div class="pkr"><span class="bd ${s==="Suplente"?"sup":"res"}">${s}</span><div class="pps" style="justify-content:flex-start"><span class="pp m">${p.pos}</span>${p.sec.map(x=>`<span class="pp">${x}</span>`).join("")}</div><div class="d" style="font-size:20px;margin:10px 0 4px">COLOCAR COMO TITULAR</div>${opts.length?opts.map(([i,ps])=>{const o=t.slots[i]?P[t.slots[i]]:null;return`<button class="po" data-pa="slot:${i}"><b class="d">${ps}</b><span>GRL ${grlAt(p,ps)}</span><small>${o?"Reemplaza a "+o.name:"Puesto libre"}</small></button>`}).join(""):`<small style="color:var(--mut)">No encaja en ningún puesto de la formación ${t.form}</small>`}<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${s==="Suplente"?'<button class="go alt d" data-pa="bs:res">A RESERVAS</button>':`<button class="go alt d" data-pa="bs:sub">A SUPLENTES (${t.subs.length}/${NSUB})</button>`}<button class="go alt d" data-eprof="${p.id}">PERFIL</button></div></div></div></div>`}
function pickAct(s){const k=s.indexOf(":"),a=k<0?s:s.slice(0,k),v=k<0?"":s.slice(k+1);if(!PK)return;
 if(a==="close")return closePk();
 if(a==="giros"){closePk();return go("giros")}
 if(a==="pos"||a==="st"||a==="sort"){PK[a]=v;pickFilters();return pickList()}
 if(a==="place"){const pos=FM[team().form][PK.i][0];if(place(PK.i,v)){toast(P[v].name+" · "+pos);closePk();go("equipo")}return}
 if(a==="slot"){const id=PK.id,pos=FM[team().form][+v][0];if(place(+v,id)){toast(P[id].name+" · "+pos);closePk();go("equipo")}return}
 if(a==="bs"){benchSet(PK.id,v);closePk();go("equipo")}}

/* ===== v15: giro destacado, bundles en tienda, copia de seguridad, formación obligatoria ===== */
let FI=-1;
const FB=()=>BOXES.filter(b=>b.nw&&!(b.id==='n_regalo'&&S.welcomeDone));
function featHTML(){const L=FB();if(!L.length)return'';if(FI<0||FI>=L.length)FI=Math.floor(Math.random()*L.length);const b=L[FI],t=b.list.slice().sort((x,y)=>y.grl-x.grl).slice(0,3);
 return`<button class='ban hb feat' id='feat' data-box='${b.id}' style='--a:${b.c[0]};--b:${b.c[1]}'><small class='d'>${b.dr?'DRAFT':'GIRO'} DESTACADO</small><h3 class='d'>${b.n.toUpperCase()}</h3><p>${b.d||''}</p><span class='cnt'>${b.list.length} JUGADORES</span><div class='mini'>${t.map(p=>card(p,10)).join('')}</div><i class='fsh'></i></button>`}
setInterval(()=>{if(cur!=='inicio')return;const e=$('#feat'),L=FB();if(!e||L.length<2)return;FI=(FI+1+Math.floor(Math.random()*(L.length-1)))%L.length;e.outerHTML=featHTML()},5500);
function needTeam(f){const m=$('#modal');m.style.display='grid';m.innerHTML=`<div class='in' style='display:block;text-align:center;max-width:420px'><div class='d' style='font-size:34px;color:var(--gold)'>FORMACIÓN INCOMPLETA</div><p style='margin:10px 0 16px'>Te ${f===1?'falta 1 jugador':'faltan '+f+' jugadores'} en el once titular. Completá tu formación para poder jugar.</p><button class='go d' onclick="$('#modal').style.display='none';go('equipo')">IR A MI EQUIPO</button></div>`}
function exportData(){try{save();const st={};Object.keys(localStorage).filter(k=>k.startsWith('usquad11')).forEach(k=>{try{st[k]=JSON.parse(localStorage.getItem(k))}catch(e){st[k]=localStorage.getItem(k)}});const out={game:'uSquad11',format:1,exportedAt:new Date().toISOString(),player:{name:S.name,level:S.level},data:st},bl=new Blob([JSON.stringify(out,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='usquad11-'+S.name.replace(/[^a-z0-9]+/gi,'_')+'-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Datos descargados')}catch(e){toast('No se pudo descargar')}}
function importData(){const i=document.createElement('input');i.type='file';i.accept='application/json,.json';i.onchange=()=>{const f=i.files[0];if(!f)return;f.text().then(x=>{const j=JSON.parse(x);if(j.game!=='uSquad11'||!j.data)throw 0;Object.entries(j.data).forEach(([k,v])=>localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v)));location.reload()}).catch(()=>toast('Archivo inválido'))};i.click()}
Object.assign(ART.players,{"francesco-totti": "assets/francesco-totti.webp", "sergio-ramos": "assets/sergio-ramos.webp", "gabriel-batistuta": "assets/gabriel-batistuta.webp", "bebeto": "assets/bebeto.webp", "philipp-lahm": "assets/philipp-lahm.webp", "petr-cech": "assets/petr-cech.webp", "gianluigi-buffon": "assets/gianluigi-buffon.webp"});['francesco-totti','sergio-ramos','gabriel-batistuta','bebeto','philipp-lahm','petr-cech','gianluigi-buffon'].forEach(k=>ARTF.add(k));
const LOCK={partidos:"Partidos llega en una etapa posterior",eventos:"Los eventos llegan en la etapa 12",misiones:"Las misiones llegan en la etapa 11"};
function go(s,a){if(s==="caja"&&a==="n_regalo"&&S.welcomeDone){toast("Ya reclamaste tu regalo de bienvenida");s="giros";a=null}if(s==="partidos"){const f=team().slots.filter(x=>!x).length;if(f){needTeam(f);return}}if(LOCK[s]){toast(LOCK[s]);return}cur=s;arg=a||null;$("#screen").innerHTML=`<div class="scr">${GO[s]()}</div>`;hud()}
/* ===== GACHA ===== */
const G$=()=>$("#gacha");
/* ===== PERFIL ===== */
const GRP={SD:[0,2,-4,0,-30,-8],DC:[0,2,-10,-2,-38,-8],EI:[4,-4,-6,4,-38,-14],ED:[4,-4,-6,4,-38,-14],MCO:[-6,-6,4,2,-18,-8],MI:[0,-6,0,2,-26,-10],MD:[0,-6,0,2,-26,-10],CAI:[2,-24,-6,-8,0,-4],CAD:[2,-24,-6,-8,0,-4],MC:[-6,-8,4,0,-14,-6],MCD:[-8,-14,2,-8,2,2],DFC:[-12,-30,-12,-22,4,2],LD:[2,-24,-6,-8,0,-4],LI:[2,-24,-6,-8,0,-4],POR:[-20,-40,-20,-30,-20,-10]};
const AD=[["Aceleración",0],["Velocidad máxima",0],["Control de balón",3],["Visión",2],["Definición",1],["Efecto",1],["Resistencia",5],["Posicionamiento",2],["Fuerza",5],["Agilidad",3],["Equilibrio",5],["Precisión de pase",2],["Pase largo",2],["Marcaje",4],["Intercepciones",4],["Reflejos",6]];
function profile(id){TR=null;const p=P[id],own=owned().some(q=>ck(q)===ck(p)),c=classic(p),c0=classicBase(p),A=attrsOf(p),B=baseAttrs(p),g=grlOf(p),m=$("#modal"),
 bar=(n,v,b)=>`<div class="st"><span>${n}</span><i style="width:${v}%"></i><b${v>b?' style="color:#4ade80"':""}>${v}</b></div>`;
 document.body.classList.add("mo");m.style.display="grid";m.innerHTML=`<div class="in">${card(p,26)}<div><div class="d" style="font-size:34px">${p.name} ${flag(p.nat)}</div><p style="color:var(--mut)">${tierL(p)} · ${p.pos}${p.sec&&p.sec.length?" (también "+p.sec.join(", ")+")":""} · ${p.shop?"Se consigue en la Tienda":"Caja "+(BX[p.box]||{n:"del evento"}).n}${p.real?"":" · jugador por definir"}${own?"":" · Todavía no lo conseguiste"}</p>${copyList(p)}<p style="margin:8px 0">GRL <b style="color:var(--gold)">${g}</b> → potencial <b style="color:var(--gold)">${capOf(p)}</b> · Entrenamiento ${g>p.grl?"+"+(g-p.grl)+" GRL (base "+p.grl+")":"sin mejoras"}</p><p style="color:var(--mut);margin:0 0 8px">Valor de referencia <b style="color:#fca5a5">🔴 ${fmt(p.val)}</b> · Obtención: ${p.shop?"Compra directa (🔴 "+fmt(p.price)+")":DIFL[p.dif-1]}</p>${["Ritmo","Tiro","Pase","Regate","Defensa","Físico"].map((n,i)=>bar(n,c[i],c0[i])).join("")}<div class="adv" style="margin-top:10px">${AD.map((x,i)=>bar(x[0],A[i],B[i])).join("")}</div><div class="macts">${own?(g>=capOf(p)?`<button class="go d" disabled>GRL MÁXIMO (${capOf(p)})</button>`:`<button class="go d" data-train="${p.id}">ENTRENAR · 🔷 ${fmt(S.pp)}</button>`):`<button class="go d" disabled>ENTRENAR</button>`}<button class="go alt d" data-act="mclose">CERRAR</button></div></div></div>`}
/* ===== PANELES ===== */
function drawer(t){const d=$("#drawer");d.style.display="block";let h="";
 if(t==="mail")h=`<h2 class="d" style="font-size:30px">Buzón</h2><div style="margin-top:10px"><button class="go d" data-act="claimall">RECLAMAR TODO</button></div>${S.mail.map(m=>`<div class="ml ${m.claimed?"dn":""}"><div><b>${m.title}</b><br><small>${m.reds?"🔴 "+fmt(m.reds)+" ":""}${m.gold?"🟡 "+fmt(m.gold)+" ":""}${m.xp?"XP "+m.xp+" ":""}${m.tickets?"🎟 "+m.tickets+" Ticket Navideño ":""}${Object.entries(m.spins||{}).map(([k,n])=>"🎁 "+n+" "+BX[k].n).join(" ")}</small></div><button class="go d" style="font-size:16px;padding:6px 14px" data-claim="${m.id}" ${m.claimed?"disabled":""}>${m.claimed?"Listo":"Reclamar"}</button></div>`).join("")}`;
 else if(t==="cfg")h=`<h2 class="d" style="font-size:30px">Configuración</h2>${platUI()}${window.musUI?musUI():""}${window.U11CFGUI?U11CFGUI():""}<p><button class="go d" onclick="U11CTL()">🎮 CONTROLES TÁCTILES</button></p><p style="margin:10px 0 4px">Nombre</p><input id="nm" maxlength="16" value="${S.name}" data-prev="${S.name}" enterkeyhint="go"><button class="go alt d" id="nmok" style="font-size:16px;padding:6px 14px;margin:0 0 10px">PROCEDER</button><p style="margin:0 0 6px">Copia de seguridad</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px"><button class="go d" style="font-size:16px;padding:6px 14px" onclick="exportData()">⬇ DESCARGAR DATOS DEL JUGADOR</button><button class="go alt d" style="font-size:16px;padding:6px 14px" onclick="importData()">⬆ IMPORTAR COPIA</button></div><button class="go alt d" data-act="reset">BORRAR PARTIDA</button>`;
 else h=`<h2 class="d" style="font-size:30px">Amigos</h2><p style="color:var(--mut);margin-top:10px">La lista de amigos se construye en una etapa posterior.</p>`;
 d.innerHTML=`<div class="in">${h}<br><br><button class="go alt d" data-act="dclose">CERRAR</button></div>`}
document.addEventListener("click",e=>{const t=e.target.closest("[data-go],[data-box],[data-spin],[data-fspin],[data-fchoice],[data-act],[data-claim],[data-prof],[data-p],[data-slot],[data-bp],[data-pa],[data-form],[data-eprof],[data-train],[data-st],[data-buy],[data-use],[data-up],[data-tr]");if(!t){if(e.target.id==="drawer")$("#drawer").style.display="none";if(e.target.id==="picker")closePk();return}const d=t.dataset;
 if(d.pa!==undefined)return pickAct(d.pa);if(d.bp)return pickPlayer(d.bp);
 if(d.train)return trainOpen(d.train);
 if(d.up){const a=d.up.split("|");return trainAttr(a[0],a[1],a[2])}
 if(d.tr)return d.tr==="shop"?(closeModal(),SHT="puntos",go("tienda")):profile(TR.id);
 if(d.st){SHT=d.st;return go("tienda")}
 if(d.buy)return buyAct(d.buy);
 if(d.use)return useXp(d.use);
 if(d.slot!==undefined)return pickOpen(+d.slot);if(d.form)return setForm(d.form);if(d.eprof)return profile(d.eprof);
 if(d.prof)return profile(d.prof);
 if(d.fspin){if(claimFreeSpin(d.fspin)){toast("Giro añadido a "+BX[d.fspin].n);go("giros")}return}
 if(d.fchoice){const a=d.fchoice.split("|");if(claimFreeSpinChoice(a[0],a[1])){toast("Giro añadido a "+BX[a[1]].n);go("giros")}return}
 if(d.go)return go(d.go);if(d.box)return go("caja",d.box);if(d.spin)return spin(arg,+d.spin,d.tk);if(d.claim){claim(d.claim);return drawer("mail")}
 if(d.act){const a=d.act;if(a==="open"){G$().innerHTML+='<div class="flash"></div>';setTimeout(reveal,450)}else if(a==="next"){G.i++;reveal()}else if(a==="sum")summary();
  else if(a==="close"){const regalo=G&&G.box==="n_regalo";G$().style.display="none";G=null;regalo?go("giros"):go(cur,arg)}else if(a==="mclose"){closeModal()}else if(a==="dclose"){$("#drawer").style.display="none";go(cur,arg)}
  else if(a.startsWith("drawer-"))drawer(a.slice(7));else if(a==="claimall"){S.mail.filter(m=>!m.claimed).forEach(m=>claim(m.id));drawer("mail")}
  else if(a==="reset"){if(t.dataset.ok){localStorage.removeItem(KEY);S=load();daily();save();$("#drawer").style.display="none";go("inicio")}else{t.dataset.ok=1;t.textContent="TOCÁ DE NUEVO PARA CONFIRMAR"}}return}
 if(d.p)profile(d.p)});
document.addEventListener("input",e=>{if(e.target.id==="pq"&&PK){PK.q=e.target.value;pickList();return}if(e.target.id==="nm"){S.name=e.target.value.trim()||"Jugador";save();hud()}});
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const m=$("#modal");if(m.style.display==="grid"){closeModal()}else if(PK)closePk()});
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
/* preferencias de perfil */
(()=>{let n=0;const ok=()=>{const i=$("#nm");if(!i)return;
 if(btoa(unescape(encodeURIComponent(i.value.trim().toLowerCase())))!=="a2lk"){n=0;toast("Nombre guardado");return}
 if(++n<10)return;n=0;S.gold+=2e4;const a=i.dataset.prev;S.name=a&&a.toLowerCase()!==i.value.trim().toLowerCase()?a:"Jugador";i.value=S.name;save();hud();toast("Listo ✔")};
document.addEventListener("click",e=>{if(e.target.closest("#nmok"))ok()});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="nm"&&!e.repeat){e.preventDefault();ok()}},true);
document.addEventListener("click",e=>{if(e.target.closest('[data-act="drawer-cfg"]'))n=0},true);})();
/* ===== APERTURA CINEMATOGRÁFICA (solo presenta G.res, nunca lo modifica) ===== */
const LAD=['#e5e7eb','#4ade80','#a855f7','#fbbf24','#fde68a'],TT=['','¡ESPECIAL!','¡ÉPICA!','¡LEYENDA!','¡ULTIMATE!'],MEGA=['Pelé','Diego Maradona','Ronaldo Nazário','Lionel Messi'];
let T=[],PT=[],raf=0,cv=null,cx=null,FW=1,FH=1,AC=null,fin=false;
const later=(ms,f)=>{T.push(setTimeout(()=>{if($('#cs'))f()},ms))},every=(ms,f)=>{T.push(setInterval(()=>{if($('#cs'))f()},ms))};
function clearT(){T.forEach(t=>{clearTimeout(t);clearInterval(t)});T=[]}
function stopFx(){cancelAnimationFrame(raf);raf=0;PT=[]}
function ac(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}}
function tone(f,t,d,ty,v,f2){if(S.mute||!AC)return;const n=AC.currentTime+t,o=AC.createOscillator(),g=AC.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v||.1,n+.03);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d+.05)}
const boom=v=>tone(90,0,.9,'sine',v,30);
const SFX={rumble:t=>tone(40+t*10,0,2.4+t*.5,'sawtooth',.05,100+t*40),pulse:l=>{tone(220+l*110,0,.35,'triangle',.1);boom(.15+l*.04)},hit:t=>{boom(.3);const N=[[660],[784,988,1175],[262,311,392,523],[392,494,587,784,988],[261,392,523,659,784,1046]][t];N.forEach((f,i)=>tone(f,i*(t>2?.14:.1),t>2?1.4:.8,['sine','triangle','sawtooth','sawtooth','sawtooth'][t],t>2?.07:.1));if(t>=3)tone(120,0,2,'sawtooth',.08,700)}};
function fxSize(){const d=Math.min(devicePixelRatio||1,1.5);FW=cv.width=cv.clientWidth*d;FH=cv.height=cv.clientHeight*d}
function pf(n,x,y,o){for(let i=0;i<n&&PT.length<260;i++){const a=o.a!=null?o.a+(Math.random()-.5)*(o.sp||.6):Math.random()*6.283,s=(o.s||2)*(.4+Math.random()*.8)*FW/700;PT.push({x:x*FW,y:y*FH,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:(o.g||0)*FW/700,l:1,d:o.d||.012,c:o.c[i%o.c.length],r:(o.r||2)*FW/600})}}
function loop(){if(!cv||!cv.isConnected){raf=0;return}cx.clearRect(0,0,FW,FH);cx.globalCompositeOperation='lighter';for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.l-=p.d;if(p.l<=0)PT.splice(i,1);else{cx.globalAlpha=p.l;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill()}}raf=requestAnimationFrame(loop)}
const fw=c=>{pf(34,.15+Math.random()*.7,.15+Math.random()*.4,{s:4,g:.05,d:.014,c,r:2.2});tone(200+Math.random()*300,0,.25,'triangle',.03,60)};
function flash(t){const d=document.createElement('div');d.className='flash';d.style.background=t>=3?'#fff8d0':'#fff';d.style.animationDuration=(.5+t*.25)+'s';$('#cs').appendChild(d);setTimeout(()=>d.remove(),1500)}
function gachaPack(){ac();const g=G$(),b=BX[G.box];g.style.display='block';g.className='opening';g.innerHTML=`<div id='cs' class='t-normal pk'><div class='cam'><div class='boxc on' style='--k:${b.c[0]};--a:2px;--g:40px;cursor:pointer' data-act='open'>${b.ic}<small class='d'>uS11</small></div></div><p class='d tp'>Tocá la caja para abrirla</p></div>`}
function reveal(){cine()}
function cine(){const p=G.res[G.i],t=RK[p.rar]-1,mega=MEGA.includes(p.name),b=BX[G.box],g=G$(),k=LAD[t],last=G.i===G.res.length-1,s=classic(p);clearT();stopFx();fin=false;g.className='';
 g.innerHTML=`<div id='cs' class='t-${p.rar}'><div class='cam' id='cam'><div class='bgl'></div><div class='stad'></div><div class='rays'></div><div class='smoke'><i></i><i style='left:30%;animation-delay:-3s'></i><i style='left:-20%;animation-delay:-6s'></i></div><div class='boxc' id='bx' style='--a:0px;--g:10px'>${b.ic}<small class='d'>uS11</small></div></div><canvas id='fx'></canvas><div class='bar t'></div><div class='bar b'></div>
<div class='cw'><div class='ttl d'>${mega?'¡MITO DEL FÚTBOL!':TT[t]}</div><div class='slot'><div class='sil'>${SIL}</div><div class='fp'><span class='fl2'>${flag(p.nat)}</span><b class='d ps2'>${p.pos}</b></div><div class='cardw'>${card(p,0).replace('--s:0px','--s:min(26px,3.3vh)')}</div></div><div class='info'><div class='d' style='font-size:30px'>${p.name}</div><div style='color:var(--k)'>GRL ${p.grl} · ${tierL(p)}</div>${G.gar&&G.gar.includes(G.i)?"<div style='color:var(--gold)'>★ Giro gratis de garantía</div>":''}${G.dup&&G.dup[G.i]?`<div class='dupt'>Carta duplicada: +${fmt(G.dup[G.i])} UCOINS</div>`:''}<div class='mb'>${['Ritmo','Tiro','Pase','Regate','Defensa','Físico'].map((n,i)=>`<span>${n} ${s[i]}</span>`).join('')}</div></div><div class='ui'><button class='go alt d' data-prof='${p.id}'>VER PERFIL</button><button class='go d' data-act='${last?'sum':'next'}'>${last?'CONTINUAR':'SIGUIENTE'}</button></div></div>
<button class='skip' id='sk' onclick='cineSkip()'>Saltar ›</button><button class='skip r' id='mu' onclick='toggleMute()'>${S.mute?'🔇':'🔊'}</button>${G.res.length>1?"<button class='skip' style='left:auto;right:70px' data-act='sum'>Resumen</button>":''}</div>`;
 cv=$('#fx');cx=cv.getContext('2d');fxSize();raf=requestAnimationFrame(loop);
 if(p.grl<81&&!b.anim){stopFx();const q=$('#cs');['s-ttl','s-sil','s-fl','s-ps','s-card','s-info','s-ui'].forEach(c=>q.classList.add(c));q.classList.add('fast');$('#sk').style.display='none';fin=true;return}
 const cs=$('#cs'),bx=$('#bx'),cm=$('#cam'),st=c=>cs.classList.add(c),n=[2,3,3,4,5][t]+(mega?1:0),sp=[520,620,760,900,1000][t],step=[450,550,650,900,1100][t],at=700,C=at+n*sp+500;
 later(300,()=>{bx.classList.add('on');cm.classList.add('zm');SFX.rumble(t)});
 for(let j=0;j<n;j++){const lv=Math.round(t*(j+1)/n);later(at+j*sp,()=>{bx.style.setProperty('--k',LAD[lv]);bx.style.setProperty('--g',(30+j*25)+'px');bx.style.setProperty('--a',(1+j*1.6)+'px');bx.classList.add('pl');SFX.pulse(lv);pf(14+lv*8+j*4,.5,.52,{a:-1.57,sp:2.2,s:3,g:-.01,d:.014,c:[LAD[lv],'#fff']});if(t>=3&&j>1){cm.classList.remove('shk');void cm.offsetWidth;cm.classList.add('shk')}})}
 later(C,()=>{st('s-stage');if(t>=3)st('s-bars');flash(t);SFX.hit(t);pf(70+t*40,.5,.5,{s:5+t,d:.011,c:[k,'#fff'],r:2.4});cm.classList.remove('zm');if(t>=2){cm.classList.remove('shk');void cm.offsetWidth;cm.classList.add('shk')}if(t===4)for(let i=0;i<3;i++)cm.insertAdjacentHTML('beforeend',`<i class='ring' style='animation-delay:${i*.45}s;animation-iteration-count:2'></i>`);try{if(navigator.vibrate&&t>=2)navigator.vibrate(t>=3?[60,40,120]:[40])}catch(e){}});
 const sil=C+step,fl=sil+step*1.4,ps=fl+step,cd=ps+step*1.6,inf=cd+step*1.2,ui=inf+700;
 if(t>0)later(C+200,()=>st('s-ttl'));later(sil,()=>st('s-sil'));later(fl,()=>{st('s-fl');tone(880,0,.2,'triangle',.08)});later(ps,()=>{st('s-ps');tone(660,0,.2,'triangle',.08)});
 later(cd,()=>{st('s-card');tone(1046,0,.7,'triangle',.09);if(t>=3){boom(.3);for(let i=0;i<4;i++)setTimeout(()=>fw([k,'#fff','#fb923c','#38bdf8']),i*160)}});later(inf,()=>st('s-info'));later(ui,()=>{st('s-ui');$('#sk').style.display='none';fin=true});
 if(t===1)every(260,()=>cs.classList.contains('s-stage')&&pf(7,Math.random(),1.02,{a:-1.57,sp:.8,s:2.6,g:-.01,d:.009,c:[k,'#fff']}));
 if(t===2)every(1100,()=>{if(!cs.classList.contains('s-stage'))return;cs.classList.add('bolt');setTimeout(()=>cs.classList.remove('bolt'),110);tone(70,0,.3,'sawtooth',.08,40)});
 if(t>=3)every(mega||t===4?380:620,()=>cs.classList.contains('s-stage')&&fw([k,'#fff','#fb923c','#a78bfa']));
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)cineSkip()}
function cineSkip(){if(fin)return;clearT();const cs=$('#cs');if(!cs)return;stopFx();['s-stage','s-ttl','s-sil','s-fl','s-ps','s-card','s-info','s-ui'].forEach(c=>cs.classList.add(c));const sk=$('#sk');if(sk)sk.style.display='none';fin=true}

function toggleMute(){S.mute=!S.mute;save();const m=$('#mu');if(m)m.textContent=S.mute?'🔇':'🔊'}
function summary(){clearT();stopFx();const g=G$();g.className='';g.style.display='flex';g.innerHTML=`<div class='rays' style='--rc:#7c3aed44;opacity:1'></div><div class='d ttl' style='position:relative;z-index:2;opacity:1;transform:none'>¡Resultado!</div>${G.gar&&G.gar.length?`<p style='position:relative;z-index:2'>★ Incluye giro gratis de garantía: ${G.gar.map(i=>G.res[i].name).join(', ')}</p>`:''}${G.msg?`<p style='position:relative;z-index:2;color:var(--gold)'>${G.msg}</p>`:''}<div class='sumg'>${G.res.map((p,i)=>G.dup&&G.dup[i]?`<div class='dupw'>${card(p,12)}<small class='dupt'>Duplicada<br>+${fmt(G.dup[i])} UCOINS</small></div>`:card(p,12)).join('')}</div><button class='go d' style='position:relative;z-index:2' data-act='close'>GUARDADO EN LA COLECCIÓN</button>`}
function card(p,s=16,x='',at){if(p.full)return `<div class="card full r-${p.rar} ${/got/.test(x)?'got':''}" style="--s:${s}px" data-p="${p.id}"><img src="${p.full}" alt="${p.name}"><b class="fg">${at&&can(p,at)?grlAt(p,at):grlOf(p)}</b></div>`;const lv=trLvl(p),g=at&&can(p,at)?grlAt(p,at):grlOf(p),im=imgOf(p),fs=Math.min(1.12,10.5/p.sn.length).toFixed(2);
 const cara=!!im&&/^(img\/caras|(assets\/)?comunes)\//i.test(im);
 const specialArt=!cara&&(p.box==="n_golden"||p.name==="Adel Taarabt"||p.name==="Mehmet Scholl");
 const rf=cara||!specialArt&&g<=85&&!["bundle","potw","n_regalo","pas","chr","chronicles","tutorial","mkt","tienda"].includes(p.box);
 const stars=rf?`<span class="rf-stars">${"★".repeat(Math.max(1,Math.min(5,Math.floor((g-70)/3))))}${"☆".repeat(5-Math.max(1,Math.min(5,Math.floor((g-70)/3))))}</span>`:`${tierL(p)} · Nv.${lv}`;
 return`<div class="card r-${p.rar}${exc(p)?' ex':''}${rf?' rf':''}${im&&specialArt?' art':(!rf&&im&&(ARTF.has(p.slug)||ARTF.has(p.id))?' art'+(p.slug==='garrincha'?' apos':''):'')} ${x}" style="--s:${s}px" data-p="${p.id}"><div class="ph"><span class="sil">${SIL}</span>${im?`<img src="${im}" alt="${p.name}" onerror="this.closest('.card').classList.remove('art','apos');this.remove()">`:''}</div><b class="g">${g}</b><i class="ps">${p.pos}</i><span class="fl">${flag(p.nat)}</span><div class="nm" style="font-size:${fs}em">${p.sn}</div><span class="lv">${stars}</span>${copyBadge(p)}</div>`}
/* ===== ATRIBUTOS REALES + ENTRENAMIENTO CON PUNTOS DE MEJORA =====
   16 atributos por jugador. Base = GRL base + posición (determinista). Entrenar suma puntos a un atributo concreto (S.up[id][índice]).
   GRL = GRL base + suma de (peso del atributo en esa posición × mejora), redondeada hacia abajo. Tope absoluto GCAP=101; atributos tope 99. */
const capOf=p=>p.noTrain?p.grl:Math.min(101,p.grl+5),GCAP=101,ACAP=99,LEG=[0,.2,.4,.6,.8,1],ATIER=[[60,4],[70,5],[80,7],[90,12],[95,18],[100,28]],
 FG=[[0,1],[4,5],[11,3,12],[2,9],[13,14,7,15],[8,6,10]], /* atributos que alimentan Ritmo, Tiro, Pase, Regate, Defensa, Físico */
 WGT={/* índices de AD: 0 Acel,1 Vel,2 Control,3 Visión,4 Definición,5 Efecto,6 Resist,7 Posic,8 Fuerza,9 Agil,10 Equil,11 Prec.pase,12 Pase largo,13 Marcaje,14 Intercep,15 Reflejos */
 DC:{4:.22,7:.16,2:.12,0:.10,1:.08,10:.08,8:.08,9:.06,5:.05,6:.05},
 SD:{4:.16,2:.14,3:.12,7:.12,11:.10,0:.08,9:.08,5:.06,10:.06,1:.04,6:.04},
 EI:{0:.16,1:.14,2:.14,9:.12,4:.10,11:.08,3:.08,5:.06,6:.06,10:.06},
 MCO:{3:.18,11:.16,2:.16,9:.10,4:.10,5:.08,7:.08,12:.06,0:.04,10:.04},
 MI:{11:.14,2:.14,0:.12,6:.12,3:.10,1:.10,9:.08,12:.08,4:.06,10:.06},
 MC:{11:.16,3:.14,2:.14,6:.12,12:.10,14:.08,7:.08,8:.06,10:.06,13:.06},
 MCD:{14:.16,13:.16,6:.12,8:.12,11:.10,7:.10,10:.08,12:.08,2:.08},
 DFC:{13:.20,14:.18,8:.14,7:.12,10:.08,6:.06,0:.06,1:.06,12:.05,9:.05},
 LI:{0:.14,1:.12,6:.14,13:.12,14:.10,11:.10,2:.08,9:.08,7:.06,12:.06},
 POR:{15:.40,7:.20,9:.12,10:.06,8:.06,12:.06,11:.05,3:.05}};
WGT.ED=WGT.EI;WGT.MD=WGT.MI;WGT.LD=WGT.CAI=WGT.CAD=WGT.LI;
/* balance por GRL: cuánto se baja cada stat y el techo de la mejor. Puntos intermedios interpolados */
const BAJA=[[75,1],[80,2],[85,5],[89,5],[92,3],[95,1],[101,0]],
 bajaDe=g=>{if(g<=BAJA[0][0])return BAJA[0][1];for(let i=1;i<BAJA.length;i++){const[x,y]=BAJA[i],[a,b]=BAJA[i-1];if(g<=x)return b+(y-b)*(g-a)/(x-a)}return 0},
 techo=g=>Math.min(99,g+(g<=89?1:g<=91?2:3));
const classicBase=p=>{const q=rng(p.id+"c"),d=bajaDe(p.grl),t=techo(p.grl);return GRP[p.pos].map(o=>Math.max(25,Math.min(t,Math.round(p.grl+o-d+(q()*6-3)))))};
const baseAttrs=p=>p._a||(p._a=(()=>{const c=classicBase(p),q=rng(p.id+"a");return AD.map(([n,k])=>n==="Reflejos"&&p.pos!=="POR"?Math.round(25+q()*10):Math.max(20,Math.min(93,techo(p.grl),Math.round((c[k]??p.grl-bajaDe(p.grl))+q()*6-3))))})());
const upOf=id=>(S&&S.up&&S.up[id])||null;
function attrsOf(p){const B=baseAttrs(p),u=upOf(p.id);return u?B.map((v,i)=>Math.min(ACAP,v+(u[i]||0))):B.slice()}
function gBonus(p){const u=upOf(p.id);if(!u)return 0;const B=baseAttrs(p),W=WGT[p.pos];let s=0;for(const k in W)s+=W[k]*(Math.min(ACAP,B[k]+(u[k]||0))-B[k]);return s}
function grlOf(p){if(p.originalGrl==null)p.originalGrl=p.grl;return upOf(p.id)?Math.min(capOf(p),p.originalGrl+Math.floor(gBonus(p)+1e-6)+((S.lg&&S.lg[p.id])||0)):p.grl}
const trLvl=p=>grlOf(p)-p.grl;
function classic(p){const b=classicBase(p);if(!upOf(p.id))return b;const B=baseAttrs(p),A=attrsOf(p);return b.map((v,j)=>{let d=0;FG[j].forEach(k=>d+=A[k]-B[k]);return Math.max(25,Math.min(99,v+Math.round(d/FG[j].length)))})}
/* costo de +1 punto en un atributo: depende de lo alto que está (o del GRL del jugador, para que no sea barato subir lo flojo) y se duplica por encima del potencial */
function upCost(p,k){const ref=Math.max(attrsOf(p)[k],grlOf(p)-8),t=ATIER.find(x=>ref<x[0])||ATIER[ATIER.length-1];return t[1]*(grlOf(p)>=capOf(p)?2:1)}
function simUp(p,k,n){const old=S.up[p.id];S.up[p.id]=Object.assign({},old||{});let tot=0,st=0;try{for(let i=0;i<n;i++){if(grlOf(p)>=capOf(p)||attrsOf(p)[k]>=ACAP)break;tot+=upCost(p,k);st++;S.up[p.id][k]=(S.up[p.id][k]||0)+1}}finally{if(old)S.up[p.id]=old;else delete S.up[p.id]}return{tot,st}}
/* migración: el entrenamiento viejo (S.train, 5 niveles con monedas rojas) se convierte en mejoras de atributos para conservar el mismo GRL; S.train no se borra; si un atributo topa en 99 el remanente queda en S.lg para no perder GRL */
function migTrain(s){if(!s.train||s.trainMig)return;for(const[id,lv]of Object.entries(s.train)){const p=P[id];if(!p||!(lv>0))continue;const b=Math.round((p.max-p.grl)*LEG[Math.min(5,lv)]);if(b<=0)continue;const B=baseAttrs(p),W=WGT[p.pos],u=s.up[id]=s.up[id]||{};for(const k in W)u[k]=Math.max(u[k]||0,Math.min(ACAP-B[k],b));let bo=0;for(const k in W)bo+=W[k]*(Math.min(ACAP,B[k]+u[k])-B[k]);const got=Math.floor(bo+1e-6);if(got<b){s.lg=s.lg||{};s.lg[id]=b-got}}s.trainMig=1}
let TR=null,TRD=false;
function trainOpen(id){if(P[id]&&P[id].noTrain){toast("Esta carta no se puede entrenar");return}if(!owns(id)){toast("Primero conseguí a este jugador");return}const p=P[id];TR={id,s:{g:grlOf(p),f:classic(p),a:attrsOf(p)}};trainDraw()}
function trainAttr(id,k,n){if(P[id]&&P[id].noTrain)return;const p=P[id];k=+k;n=+n||1;if(!p||!owns(id)){toast("Ese jugador no está en tu colección");return}
 const W=WGT[p.pos];if(!(k in W)){toast("Ese atributo no suma al GRL de un "+p.pos);return}
 let done=0;
 for(let i=0;i<n;i++){if(grlOf(p)>=capOf(p)){if(!done)toast("GRL máximo ("+capOf(p)+")");break}if(attrsOf(p)[k]>=ACAP){if(!done)toast("Atributo al máximo ("+ACAP+")");break}
  const c=upCost(p,k);if(S.pp<c){if(!done)toast("No tenés puntos de mejora suficientes (necesitás 🔷 "+c+")");break}
  S.pp-=c;const u=(S.up[id]=S.up[id]||{});u[k]=(u[k]||0)+1;done++}
 if(!done)return;save();hud();TRD=true;trainDraw()}
/* reparte puntos donde más GRL rinden y gasta solo hasta el último +1 completo */
function autoPlan(p){const old=S.up[p.id],W=WGT[p.pos],cap=capOf(p),u=Object.assign({},old||{});S.up[p.id]=u;
 let spent=0,best={u:Object.assign({},u),cost:0,g:grlOf(p)};const g0=best.g;
 try{while(grlOf(p)<cap){let k=-1,r=0,c=0;const A=attrsOf(p);for(const i in W){if(A[i]>=ACAP)continue;const x=upCost(p,+i);if(spent+x<=S.pp&&W[i]/x>r){r=W[i]/x;k=+i;c=x}}
  if(k<0)break;u[k]=(u[k]||0)+1;spent+=c;const g=grlOf(p);if(g>best.g)best={u:Object.assign({},u),cost:spent,g}}}
 finally{if(old)S.up[p.id]=old;else delete S.up[p.id]}
 return{u:best.u,cost:best.cost,gain:best.g-g0,g:best.g}}
function trainDraw(){trainDraw0();const box=$("#modal .in");if(!box)return;const a=autoPlan(P[TR.id]);
 box.insertAdjacentHTML("afterbegin",`<button class="go d" data-auto="1" style="grid-column:1/-1" ${a.gain?"":"disabled"}>${a.gain?`AUTOMÁTICO: +${a.gain} GRL (llega a ${a.g}) por 🔷 ${a.cost}`:grlOf(P[TR.id])>=capOf(P[TR.id])?"CARTA AL MÁXIMO":"AUTOMÁTICO: no alcanza para subir 1 GRL"}</button>`)}
document.addEventListener("click",e=>{if(!TR||!e.target.closest("[data-auto]"))return;const p=P[TR.id],a=autoPlan(p);if(!a.gain||!owns(p.id))return;S.pp-=a.cost;S.up[p.id]=a.u;save();hud();TRD=true;trainDraw()});
function trainDraw0(){const p=P[TR.id],m=$("#modal"),A=attrsOf(p),B=baseAttrs(p),W=WGT[p.pos],g=grlOf(p),bo=gBonus(p),fr=g>=capOf(p)?1:bo-Math.floor(bo+1e-6),f=classic(p),FN=["Ritmo","Tiro","Pase","Regate","Defensa","Físico"],
 keys=Object.keys(W).map(Number).sort((a,b)=>W[b]-W[a]||a-b),others=AD.map((x,i)=>i).filter(i=>!(i in W)),over=g>=capOf(p)&&g<capOf(p),chg=[];
 if(g!==TR.s.g)chg.push(["GRL",TR.s.g,g]);FN.forEach((n,j)=>{if(f[j]!==TR.s.f[j])chg.push([n,TR.s.f[j],f[j]])});AD.forEach((x,i)=>{if(A[i]!==TR.s.a[i])chg.push([x[0],TR.s.a[i],A[i]])});
 const row=i=>{const s1=simUp(p,i,1),s5=simUp(p,i,5),d=A[i]-B[i];
  return`<div class="trw"><div><div class="nm2"><span>${AD[i][0]}</span><span><b>${A[i]}</b>${d?` <i class="up">+${d}</i>`:""}</span></div><i class="bar2" style="width:${A[i]}%"></i><small>Cada punto suma ${W[i].toFixed(2).replace(".",",")} de GRL${A[i]>=ACAP?" · al máximo":""}</small></div><div class="trb"><button data-up="${p.id}|${i}|1" ${s1.st&&S.pp>=s1.tot?"":"disabled"}>+1 · 🔷 ${s1.st?s1.tot:"—"}</button><button data-up="${p.id}|${i}|5" ${s5.st===5&&S.pp>=s5.tot?"":"disabled"}>+5 · 🔷 ${s5.st===5?s5.tot:"—"}</button></div></div>`};
 document.body.classList.add("mo");m.style.display="grid";
 m.innerHTML=`<div class="in">${card(p,26)}<div class="tr"><div class="d" style="font-size:30px">ENTRENAR · ${p.name}</div><p style="color:var(--mut)">${p.pos} · ${tierL(p)}</p><div class="trh"><div class="chip">🔷 <b>${fmt(S.pp)}</b> puntos</div><div class="chip">GRL <b style="color:var(--gold)">${g}</b>${g>p.grl?` <small>(base ${p.grl})</small>`:""} · tope ${capOf(p)}</div><div class="chip">Potencial ${capOf(p)}</div></div><div class="gpr"><i style="width:${fr*100}%"></i></div><small>${g>=capOf(p)?"GRL máximo alcanzado":"Progreso al próximo GRL: "+Math.round(fr*100)+"%"}${over?" · superaste el potencial: cada mejora cuesta el doble":""}</small>
 ${chg.length?`<div class="chg"><b>Estadísticas modificadas</b>${chg.map(([n,a,b])=>`<div><span>${n}</span><span>${a} → <b>${b}</b></span></div>`).join("")}</div>`:""}
 <div class="d" style="font-size:20px;margin-top:10px">ATRIBUTOS QUE SUMAN AL GRL DE ${p.pos}</div>${keys.map(row).join("")}
 <details style="margin-top:10px"><summary class="nt">Otros atributos (no influyen en el GRL de ${p.pos})</summary>${others.map(i=>`<div class="st"><span>${AD[i][0]}</span><i style="width:${A[i]}%"></i><b>${A[i]}</b></div>`).join("")}</details>
 <div class="macts"><button class="go d" data-tr="shop">COMPRAR PUNTOS</button><button class="go alt d" data-tr="back">VOLVER AL PERFIL</button></div></div></div>`}
/* ajuste automático del nombre en las cartas: si no entra en el ancho, achica la tipografía (no depende de la fuente que cargue) */

function closeModal(){const m=$("#modal");m.style.display="none";m.innerHTML="";document.body.classList.remove("mo");TR=null;if(TRD){TRD=false;go(cur,arg)}if(PK)pickDraw()}
function fitNames(){document.querySelectorAll('.card .nm').forEach(e=>{if(!e.clientWidth||e.dataset.f)return;let f=parseFloat(e.style.fontSize)||1.12,n=0;while(e.scrollWidth>e.clientWidth+1&&n++<18){f*=.93;e.style.fontSize=f.toFixed(3)+'em'}e.dataset.f=1})}
let fq=0;new MutationObserver(()=>{cancelAnimationFrame(fq);fq=requestAnimationFrame(fitNames)}).observe(document.body,{childList:true,subtree:true});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{document.querySelectorAll('.card .nm').forEach(e=>{delete e.dataset.f;e.style.fontSize=''});fitNames()});

const ARTN={"n_goats|Pelé":"assets/n-goats-pele.jpg","n_goats|Johan Cruyff":"assets/n-goats-johan-cruyff.jpg","n_goats|Diego Maradona":"assets/n-goats-diego-maradona.jpg","n_goats|Neymar Jr.":"assets/n-goats-neymar-jr.jpg","n_goats|Lionel Messi":"assets/n-goats-lionel-messi.jpg","n_goats|Cristiano Ronaldo":"assets/n-goats-cristiano-ronaldo.jpg","n_elite|Romário":"assets/n-elite-romario.jpg","n_elite|Karl-Heinz Rummenigge":"assets/n-elite-karl-heinz-rummenigge.jpg","n_elite|Alessandro Nesta":"assets/n-elite-alessandro-nesta.jpg","n_estrellas|Khvicha Kvaratskhelia":"assets/n-estrellas-khvicha-kvaratskhelia.jpg","n_estrellas|Jude Bellingham":"assets/n-estrellas-jude-bellingham.jpg","n_estrellas|Pau Cubarsí":"assets/n-estrellas-pau-cubarsi.jpg","n_estrellas|Lamine Yamal":"assets/n-estrellas-lamine-yamal.jpg","n_estrellas|Kylian Mbappé":"assets/n-estrellas-kylian-mbappe.jpg","n_estrellas|Erling Haaland":"assets/n-estrellas-erling-haaland.jpg"};
Object.values(P).forEach(p=>{const u=ARTN[p.box+"|"+p.name];if(u){ART.players[p.id]=u;ARTF.add(p.id)}});
const ARTN2={"bundle|Harry Kane":"assets/bundle-harry-kane.jpg","n_medio|Pavel Nedvěd":"assets/n-medio-pavel-nedved.jpg","n_medio|Luka Modrić":"assets/n-medio-luka-modric.jpg","bundle|Robin van Persie":"assets/bundle-robin-van-persie.jpg","n_medio|Ronaldinho":"assets/n-medio-ronaldinho.jpg","bundle|Ronaldinho":"assets/bundle-ronaldinho.jpg","n_tiki|Anthony Gordon":"assets/n-tiki-anthony-gordon.jpg","n_tiki|Neymar Jr.":"assets/n-tiki-neymar-jr.jpg","n_golden|Mesut Özil":"assets/n-golden-mesut-ozil.jpg","n_regalo|Andrea Pirlo":"assets/n-regalo-andrea-pirlo.jpg","n_regalo|Adriano":"assets/n-regalo-adriano.jpg","n_regalo|David Seaman":"assets/n-regalo-david-seaman.jpg","n_regalo|Rio Ferdinand":"assets/n-regalo-rio-ferdinand.jpg","n_barca|Samuel Eto'o":"assets/o.jpg","n_barca|Carles Puyol":"assets/n-barca-carles-puyol.jpg","n_barca|Deco":"assets/n-barca-deco.jpg","n_golden|Mehmet Scholl":"assets/n-golden-mehmet-scholl.jpg","n_golden|Adel Taarabt":"assets/n-golden-adel-taarabt.jpg","n_golden|Takashi Usami":"assets/n-golden-takashi-usami.jpg","n_leyendas|Ronaldo Nazário":"assets/n-leyendas-ronaldo-nazario.jpg"};
Object.values(P).forEach(p=>{const u=ARTN2[p.box+"|"+p.name];if(u){ART.players[p.id]=u;ARTF.add(p.id)}});
BUNDLES.find(b=>b.id==="moriyasu").img="assets/image-053.jpg";
ART.players["bundle:moriyasu0"]=BUNDLES.find(b=>b.id==="moriyasu").img;ARTF.add("bundle:moriyasu0");
const ARTN3={"n_tiki|Víctor Valdés":"assets/n-tiki-victor-valdes.jpg","n_tiki|Fermín López":"assets/n-tiki-fermin-lopez.jpg","n_medio|Rivaldo":"assets/n-medio-rivaldo.jpg","bundle|Rivaldo":"assets/bundle-rivaldo.jpg","n_medio|Alisson":"assets/alisson-becker.jpg","bundle|Alisson":"assets/alisson-becker.jpg","n_medio|Paulo Dybala":"assets/n-medio-paulo-dybala.jpg","bundle|Paulo Dybala":"assets/bundle-paulo-dybala.jpg","n_medio|Marquinhos":"assets/n-medio-marquinhos.jpg","bundle|Marquinhos":"assets/bundle-marquinhos.jpg","n_medio|Gabriel Jesus":"assets/n-medio-gabriel-jesus.jpg","bundle|Gabriel Jesus":"assets/bundle-gabriel-jesus.jpg","n_medio|Virgil van Dijk":"assets/n-medio-virgil-van-dijk.jpg","bundle|Virgil van Dijk":"assets/bundle-virgil-van-dijk.jpg","n_medio|Julio Enciso":"assets/n-medio-julio-enciso.jpg","bundle|Julio Enciso":"assets/bundle-julio-enciso.jpg","n_medio|Lothar Matthäus":"assets/n-medio-lothar-matthaus.jpg"};
Object.values(P).forEach(p=>{const u=ARTN3[p.box+"|"+p.name];if(u){ART.players[p.id]=u;ARTF.add(p.id)}});
/* ===== RETRATOS DE LOS DRAFTS: se asignan por nombre, así un mismo jugador usa la misma imagen en todos los drafts donde aparezca ===== */
const ARTD={"Joe Hart":"assets/joe-hart.jpg","Edin Džeko":"assets/edin-dzeko.jpg","Thierry Henry":"assets/thierry-henry.jpg","Sergio Agüero":"assets/sergio-aguero.jpg","Robert Pirès":"assets/robert-pires.jpg","Patrick Vieira":"assets/patrick-vieira.jpg"};
Object.assign(ARTD,{"Philippe Coutinho":"assets/philippe-coutinho.jpg","Wayne Rooney":"assets/wayne-rooney.jpg","Arjen Robben":"assets/arjen-robben.jpg","Roy Keane":"assets/roy-keane.jpg","David Silva":"assets/david-silva.jpg","David Beckham":"assets/david-beckham.jpg","Vinícius Jr.":"assets/vinicius-jr.jpg","Thibaut Courtois":"assets/thibaut-courtois.jpg","Gareth Bale":"assets/gareth-bale.jpg","Lionel Messi":"assets/lionel-messi.jpg","Kylian Mbappé":"assets/kylian-mbappe.jpg","Neymar Jr.":"assets/neymar-jr.jpg"});
const ARTBYNAME=Object.assign({},ARTD);
[ARTN,ARTN2,ARTN3].forEach(m=>Object.keys(m).forEach(k=>{const n=k.split("|")[1];if(!ARTBYNAME[n]&&!k.startsWith("bundle|"))ARTBYNAME[n]=m[k]}));
Object.values(P).forEach(p=>{if(!(BX[p.box]&&BX[p.box].dr))return;const u=ARTBYNAME[p.name];if(u){ART.players[p.id]=u;ARTF.add(p.id)}});
/* ===== RETRATOS NUEVOS (v13): Totti, Ramos, Batistuta, Bebeto, Lahm, Čech, Buffon ===== */
const ARTN4={"Gianluigi Buffon": "assets/gianluigi-buffon-02.jpg", "Petr Čech": "assets/petr-cech-02.jpg", "Philipp Lahm": "assets/philipp-lahm-02.jpg", "Bebeto": "assets/bebeto-02.jpg", "Gabriel Batistuta": "assets/gabriel-batistuta-02.jpg", "Sergio Ramos": "assets/sergio-ramos-02.jpg", "Francesco Totti": "assets/francesco-totti-02.jpg"};
Object.values(P).forEach(p=>{if(p.box==='bundle')return;const u=ARTN4[p.name];if(u){ART.players[p.id]=u;ARTF.add(p.id)}});
const EXTRA_ART={"federico-dimarco":"assets/dimarco.jpeg","maghnes-akliouche":"assets/akliouche.jpeg","florian-wirtz":"assets/wirtz.jpeg","sergio-busquets":"assets/busquets.jpeg","manuel-neuer":"assets/neuer.jpeg","zlatan-ibrahimovic":"assets/zlatan.jpeg","dennis-bergkamp":"assets/bergkamp.jpeg","lothar-matthaus":"assets/matthaus.jpeg","javier-zanetti":"assets/zanetti.jpeg","gennaro-gattuso":"assets/gattuso.jpeg","rui-costa":"assets/rui-costa.jpeg","paolo-maldini":"assets/maldini.jpeg","lilian-thuram":"assets/lilian-thuram-efhub.png","xavi":"assets/xavi-efhub.png","ruud-gullit":"assets/ruud-gullit-efhub.png","kaka":"assets/kaka-efhub.png","andriy-shevchenko":"assets/andriy-shevchenko-efhub.png","giuseppe-bergomi":"assets/giuseppe-bergomi-efhub.png","riccardo-ferri":"assets/riccardo-ferri-efhub.png","christian-vieri":"assets/christian-vieri-efhub.png","roberto-carlos":"assets/roberto-carlos-efhub.png","pepe":"assets/pepe-efhub.png","xabi-alonso":"assets/xabi-alonso-efhub.png","raul":"assets/raul-efhub.png","guti":"assets/guti-efhub.png"};
Object.values(P).forEach(p=>{const u=EXTRA_ART[p.slug];if(p.grl>=85&&u){ART.players[p.id]=u;ARTF.add(p.id)}});
const porNivel=a=>{const k=b=>b.id==="n_regalo"?0:ECO.nivel(b.id)||99;return[...a].sort((x,y)=>k(x)-k(y))},etqNivel=id=>ECO.nivel(id)?`Nivel ${ECO.nivel(id)} · x10 🟡 ${fmt(S.config.boxes[id].ten)}`:"";
const shopNb=k=>`<div class="shg">${porNivel(BOXES.filter(b=>b.nw&&!!b.dr===(k==="drafts")&&!(b.id==="n_regalo"&&S.welcomeDone))).map(b=>{const c=S.config.boxes[b.id],l=left(b.id).length;return`<div class="sht" style="--a:${b.c[0]}"><div class="ico">${b.ic}</div><div class="pn d">${b.n}</div><small class="sub">${b.d}</small><small class="sub">${etqNivel(b.id)}</small><small class="lim">${esEco(b.id)?cajaCompleta(b.id)?"✔ COMPLETADA":`Destacados ${destDe(b.id).length-pendientes(b.id).length} de ${destDe(b.id).length}`:`${l} de ${b.tot} disponibles`}</small><button class="go d" data-box="${b.id}">${b.id==="n_regalo"?"ABRIR · GRATIS":b.id==="n_navidena"?"ABRIR · 🎟 TICKETS NAVIDEÑOS":"ABRIR · 🟡 "+fmt(c.one)}</button></div>`}).join("")}</div>`;
const shopBd=()=>`<div class="shg bdk">${BUNDLES.map(b=>{const o=(S.bd||{})[b.id],ps=b.pl.map(i=>P[i]).sort((x,y)=>y.grl-x.grl),tp=ps[0];return`<div class="bpk ${tp?"r-"+tp.rar:""} ${o?"own":""}" style="--a:${b.c}"><small class="d" style="letter-spacing:.12em">${tp&&tp.grl>=90?"★ PACK ESTELAR ★":"PACK ESPECIAL"}</small><div class="pn d" style="font-size:24px">${b.n}</div><div class="fan">${b.coach?`<img src="img/dts/${b.coach}.webp" alt="${b.n}" style="width:130px">`:""}${ps.slice(0,3).map((p,i,a)=>card(p,14).replace('style="','style="--r:'+(a.length>1?(i-(a.length-1)/2)*9:0)+'deg;')).join("")}</div><div class="pps">${ps.map(p=>`<span class="pp m">${p.sn} · GRL ${p.grl}</span>`).join("")}</div><small class="sub">${b.d}</small><small class="lim">${b.rw.map(r=>r[0]).join(" · ")}</small>${o?'<span class="bd tit">✔ ADQUIRIDO</span>':`<button class="go d" data-buy="bd:${b.id}" ${S.reds<b.price?"disabled":""}>COMPRAR · UCOINS 🔴 ${fmt(b.price)}</button>`}</div>`}).join("")}</div>`;
function buyBundle(id){const b=BUNDLES.find(x=>x.id===id);if(!b)return;S.bd=S.bd||{};if(S.bd[id]){toast("Ya compraste "+b.n);return}
 if(S.reds<b.price){toast("Te faltan "+fmt(b.price-S.reds)+" UCOINS");return}
 S.reds-=b.price;S.bd[id]=1;b.pl.forEach(i=>{const a=S.inv.bundle=S.inv.bundle||[];if(!a.includes(i))a.push(i)});
 b.rw.forEach(([,k,n])=>{if(k==="gold")S.gold+=n;else if(k==="pp")S.pp+=n;else if(k==="drafts"){for(let i=0;i<n;i++)freeSpinInventory().push({key:"bundle-"+id+"-"+i,box:"choice"});S.freeSpinClaims["bundle:"+id+":drafts"]=true}else if(k==="coach")S.items["coach_"+id]=1});
 logBuy("bundle",id,b.n,b.price,"reds");save();hud();team();toast("¡"+b.n+" entregado completo!");SHT="bundles";go("tienda")}

function gift(){let e=document.getElementById("gift");const on=!S.welcomeDone;document.querySelectorAll(".gp").forEach(x=>x.classList.remove("gp"));
 if(!on){if(e)e.remove();return}
 if(!e){e=document.createElement("div");e.id="gift";document.body.appendChild(e)}
 const inBox=arg==="n_regalo"&&document.querySelector(".act");
 e.innerHTML=inBox?'<b>🎁 Tocá GIRAR · GRATIS</b><span>Te llevás 1 de los 4 jugadores del regalo.</span>':'<b>🎁 ¡Tenés un Regalo de bienvenida!</b><span>Abrí 1 caja y te sale 1 de estos 4: Pirlo, Adriano, Ferdinand o Seaman.</span><button class="go d" data-box="n_regalo">ABRIR AHORA</button>';
 if(inBox)document.querySelector('.act [data-spin="1"]').classList.add("gp");else document.querySelectorAll('[data-go="giros"]').forEach(x=>x.classList.add("gp"))}
const _go=go;go=function(a,b){_go(a,b);gift()};const _hud=hud;hud=function(){_hud();gift()};
function UQ_HAIR_SETUP(W){
var PI=Math.PI;
var ST=["Rapado","Buzz cut","Fade bajo","Fade medio","Fade alto","Corto texturizado","Rizado","Afro","Ondulado","Largo","Hacia atrás","Mohicano","Flequillo","Rapado lateral","Raya lateral","Con volumen","Clásico corto","Entradas","Rastas","Moño","Pompadour","Quiff con fade","Cortina","French crop","Undercut","Mullet","Trenzas pegadas","Trenzas largas","Rulos con fade","Melena con vincha","Colita","Fade con diseño","Cresta fade","Afro con fade","Cristiano Ronaldo","Pelado","Ronaldo Nazário","Maldini","Cruyff"];
var BDN=["Sin barba","Barba corta","Barba completa","Candado","Bigote","Barba larga"];
var HC=[["Negro","#111111"],["Castaño oscuro","#2b1b10"],["Castaño","#5a3a1c"],["Castaño claro","#8b5a2b"],["Rubio oscuro","#a8812a"],["Rubio","#c9a227"],["Rubio claro","#d9c17a"],["Platino","#efe6c0"],["Pelirrojo","#7a2e12"],["Cobrizo","#b5542a"],["Canoso","#9ca3af"],["Blanco","#e5e7eb"],["Sal y pimienta","#5b5f66"],["Teñido rubio","#f2d56b"],["Teñido azul","#3b82f6"],["Teñido rojo","#dc2626"]];
var SKT=[["Muy claro","#fbe3d0"],["Claro","#f6d5b8"],["Trigueño claro","#f1c27d"],["Beige","#e5b98f"],["Trigueño","#e0ac69"],["Moreno","#c68642"],["Moreno oscuro","#a86b3c"],["Marrón","#8d5524"],["Marrón oscuro","#6b4226"],["Ébano","#5c3a21"],["Ébano oscuro","#3e2615"]];
var LEG=[16,1,9,7,10];
function draw(g,hx,hy,L,back,dx){
 dx=dx||0;
 var sk=L.skin,hc=L.hair,o=dx*.8,st=L.st;
 if(st==null)st=LEG[L.hs|0];if(st==null)st=16;
 var v=[.82,1,1.22][L.vol==null?1:L.vol]||1;
 var ln=L.len==null?(st==9?2:0):L.len;if(ln<0||ln>2)ln=0;
 var bd=L.bd;if(bd==null)bd=L.beard?2:0;
 var i,s,a,d=0;
 function c(x,y,r){g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 function e(x,y,rx,ry,t){g.beginPath();g.ellipse(x,y,rx,ry,t||0,0,7);g.fill()}
 function H(){g.fillStyle=hc}
 function S(){g.fillStyle=sk}
 function top(r){H();g.beginPath();g.arc(hx,hy,r,PI,0);g.fill()}
 function hl(ry,rx){S();e(hx+o*.3,hy,rx||4.6,ry)}
 function al(x){g.globalAlpha=x}
 function tri(x1,y1,x2,y2,x3,y3){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.lineTo(x3,y3);g.fill()}
 if(st==9)d=[5,9,14][ln];
 else if(st==8)d=[4,8,12][ln];
 else if(st==5||st==10||st==12||st==14||st==15||st==16)d=[0,5,9][ln];
 function behind(){
  H();
  if(st==7)c(hx,hy-1.2,7.4*v+1.6);
  else if(d>0)e(hx,hy+(d-6.7)/2,6.6+d*.12+(v-1)*1.4,(d+6.7)/2);
  if(st==19)c(hx,hy-8.6,2.4+v*.9);
  if(st==18){g.strokeStyle=hc;g.lineWidth=1.7;g.lineCap="round";for(i=-3;i<=3;i++){g.beginPath();g.moveTo(hx+i*1.9,hy-2);g.lineTo(hx+i*2.15,hy+6.5+ln*2.2);g.stroke()}}
 }
 /* cortes elaborados (20 en adelante) */
 function P(q,f){g.beginPath();q.forEach(function(p,k){if(!k)g.moveTo(hx+p[0],hy+p[1]);else if(p.length>2)g.quadraticCurveTo(hx+p[0],hy+p[1],hx+p[2],hy+p[3]);else g.lineTo(hx+p[0],hy+p[1])});if(f){g.fillStyle=f;g.fill()}else g.stroke()}
 var luz="rgba(255,255,255,.24)",som="rgba(0,0,0,.34)";
 function ln_(col,w,q){g.strokeStyle=col;g.lineWidth=w;g.lineCap="round";q.forEach(function(p){P(p)})}
 function fade(back){H();P([[-6.5,-1],[-7,-6,-3,-6],[-4.8,-3.4],[-5.4,1.2]],hc);P([[6.5,-1],[7,-6,3,-6],[4.8,-3.4],[5.4,1.2]],hc);if(back)P([[-6.6,0],[-7,-7,0,-7],[7,-7,6.6,0],[0,3,-6.6,0]],hc)}
 function casco(back){P(back?[[-6.7,2],[-8,-8,0,-8],[8,-8,6.7,2],[0,8,-6.7,2]]:[[-6.6,-.6],[-7.4,-8,0,-7.8],[7.4,-8,6.6,-.6],[5,-4.6,0,-4.4],[-5,-4.6,-6.6,-.6]],hc)}
 function rulos(y,n,r){for(var k=0;k<n;k++){var x=-5+10*k/(n-1),yy=y+x*x*.09;H();c(hx+x,hy+yy,r);ln_(luz,.45,[[[x-.7,yy],[x-.4,yy-1.2,x+.7,yy-.6]]])}}
 function nuevo(b){var k,x;
  if(st==20){if(b)casco(1);else{fade();P([[-5.6,-3.4],[-8,-10*v,-1,-11.4*v],[6,-12*v,6.4,-6],[5.8,-3],[1,-5.6,-5.6,-3.4]],hc)}
   ln_(luz,.55,[[[-4,-4.4],[-4.6,-9.4*v,2,-10*v]],[[-1,-4.8],[-1,-8.8*v,4.4,-8.6*v]],[[2,-4.8],[3,-7,5.4,-6.4]]])}
  else if(st==21){fade(b);P([[-4.8,-4],[-4,-8],[-2,-11*v],[0,-9],[2.6,-12*v],[3.2,-9],[6,-9.6*v],[5,-4.4],[0,-6,-4.8,-4]],hc);ln_(luz,.5,[[[-3,-5],[-2,-9.6*v]],[[0,-5.6],[2,-10.4*v]],[[2.8,-5.2],[4.8,-8.4*v]]])}
  else if(st==22){if(b)casco(1);else P([[0,-6.4],[-4,-10,-7,-4],[-8,0,-6.4,3],[-5.4,-2,-3,-3.2],[-.8,-4,0,-6.4],[.8,-4,3,-3.2],[5.4,-2,6.4,3],[8,0,7,-4],[4,-10,0,-6.4]],hc);
   ln_(luz,.5,[[[-.6,-7],[-5,-6,-6,0]],[[.6,-7],[5,-6,6,0]],[[-.4,-6.4],[-2,-4.4,-4.4,-3]],[[.4,-6.4],[2,-4.4,4.4,-3]]])}
  else if(st==23){fade(b);P([[-5.6,-2.8],[-6.6,-8,0,-8.2],[6.6,-8,5.6,-2.8],[4,-3.9],[3,-2.9],[1.6,-4],[0,-2.9],[-1.6,-4],[-3,-2.9],[-4,-3.9]],hc);ln_(som,.45,[[[-3,-7],[-3.6,-3.8]],[[0,-7.6],[0,-3.8]],[[3,-7],[3.6,-3.8]]])}
  else if(st==24){fade(b);P([[-5,-3.6],[-6,-10*v,1,-9.6*v],[9,-9,7.4,-2],[5,-6,-5,-3.6]],hc);ln_(luz,.5,[[[-4,-5],[0,-9.4*v,6.6,-5]],[[-3,-4.4],[1,-7.4,6.4,-3.6]]]);ln_(sk,.55,[[[-4.6,-3.8],[-3.6,-7.6]]])}
  else if(st==25){casco(b);if(b)P([[-6.5,0],[-9,8,-6,12],[-3,9],[-1,12.5],[1,9],[3,12.5],[6,11],[9,8,6.5,0]],hc);else{rulos(-6,5,1.6);P([[-6,-1],[-8.6,4,-6.6,9],[-5.6,4]],hc);P([[6,-1],[8.6,4,6.6,9],[5.6,4]],hc)}ln_(luz,.5,[[[-6,1],[-7.4,6,-6,9]],[[6,1],[7.4,6,6,9]]])}
  else if(st==26){for(k=-3;k<=3;k++){x=k*1.75;var q=b?[[x*.6,-7.4],[x*1.3,-2,x*.8,4.6]]:[[x,-3.7+k*k*.12],[x*1.05,-6,x*.6,-7.4+k*k*.05]];ln_(hc,1.25,[q]);ln_(luz,.3,[q])}}
  else if(st==27){casco(b);for(k=0;k<8;k++){x=(k<4?-7.6+k*1.1:4.3+(k-4)*1.1);if(b)x=-6+k*1.7;for(var j=0;j<7;j++){H();e(hx+x+(j%2?.3:-.3),hy-1+j*1.6+ln,.85,1.05,j%2?.5:-.5)}g.fillStyle=som;c(hx+x,hy+10+ln,.55)}ln_(luz,.35,[[[-4,-6],[-5,-3]],[[0,-7.6],[0,-5]],[[4,-6],[5,-3]]])}
  else if(st==28){fade(b);rulos(-5.6,7,1.55*v);rulos(-7.6,5,1.6*v);if(b)rulos(-2.6,7,1.5)}
  else if(st==29){casco(b);if(!b){P([[-6,-3],[-10,2,-8,9],[-5.4,8],[-7,3,-5.4,-1]],hc);P([[6,-3],[10,2,8,9],[5.4,8],[7,3,5.4,-1]],hc)}else P([[-7,-1],[-9,9,-4,11],[0,9.4],[4,11],[9,9,7,-1]],hc);ln_("#f5f5f5",1.1,[[[-6.5,-3],[0,-6.6,6.5,-3]]]);ln_(luz,.5,[[[-3,-6.6],[-7,-4,-7.4,6]],[[3,-6.6],[7,-4,7.4,6]]])}
  else if(st==30){if(!b){H();e(hx+6.8,hy+3.4,2,4.4,-.45)}casco(b);ln_(luz,.45,[[[-4.6,-4.4],[-1,-8,4,-6.6]],[[-1,-4.6],[2,-6.6,5.6,-4]]]);if(b){H();P([[-2,-2],[-4.6,7,0,13],[4.6,7,2,-2]],hc);ln_("#e11d48",1.3,[[[-2.1,-1.6],[2.1,-1.6]]]);ln_(luz,.45,[[[0,0],[-1.6,6,0,11]]])}}
  else if(st==31){fade(b);P([[-4.8,-4.2],[-5,-9*v,0,-8.8*v],[6,-9*v,5.6,-4],[0,-6.4,-4.8,-4.2]],hc);ln_(sk,.6,[[[-6.4,-2.2],[-4.8,-2.6],[-3.8,-4]],[[-6.5,-.4],[-4.6,-.9],[-3,-2.8]]]);ln_(luz,.45,[[[-3,-6],[0,-8,3.6,-6.4]]])}
  else if(st==32){fade(b);P([[-2.8,-4.4],[-3.4,-9],[-1.8,-8.4],[-1,-11.6*v],[.4,-9.4],[1.8,-11.4*v],[2.2,-8.4],[3.6,-9],[2.8,-4.4],[0,-5.6,-2.8,-4.4]],hc);if(b)P([[-2.2,-6],[2.2,-6],[.8,3],[-.8,3]],hc);ln_(luz,.45,[[[-1.4,-5.6],[-1,-9.6*v]],[[1.2,-5.6],[1.6,-9.4*v]]])}
  else if(st==34){fade(b);P([[-5.2,-3.6],[-6.6,-8.6*v,-3,-9.4*v],[1,-11.8*v,5.4,-9.2*v],[7.4,-7,5.8,-3.4],[3,-5.8,-1,-5],[-3,-4.6,-5.2,-3.6]],hc);ln_(sk,.6,[[[-4.3,-4.2],[-4.4,-6.4,-3.4,-8.4]]]);ln_(luz,.45,[[[-2.8,-5.4],[-2.4,-9*v,1.6,-9.8*v]],[[-.4,-5.6],[.6,-8.8*v,4.4,-8.6*v]],[[2.2,-5.6],[3.8,-7.4,5.6,-6]]])}
  else if(st==36){if(!b)P([[-3.6,-5.4],[-3.4,-1.8,0,-1.6],[3.4,-1.8,3.6,-5.4],[0,-8.6,-3.6,-5.4]],hc)}
  else if(st==37){casco(b);if(b)P([[-7,0],[-9.8,6,-7,10],[-3.5,8.6],[0,10.4],[3.5,8.6],[7,10],[9.8,6,7,0]],hc);else{for(k=-1;k<=1;k+=2)P([[5.6*k,-3],[9.6*k,1,8.6*k,9],[6.8*k,7.4],[5*k,9],[7*k,2,5.4*k,-2]],hc);ln_(sk,.5,[[[0,-7.6],[0,-4.8]]])}
   ln_(luz,.45,[[[-.8,-6.8],[-6.6,-5,-7,6]],[[.8,-6.8],[6.6,-5,7,6]]])}
  else if(st==38){casco(b);if(b)P([[-6.8,-1],[-9.4,6,-6.4,8.4],[-2,7],[2,8.6],[6.4,8.4],[9.4,6,6.8,-1]],hc);else{for(k=-1;k<=1;k+=2)P([[6*k,-3.4],[9.4*k,1,8.2*k,7],[5.6*k,5.6],[7*k,0,5.2*k,-3]],hc);P([[-6,-3.2],[-4,-9.6,2,-8.4],[7.6,-7,6.6,-1.2],[2,-6,-6,-3.2]],hc)}
   ln_(luz,.45,[[[-4,-5],[0,-8.6,5.8,-3.6]],[[-6,-3],[-8,1,-7,5]]])}
  else if(st==33){fade(b);H();c(hx,hy-7.4,5.4*v);for(k=0;k<26;k++){var a2=k*2.4,r2=Math.sqrt(k/26)*5*v;H();c(hx+Math.cos(a2)*(r2+.5),hy-7.4+Math.sin(a2)*r2,1.25);g.fillStyle=k%2?luz:som;c(hx+Math.cos(a2)*r2,hy-7.6+Math.sin(a2)*r2,.4)}}
 }
 behind();S();c(hx,hy,6.5);
 if(back){
  if(st<2){H();c(hx,hy-.6,6.6)}
  else if(st>=2&&st<=4){H();c(hx,hy-.4,6.8);S();e(hx,hy+5.4,3.6,1.2+(st-2)*.9)}
  else if(st==11){H();g.fillRect(hx-1.5,hy-8*v,3,12);}
  else if(st==13){H();e(hx,hy-2.8,4.9,4.6)}
  else if(st==17){H();c(hx,hy-.3,6.8+.2*v);S();e(hx,hy-2.2,5.2,4.4)}
  else if(st>=20)nuevo(1);
  else{behind();H();if(st!=7)c(hx,hy-.3,6.9)}
  return;
 }
 if(st>=20)nuevo(0);
 switch(st){
 case 0:H();P([[-6.4,-1.6],[-6,-7.4,0,-7],[6,-7.4,6.4,-1.6],[0,-8.6,-6.4,-1.6]],hc);break;
 case 1:top(6.7);hl(2.4);break;
 case 2:case 3:case 4:
  a=[[.45,2.2,5.9,2.9,-4.4],[.35,3,5,2.6,-4.8],[.22,3.8,4.2,2.3,-5.2]][st-2];
  fade();H();e(hx+o*.3,hy+a[4],a[2]*Math.sqrt(v),a[3]*(.75+.25*v));break;
 case 5:top(6.8);hl(2.6);H();s=1.6+v;
  for(i=-2;i<=2;i++){a=Math.abs(i)*.55;tri(hx+i*2.5-1.4,hy-6.3+a,hx+i*2.5+i*.3,hy-6.3-s+a,hx+i*2.5+1.4,hy-6.3+a)}break;
 case 6:top(6.5);H();for(a=PI;a<=2*PI+.01;a+=PI/8)c(hx+Math.cos(a)*5.9,hy+Math.sin(a)*5.6,1.5+.5*v);hl(2.7,4.3);break;
 case 7:top(7);hl(2.9);break;
 case 8:top(7);hl(2.5);H();c(hx-6.4,hy+1.2,1.9+.3*v);c(hx+6.4,hy+1.2,1.9+.3*v);for(i=-2;i<=2;i++)c(hx+i*2.6,hy-6.9,1.4);break;
 case 9:top(7);hl(2.5);H();e(hx-6.2,hy+2.2,1.8,4.8);e(hx+6.2,hy+2.2,1.8,4.8);break;
 case 10:top(7);hl(3.3,4.2);H();e(hx,hy-6.2,5.2,1.4+.6*(v-.82)*2);
  g.strokeStyle="rgba(255,255,255,.22)";g.lineWidth=.6;
  for(i=-2;i<=2;i++){g.beginPath();g.moveTo(hx+i*1.5,hy-3.4);g.quadraticCurveTo(hx+i*2.2,hy-6,hx+i*2.6,hy-7.2);g.stroke()}break;
 case 11:H();s=.8+.2*v;
  g.beginPath();[[-2.3,-3],[-2.5,-8.2*s],[-1.2,-6.8],[0,-9.8*s],[1.2,-6.8],[2.5,-8.2*s],[2.3,-3]].forEach(function(q,k){k?g.lineTo(hx+q[0],hy+q[1]):g.moveTo(hx+q[0],hy+q[1])});g.fill();break;
 case 12:top(7);S();g.fillRect(hx-6.3,hy-.9,12.6,2.4);H();for(i=-3;i<=3;i++)tri(hx+i*1.8-.95,hy-.9,hx+i*1.8,hy+.35,hx+i*1.8+.95,hy-.9);break;
 case 13:H();e(hx+o*.3,hy-4.9,4.9,2.2+.7*v);break;
 case 14:top(6.9);hl(2.7);H();e(hx+3,hy-5.4,3.3,2,.3);g.strokeStyle=sk;g.lineWidth=.8;g.beginPath();g.moveTo(hx-2+o*.3,hy-6.8);g.quadraticCurveTo(hx-2.6,hy-5,hx-3.2,hy-3.2);g.stroke();break;
 case 15:top(6.9);hl(2.9);H();e(hx+1.2+o*.5,hy-7.3,4.4+v,1.6+v*1.2,-.15);g.fillStyle="#fff";al(.16);e(hx+1,hy-8,2.6,.9,-.15);al(1);break;
 case 16:top(6.9);hl(2.6);H();e(hx,hy-6.1,5.4*(.9+.1*v),1.2*v);break;
 case 17:H();top(6.7+.3*v);S();e(hx,hy-1.2,5.3,5.55);break;
 case 18:top(6.9);hl(2.6);g.strokeStyle=hc;g.lineWidth=1.7;g.lineCap="round";
  for(s=-1;s<=1;s+=2){g.beginPath();g.moveTo(hx+s*5.6,hy-1);g.lineTo(hx+s*6.6,hy+7+ln*2.2);g.moveTo(hx+s*4.6,hy-3);g.lineTo(hx+s*6,hy+6.5+ln*2);g.stroke()}break;
 case 19:top(6.9);hl(2.6);break;
 }
 H();
 if(bd==1){al(.4);g.beginPath();g.arc(hx,hy+.4,6.4,.12,PI-.12);g.fill();al(1)}
 else if(bd==2||bd==5){al(.95);g.beginPath();g.arc(hx,hy+.2,6.5,.05,PI-.05);g.fill();al(1);if(bd==5)e(hx,hy+7.4,4.2,3);S();e(hx+o*.5,hy+3,2.1,1);H();e(hx+o*.5,hy+1.9,2.8,.6)}
 else if(bd==3){e(hx+o*.4,hy+5.3,2.5,1.8);e(hx+o*.5,hy+2.1,2.7,.7);g.strokeStyle=hc;g.lineWidth=.8;g.beginPath();g.moveTo(hx-2.3,hy+2.2);g.lineTo(hx-2.2,hy+4.8);g.moveTo(hx+2.3,hy+2.2);g.lineTo(hx+2.2,hy+4.8);g.stroke()}
 else if(bd==4){e(hx-1.6+o*.5,hy+2.2,2.2,.75,.18);e(hx+1.6+o*.5,hy+2.2,2.2,.75,-.18)}
 g.fillStyle="#222";g.beginPath();g.arc(hx-2.5+dx*2,hy+.2,1,0,7);g.fill();g.beginPath();g.arc(hx+2.5+dx*2,hy+.2,1,0,7);g.fill();
}
W.UQH={ST:ST,BDN:BDN,HC:HC,SKT:SKT,LEG:LEG,draw:draw};W.drawHead=draw;
}

/* ===================================================================
   EVENTOS · VS IA  (motor de partido embebido en un iframe)
   - arma los dos equipos (tu once real + rival IA con jugadores del juego)
   - cada jugador tiene su personaje (piel, pelo, barba, altura) → lookOf()
   - cuando alguien mete gol, muestra la carta de quien lo hizo
   =================================================================== */
(function(){
"use strict";
delete LOCK.eventos;delete LOCK.partidos;
const ENGINE="<!DOCTYPE html><html lang=\"es\"><head><meta charset=\"utf-8\"><title>Fútbol 11 vs 11</title><!--CFGINJECT-->\n<meta name=\"claude:search\" content=\"Juego de fútbol 11 contra 11 para celular con joystick virtual, pases, tiros, entradas, faltas, penales, fuera de juego, córners y saques. Partido de dos tiempos contra la IA con tres dificultades. Parecido a un arcade tipo FIFA simplificado.\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no\">\n<style>\n#pz{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));right:calc(10px + env(safe-area-inset-right,0px));width:42px;height:42px;border-radius:50%;border:1px solid #fff5;background:#000a;color:#fff;font-size:15px;font-weight:800;z-index:6}#hud span{border:1px solid #ffffff22;backdrop-filter:blur(3px)}#sc{display:flex;align-items:center;gap:6px}\n:root{--bg:#0b1f14;--fg:#fff;--ac:#ffd23f;--bt:#ffffff22}\n@media (prefers-color-scheme:dark){:root{--bg:#0b1f14;--fg:#fff}}\n:root[data-theme=\"dark\"]{--bg:#0b1f14}\n*{box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}\nhtml,body{margin:0;height:100%;background:var(--bg);color:var(--fg);font-family:system-ui,sans-serif;overflow:hidden;touch-action:none}\n:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}\n#c{position:absolute;left:0;top:0}\n#hud{position:absolute;top:env(safe-area-inset-top,0px);left:0;right:0;display:flex;justify-content:center;gap:10px;align-items:center;padding:6px;font-weight:800;font-size:18px;text-shadow:0 1px 3px #000}\n#hud span{background:#000a;padding:4px 10px;border-radius:12px}\n#bars{position:absolute;top:calc(44px + env(safe-area-inset-top,0px));left:8px;width:70px;font-size:10px}\n.bar{height:6px;background:#0007;border-radius:3px;margin:2px 0 6px;overflow:hidden}.bar i{display:block;height:100%;width:100%;background:#4bd37b}#chb i{background:#ff9f1c;width:0}\n#msg{position:absolute;left:0;right:0;top:36%;text-align:center;font-size:30px;font-weight:900;color:var(--ac);text-shadow:0 2px 6px #000;pointer-events:none}\n#ctl{position:absolute;left:0;right:0;bottom:0;height:calc(170px + env(safe-area-inset-bottom,0px));background:#06130c}\n#joy{position:absolute;left:18px;bottom:calc(22px + env(safe-area-inset-bottom,0px));width:130px;height:130px;border-radius:50%;background:var(--bt);border:2px solid #fff4}\n#kn{position:absolute;left:35px;top:35px;width:60px;height:60px;border-radius:50%;background:#fffa}\n.b{position:absolute;border-radius:50%;border:2px solid #fff6;background:var(--bt);color:#fff;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center;text-align:center;touch-action:none}\n.b.on{background:var(--ac);color:#000}\n#bp{right:100px;bottom:calc(30px + env(safe-area-inset-bottom,0px));width:74px;height:74px;background:#2f7bff55}\n#bs{right:16px;bottom:calc(60px + env(safe-area-inset-bottom,0px));width:84px;height:84px;background:#ff454555}\n#br{right:112px;bottom:calc(112px + env(safe-area-inset-bottom,0px));width:56px;height:56px}\n#bc{right:30px;bottom:calc(10px + env(safe-area-inset-bottom,0px));width:52px;height:52px;font-size:11px}\n#ov{position:absolute;inset:0;background:#000d;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;overflow:auto}\n#ov h1{margin:0 0 6px;font-size:34px}#ov p,#ov li{font-size:14px;line-height:1.4;text-align:left}\n#ov ul{padding-left:18px;max-width:340px;margin:6px 0}\n.btn{background:var(--ac);color:#000;border:0;border-radius:14px;padding:12px 22px;font-size:17px;font-weight:800;margin:5px}\n.btn.d{background:#ffffff30;color:#fff;font-size:14px;padding:8px 14px}.btn.d.s{background:#fff;color:#000}\n#ctl{top:0;height:auto;background:none;pointer-events:none}#joy,.b{pointer-events:auto}#joy{left:30px;bottom:20px}#bp{right:118px;bottom:22px}#bs{right:22px;bottom:80px}#br{right:30px;bottom:8px}#bc{right:200px;bottom:100px}#bars{left:10px}#rot{display:none;position:absolute;inset:0;z-index:9;background:#000e;align-items:center;justify-content:center;font-size:22px;font-weight:800;text-align:center;padding:30px}@media (orientation:portrait){#rot{display:flex}}#bd{right:204px;bottom:22px;width:60px;height:60px;background:#ffd23f55}#gl{position:absolute;width:160px;text-align:center;pointer-events:none;font-weight:900;font-size:15px;color:#ffd23f;text-shadow:0 2px 4px #000;display:none;z-index:5;white-space:nowrap}</style></head><body>\n<canvas id=\"c\"></canvas>\n<div id=\"hud\"><span id=\"sc\">AZUL 0 - 0 ROJO</span><span id=\"tm\">0'</span></div><button id=\"pz\">❚❚</button>\n<div id=\"bars\">ENERGÍA<div class=\"bar\" id=\"stb\"><i></i></div>POTENCIA<div class=\"bar\" id=\"chb\"><i></i></div></div>\n<div id=\"msg\"></div>\n<div id=\"ctl\"><div id=\"joy\"><div id=\"kn\"></div></div>\n<div class=\"b\" id=\"bp\">PASE /<br>ENTRADA</div><div class=\"b\" id=\"bd\">REGATE</div><div class=\"b\" id=\"bs\">TIRO<br>(mantén)</div><div class=\"b\" id=\"br\">CORRER</div><div class=\"b\" id=\"bc\">CAMBIAR</div></div>\n<div id=\"gl\"></div><div id=\"rot\">📱↻ Gira el celular a horizontal para jugar</div><div id=\"ov\"><h1>⚽ Fútbol 11 vs 11</h1>\n<div><button class=\"btn d\" data-d=\"0\">Fácil</button><button class=\"btn d s\" data-d=\"1\">Normal</button><button class=\"btn d\" data-d=\"2\">Difícil</button></div><div style=\"font-size:13px\">Festejo de gol:</div><div><button class=\"btn d s\" data-c=\"0\">Siuuu</button><button class=\"btn d\" data-c=\"1\">Rodilla</button><button class=\"btn d\" data-c=\"2\">Baile</button><button class=\"btn d\" data-c=\"3\">Avión</button></div>\n<ul><li><b>Tú eres AZUL</b> y atacas hacia la derecha. Controlas al jugador con balón o al más cercano.</li>\n<li>Joystick: moverte. <b>PASE</b> hacia donde apuntes; sin balón hace <b>entrada</b> deslizante.</li>\n<li><b>TIRO</b>: mantén para cargar potencia, suelta para disparar (apunta con el joystick; si cargas de más se va desviado).</li>\n<li><b>CORRER</b> gasta energía. <b>CAMBIAR</b> elige otro jugador.</li>\n<li><b>Desliza</b> los botones PASE, TIRO y REGATE: ↑ globo / picada / sombrerito, ↓ raso / cambio de banda, → potente / colocado / regate adelante, ← trivela / regate atrás. Cada jugador tiene su energía y estadísticas. En penales y tiros libres apuntas arrastrando el botón TIRO (mantén para dar potencia y suelta); para atajar desliza PASE. Mientras arrastras cada botón muestra qué acción harás.</li><li>Reglas: 2 tiempos de 45', goles, saque inicial, banda, córner, saque de puerta, faltas con tiro libre, penal en el área y fuera de juego.</li></ul>\n<button class=\"btn\" id=\"go\">JUGAR</button></div>\n<script>\nconst CF=window.CFG||null;\nconst FIVE=!!(window.CFG&&window.CFG.five),W=FIVE?800:1100,H=FIVE?(window.CFG.tall||1400):2300,GW=FIVE?240:290,R=13,T=(CF&&CF.T)||180,BASE=120,BX=FIVE?250:340,BD=FIVE?210:290,$=s=>document.getElementById(s),cv=$('c'),g=cv.getContext('2d'),hyp=Math.hypot,rnd=Math.random;\nlet sc,ox,oy,celeb=0,LN=[0,0];const spd=p=>BASE*p.sp*(.55+.45*Math.min(1,p.e*1.6));\nfunction fit(){const d=devicePixelRatio||1,w=innerWidth,h=innerHeight;cv.width=w*d;cv.height=h*d;cv.style.width=w+'px';cv.style.height=h+'px';sc=Math.min(w*d/(H+80),h*d/(W+80));ox=(cv.width-W*sc)/2;oy=(cv.height-H*sc)/2}\naddEventListener('resize',fit);fit();\nconst F=[[.5,.04,0],[.12,.2,1],[.37,.18,1],[.63,.18,1],[.88,.2,1],[.12,.45,2],[.37,.42,2],[.63,.42,2],[.88,.45,2],[.35,.66,3],[.65,.66,3]];\nlet P=[],B={},S={run:0},diff=1,ctrl,swi=0,CH=[[],[]],K={jx:0,jy:0,spr:0,sh:0,ch:0,fire:-1,pass:0,sw:0},lastT=0;\nconst d2=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2,cl=q=>{q.x=Math.max(R,Math.min(W-R,q.x));q.y=Math.max(R,Math.min(H-R,q.y))};\nfunction mk(){P=[];for(let t=0;t<2;t++)F.forEach((f,i)=>P.push({t,i,r:f[2],fx:f[0],fy:f[1],x:0,y:0,vx:0,vy:0,dx:0,dy:t?1:-1,cd:0,tk:0,sl:0,sc:0,dn:0,at:0,hold:0,sp:.82+rnd()*.2+(f[2]==3?.08:0),st:.7+rnd()*.6,sh:.6+rnd()*.4,ps:.6+rnd()*.4,df:.5+rnd()*.5+(f[2]==1?.15:0),e:1,dv:0,dr:0,rn:0,cm:0}))}\nfunction place(){P.forEach(p=>{const fy=p.r?Math.min(.46,p.fy*.7):p.fy;p.x=(p.t?1-p.fx:p.fx)*W;p.y=p.t?fy*H:H-fy*H;p.vx=p.vy=0;p.sl=0;p.dn=0;p.gx=p.gy=null})}\nfunction pushAway(t,x,y,r){P.forEach(q=>{if(q.t!=t&&q.r){const d=hyp(q.x-x,q.y-y)||1;if(d<r){q.x=x+(q.x-x)/d*r;q.y=y+(q.y-y)/d*r;cl(q)}}})}\nfunction kickoff(t){place();B={x:W/2,y:H/2,vx:0,vy:0,o:null,lt:t,off:[]};const c=P.filter(p=>p.t==t&&p.r==3).sort((a,b)=>Math.abs(a.fx-.5)-Math.abs(b.fx-.5)||b.i-a.i)[0]||P.find(p=>p.t==t&&p.i==9);c.x=W/2;c.y=H/2;B.o=c;pushAway(t,W/2,H/2,90);S.pause=1.3;S.msg='¡Saque inicial!';ctrl=t?(P.filter(p=>p.t==0&&p.r==3).sort((a,b)=>Math.abs(a.fx-.5)-Math.abs(b.fx-.5)||b.i-a.i)[0]):c}\nfunction restart(t,x,y,msg,gk){x=Math.max(R,Math.min(W-R,x));y=Math.max(R,Math.min(H-R,y));\nconst c=gk?P.find(p=>p.t==t&&!p.r):P.filter(p=>p.t==t&&p.r).sort((a,b)=>d2(a,{x,y})-d2(b,{x,y}))[0];\nP.forEach(q=>{q.vx=q.vy=0;q.rec=0;q.dv=0;q.gsh=0});c.x=x;c.y=y;c.dx=x<W/2?.7:-.7;c.dy=t?.7:-.7;B.o=c;B.lt=t;B.vx=B.vy=0;B.off=[];B.type=0;pushAway(t,x,y,95);S.msg=msg;S.pause=1.3;S.ov=null;c.at=.3;if(msg=='Córner'){const tp=y<H/2;P.forEach(q=>{if(q==c||!q.r)return;const kk=q.i%5-2,own=q.t==t;q.x=W/2+kk*120+(own?0:30);q.y=(tp?0:H)+(tp?1:-1)*(130+(q.i%3)*50-(own?0:30));q.vx=q.vy=0})}S.rs={c,x,y,t,gk:!!gk,pen:msg=='¡PENAL!'}}\nfunction goal(t){S.sc[t]++;S.msg='¡GOOOL de '+(t?'ROJO':'AZUL')+'!';S.pause=3.6;S.after=()=>{kickoff(1-t);if(window.CFG.drill)S.dw=9};const k=B.kp;B.o=null;B.vx=B.vy=0;S.gt=t;S.cs=k&&k.t==t&&k.r?k:P.filter(p=>p.t==t&&p.r==3)[0];S.ct=0;S.ctp=t?Math.floor(rnd()*4):celeb}\nfunction kick(p,a,pw,ty,vz,cu){B.o=null;B.lob=0;B.vz=vz||0;B.z=0;B.cu=cu||0;B.vx=Math.cos(a)*pw;B.vy=Math.sin(a)*pw;B.x=p.x+Math.cos(a)*(R+6);B.y=p.y+Math.sin(a)*(R+6);p.cd=.35;B.lt=p.t;B.kp=p;B.type=ty;B.off=[];if(ty=='s')S.st[p.t]++;if(ty=='p')markOff(p)}\nfunction markOff(p){const up=p.t==0,o=P.filter(q=>q.t!=p.t).map(q=>q.y).sort((a,b)=>up?a-b:b-a),ln=o[1];\nB.off=P.filter(q=>q.t==p.t&&q!=p&&(up?(q.y<ln&&q.y<p.y&&q.y<H/2):(q.y>ln&&q.y>p.y&&q.y>H/2)))}\nfunction take(p){if(B.type=='p'&&p.t==B.lt&&B.off.includes(p)){restart(1-p.t,p.x,p.y,'¡Fuera de juego!');return}\nif(B.o==null&&B.lt!=p.t)swi=0;B.o=p;B.lt=p.t;B.off=[];B.type=0;p.at=.25;if(S.ov&&p!=S.ov)S.ov=null}\nfunction lob(p,x,y,ty){const d=Math.max(30,hyp(x-p.x,y-p.y)-R-6),T=Math.max(.55,Math.min(1.4,d/600));\nkick(p,Math.atan2(y-p.y,x-p.x),d*.35/(1-Math.exp(-.35*T)),ty,450*T,0);B.lob=1}\nfunction passTo(p,m,ty,md){if(md=='u'){lob(p,m.x,m.y,ty||(p.r?'p':'g'));return}const tx=m.x+m.vx*.4,ty2=m.y+m.vy*.4,a=Math.atan2(ty2-p.y,tx-p.x),d=hyp(tx-p.x,ty2-p.y);let pw=Math.min(900,100+d*1.4),vz=0,cu=0,a2=a+(1-p.ps)*.25*(rnd()-.5);\nif(md=='u'){pw=Math.min(950,d*1.9);vz=380}else if(md=='r')pw=Math.min(1000,pw*1.35+120);else if(md=='l'){cu=(m.x>p.x?-1:1)*.9;a2-=cu*.4;pw*=1.1}\nkick(p,a2,pw,ty||(p.r?'p':'g'),vz,cu);if(m.t==0&&!ty){S.ov=m;S.ovT=1.6}}\nfunction mv(p,tx,ty,sp,dt){let dx=tx-p.x,dy=ty-p.y;const d=hyp(dx,dy);if(d<14)sp=0;else{dx/=d;dy/=d}const k=Math.min(1,dt*7);p.vx+=(dx*sp-p.vx)*k;p.vy+=(dy*sp-p.vy)*k}\nconst DF=[.88,1,1.1];\nfunction aiPass(p){let best=null,bs=-1e9;const opp=P.filter(q=>q.t!=p.t);\nfor(const m of P){if(m.t!=p.t||m==p||!m.r)continue;const d=hyp(m.x-p.x,m.y-p.y);if(d<90||d>800)continue;const pg=p.t?m.y-p.y:p.y-m.y,op=Math.min(...opp.map(q=>hyp(q.x-m.x,q.y-m.y)));const s=pg*.6+op*1.2-d*.2;if(s>bs){bs=s;best=m}}\nif(best)passTo(p,best);else kick(p,Math.atan2(p.t?1:-1,(W/2-p.x)/400),520,'g')}\nfunction aiOwn(p,dt,f){const gy=p.t?H:0,dg=Math.abs(gy-p.y),opp=P.filter(q=>q.t!=p.t&&q.r),pr=Math.min(...opp.map(q=>hyp(q.x-p.x,q.y-p.y)));\np.at-=dt;if(p.at<=0){p.at=.3+rnd()*.3;\nif(dg<520&&rnd()<.55){const tx=W/2+(rnd()-.5)*GW*.8;kick(p,Math.atan2(gy-p.y,tx-p.x)+(rnd()-.5)*.22*(1.4-p.sh),650+rnd()*350,'s');return}\nif(pr<55||rnd()<.12){aiPass(p);return}}\nlet tx=p.x+(W/2-p.x)*(dg<650?.8:.1),ax=tx-p.x,ay=gy-p.y;const n=hyp(ax,ay)||1;ax/=n;ay/=n;\nfor(const q of opp){const d=hyp(p.x-q.x,p.y-q.y);if(d<100&&d>0){ax+=(p.x-q.x)/d*(100-d)/60;ay+=(p.y-q.y)/d*(100-d)/60*.5}}\nmv(p,p.x+ax*100,p.y+ay*100,spd(p)*.93*f,dt)}\n\nfunction assign(){for(let t=0;t<2;t++){const u=new Set(),opp=P.filter(q=>q.t!=t&&q.r);P.filter(p=>p.t==t&&p.r&&p.r<3).sort((a,b)=>a.r-b.r).forEach(p=>{let b=null,bd=450;for(const q of opp){if(u.has(q))continue;const d=hyp(p.x-q.x,p.y-q.y)+(q.r==3&&p.r==1?-80:0);if(d<bd){bd=d;b=q}}p.mk=b;if(b)u.add(b)})}}\nfunction aiOff(p,dt,f){const t=p.t,dir=t?1:-1,att=B.o&&B.o.t==t,oy=t?0:H,s0=spd(p)*f;let tx,ty,sp=s0*.85,pr=0;\nif(CH[t].includes(p)){const o=B.o;if(!o){tx=B.x+B.vx*.3;ty=B.y+B.vy*.3;sp=s0*1.05}else{if(p.cm<=0){p.cm=.5+rnd()*.5;p.cmt=rnd()<.3+.4*p.df}const d=hyp(o.x-p.x,o.y-p.y);\nif(p.cmt||d>180){tx=o.x;ty=o.y;sp=s0*1.05}else{const gx=W/2-o.x,gy=oy-o.y,n=hyp(gx,gy)||1;tx=o.x+gx/n*45;ty=o.y+gy/n*45;sp=s0*.8}}pr=1}\nelse if(!att&&p.mk){const q=p.mk,gx=W/2-q.x,gy=oy-q.y,n=hyp(gx,gy)||1;tx=q.x+gx/n*40;ty=q.y+gy/n*40;sp=s0*.95;pr=1}\nelse if(att&&p.r==3||att&&p.r==2&&p.i%2){p.rn-=dt;if(p.rn<=-1&&rnd()<dt*.2)p.rn=2.5;\nif(p.rn>0){tx=W/2+(p.i%2?-120:120);ty=t?H-200:200}else{tx=W/2+(p.fx-.5)*W*.8+Math.sin(performance.now()/1800+p.i)*70;ty=B.y+dir*(200+(p.i%3)*90)}\nty=t?Math.min(ty,LN[t]-10):Math.max(ty,LN[t]+10)}\nelse if(att){tx=(t?W-p.fx*W:p.fx*W)+(B.x-W/2)*.2;ty=B.y-dir*(p.r==1?380:p.r==2?170:100);ty=Math.max(60,Math.min(H-60,ty))}\nelse{const hx=t?W-p.fx*W:p.fx*W,fy=p.fy*.9;tx=hx+(B.x-hx)*.25;ty=t?fy*H:H-fy*H;ty+=(B.y-ty)*.3}\nif(!pr){p.gx=p.gx==null?tx:p.gx+(tx-p.gx)*Math.min(1,dt*2.5);p.gy=p.gy==null?ty:p.gy+(ty-p.gy)*Math.min(1,dt*2.5);tx=p.gx;ty=p.gy;sp*=Math.min(1,hyp(tx-p.x,ty-p.y)/60+.3)}\nmv(p,tx,ty,sp,dt)}\n/* ===== ARQUERO v17 · límites físicos, lectura del tiro, alcance y recuperación ===== */\nfunction gkc(v,a,b){return Math.max(a,Math.min(b,v))}\nfunction gkSt(p){\n if(p._gs&&p._gg===p.grl)return p._gs;\n const q=gkc((p.grl-55)/45,0,1.1);p._gg=p.grl;\n return p._gs={q,\n  rt:.33-.14*q,          /* tiempo de reacción (s) */\n  vp:105+55*q,           /* velocidad de desplazamiento / posicionamiento (px/s) */\n  vd:200+130*q,          /* velocidad máxima de lanzada (px/s) */\n  dmax:58+68*q,          /* distancia lateral máxima por intervención (px) */\n  rs:R+14+4*q,           /* alcance parado (radio de captura) */\n  rd:R+22+22*q,          /* alcance estirado (brazo extendido) */\n  zs:30+8*q, zd:42+13*q, /* altura máxima alcanzable parado / lanzado */\n  err:62-46*q,           /* error de lectura de la trayectoria (px) */\n  rec:.9-.35*q}         /* recuperación base tras una lanzada (s) */\n}\nfunction gkReach(p){const s=gkSt(p);if(!(p.dv>0))return[s.rs,s.zs];const k=p.dvk||0;return k==2?[s.rd,s.zd]:k==1?[(s.rs+s.rd)/2,(s.zs+s.zd)/2]:[s.rs*1.12,s.zs+2]}\nfunction gkq(t){const g=P.find(p=>p.t==t&&!p.r);return g?gkSt(g).q:.5}\nfunction aiGK(p,dt){const oy=p.t?0:H,s=p.t?1:-1,f=p.t?[.8,1,1.15][diff]:1,o=B.o,gs=gkSt(p),cx=W/2;\nif(o==p){p.hold+=dt;mv(p,p.x,p.y,0,dt);if(p.hold>1){p.hold=0;const val=m=>Math.min(250,...P.filter(q=>q.t!=p.t).map(q=>Math.hypot(q.x-m.x,q.y-m.y)))-Math.abs(Math.hypot(m.x-p.x,m.y-p.y)-350)*.4-(Math.abs(m.x-W/2)>W*.38?150:0);const ms=P.filter(m=>m.t==p.t&&m.r).sort((a,b)=>val(b)-val(a));passTo(p,ms[0],'g')}return}\np.hold=0;const sp=hyp(B.vx,B.vy);\n/* lanzada en curso: no se puede corregir, velocidad limitada */\nif(p.dv>0){mv(p,p.dvx,oy+s*20,gs.vd*f*1.1,dt);return}\n/* recuperación: tirado / levantándose, casi inmóvil */\nif(p.rec>0){mv(p,p.x,oy+s*24,gs.vp*.15,dt);return}\n/* ---- lectura del tiro ---- */\nconst sh=!o&&B.type=='s'&&B.lt!=p.t&&sp>70&&Math.abs(B.vy)>24&&(oy-B.y)*B.vy>0;\nif(!sh)p.gsh=0;\nif(sh&&p.gsh!=2){\n if(!p.gsh){p.gsh=1;p.grt=gs.rt*(.85+rnd()*.3)/f;p.gerr=(rnd()-.5)*2*(p.t?[1.25,1,.8][diff]:1)}\n p.grt-=dt;\n const dist=Math.abs(oy-B.y),dr=(B.z>8||B.vz>0)?.35:1.3,ratio=dist*dr/Math.abs(B.vy);\n if(ratio<.97){\n  const tt=-Math.log(1-ratio)/dr,px=B.x+B.vx*(oy-B.y)/B.vy;\n  if(p.grt<=0&&tt<(sp<300?2.2:1.1)&&Math.abs(px-cx)<GW/2+25){\n   const tx=gkc(px+p.gerr*gs.err*(.2+.8*gkc(Math.abs(px-p.x)/110,0,1)),cx-GW/2-8,cx+GW/2+8),disp=tx-p.x; /* el error de lectura crece con la dificultad del tiro */\n   const reach=Math.min(gs.dmax,gs.vd*f*Math.max(0,tt-.12));        /* hasta dónde llega en el tiempo que queda */\n   const mvx=Math.sign(disp)*Math.min(Math.abs(disp),reach);\n   const need=Math.max(0,Math.abs(disp)-gs.rs),zp=B.z+B.vz*tt-450*tt*tt;\n   let k=need<6?0:need<gs.dmax*.5?1:2;if(zp>gs.zs*.9&&k<1)k=1;if(zp>gs.zs*1.15)k=2;\n   p.dvk=k;p.dvT=[.38,.58,.82][k];p.dv=p.dvT;p.dvx=p.x+mvx;p.dvd=Math.sign(mvx);\n   p.recA=gs.rec*[.3,.75,1.25][k];p.rec=p.dvT+p.recA;p.gsh=2;return}\n  /* aún reaccionando: pequeño ajuste hacia el lado del tiro */\n  mv(p,cx+gkc((B.x-cx)*.3,-GW*.3,GW*.3),oy+s*26,gs.vp*.6*f,dt);return}\n}\n/* ---- posicionamiento: cerca del centro, sobre la línea pelota-arco ---- */\nconst op=o&&o.t!=p.t?o:null,ref=op||B;\nif(op){const gx=op.x-cx,gy=op.y-oy,d=hyp(gx,gy);\n if(d<300&&Math.abs(gx)<BX*.8){const n=gkc(d-60,0,60+60*gs.q);mv(p,cx+gkc(gx*n/d,-GW*.42,GW*.42),oy+gy*n/d,gs.vp*1.2*f,dt);return}}\nif(!o&&sp<200&&Math.abs(B.y-oy)<220&&Math.abs(B.x-cx)<BX){\n const dg=hyp(p.x-B.x,p.y-B.y);let near=1e9;for(const q of P)if(q.t!=p.t){const dd=hyp(q.x-B.x,q.y-B.y);if(dd<near)near=dd}\n if(near>dg*.75){mv(p,B.x,B.y,gs.vp*1.3*f,dt);return}}\nconst prox=gkc(1-hyp(ref.x-cx,ref.y-oy)/950,0,1),lat=gkc((ref.x-cx)*(.16+.2*prox),-GW*.34,GW*.34);\nmv(p,cx+lat,oy+s*(22+prox*22),gs.vp*f,dt)}\nfunction startSP(ty,t,k){S.sp={ty,t,k,ph:0,rx:0,ry:.5,tm:0,gx:0,dive:0,dv:0};K.fire=-1;K.ch=0;K.pass=0;K.bx=K.by=0;B.o=null;B.vx=B.vy=0}\nfunction spUpd(dt){const q=S.sp;q.tm+=dt;\nif(q.ph==0){if(q.t==0){if(K.sh){q.rx=Math.max(-1,Math.min(1,(K.bx||0)/80));q.ry=Math.max(0,Math.min(1,.5-(K.by||0)/90));K.ch=Math.min(1.15,K.ch+dt*1.1)}\nif(K.fire>=0){q.pw=Math.min(1,K.fire);K.fire=-1;q.gd='';q.ph=1;q.tm=0;q.gx=rnd()*1.6-.8}}\nelse if(K.pass||q.tm>3){if(K.pass){q.dive=K.gd=='r'?1:K.gd=='l'?-1:0;q.dv=K.gd=='u'?1:0}K.pass=0;q.rx=rnd()*1.7-.85;q.ry=rnd();q.pw=.6+rnd()*.35;q.ph=1;q.tm=0;q.gx=q.dive*.75}}\nelse if(q.ph==1&&q.tm>1.4){let x=q.rx,y=q.ry,res;\nif(q.t==0){const e=(q.pw>.95?.5:.06)+.08;x+=(rnd()-.5)*e*2;y+=(rnd()-.5)*e;\nconst out=Math.abs(x)>1||y>1||y<0,sv=!out&&Math.abs(q.gx-x)<.3+.2*gkq(1)&&Math.abs(rnd()-y)<.7&&rnd()<gkc(.55+.3*gkq(1)-(q.pw>.8?.1:0),.3,.88);\nres=out?'out':sv?'save':'goal'}\nelse{res=Math.abs(q.dive*.65-x)<.3+.15*gkq(0)&&(q.dv?y>.45:y<.7)&&rnd()<.6+.28*gkq(0)?'save':'goal'}\nq.res=res;q.ph=2;q.tm=0;q.fx=x;q.fy=y}\nelse if(q.ph==2&&q.tm>2.1){S.sp=null;if(q.res=='goal'){B.kp=q.k||null;goal(q.t)}else restart(1-q.t,W/2,q.t?H-90:90,q.res=='save'?'¡Atajada!':'Tiro perdido',1)}}\nfunction sf(x,d,t,r,i,o){o=o||{};const h=cv.height,gw=window.u11SpCamera(S.sp,h).gw,k=(2.5+1.4*d)*h/400*(o.s||1);g.save();g.translate(cv.width/2+x*gw/2,h*.6+d*h*.4);g.scale(k,k);g.translate(0,-30);g.rotate(o.rot||0);g.translate(0,30);\nman({x:0,y:-R*.8,vx:0,vy:o.run?-110:0,dx:0,dy:o.face==null?1:o.face,t,r,i,cd:o.cd||0,ph:o.ph||0,dr:0,sl:0,dn:0,dv:0,c:false,cs:false,arm:o.arm,jmp:o.jmp||0,look:o.look,num:o.num});g.restore()}\nfunction spDraw(){const q=S.sp,w=cv.width,h=cv.height,fk=q.ty=='fk',view=window.u11SpCamera(q,h),gw=view.gw,gh=view.gh,cx=w/2,gt=view.gt,gy=gt+gh,bd=fk?.78:.62,tm=q.tm;g.setTransform(1,0,0,1,0,0);\nconst gr=g.createLinearGradient(0,0,0,gy);gr.addColorStop(0,'#0c1c33');gr.addColorStop(1,'#2a4c78');g.fillStyle=gr;g.fillRect(0,0,w,gy);\nfor(let i=0;i<260;i++){g.fillStyle=['#e63946','#1d6bff','#ffffff','#ffd23f','#2bb673'][i%5]+'aa';g.fillRect((i*97%100)/100*w,gt-h*.06+(i*53%100)/100*h*.24,h*.012,h*.012)}\nfor(let i=0;i<10;i++){g.fillStyle=i%2?'#2e8b3d':'#339848';g.fillRect(0,gy+i*h*.04,w,h*.04+1)}\ng.strokeStyle='#ffffffcc';g.lineWidth=h*.006;g.beginPath();g.moveTo(0,gy);g.lineTo(w,gy);g.moveTo(cx-gw*.65,gy);g.lineTo(cx-gw*.65,gy+h*.21);g.lineTo(cx+gw*.65,gy+h*.21);g.lineTo(cx+gw*.65,gy);g.stroke();\nif(!fk){g.fillStyle='#fff';g.beginPath();g.arc(cx,gy+bd*h*.4,h*.006,0,7);g.fill()}\ng.fillStyle='#00000055';g.fillRect(cx-gw/2,gt,gw,gh);g.strokeStyle='#ffffff30';g.lineWidth=1;\nfor(let i=0;i<=gw;i+=gw/30){g.beginPath();g.moveTo(cx-gw/2+i,gt);g.lineTo(cx-gw/2+i,gy);g.stroke()}for(let i=0;i<=gh;i+=gh/18){g.beginPath();g.moveTo(cx-gw/2,gt+i);g.lineTo(cx+gw/2,gt+i);g.stroke()}\ng.strokeStyle='#fff';g.lineWidth=h*.014;g.strokeRect(cx-gw/2,gt,gw,gh);\nconst L=[],e=Math.max(0,Math.min(1,(tm-.5)/.9)),go=q.ph>=1,rn=q.ph==1&&e>0&&e<1,add=(x,d,t,r,i,o)=>L.push({d,f:()=>sf(x,d,t,r,i,o)});\nconst k=q.ph==1?Math.max(0,Math.min(1,(tm-.6)/.4)):q.ph==2?1:0,sg=q.gx>0?1:-1;\nadd(q.gx*.8*k,.02,1-q.t,0,2,{look:gkLook(1-q.t),rot:sg*1.25*k*(Math.abs(q.gx)>.15?1:0),jmp:Math.sin(Math.PI*k)*(q.dv?22:10),arm:go?2:1});\nconst gl=q.ph==2&&q.res=='goal',kd=q.ph==1&&tm<.5?bd+.12-.09*tm/.5:q.ph==0?bd+.12:bd+.03;\nadd(fk?-.1:0,kd,q.t,3,9,{look:q.k&&q.k.look,num:q.k&&q.k.num,face:-1,run:q.ph==1&&tm<.5,ph:tm*2,cd:q.ph==1&&tm>.5&&tm<.62?.3:0,arm:gl?2:undefined,jmp:gl?Math.abs(Math.sin(tm*8))*14:0});\nconst p=q.ph==0?0:q.ph==1?Math.max(0,Math.min(1,(tm-.58)/.8)):1,tx=cx+(q.ph==2?q.fx:q.rx)*gw/2,ty=gt+(1-(q.ph==2?q.fy:q.ry))*gh,sx=cx-(fk?.05:0)*gw/2,sy=gy+bd*h*.4-h*.008;\nconst bx=sx+(tx-sx)*p+(fk?(q.rx>0?-1:1)*gw*.07*Math.sin(p*Math.PI):0),by=sy+(ty-sy)*p-Math.sin(p*Math.PI)*h*(fk?.12:.03);\nL.push({d:bd*(1-p),f:()=>{g.fillStyle='#0005';g.beginPath();g.ellipse(sx+(tx-sx)*p,gy+bd*(1-p)*h*.4,h*.02,h*.007,0,0,7);g.fill();g.save();g.translate(bx,by);g.rotate(p*12);g.fillStyle='#fff';g.beginPath();g.arc(0,0,h*.022*(1-.5*p),0,7);g.fill();g.strokeStyle='#222';g.lineWidth=2;g.stroke();g.fillStyle='#222';g.beginPath();g.arc(h*.008,0,h*.006,0,7);g.fill();g.restore()}});\nL.sort((a,b)=>a.d-b.d);L.forEach(o=>o.f());\nif(q.ph==0&&q.t==0){g.strokeStyle='#ffd23f';g.lineWidth=3;g.setLineDash([8,6]);g.beginPath();g.arc(tx,ty,h*.045,0,7);g.stroke();g.setLineDash([]);g.beginPath();g.moveTo(tx-h*.07,ty);g.lineTo(tx+h*.07,ty);g.moveTo(tx,ty-h*.07);g.lineTo(tx,ty+h*.07);g.stroke();\ng.fillStyle='#0008';g.fillRect(cx-gw/4,h*.94,gw/2,h*.025);g.fillStyle='#ff9f1c';g.fillRect(cx-gw/4,h*.94,gw/2*Math.min(1,K.ch/1.15),h*.025)}\ng.textAlign='center';g.fillStyle='#fff';g.shadowColor='#000';g.shadowBlur=6;g.font='bold '+h*.05+'px system-ui';g.fillText(fk?'⚽ TIRO LIBRE':'⚽ PENAL',cx,h*.07);g.font=h*.032+'px system-ui';\nif(q.ph==0)g.fillText(q.t==0?'Mantén TIRO y arrastra para apuntar · suelta para patear':'Tocá una zona del arco para elegir dónde tirarte',cx,h*.97);\nif(q.ph==2){g.font='bold '+h*.11*Math.min(1,tm*4)+'px system-ui';g.fillStyle=q.res=='goal'?'#ffd23f':'#fff';g.fillText({goal:'¡GOOOL!',save:'¡ATAJADO!',out:'¡AFUERA!',wall:'¡BARRERA!'}[q.res],cx,h*.32)}g.shadowBlur=0}\nfunction passPick(p,ax,ay,c){let best=null,bs=-9;for(const q of P){if(q.t!=p.t||q==p||!q.r)continue;const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);if(d<50||d>900)continue;const a=(dx*ax+dy*ay)/d,s=a*2+(c*2-1)*d/600;if(a>.35&&s>bs){bs=s;best=q}}return best}\nfunction user(p,dt){let sp=spd(p)*(B.o==p?.93:1);const m=hyp(K.jx,K.jy);\nif(K.spr&&p.e>.05&&m>.2){sp*=1.4;p.e=Math.max(0,p.e-dt*.1/p.st)}\nif(p.sl<=0){if(m>.15)mv(p,p.x+K.jx*100,p.y+K.jy*100,sp*Math.min(1,m*1.2),dt);else mv(p,p.x,p.y,0,dt)}\nif(K.pass){K.pass=0;const pc=K.pc||0;K.pc=0;if(B.o==p){let ax=m>.2?K.jx/m:p.dx,ay=m>.2?K.jy/m:p.dy,best=null,bs=-9;\nfor(const q of P){if(q.t||q==p||!q.r)continue;const dx=q.x-p.x,dy=q.y-p.y,d=hyp(dx,dy);if(d<50||d>900)continue;const c=(dx*ax+dy*ay)/d,s=c*2-d/600;if(c>.35&&s>bs){bs=s;best=q}}\nbest=passPick(p,ax,ay,pc);if(best)passTo(p,best,0,K.gd);else kick(p,Math.atan2(ay,ax),520,'g');if(!B.lob){B.vx*=1+pc*.7;B.vy*=1+pc*.7}}\nelse if(p.sc<=0&&p.dn<=0&&p.sl<=0&&p.cd<=.2){p.sl=.5;p.sc=4.5;let ax=p.dx,ay=p.dy;if(m>.2){ax=K.jx/m;ay=K.jy/m}p.vx=ax*240;p.vy=ay*240}}\nif(K.dbl){K.dbl=0;const gd=K.gd;if(B.o==p&&p.dr<=0&&p.dn<=0){p.dr=.5;p.dt=gd;p.e=Math.max(0,p.e-(.03+(1-(p.drb||.6))*.02));\nif(gd=='r'||gd=='l'){p.vy=(gd=='r'?-1:1)*200*p.sp;p.vx*=.3}\nelse if(gd=='u'){kick(p,Math.atan2(p.dy,p.dx),330,'d',300,0);p.vx=p.dx*150;p.vy=p.dy*150}\nelse if(gd=='d'){let b=null,bd=0;for(const q of P){if(q.t||q==p||!q.r)continue;const d=Math.abs(q.x-p.x);if(d>bd&&d>250){bd=d;b=q}}if(b)passTo(p,b,0,'u')}\nelse{p.fs=-(p.fs||1);p.vx=-p.dy*p.fs*190;p.vy=p.dx*p.fs*190}}}\nif(K.fire>=0){const c=K.fire;K.fire=-1;if(B.o==p){const g2=K.gd,tx=W/2+(TOUCH?K.am||0:K.jx)*GW*(TOUCH?.46:.42),err=(.04+(c>.92?.28:0)+p.y*.00008)*(1.5-p.sh)*(g2=='r'?.5:1)*(TOUCH?.3:1);let pw=520+c*520,vz=0,cu=0,a=Math.atan2(-p.y,tx-p.x);\nif(g2=='u'){vz=300;pw*=.8}else if(g2=='d')pw*=1.1;else if(g2=='l'){cu=(p.x<W/2?1:-1)*.5;a-=cu*.55}\nkick(p,a+(rnd()-.5)*err*2,pw,'s',vz,cu)}}}\nfunction upd(dt){if(window.CFG.riv){let v=document.getElementById('cut'),r=document.getElementById('rvm');if(!v){v=document.createElement('div');v.id='cut';v.style.cssText='position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;background:#020716;color:#ffd21f;font:italic 900 clamp(30px,7vw,68px) Barlow Condensed,Impact,sans-serif;opacity:0;pointer-events:none;transition:opacity .2s';document.body.appendChild(v);r=document.createElement('div');r.id='rvm';r.style.cssText='position:fixed;top:70px;left:0;right:0;z-index:60;text-align:center;color:#fff;font:900 22px sans-serif;text-shadow:0 2px 6px #000;pointer-events:none';document.body.appendChild(r)}if(S.age===undefined){S.age=0;S.got=S.sc[0];S.dur=8;S.rv=8;S.cut=0;S.pause=0;S.after=null;S.fresh=1}S.dw=0;S.t+=dt;if(S.t>=T){v.style.opacity=0;S.run=0;end();return}S.rv-=dt;if(S.rv<0){S.rv=S.dur+1+Math.random()*3;const g=Math.random()<window.CFG.riv;if(g)S.sc[1]++;r.textContent=g?'GOL DEL RIVAL':Math.random()<.5?'TU ARQUERO ATAJA':'EL RIVAL ERRÓ';setTimeout(()=>r.textContent='',2000)}if(S.cut>0){S.cut-=dt;if(S.cut<=0){v.style.opacity=0;S.age=0;S.sp=null;S.after=null;S.cs=null;S.pause=0;S.fresh=1}return}if(S.age===0||S.fresh){S.fresh=0;const q=Math.max(.1,Math.min(.9,.5+(window.CFG.dif||0)/24)),u=Math.random();const k=u<q*.5?[1,0]:u<q?[2,1]:u<q+(1-q)*.6?[1,1]:[3,2];const x=W*(.32+Math.random()*.36),y=H*(.37-q*.13+Math.random()*.04);const at=P.filter(p=>p.t===0&&p.r!==0).sort((a,b)=>b.r-a.r).slice(0,k[0]),df=P.filter(p=>p.t===1&&p.r!==0).sort((a,b)=>a.r-b.r).slice(0,k[1]);S.on=new Set(at.concat(df,P.filter(p=>p.r===0)));at.forEach((p,i)=>{p.x=x+(i?(i===1?-1:1)*W*.24:0);p.y=y-(i?H*.02:0)});df.forEach((p,i)=>{p.x=x+(i?(i===1?-1:1)*W*.17:0);p.y=y-H*(.045+(1-q)*.0+q*.07)});P.forEach(p=>{p.vx=p.vy=0;p.e=1;if(p.r===0){p.x=W/2;p.y=p.t?H*.03:H*.97}});S.sta=1;const c=at[0];B.o=c;ctrl=c;B.lt=0;B.vx=B.vy=B.z=B.vz=0;B.x=c.x;B.y=c.y-12;B.off=[];S.msg='';const el=document.getElementById('rvm');el.textContent=k[0]+' VS '+(k[1]?k[1]:'ARQUERO');setTimeout(()=>el.textContent='',1500)}P.forEach((p,i)=>{if(S.on&&!S.on.has(p)){p.x=-4000-i*200;p.y=p.t?0:H;p.vx=p.vy=0}});S.age+=dt;if(S.age<.3){S.sp=null;S.after=null;S.pause=0}else{let m='';if(S.sc[0]>S.got){S.got=S.sc[0];m='¡GOOOOL!'}else if(S.sp||S.after||S.pause>0||S.age>11||(B.o&&B.o.t===1))m='HAS ERRADO TU CHANCE DE GOL';if(m){S.dur=(S.dur+Math.min(S.age,11))/2;S.cut=1.2;v.textContent=m;v.style.opacity=1;return}}}if(S.sp){spUpd(dt);return}if(window.CFG.drill&&!(S.pause>0)){const m=window.CFG.drill;S.dw=(S.dw===undefined?9:S.dw+dt);const lost=B.o&&B.o.t===1;if(S.dw>(m=='atk'?12:1.5)||(m=='atk'&&lost&&S.dw>1)){const a=P.filter(p=>p.t==(m=='gk'?1:0)&&p.r==3),c=a[Math.floor(rnd()*a.length)];if(c){if(m=='atk'&&S.dw<99&&S.t>1&&rnd()<[.12,.2,.3][window.CFG.diff||0])S.sc[1]++;S.dw=0;if(m!='atk'){if(S.dn>=5){S.run=0;end();return}S.dn=(S.dn||0)+1}if(m=='pen'||m=='gk'){startSP('pen',c.t,c);return}c.x=W*(.25+rnd()*.5);c.y=H*(.18+rnd()*.12);B.x=c.x;B.y=c.y;B.vx=B.vy=0;B.o=c;B.lt=0;if(m=='fk'){startSP('fk',0,c);return}}}}\nif(S.pause>0){S.pause-=dt;\nif(S.cs){S.ct+=dt;const c=S.cs,di=S.gt?-1:1,ct=S.ct,ty=S.ctp;\nP.forEach(q=>{if(q.t!=S.gt||q.dn>0){q.vx=q.vy=0}else if(q==c){if(ty==1){q.vx=0;q.vy=ct<1.4?di*230*(1-ct/1.4):0}else if(ty==3)mv(q,W/2+(ct%3<1.5?-220:220),c.y+di*80,190,dt);else mv(q,W/2,c.y+(ty==0&&ct<.8?di*260:0),ty==0&&ct<.8?210:0,dt)}else mv(q,c.x+(q.i%3-1)*45,c.y+di*70+(q.i%4-1.5)*40,160,dt);\nq.x+=q.vx*dt;q.y+=q.vy*dt;cl(q);fc(q,dt)});\nif(ty==0&&ct>1.3)S.msg='¡SIUUUUU!'}\nif(S.pause<=0&&S.after){const a=S.after;S.after=null;S.gt=-1;S.cs=null;a()}return}\nif(!window.CFG.riv)S.t+=dt;if(S.t>=T/2&&!S.h2&&!window.CFG.riv){S.h2=1;S.msg='¡Descanso! Segundo tiempo';S.pause=2.5;S.after=()=>kickoff(1);return}\nif(S.t>=T){S.run=0;end();return}\nif(B.o)S.pos[B.o.t]+=dt;\nif(K.sh)K.ch=Math.min(1.15,K.ch+dt*1.1);\nif(K.sw){K.sw=0;window.u11Switch('cycle');S.ovT=0}if(K.near){K.near=0;window.u11Switch('near');S.ovT=0}\nif(S.ovT>0)S.ovT-=dt;else S.ov=null;\nconst mine=P.filter(p=>p.t==0&&p.r).sort((a,b)=>d2(a,B)-d2(b,B));\nctrl=window.u11Select(B.o&&B.o.t==0&&B.o.r!==undefined?B.o:null,mine,dt);\nLN=[0,1].map(t=>P.filter(q=>q.t!=t).map(q=>q.y).sort((a,b)=>t?b-a:a-b)[1]);S.mkT=(S.mkT||0)-dt;if(S.mkT<=0){S.mkT=.8;assign()}\nfor(let t=0;t<2;t++){const c=P.filter(p=>p.t==t&&p.r&&p!=ctrl).sort((a,b)=>d2(a,B)-d2(b,B));CH[t]=c.slice(0,B.o?(B.o.t==t?0:1):1)}\nfor(const p of P){if(!(p.sl>0))p.slHit=0;p.cd=Math.max(0,p.cd-dt);p.tk=Math.max(0,p.tk-dt);p.sc=Math.max(0,p.sc-dt);p.dv=Math.max(0,p.dv-dt);p.rec=Math.max(0,(p.rec||0)-dt);p.dr=Math.max(0,p.dr-dt);p.cm-=dt;{const v=hyp(p.vx,p.vy);p.e=Math.max(0,Math.min(1,p.e+(v>BASE*.9?-dt*.05/p.st:v<20?dt*.07:dt*.015)))}if(p.sl>0){p.sl-=dt;const k=Math.exp(-3.2*dt);p.vx*=k;p.vy*=k;if(p.sl<=0){p.dn=1.1;p.vx=p.vy=0}}else if(p.dn>0){p.dn-=dt;p.vx=p.vy=0}\nconst f=p.t?DF[diff]:1;\nif(p.sl>0||p.dn>0){}else if(p==ctrl)user(p,dt);else if(!p.r)aiGK(p,dt);else if(B.o==p)aiOwn(p,dt,f);else aiOff(p,dt,f);\np.x+=p.vx*dt;p.y+=p.vy*dt;cl(p);fc(p,dt)}K.pass=0;K.fire=-1;\nif(S.rs){const r=S.rs;if(B.o==r.c&&hyp(r.c.x-r.x,r.c.y-r.y)<45){const top=r.y<H/2;P.forEach(q=>{if(!q.r||q==r.c)return;\nif(q.t!=r.t){const d=hyp(q.x-r.x,q.y-r.y)||1;if(d<95){q.x=r.x+(q.x-r.x)/d*95;q.y=r.y+(q.y-r.y)/d*95;cl(q)}}\nif((r.gk&&q.t!=r.t||r.pen)&&Math.abs(q.x-W/2)<BX+R&&(top?q.y<BD+R:q.y>H-BD-R))q.y=top?BD+R:H-BD-R})}else S.rs=null}\nfor(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],dx=b.x-a.x,dy=b.y-a.y,d=hyp(dx,dy);if(d<R*1.6&&d>0){const k=(R*1.6-d)/2/d;a.x-=dx*k;a.y-=dy*k;b.x+=dx*k;b.y+=dy*k}}\nif(B.o){const o=B.o;B.x=o.x+o.dx*(R+3);B.y=o.y+o.dy*(R+3);B.vx=o.vx;B.vy=o.vy;\nfor(const p of P){if(p.t==o.t||p.dn>0)continue;\nif(p.sl>0){ /* barrida: manda lo que la pierna toca primero, pelota (limpia) o rival (falta) */\n const v=hyp(p.vx,p.vy);if(p.slHit||v<20)continue;const ux=p.vx/v,uy=p.vy/v;\n const toque=(x,y,r)=>{const dx=x-p.x,dy=y-p.y,a=dx*ux+dy*uy,l=dx*dx+dy*dy-a*a;if(l>r*r)return 1e9;const h=Math.sqrt(r*r-l);return a+h<0?1e9:Math.max(0,a-h)};\n const tb=toque(B.x,B.y,11),tc=toque(o.x,o.y,R+1);\n if(Math.min(tb,tc)>R+8)continue;p.slHit=1;\n if(o.dr>0&&rnd()<.55)continue; /* un regate a tiempo la salta */\n if(tb<=tc){\n  o.cd=.7;o.vx*=.2;o.vy*=.2;B.o=null;\n  if(rnd()<clampN(.55+((p.df||.6)-.6)*.6,.35,.8)*(p.t?[.85,1,1.1][diff]:1)){take(p);p.sl=0;p.dn=.3}\n  else{B.x+=ux*8;B.y+=uy*8;B.vx=ux*230+(rnd()-.5)*140;B.vy=uy*230+(rnd()-.5)*140;B.z=B.vz=B.cu=0;B.lt=p.t;B.off=[];B.type=0;p.cd=.4}\n }else if(o.t===0&&(window.CFG.riv||window.CFG.drill==='atk')){ /* ataque enfrentado: la falta solo te saca la pelota, sin tiro libre */\n  o.cd=.8;o.vx*=.2;o.vy*=.2;B.o=null;take(p);p.sl=0;p.dn=.3\n }else{const box=Math.abs(o.x-W/2)<BX&&(p.t?o.y<BD:o.y>H-BD);\n  if(box)startSP('pen',o.t,o);else if((o.t?H-o.y:o.y)<600&&Math.abs(o.x-W/2)<BX+200)startSP('fk',o.t,o);else restart(o.t,o.x,o.y,'Falta · tiro libre');return}\n break}\n/* de pie: solo se roba si llegás a la pelota; con el cuerpo en el medio no se puede */\nconst frente=((p.x-o.x)*o.dx+(p.y-o.y)*o.dy)/(hyp(p.x-o.x,p.y-o.y)||1)>.5;\nif(p.tk>0||hyp(p.x-B.x,p.y-B.y)>R+(frente?18:14))continue;p.tk=.7;\nconst pr=(frente?.5:.3)*(.6+p.df*.8)*(o.dr>0?clampN(.16+(o.drb||.6)*.28,.2,.48):1)*(p.t?[.8,1,1.2][diff]:1);\nif(rnd()<(frente?Math.min(pr,.75):pr)){\nconst ob=o;ob.cd=.8;ob.vx*=.2;ob.vy*=.2;B.o=null;take(p);break}}}\nelse{B.x+=B.vx*dt;B.y+=B.vy*dt;if(B.z>0||B.vz>0){B.z+=B.vz*dt;B.vz-=900*dt;if(B.z<=0){B.z=0;B.vz=B.vz<-220?-B.vz*.4:0;if(B.lob){B.lob=0;B.vz=0;B.vx*=.25;B.vy*=.25}}}const f=Math.exp(-(B.z>0?.35:1.3)*dt);B.vx*=f;B.vy*=f;if(B.cu){const a=B.cu*dt,c=Math.cos(a),n=Math.sin(a),vx=B.vx;B.vx=vx*c-B.vy*n;B.vy=vx*n+B.vy*c;B.cu*=Math.exp(-.7*dt)}const sp=hyp(B.vx,B.vy);\nif(FIVE&&(B.x<6||B.x>W-6)){B.x=B.x<6?6:W-6;B.vx*=-.82}if(B.x<0||B.x>W){restart(1-B.lt,B.x<0?R:W-R,B.y,'Saque de banda');return}\nif(B.y<0||B.y>H){const top=B.y<0;if(Math.abs(B.x-W/2)<GW/2&&B.z<56)goal(top?0:1);else{const dT=top?1:0;if(B.lt==dT)restart(1-dT,B.x<W/2?R:W-R,top?R:H-R,'Córner');else restart(dT,W/2,top?90:H-90,'Saque de puerta',1)}return}\nfor(const p of P){const gr=p.r?null:gkReach(p);if(p.cd>0||B.z>(p.r?24:gr[1]))continue;const d=hyp(p.x-B.x,p.y-B.y),rr=p.r?R+5:gr[0];if(d>rr)continue;const gs=p.r?null:gkSt(p);\nif(sp>720&&p.t!=B.lt){if(!p.r&&rnd()<gkc(.6+.3*gs.q-.5*(d/rr)-(sp>1000?.1:0),.1,.92)){B.vx=-B.vx*.3+(rnd()-.5)*200;B.vy=-B.vy*.35;p.cd=.5;B.lt=p.t;S.msg='¡Atajada!';}else if(p.r){B.vx*=.4+rnd()*.3;B.vy*=.4;B.vx+=(rnd()-.5)*150;p.cd=.3;B.lt=p.t}else p.cd=.3;break}\nif(!p.r&&p.dv>0&&p.t!=B.lt&&sp>380&&d>gs.rs*.85){B.vx=-B.vx*.35+(rnd()-.5)*160;B.vy=-B.vy*.4;p.cd=.5;B.lt=p.t;S.msg='¡Atajada!';break}\ntake(p);break}}}\nfunction end(){const a=S.sc[0],b=S.sc[1],pp=Math.round(S.pos[0]/(S.pos[0]+S.pos[1]+.01)*100);\n$('ov').style.display='flex';$('ov').innerHTML='<h1>'+(a>b?'🏆 ¡Ganaste!':a<b?'Perdiste':'Empate')+'</h1><h2>AZUL '+a+' - '+b+' ROJO</h2><p>Tiros: '+S.st[0]+' - '+S.st[1]+'<br>Posesión: '+pp+'% - '+(100-pp)+'%</p><button class=\"btn\" onclick=\"start()\">Jugar de nuevo</button>';$('msg').textContent=''}\nfunction line(){g.beginPath()}\nlet camX=H/2,camY=W/2;const Z=2;\nfunction fc(p,dt){const sp=hyp(p.vx,p.vy);let tx,ty;if(sp>35){tx=p.vx/sp;ty=p.vy/sp}else if(B.o==p)return;else{const d=hyp(B.x-p.x,B.y-p.y)||1;tx=(B.x-p.x)/d;ty=(B.y-p.y)/d}\nconst k=Math.min(1,dt*(sp>35?9:3));p.dx+=(tx-p.dx)*k;p.dy+=(ty-p.dy)*k;const n=hyp(p.dx,p.dy)||1;p.dx/=n;p.dy/=n}\nfunction cv2(p){p.ph=(p.ph||0)+.03+hyp(p.vx,p.vy)*.0016;return Object.assign({},p,{x:H-p.y,y:p.x,vx:-p.vy,vy:p.vx,dx:-p.dy,dy:p.dx,c:p==ctrl,cs:p==S.cs})}\nfunction man(p){const sp=hyp(p.vx,p.vy),k=Math.min(1,sp/110),s=Math.sin(p.ph*6.28),x=p.x,y0=p.y+R*.8,ct=S.ct||0,cs=p.cs&&S.pause>0,ty=S.ctp,tm=S.pause>0&&S.gt===p.t&&!cs;\nlet jump=0,arms=0,face=p.dy;\nif(tm){jump=Math.abs(Math.sin(performance.now()/130+p.i))*12;arms=2}\nif(cs){if(ty==0){if(ct>.8&&ct<1.6){jump=Math.sin((ct-.8)/.8*Math.PI)*38;face=ct<1.2?-1:1;arms=ct<1.2?2:1}else if(ct>=1.6)arms=1}else if(ty==2){jump=Math.abs(Math.sin(ct*9))*9;arms=3}else if(ty==3)arms=1;else if(ty==4)arms=4;else if(ty==5){arms=3;jump=Math.abs(Math.sin(ct*7))*10}else if(ty==6)arms=6;else if(ct>=1.4)arms=2}\nif(p.dr>0&&p.dt=='u')jump=Math.max(jump,Math.sin(p.dr*Math.PI/.5)*16);if(p.arm!=null)arms=p.arm;if(p.jmp)jump=p.jmp;const lay=p.sl>0||p.dn>0||p.dv>0||(cs&&ty==1&&ct<1.4),wide=cs&&ty==0&&ct>=1.6,y=y0-jump,c=p.r?(p.t?'#e63946':'#1d6bff'):(p.t?'#2bb673':'#ffd23f'),sk='#f1c27d',lx=p.dx*k*3+(p.dr>0?Math.sin(p.dr*28)*7:0);\ng.fillStyle='#0005';g.beginPath();g.ellipse(x,y0,12,5,0,0,7);g.fill();g.lineCap='round';\nif(lay){g.save();g.translate(x,y0-7);g.rotate(Math.atan2(p.dy,p.dx));g.fillStyle=c;g.fillRect(-16,-6,18,12);g.fillStyle=sk;g.beginPath();g.arc(-20,0,6,0,7);g.fill();g.fillStyle='#f4f4f4';g.fillRect(2,-6,18,4);g.fillRect(2,2,18,4);g.restore();return}\nconst kk=p.cd>.2&&p.cd<.35?6:0;g.lineWidth=5;\nfor(const d of [-1,1]){const sw=s*d*k*8+(d>0?kk:0),fx=x+d*(wide?9:3)+p.dx*sw*.8,fy=y+p.dy*sw*.5-(d*s>0?4*k:0);g.strokeStyle='#f4f4f4';g.beginPath();g.moveTo(x+d*3,y-14);g.lineTo(fx,fy);g.stroke();g.fillStyle='#222';g.beginPath();g.arc(fx,fy,3,0,7);g.fill()}\ng.fillStyle='#222';g.fillRect(x-7+lx*.5,y-19,14,7);g.lineWidth=4;g.strokeStyle=sk;\nfor(const d of [-1,1]){const a=-d*s*k*5;let hx=x+d*10+lx+p.dx*a,hy=y-20+p.dy*a*.4;\nif(arms==1){hx=x+d*18;hy=y-28}else if(arms==2){hx=x+d*9;hy=y-47}else if(arms==3){hx=x+d*8;hy=y-44-(d*Math.sin(ct*12)>0?8:0)}else if(arms==4){hx=x-d*2;hy=y-31}else if(arms==6){hx=x+d*12;hy=y-(d>0?53:30)}\ng.strokeStyle=sk;g.beginPath();g.moveTo(x+d*8+lx,y-31);g.lineTo(hx,hy);g.stroke();if(!p.r){g.fillStyle='#ff9f1c';g.beginPath();g.arc(hx,hy,3.5,0,7);g.fill()}}\ng.fillStyle=c;g.beginPath();g.roundRect(x-8+lx,y-34,16,17,4);g.fill();g.fillStyle='#fff3';g.fillRect(x-2+lx,y-34,4,17);\nconst hx=x+lx*1.3,hy=y-41;g.fillStyle=sk;g.beginPath();g.arc(hx,hy,6.5,0,7);g.fill();g.fillStyle=p.i%3?'#2b1b10':'#c9a227';g.beginPath();\nif(face<-.3){g.arc(hx,hy-.5,6.8,0,7)}else{g.arc(hx,hy,6.8,Math.PI,0);g.fill();g.fillStyle='#222';g.beginPath();g.arc(hx-2.5+p.dx*2,hy+1,1,0,7);g.arc(hx+2.5+p.dx*2,hy+1,1,0,7)}g.fill();\nif(p.c){g.strokeStyle='#ffd23f';g.lineWidth=3;g.beginPath();g.ellipse(x,y0,16,7,0,0,7);g.stroke();const b=Math.sin(performance.now()/150)*3;g.fillStyle='#ffd23f';g.beginPath();g.moveTo(x,y-52+b);g.lineTo(x-7,y-62+b);g.lineTo(x+7,y-62+b);g.fill()}}\nfunction ball(){const bx=H-B.y,by=B.x,sp=hyp(B.vx,B.vy),z=(B.z||0)*.6;B.rot=(B.rot||0)+sp*.004;g.fillStyle='#0006';g.beginPath();g.ellipse(bx+z*.3,by+2,6,3,0,0,7);g.fill();\ng.save();g.translate(bx,by-6-z);g.rotate(B.rot);g.fillStyle='#fff';g.beginPath();g.arc(0,0,7,0,7);g.fill();g.strokeStyle='#000';g.lineWidth=1.2;g.stroke();g.fillStyle='#222';for(let i=0;i<3;i++){g.beginPath();g.arc(Math.cos(i*2.1)*3.6,Math.sin(i*2.1)*3.6,1.9,0,7);g.fill()}g.restore()}\nfunction draw(){if(S.sp){spDraw();return}g.setTransform(1,0,0,1,0,0);g.fillStyle='#0a2a14';g.fillRect(0,0,cv.width,cv.height);\nconst hw=cv.width/(2*sc*Z),hh=cv.height/(2*sc*Z),f=S.cs&&S.pause>0?S.cs:B.o||B,tx=H-f.y+(B.o&&B.o.t==0?70:0)+(B.o?0:-B.vy*.25),ty=f.x+(B.o?0:B.vx*.25);\ncamX+=(tx-camX)*.08;camY+=(ty-camY)*.08;camX=hw>H/2+100?H/2:Math.max(hw-100,Math.min(H+100-hw,camX));camY=hh>W/2+100?W/2:Math.max(hh-100,Math.min(W+100-hh,camY));\ng.translate(cv.width/2,cv.height/2);g.scale(sc*Z,sc*Z);g.translate(-camX,-camY);\npitch();\nif(B.o&&B.o.t==0){const o=P.filter(q=>q.t==1).map(q=>q.y).sort((a,b)=>a-b)[1];if(o<H/2){g.setLineDash([10,8]);g.strokeStyle='#ff5252aa';g.lineWidth=2;g.beginPath();g.moveTo(H-o,0);g.lineTo(H-o,W);g.stroke();g.setLineDash([])}}\n[...P.map(p=>({y:p.x+R*.8,f:()=>man(cv2(p))})),{y:B.x+4,f:ball}].sort((a,b)=>a.y-b.y).forEach(o=>o.f());vig()}\nfunction hud(){$('sc').textContent='AZUL '+S.sc[0]+' - '+S.sc[1]+' ROJO';$('tm').textContent=Math.min(90,Math.floor(S.t/T*90))+\"'\";\n$('stb').firstChild.style.width=(ctrl?ctrl.e:1)*100+'%';$('chb').firstChild.style.width=Math.min(100,K.ch*100/1.15)+'%';\n$('msg').textContent=S.pause>0?S.msg:'';$('bp').style.opacity=ctrl&&ctrl.sc>0&&B.o!=ctrl?.45:1}\nfunction loop(ts){const dt=Math.min(.04,(ts-lastT)/1000||0);lastT=ts;if(S.run){upd(dt);draw();hud()}requestAnimationFrame(loop)}\nfunction start(){mk();S={run:1,t:0,h2:0,sc:[0,0],pause:0,st:[0,0],pos:[0,0],sta:1,msg:'',ov:null,ovT:0};K.ch=0;K.sh=0;swi=0;kickoff(0);$('ov').style.display='none'}\n$('go').onclick=start;document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{celeb=+b.dataset.c;document.querySelectorAll('[data-c]').forEach(x=>x.classList.toggle('s',x==b))});\ndocument.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{diff=+b.dataset.d;document.querySelectorAll('[data-d]').forEach(x=>x.classList.toggle('s',x==b))});\nconst jz=$('joy'),kn=$('kn');let jid=null,jc;\nfunction mj(e){let dx=e.clientX-jc[0],dy=e.clientY-jc[1];const d=hyp(dx,dy),m=55;if(d>m){dx*=m/d;dy*=m/d}K.jx=dy/m;K.jy=-dx/m;kn.style.transform='translate('+dx+'px,'+dy+'px)'}\njz.onpointerdown=e=>{e.preventDefault();jid=e.pointerId;jz.setPointerCapture(jid);const r=jz.getBoundingClientRect();jc=[r.left+r.width/2,r.top+r.height/2];mj(e)};\njz.onpointermove=e=>{if(e.pointerId==jid)mj(e)};\njz.onpointerup=jz.onpointercancel=()=>{jid=null;K.jx=K.jy=0;kn.style.transform='none'};\nconst GL={bp:{'':'PASE',u:'GLOBO ↑',d:'RASO ↓',r:'POTENTE →',l:'COMBA ←'},bs:{'':'TIRO',u:'PICADA ↑',d:'RASO ↓',r:'COLOCADO →',l:'TRIVELA ←'},bd:{'':'REGATE',u:'SOMBRERITO ↑',d:'CAMBIO DE BANDA ↓',r:'ADELANTE →',l:'ATRÁS ←'}};\nconst gdir=(dx,dy)=>hyp(dx,dy)<25?'':Math.abs(dy)>Math.abs(dx)?(dy<0?'u':'d'):(dx>0?'r':'l');\nfunction bind(id,dn,up){const b=$(id),gl=$('gl');let x0=0,y0=0;const lb=e=>{K.bx=e.clientX-x0;K.by=e.clientY-y0;if(GL[id]){const q=b.getBoundingClientRect();gl.textContent=GL[id][gdir(K.bx,K.by)];gl.style.display='block';gl.style.left=q.left+q.width/2-80+'px';gl.style.top=q.top-28+'px'}};\nconst u=e=>{if(b.classList.contains('on')){b.classList.remove('on');gl.style.display='none';K.gd=gdir(e.clientX-x0,e.clientY-y0);up&&up()}};\nb.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);x0=e.clientX;y0=e.clientY;K.bx=K.by=0;b.classList.add('on');lb(e);dn&&dn()};b.onpointermove=e=>{if(b.classList.contains('on'))lb(e)};b.onpointerup=b.onpointercancel=u}\nconst shDn=()=>{K.sh=1;K.ch=0;K.am=0},shUp=()=>{K.sh=0;K.fire=Math.min(1,K.ch);K.ch=0};\nbind('bp',()=>K.pt=performance.now(),()=>{K.pc=Math.min(1,(performance.now()-K.pt)/1200);K.pt=0;K.pass=1});bind('bd',null,()=>K.dbl=1);bind('bs',shDn,shUp);bind('br',()=>K.spr=1,()=>K.spr=0);bind('bc',()=>K.sw=1);\nconst kk={};function kj(){K.jx=(kk.arrowdown||kk.s?1:0)-(kk.arrowup||kk.w?1:0);K.jy=(kk.arrowleft||kk.a?1:0)-(kk.arrowright||kk.d?1:0)}\naddEventListener('keydown',e=>{const key=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(key))e.preventDefault();if(e.repeat)return;kk[key]=1;kj();if(key=='j'){K.gd='';K.pass=1}if(key=='l'){K.gd='';K.dbl=1}if(key=='k')shDn();if(key=='shift')K.spr=1});\naddEventListener('keyup',e=>{const key=e.key.toLowerCase();kk[key]=0;kj();if(key=='k'){K.gd='';shUp()}if(key=='shift')K.spr=0});\ndocument.addEventListener('contextmenu',e=>e.preventDefault());\nmk();S={run:0,t:0,sc:[0,0],pause:0,st:[0,0],pos:[0,0],sta:1};requestAnimationFrame(loop);\n\n/* ======================================================================\n   uSquad11 · add-on del motor VS IA\n   (personajes por jugador, camisetas, gol con carta, gráficos, sonido)\n   ====================================================================== */\nconst TN=[(CF&&CF.n0)||'AZUL',(CF&&CF.n1)||'ROJO'],\n KIT=[\n  {m:'#1d6bff',s:'#ffffff',pat:'band',sh:'#ffffff',so:'#1d6bff',gk:'#ffd23f',gs:'#222',gl:'#ff9f1c',nc:'#fff'},\n  {m:'#e63946',s:'#ffffff',pat:'hoops',sh:'#ffffff',so:'#e63946',gk:'#2bb673',gs:'#222',gl:'#ff9f1c',nc:'#fff'}\n ];\nif(CF&&CF.kits)CF.kits.forEach((k,i)=>Object.assign(KIT[i],k));\nconst GLK={};\nfunction genLook(p){const k=(p.t||0)*31+(p.i||0);return GLK[k]||(GLK[k]={skin:['#f1c27d','#e0ac69','#c68642','#f6d5b8','#8d5524'][(k*7)%5],hair:['#2b1b10','#111','#5a3a1c','#c9a227'][(k*5)%4],hs:[0,0,4,1,2,0,3][k%7],beard:k%5==0,h:1,b:1,boot:'#222'})}\nfunction gkLook(t){const q=P.find(p=>p.t==t&&!p.r);return q&&q.look}\nfunction clampN(v,a,b){return !(v>a)?a:v>b?b:v}\n\n/* ---------- jugadores a partir de la configuración del juego ---------- */\nfunction mk(){P=[];\n for(let t=0;t<2;t++){\n  const tm=CF&&CF.teams?CF.teams[t]:null,FF=tm?tm.f:F;\n  FF.forEach((f,i)=>{\n   const d=tm?tm.pl[i]:null,g=d&&+d.grl>0?+d.grl:75,r=f[2],q=clampN((g-55)/45,0,1.1);\n   P.push({t,i,r,fx:f[0],fy:f[1],x:0,y:0,vx:0,vy:0,dx:0,dy:t?1:-1,cd:0,tk:0,sl:0,sc:0,dn:0,at:0,hold:0,\n    sp:clampN(.8+q*.26+(r==3?.06:0)+rnd()*.03,.78,1.14),\n    st:clampN(.7+q*.55+rnd()*.05,.7,1.35),\n    sh:clampN(.5+q*.5+(r==3?.06:r==1?-.08:0),.45,1.05),\n    ps:clampN(.5+q*.5+(r==2?.05:0),.45,1.05),\n    drb:clampN(.5+q*.5+rnd()*.05,.45,1.05),\n    df:clampN(.45+q*.6+(r==1?.15:r==3?-.1:0),.4,1.2),\n    e:1,dv:0,dr:0,rn:0,cm:0,\n    pid:d?d.id:null,name:d?d.name:'Jugador',sn:d?d.sn:'J'+(i+1),grl:g,num:d?d.num:i+1,look:d?d.look:null,pos:d?d.pos:'',img:d?d.img:null})})}}\n\n/* ---------- eventos hacia el juego principal ---------- */\nfunction host(o){try{parent.postMessage(Object.assign({u11:1},o),'*')}catch(e){}}\nconst minNow=()=>S.et?Math.min(120,90+Math.floor(Math.max(0,S.t-T*2/3)/(T/3)*30)):Math.min(90,Math.floor(S.t/T*90));\nconst _goalOrig=goal;\ngoal=function(t){\n _goalOrig(t);\n const k=B.kp,sc0=k&&k.r?k:null,own=!!(sc0&&sc0.t!=t),who=sc0||S.cs;\n (S.gl=S.gl||[]).push({t,name:who?who.name:'',min:minNow(),own});\n if(S.gt===t)S.msg='¡GOOOL de '+TN[t]+'!';\n snd('goal');\n host({k:'goal',t,own,id:who?who.pid:null,name:who?who.name:'',grl:who?who.grl:0,min:minNow(),sc:S.sc.slice()})};\nconst _kick=kick;kick=function(p,a,pw,ty,vz,cu){_kick(p,a,pw,ty,vz,cu);snd(ty=='s'?'shot':'kick')};\nconst _restart=restart;restart=function(){_restart.apply(null,arguments);snd('whistle')};\nconst _kickoff=kickoff;kickoff=function(t){_kickoff(t);snd('whistle')};\n\n/* ---------- sonido ---------- */\nlet AC=null,MG=null,AG=null,SON=true;\nfunction aud(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=.55;MG.connect(AC.destination);\n  const n=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=n.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.97+(Math.random()*2-1)*.03;d[i]=l*3}\n  const s=AC.createBufferSource();s.buffer=n;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=700;AG=AC.createGain();AG.gain.value=.09;s.connect(f);f.connect(AG);AG.connect(MG);s.start()}\n if(AC.state==='suspended')AC.resume()}catch(e){}}\nfunction snd(k){if(!SON||!AC)return;try{const t=AC.currentTime;\n if(k=='whistle'||k=='end'){const o=AC.createOscillator(),g2=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();o.type='sine';o.frequency.value=2850;l.frequency.value=32;lg.gain.value=90;l.connect(lg);lg.connect(o.frequency);\n  const du=k=='end'?1.1:.5;g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(.2,t+.03);g2.gain.setValueAtTime(.2,t+du-.08);g2.gain.linearRampToValueAtTime(0,t+du);o.connect(g2);g2.connect(MG);o.start(t);l.start(t);o.stop(t+du);l.stop(t+du)}\n else if(k=='kick'||k=='shot'){const o=AC.createOscillator(),g2=AC.createGain();o.type='sine';o.frequency.setValueAtTime(k=='shot'?190:140,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);g2.gain.setValueAtTime(k=='shot'?.7:.4,t);g2.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g2);g2.connect(MG);o.start(t);o.stop(t+.18)}\n else if(k=='goal'){const n=AC.createBuffer(1,AC.sampleRate*3,AC.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;\n  const s=AC.createBufferSource();s.buffer=n;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=.6;const g2=AC.createGain();g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(.5,t+.5);g2.gain.linearRampToValueAtTime(0,t+2.9);s.connect(f);f.connect(g2);g2.connect(MG);s.start(t)}\n }catch(e){}}\naddEventListener('pointerdown',aud,{passive:true});addEventListener('keydown',aud);\n\n/* ---------- personaje: camiseta, short, medias, piel, pelo, barba, altura ---------- */\nfunction shirt(x,y,w,h,c,c2,pat){\n g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,4);g.fill();\n if(pat&&pat!='solid'){g.save();g.beginPath();g.roundRect(x,y,w,h,4);g.clip();g.fillStyle=c2;\n  if(pat=='us3'){for(let i=-1;i<3;i++){g.beginPath();g.moveTo(x+i*6,y+h);g.lineTo(x+i*6+3,y+h);g.lineTo(x+i*6+w*.8,y);g.fill()}}else if(pat=='us4'){for(let i=0;i<12;i++){g.beginPath();g.ellipse(x+(i*7)%w,y+(i*5)%h,2.6,1.4,i,0,7);g.fill()}}else if(pat=='us5'){for(let i=0;i<6;i++){g.beginPath();g.arc(x+(i*11)%w,y+(i*7)%h,3.5,0,7);g.fill()}}else if(pat=='band')g.fillRect(x+w/2-2.5,y,5,h);\n  else if(pat=='hoops')for(let j=0;j<h;j+=6)g.fillRect(x,y+j+3,w,3);\n  else if(pat=='half')g.fillRect(x+w/2,y,w/2,h);\n  else if(pat=='vert')for(let j=0;j<w;j+=6)g.fillRect(x+j+3,y,3,h);\n  else if(pat=='sash'){g.beginPath();g.moveTo(x,y);g.lineTo(x+7,y);g.lineTo(x+w,y+h-3);g.lineTo(x+w,y+h);g.lineTo(x+w-7,y+h);g.lineTo(x,y+4);g.fill()}\n  g.restore()}}\nfunction man(p){\n const L=p.look||genLook(p),K=KIT[p.t]||KIT[0],sp=hyp(p.vx,p.vy),k=Math.min(1,sp/110),s=Math.sin(p.ph*6.28),x=p.x,y0=p.y+R*.8,ct=S.ct||0,cs=p.cs&&S.pause>0,ty=S.ctp,tm=S.pause>0&&S.gt===p.t&&!cs;\n let jump=0,arms=0,face=p.dy;\n if(tm){jump=Math.abs(Math.sin(performance.now()/130+p.i))*12;arms=2}\n if(cs){if(ty==0){if(ct>.8&&ct<1.6){jump=Math.sin((ct-.8)/.8*Math.PI)*38;face=ct<1.2?-1:1;arms=ct<1.2?2:1}else if(ct>=1.6)arms=1}else if(ty==2){jump=Math.abs(Math.sin(ct*9))*9;arms=3}else if(ty==3)arms=1;else if(ty==4)arms=4;else if(ty==5){arms=3;jump=Math.abs(Math.sin(ct*7))*10}else if(ty==6)arms=6;else if(ct>=1.4)arms=2}\n if(p.dr>0&&p.dt=='u')jump=Math.max(jump,Math.sin(p.dr*Math.PI/.5)*16);if(p.arm!=null)arms=p.arm;if(p.jmp)jump=p.jmp;const gkd=!p.r&&p.dvk!=null,dpr=p.dv>0?1-p.dv/(p.dvT||.6):1;if(gkd&&p.dv>0&&p.dvk==0)arms=2;\n const dvLay=gkd&&p.dvk>=1&&(p.dv>0||(p.rec>0&&p.rec>(p.recA||0)*.5)),lay=p.sl>0||p.dn>0||dvLay||(cs&&ty==1&&ct<1.4),wide=(cs&&ty==0&&ct>=1.6)||(gkd&&p.dv>0&&p.dvk==0),y=y0-jump,\n  c=p.r?K.m:K.gk,c2=p.r?K.s:K.gl,shs=p.r?K.sh:K.gs,so=p.r?K.so:K.gk,sk=L.skin,lx=p.dx*k*3+(p.dr>0?Math.sin(p.dr*28)*7:0);\n g.fillStyle='#0005';g.beginPath();g.ellipse(x,y0,12*L.b,5,0,0,7);g.fill();g.lineCap='round';\n g.save();g.translate(x,y0);g.scale(L.b,L.h);g.translate(-x,-y0);\n if(lay){g.save();g.translate(x,y0-7-(dvLay&&p.dv>0?Math.sin(Math.PI*dpr)*(p.dvk==2?20:8):0));g.rotate(dvLay&&p.dvd?-p.dvd*Math.PI/2*(p.dvk==2?1:.8):Math.atan2(p.dy,p.dx));g.fillStyle=c;g.fillRect(-16,-6,18,12);g.fillStyle=c2;if(p.r&&K.pat!='solid')g.fillRect(-8,-6,4,12);\n  g.fillStyle=sk;g.beginPath();g.arc(-20,0,6,0,7);g.fill();g.fillStyle=L.hair;g.beginPath();g.arc(-21,0,6.2,Math.PI*.55,Math.PI*1.45);g.fill();\n  g.fillStyle=shs;g.fillRect(2,-6,8,12);g.fillStyle=so;g.fillRect(10,-6,10,4);g.fillRect(10,2,10,4);g.restore();g.restore();return}\n const kk=p.cd>.2&&p.cd<.35?6:0;g.lineWidth=5;\n for(const d of[-1,1]){const sw=s*d*k*8+(d>0?kk:0),fx=x+d*(wide?9:3)+p.dx*sw*.8,fy=y+p.dy*sw*.5-(d*s>0?4*k:0);\n  g.strokeStyle=sk;g.beginPath();g.moveTo(x+d*3,y-14);g.lineTo(x+d*3+(fx-x-d*3)*.45,y-14+(fy-y+14)*.45);g.stroke();\n  g.strokeStyle=so;g.beginPath();g.moveTo(x+d*3+(fx-x-d*3)*.45,y-14+(fy-y+14)*.45);g.lineTo(fx,fy);g.stroke();\n  g.fillStyle=L.boot||'#222';g.beginPath();g.ellipse(fx+p.dx*1.5,fy+1,3.6,2.8,0,0,7);g.fill()}\n g.fillStyle=shs;g.fillRect(x-7+lx*.5,y-20,14,8);g.fillStyle='#0002';g.fillRect(x-.5+lx*.5,y-20,1,8);\n for(const d of[-1,1]){const a=-d*s*k*5;let hx=x+d*10+lx+p.dx*a,hy=y-20+p.dy*a*.4;\n  if(arms==1){hx=x+d*18;hy=y-28}else if(arms==2){hx=x+d*9;hy=y-47}else if(arms==3){hx=x+d*8;hy=y-44-(d*Math.sin(ct*12)>0?8:0)}else if(arms==4){hx=x-d*2;hy=y-31}else if(arms==6){hx=x+d*12;hy=y-(d>0?53:30)}\n  const sx0=x+d*8+lx,sy0=y-31;\n  g.lineWidth=4;g.strokeStyle=sk;g.beginPath();g.moveTo(sx0,sy0);g.lineTo(hx,hy);g.stroke();\n  g.lineWidth=5;g.strokeStyle=c;g.beginPath();g.moveTo(sx0,sy0);g.lineTo(sx0+(hx-sx0)*.4,sy0+(hy-sy0)*.4);g.stroke();\n  if(!p.r){g.fillStyle=K.gl;g.beginPath();g.arc(hx,hy,3.6,0,7);g.fill()}}\n shirt(x-8+lx,y-34,16,16,c,c2,p.r?K.pat:'solid');\n g.fillStyle=c2;g.fillRect(x-3+lx,y-34,6,2.5);\n if(face<-.3&&p.num!=null&&p.r!==undefined){g.fillStyle=K.nc||'#fff';g.font='bold 8px system-ui';g.textAlign='center';g.fillText(p.num,x+lx,y-22.4)}\n const hx=x+lx*1.3,hy=y-41,hs=L.hs,back=face<-.3;\n drawHead(g,hx,hy,L,back,p.dx);\n g.restore();\n if(p.c){g.strokeStyle='#ffd23f';g.lineWidth=3;g.beginPath();g.ellipse(x,y0,16,7,0,0,7);g.stroke();const b=Math.sin(performance.now()/150)*3;g.fillStyle='#ffd23f';g.beginPath();g.moveTo(x,y-52+b);g.lineTo(x-7,y-62+b);g.lineTo(x+7,y-62+b);g.fill();\n  if(p.sn){g.font='bold 12px system-ui';g.textAlign='center';const w=g.measureText(p.sn).width+12;g.fillStyle='#000a';g.beginPath();g.roundRect(x-w/2,y-84+b,w,16,7);g.fill();g.fillStyle='#fff';g.fillText(p.sn,x,y-72+b)}}}\n\n/* ---------- gráficos: estadio, césped, red, viñeta, estela ---------- */\nlet CRD=null,GRS=null;\n(function(){const c=document.createElement('canvas');c.width=c.height=192;const x=c.getContext('2d');x.fillStyle='#0b0920';x.fillRect(0,0,192,192);\n const pal=['#7c3aed','#a78bfa','#f5c542','#ffffff','#ef4444','#38bdf8','#e5a07a','#22c55e','#c4b5fd','#fbbf24'];\n for(let r=0;r<12;r++){x.fillStyle=r%2?'#0f0c2b':'#0b0920';x.fillRect(0,r*16,192,16);\n  for(let i=0;i<16;i++){const px=i*12+(r%2)*6+rnd()*4-2,py=r*16+5+rnd()*6;x.fillStyle='#00000055';x.beginPath();x.ellipse(px,py+4,5.5,3,0,0,7);x.fill();\n   x.fillStyle=pal[Math.floor(rnd()*pal.length)];x.globalAlpha=.85;x.beginPath();x.ellipse(px,py+1,4.6,3.8,0,0,7);x.fill();x.globalAlpha=1;\n   x.fillStyle=rnd()<.5?'#e8b894':'#8d5a3b';x.beginPath();x.arc(px,py-4,2.6,0,7);x.fill()}}\n CRD=g.createPattern(c,'repeat');\n const n=document.createElement('canvas');n.width=n.height=256;const y=n.getContext('2d');\n for(let i=0;i<2600;i++){y.fillStyle=rnd()<.5?'rgba(255,255,255,.06)':'rgba(0,40,0,.10)';y.fillRect(rnd()*256,rnd()*256,1+rnd()*1.4,3+rnd()*6)}\n GRS=g.createPattern(n,'repeat')})();\nfunction pitch(){\n const X0=-70,X1=H+70,Y0=-50,Y1=W+50;\n g.fillStyle=CRD;g.fillRect(-400,-400,H+800,W+800);\n let gr=g.createLinearGradient(0,-400,0,Y0);gr.addColorStop(0,'#000d');gr.addColorStop(1,'#0002');g.fillStyle=gr;g.fillRect(-400,-400,H+800,400+Y0);\n gr=g.createLinearGradient(0,Y1,0,W+400);gr.addColorStop(0,'#0002');gr.addColorStop(1,'#000d');g.fillStyle=gr;g.fillRect(-400,Y1,H+800,400);\n gr=g.createLinearGradient(-400,0,X0,0);gr.addColorStop(0,'#000d');gr.addColorStop(1,'#0002');g.fillStyle=gr;g.fillRect(-400,Y0,400+X0,Y1-Y0);\n gr=g.createLinearGradient(X1,0,H+400,0);gr.addColorStop(0,'#0002');gr.addColorStop(1,'#000d');g.fillStyle=gr;g.fillRect(X1,Y0,400-70,Y1-Y0);\n // carteles\n g.font='italic 800 12px system-ui';g.textAlign='center';g.textBaseline='middle';\n const bd=(x,y,w,h,i)=>{g.fillStyle=i%2?'#3b1a8c':'#5b21b6';g.fillRect(x,y,w,h);g.fillStyle='#f5c542';g.fillText(i%3?'uSquad11':'★ uSquad11 ★',x+w/2,y+h/2+1)};\n for(let x=X0-16,i=0;x<X1+16;x+=130,i++){bd(x,Y0-16,Math.min(130,X1+16-x),16,i);bd(x,Y1,Math.min(130,X1+16-x),16,i+1)}\n g.textBaseline='alphabetic';\n for(let y=Y0,j=0;y<Y1;y+=140,j++){g.fillStyle=j%2?'#3b1a8c':'#5b21b6';g.fillRect(X0-16,y,16,Math.min(140,Y1-y));g.fillRect(X1,y,16,Math.min(140,Y1-y))}\n // césped\n const n=26,sw=(X1-X0)/n;for(let i=0;i<n;i++){g.fillStyle=FIVE?(i%2?'#2f4f86':'#35599a'):(i%2?'#2e8b3d':'#35a045');g.fillRect(X0+i*sw,Y0,sw+1,Y1-Y0)}\n g.globalAlpha=.55;g.fillStyle=GRS;g.fillRect(X0,Y0,X1-X0,Y1-Y0);g.globalAlpha=1;\n gr=g.createRadialGradient(H/2,W/2,80,H/2,W/2,1300);gr.addColorStop(0,'rgba(255,255,200,.10)');gr.addColorStop(1,'rgba(0,0,0,.16)');g.fillStyle=gr;g.fillRect(X0,Y0,X1-X0,Y1-Y0);\n // líneas\n g.strokeStyle='rgba(255,255,255,.92)';g.lineWidth=3.2;g.lineJoin='round';\n g.strokeRect(0,0,H,W);g.beginPath();g.moveTo(H/2,0);g.lineTo(H/2,W);g.stroke();\n g.beginPath();g.arc(H/2,W/2,90,0,7);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(H/2,W/2,4,0,7);g.fill();\n for(const e of[0,1]){const x0=e?H:0,sg=e?-1:1;\n  g.strokeRect(e?H-BD:0,W/2-BX,BD,BX*2);g.strokeRect(e?H-110:0,W/2-150,110,300);\n  g.beginPath();g.arc(x0+sg*200,W/2,3.5,0,7);g.fill();\n  const th=Math.acos(Math.min(1,(BD-200)/90));g.beginPath();g.arc(x0+sg*200,W/2,90,e?Math.PI-th:-th,e?Math.PI+th:th);g.stroke()}\n for(const[cx,cy,a]of[[0,0,0],[H,0,Math.PI/2],[H,W,Math.PI],[0,W,-Math.PI/2]]){g.beginPath();g.arc(cx,cy,16,a,a+Math.PI/2);g.stroke()}\n // arcos con red y palos\n for(const e of[0,1]){const sg=e?1:-1,x0=e?H:0,y1=W/2-GW/2,y2=W/2+GW/2;\n  g.fillStyle='rgba(10,10,20,.4)';g.fillRect(e?H:-26,y1,26,GW);\n  g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1;g.beginPath();\n  for(let i=0;i<=26;i+=7){g.moveTo(x0+(e?i:-i),y1);g.lineTo(x0+(e?i:-i),y2)}\n  for(let y=y1;y<=y2;y+=10){g.moveTo(x0,y);g.lineTo(x0+sg*26,y)}g.stroke();\n  g.strokeStyle='#f4f4f4';g.lineWidth=4.5;g.beginPath();g.moveTo(x0,y1);g.lineTo(x0+sg*26,y1);g.lineTo(x0+sg*26,y2);g.lineTo(x0,y2);g.stroke();\n  for(const y of[y1,y2]){g.fillStyle='#fff';g.beginPath();g.arc(x0,y,5,0,7);g.fill()}}}\nfunction vig(){g.setTransform(1,0,0,1,0,0);const w=cv.width,h=cv.height,gr=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.max(w,h)*.78);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(2,0,12,.55)');g.fillStyle=gr;g.fillRect(0,0,w,h)}\nconst TRL=[];\nfunction ball(){const bx=H-B.y,by=B.x,sp=hyp(B.vx,B.vy),z=(B.z||0)*.6,now=performance.now();B.rot=(B.rot||0)+sp*.004;\n if(sp>650&&!B.o)TRL.push({x:bx,y:by-6-z,t:now});while(TRL.length&&now-TRL[0].t>240)TRL.shift();\n if(TRL.length>1){g.lineCap='round';for(let i=1;i<TRL.length;i++){const a=TRL[i-1],q=TRL[i],l=1-(now-q.t)/240;g.strokeStyle='rgba(255,255,255,'+(l*.45)+')';g.lineWidth=2+l*6;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(q.x,q.y);g.stroke()}}\n g.fillStyle='#0006';g.beginPath();g.ellipse(bx+z*.3,by+2,6,3,0,0,7);g.fill();\n g.save();g.translate(bx,by-6-z);g.rotate(B.rot);const gr=g.createRadialGradient(-2,-2,1,0,0,7.5);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#cfcfd8');g.fillStyle=gr;g.beginPath();g.arc(0,0,7,0,7);g.fill();g.strokeStyle='#000';g.lineWidth=1.2;g.stroke();\n g.fillStyle='#222';for(let i=0;i<3;i++){g.beginPath();g.arc(Math.cos(i*2.1)*3.6,Math.sin(i*2.1)*3.6,1.9,0,7);g.fill()}g.restore()}\n\n/* ---------- HUD, pausa y final ---------- */\nfunction hud(){\n const chip=i=>'<i style=\"display:inline-block;width:9px;height:18px;border-radius:3px;vertical-align:middle;background:'+KIT[i].m+';box-shadow:0 0 6px '+KIT[i].m+'\"></i>';\n $('sc').innerHTML=chip(0)+' '+TN[0]+' <b style=\"font-size:22px\">'+S.sc[0]+' - '+S.sc[1]+'</b> '+TN[1]+' '+chip(1);\n $('tm').textContent=minNow()+\"'\";\n $('stb').firstChild.style.width=(ctrl?ctrl.e:1)*100+'%';$('chb').firstChild.style.width=Math.min(100,K.ch*100/1.15)+'%';\n $('msg').textContent=S.pause>0?S.msg:'';$('bp').style.opacity=ctrl&&ctrl.sc>0&&B.o!=ctrl?.45:1}\nfunction panel(h){const o=$('ov');o.style.display='flex';o.innerHTML=h}\nfunction pauseGame(v){\n if(v){if(!S.run)return;S.run=0;S.pz=1;\n  panel('<h1>⏸ Pausa</h1><h2>'+TN[0]+' '+S.sc[0]+' - '+S.sc[1]+' '+TN[1]+'</h2><button class=\"btn\" onclick=\"pauseGame(false)\">SEGUIR</button><button class=\"btn d\" onclick=\"SON=!SON;this.textContent=SON?\\'🔊 Sonido: sí\\':\\'🔇 Sonido: no\\'\">'+(SON?'🔊 Sonido: sí':'🔇 Sonido: no')+'</button>'+(CF&&CF.aband?'<button class=\"btn d\" onclick=\"abandonar(this)\">Abandonar (perdés 3-0)</button>':'<button class=\"btn d\" onclick=\"host({k:\\'exit\\'})\">Salir del partido</button>'))}\n else if(S.pz){S.pz=0;S.run=1;$('ov').style.display='none';lastT=performance.now()}}\nfunction end(){\n const a=S.sc[0],b=S.sc[1],pp=Math.round(S.pos[0]/(S.pos[0]+S.pos[1]+.01)*100);snd('end');\n const gl=(S.gl||[]).map(x=>'<div style=\"color:'+(x.t?'#fca5a5':'#a5c4ff')+';text-align:'+(x.t?'right':'left')+'\">'+x.min+\"' \"+x.name+(x.own?' (e.c.)':'')+'</div>').join('');\n panel('<h1>'+(a>b?'🏆 ¡Ganaste!':a<b?'Perdiste':'Empate')+'</h1><h2>'+TN[0]+' '+a+' - '+b+' '+TN[1]+'</h2><p style=\"text-align:center\">Tiros: '+S.st[0]+' - '+S.st[1]+'<br>Posesión: '+pp+'% - '+(100-pp)+'%</p><div style=\"width:min(320px,80vw);font-size:13px;margin-bottom:6px\">'+gl+'</div>'+\n  (CF?'<button class=\"btn\" onclick=\"start()\">Revancha</button><button class=\"btn d\" onclick=\"host({k:\\'exit\\'})\">Volver a Eventos</button>':'<button class=\"btn\" onclick=\"start()\">Jugar de nuevo</button>'));\n $('msg').textContent='';host({k:'end',sc:S.sc.slice(),st:S.st.slice(),pos:pp,goals:S.gl||[]})}\nconst _start=start;start=function(){TRL.length=0;_start();S.gl=[]};\n$('pz').onclick=()=>pauseGame(true);\naddEventListener('keydown',e=>{if(e.key=='p'||e.key=='Escape'){if(S.pz)pauseGame(false);else pauseGame(true)}});\nif(CF){diff=CF.diff;celeb=CF.celeb;$('ov').style.display='none';start();host({k:'ready'})}\n\n\n/* ===== v16 · IA por estados: normal / falta / tiro libre / penal / córner / banda / saque de arco / después del gol ===== */\nlet SPM={},LASTSP=null;\nconst hyH=q=>{const fy=q.r?q.fy*.7:q.fy;return{x:(q.t?1-q.fx:q.fx)*W,y:q.t?fy*H:H-fy*H}};\n/* reparte un objetivo (tx,ty) a cada jugador según la situación. t = equipo que ejecuta, c = ejecutor */\nfunction plan(k,t,x,y,c){\n P.forEach(q=>{q.tx=null;q.ty=null;q.mkd=0});\n const d=1-t,ad=t?1:-1,og=d?0:H,ig=d?1:-1,gx=W/2,dist=hyp(x-gx,y-og)||1,sd=x>=gx?1:-1,done=new Set([c]),\n T=(q,a,b)=>{q.tx=Math.max(R,Math.min(W-R,a));q.ty=Math.max(R,Math.min(H-R,b));done.add(q)},\n near=(k=='fk'||k=='pen')&&dist<1000,gD=P.find(q=>q.t==d&&!q.r),gA=P.find(q=>q.t==t&&!q.r),B0={x,y};\n if(gD&&gD!==c){if(k=='pen')T(gD,gx,og+ig*R*1.6);else if(near)T(gD,gx+sd*GW*.2,og+ig*34);else if(k=='corner')T(gD,gx+sd*GW*.2,og+ig*30)}\n if(gA&&gA!==c){const h=hyH(gA);T(gA,h.x,h.y)}\n if(k=='fk'&&near){ /* barrera entre la pelota y el arco, a 9,15 m */\n  const n=dist<600?5:dist<850?4:3,ux=(gx-x)/dist,uy=(og-y)/dist,wx=x+ux*105,wy=y+uy*105,\n  w=P.filter(q=>q.t==d&&q.r&&!done.has(q)).sort((a,b)=>d2(a,{x:wx,y:wy})-d2(b,{x:wx,y:wy})).slice(0,n);\n  w.forEach((q,i)=>T(q,wx-uy*(i-(n-1)/2)*27,wy+ux*(i-(n-1)/2)*27))}\n const A=P.filter(q=>q.t==t&&q.r&&!done.has(q)).sort((a,b)=>b.r-a.r||d2(a,B0)-d2(b,B0));\n if(k=='pen'){const ci=[0,0]; /* todos fuera del área y del arco */\n  P.filter(q=>q.r&&!done.has(q)).forEach(q=>{const n=ci[q.t]++,s=(n%2?1:-1)*(q.t==t?1:-1);\n   if(q.t==t&&q.r==1)T(q,gx+s*(200+n*30),og+ig*H*.5);else T(q,gx+s*(130+(n>>1)*85),og+ig*(BD+75+(q.t==t?0:60)))})}\n else if(k=='corner'){const SL=[-150,-70,0,75,155,-230];A.filter(q=>q.r>1).slice(0,6).forEach((q,i)=>T(q,gx+SL[i],og+ig*(150+(i%3)*55)));\n  A.filter(q=>!done.has(q)).forEach((q,i)=>T(q,gx+(i%2?1:-1)*260,og+ig*(i<2?560:H*.5)))}\n else if(k=='fk'&&near){A.filter(q=>q.r==2).sort((a,b)=>d2(a,B0)-d2(b,B0)).slice(0,2).forEach((q,i)=>T(q,x+(i?1:-1)*150,y+ig*80));\n  A.filter(q=>!done.has(q)).forEach((q,i)=>{if(i<4)T(q,gx+[-90,60,170,-200][i],og+ig*(BD-70+(i%2)*45));else T(q,hyH(q).x,og+ig*H*.45)})}\n else if(k=='throw'){A.sort((a,b)=>d2(a,B0)-d2(b,B0)).slice(0,4).forEach((q,i)=>T(q,x+(x<gx?1:-1)*(130+i*90),y+(i%2?1:-1)*(120+i*55)))}\n if(k=='corner'||(k=='fk'&&near)||k=='throw'){ /* marcas: cada defensor toma un atacante, del lado del arco */\n  const tg=P.filter(q=>q.t==t&&q.tx!=null&&q!==c&&q.r&&hyp(q.tx-x,q.ty-y)>115);\n  P.filter(q=>q.t==d&&q.r&&!done.has(q)).forEach(q=>{let b=null,bd=1e9;tg.forEach(a=>{const e=hyp(a.tx-q.x,a.ty-q.y);if(!a.mkd&&e<bd){bd=e;b=a}});\n   if(b){b.mkd=1;const n=hyp(gx-b.tx,og-b.ty)||1;T(q,b.tx+(gx-b.tx)/n*42,b.ty+(og-b.ty)/n*42)}})}\n P.forEach(q=>{if(done.has(q))return;const h=hyH(q);\n  if(!q.r){T(q,h.x,h.y);return}\n  if(q.t==t){const o2=t?0:H,i2=t?1:-1;\n   if(k=='goalkick')T(q,h.x+(x-gx)*.2,o2+i2*[0,520,950,1350][q.r]);else T(q,h.x+(x-gx)*.25,y+ad*[0,-400,-150,150][q.r])}\n  else T(q,h.x+(x-h.x)*.3,og+(y-og)*[0,.5,.7,.88][q.r])});\n if(k!='pen')P.forEach(q=>{if(q.t==d&&q.tx!=null){const e=hyp(q.tx-x,q.ty-y);if(e<100&&e>0){q.tx=x+(q.tx-x)/e*100;q.ty=y+(q.ty-y)/e*100}}});\n let m=0;P.forEach(q=>{if(q.tx!=null&&q!==c)m=Math.max(m,hyp(q.tx-q.x,q.ty-q.y))});return Math.min(4.2,Math.max(1.8,m/250+.5))}\nfunction spMove(dt){P.forEach(q=>{if(q===SPM.c||q.tx==null)return;mv(q,q.tx,q.ty,spd(q)*2.4,dt);q.x+=q.vx*dt;q.y+=q.vy*dt;cl(q);fc(q,dt)})}\nfunction spKick(p){const k=SPM.k,t=p.t,gy=t?H:0,m=P.filter(q=>q.t==t&&q.r&&q!==p);\n if(k=='fk'&&Math.abs(p.y-gy)<950&&rnd()<.55){const tx=W/2+(rnd()<.5?-1:1)*GW*.36;kick(p,Math.atan2(gy-p.y,tx-p.x)+(rnd()-.5)*.16*(1.4-p.sh),680+rnd()*260,'s',290,(p.x<W/2?1:-1)*.5);return}\n if(k=='corner'){const b=m.filter(q=>Math.abs(q.x-W/2)<280&&Math.abs(q.y-gy)<460);if(b.length){passTo(p,b[Math.floor(rnd()*b.length)],'g','u');return}}\n aiPass(p)}\nconst _r2=restart;restart=function(t,x,y,msg,gk){\n if(msg=='¡Atajada!'&&LASTSP&&rnd()<.5){ /* rebote tras atajada en penal / tiro libre */\n  const L=LASTSP,og=L.t?H:0,ig=L.t?-1:1;LASTSP=null;SPM={};B.o=null;B.x=W/2+(rnd()-.5)*200;B.y=og+ig*(150+rnd()*60);B.vx=(rnd()-.5)*140;B.vy=ig*(90+rnd()*90);B.z=0;B.vz=0;B.lt=1-L.t;B.type=0;B.off=[];S.msg='¡Rebote!';S.pause=.5;S.rs=null;S.ov=null;return}\n LASTSP=null;const pr=P.map(q=>[q.x,q.y]);_r2(t,x,y,msg,gk);const c=B.o;if(!c)return;\n P.forEach((q,i)=>{if(q!==c){q.x=pr[i][0];q.y=pr[i][1]}q.sl=0;q.dn=0;q.vx=q.vy=0});\n B.x=c.x+c.dx*(R+3);B.y=c.y+c.dy*(R+3);B.z=0;B.vz=0;\n const k=msg=='Córner'?'corner':gk?'goalkick':msg=='Saque de banda'?'throw':msg=='¡Fuera de juego!'?'ofs':'fk';\n SPM={k,c,t,hold:k=='fk'||k=='corner'||k=='throw',tm:0,x:B.x,y:B.y};S.pause=plan(k=='ofs'?'fk0':k,t,c.x,c.y,c)};\nconst _s2=startSP;startSP=function(ty,t,k){ /* penal / tiro libre peligroso: primero se organizan en la cancha, después el remate */\n if(SPM.go){SPM.go=0;_s2(ty,t,k);return}\n const x=ty=='pen'?W/2:k.x,y=ty=='pen'?(t?H-200:200):k.y;\n k.x=x;k.y=y;k.vx=k.vy=0;P.forEach(q=>{q.sl=0;q.dn=0;q.vx=q.vy=0});B.x=x;B.y=y;B.z=0;B.vz=0;\n SPM={k:ty,c:k,t,hold:0,tm:0,x,y};LASTSP={t,x,y};\n S.pause=plan(ty,t,x,y,k)+.2;S.msg=ty=='pen'?'¡PENAL!':'Tiro libre peligroso';S.after=()=>{SPM.go=1;startSP(ty,t,k)}};\nconst _g2=goal;goal=function(t){SPM={};LASTSP=null;_g2(t)};\nconst _k2=kickoff;kickoff=function(t){ /* después del gol: vuelven caminando a sus posiciones */\n const pr=P.map(q=>[q.x,q.y]);_k2(t);SPM={};\n if(pr.some(a=>a[0]||a[1])){let m=0;P.forEach((q,i)=>{q.tx=q.x;q.ty=q.y;if(q===B.o)return;q.x=pr[i][0];q.y=pr[i][1];m=Math.max(m,hyp(q.tx-q.x,q.ty-q.y))});\n  SPM={k:'ko',c:B.o,t,hold:0,tm:0,x:B.x,y:B.y};S.pause=Math.min(4.5,Math.max(1.8,m/250+.4))}};\nconst _u2=upd;upd=function(dt){if(SPM.k=='ko'&&S.pause>0&&S.pause<=dt*2)P.forEach(q=>{if(q!==B.o&&q.tx!=null){q.x=q.tx;q.y=q.ty}});\n if(!S.sp&&S.pause>0&&!S.cs&&SPM.k)spMove(dt);\n _u2(dt);\n if(SPM.k&&!S.sp&&S.pause<=0&&!S.after&&(B.o!==SPM.c||hyp(B.x-SPM.x,B.y-SPM.y)>260))SPM={}};\nconst _o2=aiOwn;aiOwn=function(p,dt,f){\n if(SPM.hold&&p===SPM.c&&S.pause<=0){SPM.tm+=dt;mv(p,p.x,p.y,0,dt);if(SPM.tm>(SPM.k=='corner'?1.5:1.1)){spKick(p);SPM.hold=0}return}\n _o2(p,dt,f)};\nconst _f2=aiOff;aiOff=function(p,dt,f){\n if(SPM.hold&&S.pause<=0&&B.o===SPM.c&&p.tx!=null){mv(p,p.tx,p.ty,spd(p)*1.1,dt);return}\n _f2(p,dt,f)};\nconst _gk2=aiGK;aiGK=function(p,dt){\n if(SPM.hold&&S.pause<=0&&B.o===SPM.c&&p.tx!=null){mv(p,p.tx,p.ty,200,dt);return}\n _gk2(p,dt)};\n\n/* ===== v16 · suplentes y cambios durante el partido (hasta 5) ===== */\nconst SUBS=((CF&&CF.subs)||[]).map(s=>Object.assign({u:0},s));let SUBN=0;\nconst stt=(g,r)=>{const q=clampN((g-55)/45,0,1.1);return{sp:clampN(.8+q*.26+(r==3?.06:0)+rnd()*.03,.78,1.14),st:clampN(.7+q*.55+rnd()*.05,.7,1.35),sh:clampN(.5+q*.5+(r==3?.06:r==1?-.08:0),.45,1.05),ps:clampN(.5+q*.5+(r==2?.05:0),.45,1.05),drb:clampN(.5+q*.5+rnd()*.05,.45,1.05),df:clampN(.45+q*.6+(r==1?.15:r==3?-.1:0),.4,1.2)}};\nfunction subBack(){S.run=1;S.pz=0;pauseGame(true)}\nfunction subUI(a,i){const o=$('ov');\n if(a==0){o.innerHTML='<h1>🔁 ¿Quién sale?</h1>'+P.filter(p=>p.t==0).map(p=>'<button class=\"btn d\" onclick=\"subUI(1,'+P.indexOf(p)+')\">'+p.num+' · '+p.sn+' · '+Math.round(p.grl)+'</button>').join('')+'<button class=\"btn\" onclick=\"subBack()\">Volver</button>';return}\n const out=P[i];o.innerHTML='<h1>Entra por '+out.sn+'</h1>'+SUBS.map((s,j)=>s.u||(s.r==0)!=(out.r==0)?'':'<button class=\"btn d\" onclick=\"doSub('+i+','+j+')\">'+s.sn+' · '+s.pos+' · '+s.grl+'</button>').join('')+'<button class=\"btn\" onclick=\"subUI(0)\">Atrás</button>'}\nfunction doSub(i,j){const p=P[i],s=SUBS[j];if(!p||!s||s.u||SUBN>=5)return;const g=s.grl-(s.r==p.r?0:6);s.u=1;SUBN++;\n Object.assign(p,stt(g,p.r),{pid:s.id,name:s.name,sn:s.sn,grl:g,look:s.look,e:1});subBack()}\nconst _pg=pauseGame;pauseGame=function(v){_pg(v);if(v&&S.pz&&SUBS.some(s=>!s.u)&&SUBN<5)$('ov').insertAdjacentHTML('beforeend','<button class=\"btn d\" onclick=\"subUI(0)\">🔁 Cambios ('+(5-SUBN)+' disponibles)</button>')};\n\n\n/* U11_MATCH_ENHANCEMENTS_START */\n/* Embedded into both match engines by scripts/sync-match-engine.mjs. */\n(()=>{\nconst PREFIX='u11-match';\nlet selected=null,manualLock=false,manualAt=0,switchCooldown=0,autoTimer=0,lastOwner=null;\nlet bindingCapture='',bindings={short:'e',long:'f',switch:'q',near:'r',defend:' '};\nlet leftPress=null,rightPress=null,pendingPass=null,pendingShot=null;\nconst chordKeys=new Map(),DOUBLE_CLICK_MS=300,HOLD_PASS_MS=280;\nconst actions=[\n ['short','Pase corto'],['long','Pase largo'],['switch','Cambiar jugador'],['near','Compañero cercano'],['defend','Entrada defensiva']\n];\nconst clamp=(v,a,b)=>Math.max(a,Math.min(b,v));\nfunction spCamera(q,h){\n const distance=q&&q.k?Math.abs((q.t?H:0)-q.k.y):0;\n const zoom=q&&q.ty==='fk'?clamp(1.12-distance/3500,.72,1.08):1;\n const gh=h*.5*zoom;\n return{gw:h*1.05*zoom,gh,gt:h*.1+(h*.5-gh)/2,distance};\n}\nwindow.u11SpCamera=spCamera;\nconst keyName=k=>k===' '?'Espacio':k.length===1?k.toUpperCase():k;\nconst validPlayer=p=>p&&p.t===0&&Number.isInteger(p.r)&&p.r>=0;\nconst roster=()=>P.filter(validPlayer);\nconst findClosest=(arr,point)=>arr.slice().sort((a,b)=>d2(a,point)-d2(b,point));\nconst playerAtBall=()=>validPlayer(B.o)?B.o:null;\n\nfunction chooseManual(mode){\n if(switchCooldown>0)return;\n const arr=findClosest(roster().filter(p=>p.r),B);\n if(!arr.length)return;\n let next=arr[0];\n if(mode==='cycle'&&next===selected&&arr.length>1)next=arr[1];\n selected=next;manualLock=true;manualAt=performance.now();autoTimer=0;\n S.ov=null;S.ovT=0;switchCooldown=.28;\n}\nfunction selectStable(holder,mine,dt){\n switchCooldown=Math.max(0,switchCooldown-dt);\n const candidates=mine.filter(validPlayer);\n if(!selected||!validPlayer(selected)||!candidates.includes(selected))selected=candidates[0]||null;\n if(holder){\n  if(!lastOwner||lastOwner!==holder){\n   selected=holder;manualLock=false;autoTimer=0;\n  }\n  lastOwner=holder;\n }else{\n  lastOwner=null;\n  if(S.ov&&validPlayer(S.ov)&&S.ovT>0&&performance.now()-manualAt>950){\n   selected=S.ov;manualLock=false;autoTimer=0;\n  }\n  if(!manualLock&&selected&&candidates.length>1){\n   const current=d2(selected,B),near=candidates[0],nearest=d2(near,B);\n   if(current>500*500&&nearest+220*220<current)autoTimer+=dt;\n   else autoTimer=0;\n   if(autoTimer>1.15&&switchCooldown<=0){selected=near;autoTimer=0;switchCooldown=.65}\n  }\n }\n return selected;\n}\nwindow.u11Switch=chooseManual;\nwindow.u11Select=selectStable;\n\nfunction clearInputs(){\n K.jx=K.jy=0;K.spr=0;K.sh=0;K.fire=-1;K.pass=0;K.dbl=0;K.sw=0;K.near=0;\n if(pendingPass)clearTimeout(pendingPass.timer);\n if(pendingShot)clearTimeout(pendingShot.timer);\n pendingPass=pendingShot=leftPress=rightPress=null;chordKeys.clear();\n for(const k of Object.keys(kk))kk[k]=0;\n if(kn)kn.style.transform='none';\n}\nfunction setBinding(action,key){\n const other=Object.keys(bindings).find(k=>k!==action&&bindings[k]===key);\n if(other)bindings[other]=bindings[action];\n bindings[action]=key;bindingCapture='';\n refreshBindings();\n}\nfunction refreshBindings(){\n document.querySelectorAll('[data-bind]').forEach(b=>b.textContent=keyName(bindings[b.dataset.bind]));\n const hint=$('u11-bind-hint');\n if(hint)hint.textContent=bindingCapture?'Presiona una tecla nueva para '+actions.find(a=>a[0]===bindingCapture)[1]+'.':'WASD mover · Shift correr · '+keyName(bindings.short)+' pase · '+keyName(bindings.long)+' pase largo · clic: pase · clic derecho: tiro';\n}\nfunction addControlsHelp(){\n const go=$('go');\n if(!go||$('u11-controls'))return;\n const panel=document.createElement('section');panel.id='u11-controls';\n panel.innerHTML='<b>CONTROLES DE PC</b><div class=\"u11-bindings\"></div><small id=\"u11-bind-hint\"></small><small class=\"u11-help-note\">Clic izquierdo: pase · mantenlo para alargarlo · doble clic para picarla. Clic derecho: tiro · doble clic para picarla. Mantén Z + clic derecho para trivela izquierda; X + clic derecho para derecha. En faltas y penales, mueve el mouse para apuntar y mantén el tiro para cargar.</small>';\n const style=document.createElement('style');style.textContent=\n  '#u11-controls{width:min(420px,92vw);margin:7px 0;padding:10px 12px;border:1px solid #ffffff30;border-radius:12px;background:#0007;text-align:left;font-size:12px}'+\n  '#u11-controls>b{display:block;color:#ffd23f;margin-bottom:6px}#u11-controls .u11-bindings{display:flex;flex-wrap:wrap;gap:4px}'+\n  '#u11-controls button{border:1px solid #ffffff30;border-radius:8px;background:#ffffff18;color:#fff;padding:5px 8px;font-size:11px}'+\n  '#u11-controls small{display:block;color:#ddd;margin-top:6px;line-height:1.35}'+\n  '#u11-select-card{position:absolute;z-index:5;left:10px;top:108px;display:flex;align-items:center;gap:8px;padding:6px 9px;border-radius:10px;background:#06130ce8;border:1px solid #ffd23f88;color:white;font:700 12px system-ui;pointer-events:none;max-width:min(240px,55vw)}'+\n  '#u11-select-card img{width:34px;height:46px;object-fit:cover;border-radius:5px}#u11-select-card .u11-stamina{height:4px;background:#ffffff30;border-radius:4px;overflow:hidden;margin-top:4px}'+\n  '#u11-select-card .u11-stamina i{display:block;height:100%;background:#4bd37b}'+\n  '#u11-hint{position:absolute;z-index:4;bottom:8px;left:50%;transform:translateX(-50%);padding:5px 9px;border-radius:10px;background:#0009;color:#fff;font:600 11px system-ui;white-space:nowrap;pointer-events:none}'+\n  '#u11-power-label{position:absolute;z-index:5;left:50%;top:calc(44px + env(safe-area-inset-top,0px));transform:translateX(-50%);padding:5px 9px;border-radius:9px;background:#000b;color:#ffd23f;font:700 12px system-ui;pointer-events:none}'+\n  '@media(max-width:700px){#u11-hint{font-size:9px;bottom:4px}#u11-select-card{top:104px;max-width:48vw}#u11-controls{font-size:11px}}';\n document.head.appendChild(style);go.parentNode.insertBefore(panel,go);\n const buttons=panel.querySelector('.u11-bindings');\n for(const [id,label] of actions){\n  const b=document.createElement('button');b.type='button';b.dataset.bind=id;b.textContent=keyName(bindings[id]);b.title='Configurar '+label;buttons.appendChild(b);\n  b.addEventListener('click',()=>{bindingCapture=id;refreshBindings()});\n }\n panel.addEventListener('click',e=>{if(e.target.closest('[data-bind]'))e.preventDefault()});\n const info=document.createElement('div');info.id='u11-select-card';\n info.innerHTML='<img alt=\"\" hidden><div><div class=\"u11-name\"></div><div class=\"u11-meta\"></div><div class=\"u11-stamina\"><i></i></div></div>';\n document.body.appendChild(info);\n const hint=document.createElement('div');hint.id='u11-hint';document.body.appendChild(hint);\n const power=document.createElement('div');power.id='u11-power-label';power.hidden=true;document.body.appendChild(power);\n refreshBindings();\n}\n\nfunction currentAim(e){\n const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*cv.width/r.width,y=(e.clientY-r.top)*cv.height/r.height;\n if(S.sp){\n  const q=S.sp,h=cv.height,{gw,gt,gh}=spCamera(q,h),cx=cv.width/2;\n  q.rx=clamp((x-cx)/(gw/2),-1.2,1.2);q.ry=clamp(1-(y-gt)/gh,-.2,1.2);q.mouseAim=true;\n  return null;\n }\n const wx=camX+(x-cv.width/2)/(sc*Z),wy=camY+(y-cv.height/2)/(sc*Z);\n return{x:wy,y:H-wx};\n}\nfunction pickToward(p,target,charge=0){\n const dx=target.x-p.x,dy=target.y-p.y,d=hyp(dx,dy)||1,ux=dx/d,uy=dy/d;\n let best=null,score=-1e9;\n for(const q of P){\n  if(q.t!==p.t||q===p||!q.r)continue;\n  const x=q.x-p.x,y=q.y-p.y,len=hyp(x,y);\n  if(len<55||len>700+charge*500)continue;\n  const alignment=(x*ux+y*uy)/len;if(alignment<.48)continue;\n  const pressure=Math.min(...P.filter(o=>o.t!==p.t).map(o=>hyp(o.x-q.x,o.y-q.y)));\n  const value=alignment*2.2+Math.min(1,pressure/180)+(charge*2.2-1)*len/950+(p.t?y:-y)/1200;\n  if(value>score){score=value;best=q}\n }\n return best;\n}\nfunction passToward(p,target,charge=0,loft=false){\n const best=pickToward(p,target,charge),dx=target.x-p.x,dy=target.y-p.y;\n if(best)passTo(p,best,'p',loft?'u':'');\n else if(loft)lob(p,target.x,target.y,'p');\n else kick(p,Math.atan2(dy,dx),clamp(240+hyp(dx,dy)*.38,240,900),'p',0);\n if(!B.lob){B.vx*=1+charge*.7;B.vy*=1+charge*.7}\n}\nfunction kickToward(p,target,chip=false,curveSide=0){\n const dx=target.x-p.x,dy=target.y-p.y,d=hyp(dx,dy)||1;\n const quality=clamp(p.sh||.65,.35,1.1),error=(1-quality)*.16+(rnd()-.5)*.045;\n const power=clamp(580+quality*210+(p.e||0)*80,520,850);\n const height=chip?260:target.y<(p.t?H:0)?180:70,curve=curveSide*.9;\n kick(p,Math.atan2(dy,dx)+error-curve*.16,power,'s',height,curve);\n}\nfunction curveModifier(){\n const active=Array.from(chordKeys.entries()).filter(([,state])=>state);\n if(!active.length)return 0;\n active.sort((a,b)=>b[1].at-a[1].at);\n const [key,state]=active[0];state.used=true;\n return key==='z'?-1:1;\n}\nfunction schedulePass(p,target){\n const tap={p,target,at:performance.now(),timer:0};\n tap.timer=setTimeout(()=>{\n  if(pendingPass===tap){pendingPass=null;if(S.run&&B.o===p)passToward(p,target)}\n },DOUBLE_CLICK_MS);\n pendingPass=tap;\n}\nfunction scheduleShot(p,target,curveSide){\n const tap={p,target,curveSide,at:performance.now(),timer:0};\n tap.timer=setTimeout(()=>{\n  if(pendingShot===tap){pendingShot=null;if(S.run&&B.o===p)kickToward(p,target,false,curveSide)}\n },DOUBLE_CLICK_MS);\n pendingShot=tap;\n}\nfunction scheduleSetPieceShot(p,curveSide,power){\n const tap={p,curveSide,power,at:performance.now(),timer:0};\n tap.timer=setTimeout(()=>{\n  if(pendingShot===tap){\n   pendingShot=null;\n   if(S.sp&&S.sp.k===p){S.sp.curve=curveSide;S.sp.chip=false;K.fire=power}\n  }\n },DOUBLE_CLICK_MS);\n pendingShot=tap;\n}\nfunction mouseStart(e){\n if(e.target!==cv||e.pointerType!=='mouse'||!S.run)return;\n if(S.sp){\n  if(e.button===2){\n   e.preventDefault();currentAim(e);\n   const p=S.sp.k,second=!!(pendingShot&&pendingShot.p===p&&performance.now()-pendingShot.at<=DOUBLE_CLICK_MS);\n   if(second){clearTimeout(pendingShot.timer);pendingShot=null}\n   rightPress={p,started:performance.now(),second,curveSide:curveModifier(),setPiece:true};\n   K.sh=1;K.ch=0;return;\n  }\n  if(e.button===0){currentAim(e);return}\n  return;\n }\n const p=playerAtBall()||ctrl;\n if(!p||e.button>2)return;\n if(B.o!==p)return;\n aimPt=currentAim(e);\n if(e.button===0){\n  e.preventDefault();\n  const second=!!(pendingPass&&pendingPass.p===p&&performance.now()-pendingPass.at<=DOUBLE_CLICK_MS);\n  if(second){clearTimeout(pendingPass.timer);pendingPass=null}\n  leftPress={p,started:performance.now(),second};return;\n }\n if(e.button===2){\n  e.preventDefault();\n  const second=!!(pendingShot&&pendingShot.p===p&&performance.now()-pendingShot.at<=DOUBLE_CLICK_MS);\n  if(second){clearTimeout(pendingShot.timer);pendingShot=null}\n  rightPress={p,started:performance.now(),second,curveSide:curveModifier()};\n }\n}\nlet aimPt=null;\nfunction mouseMove(e){if(!S.sp&&S.run)aimPt=currentAim(e);if(S.sp&&S.sp.ph===0)currentAim(e)}\nfunction mouseEnd(e){\n if(e.button===0&&leftPress){\n  const press=leftPress;leftPress=null;\n  if(!S.run||B.o!==press.p)return;\n  const target=currentAim(e);if(!target)return;\n  const held=(performance.now()-press.started)/1000;\n  if(press.second)passToward(press.p,target,0,true);\n  else if(held*1000>=HOLD_PASS_MS)passToward(press.p,target,clamp(held/1.2,0,1));\n  else passToward(press.p,target);\n  return;\n }\n if(e.button!==2)return;\n if(rightPress&&rightPress.setPiece){\n  const press=rightPress;rightPress=null;\n  if(!S.sp||S.sp.k!==press.p){K.sh=0;K.ch=0;return}\n  currentAim(e);\n  const power=Math.min(1,K.ch||.45),held=performance.now()-press.started;\n  K.sh=0;K.ch=0;\n  if(press.second){S.sp.curve=press.curveSide;S.sp.chip=true;K.fire=power}\n  else if(held>=DOUBLE_CLICK_MS){S.sp.curve=press.curveSide;S.sp.chip=false;K.fire=power}\n  else scheduleSetPieceShot(press.p,press.curveSide,power);\n  return;\n }\n if(S.sp&&K.sh){\n  currentAim(e);K.sh=0;K.fire=Math.min(1,K.ch||.45);K.ch=0;return;\n }\n if(!rightPress)return;\n const press=rightPress;rightPress=null;\n if(!S.run||B.o!==press.p)return;\n const target=currentAim(e);if(!target)return;\n if(press.second)kickToward(press.p,target,true,press.curveSide);\n else scheduleShot(press.p,target,press.curveSide);\n}\nfunction runBoundAction(act){\n if(act==='short'){K.gd='';K.pass=1}\n else if(act==='long'){K.gd='u';K.pass=1}\n else if(act==='switch')K.sw=1;\n else if(act==='near')K.near=1;\n else if(act==='defend'){K.gd='';K.pass=1}\n}\nfunction handleKeyDown(e){\n if(bindingCapture){\n  e.preventDefault();e.stopImmediatePropagation();\n  const k=e.key==='Space'?' ':e.key.toLowerCase();\n  if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift','escape','p'].includes(k))return;\n  setBinding(bindingCapture,k);return;\n }\n if(!S.run&&!S.sp)return;\n const key=e.key.toLowerCase(),act=Object.keys(bindings).find(k=>bindings[k]===key);\n if(key==='z'||key==='x'){\n  e.preventDefault();e.stopImmediatePropagation();\n  if(!e.repeat)chordKeys.set(key,{act,used:false,at:performance.now()});\n  return;\n }\n if(!act){\n  if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(key))e.preventDefault();\n  return;\n }\n e.preventDefault();e.stopImmediatePropagation();\n if(e.repeat)return;\n if(act==='short'){K.pt=performance.now();return}\n runBoundAction(act);\n}\nfunction handleKeyUp(e){\n const key=e.key.toLowerCase();\n if(K.pt&&key===bindings.short){K.pc=Math.min(1,(performance.now()-K.pt)/1200);K.pt=0;runBoundAction('short')}\n const chord=chordKeys.get(key);\n if(chord){\n  e.preventDefault();e.stopImmediatePropagation();chordKeys.delete(key);\n  if(!chord.used&&chord.act)runBoundAction(chord.act);\n  return;\n }\n if(Object.values(bindings).includes(key)||['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(key)){e.preventDefault();if(Object.values(bindings).includes(key))e.stopImmediatePropagation()}\n}\nfunction renderSelected(){\n const p=ctrl,el=$('u11-select-card');if(!el)return;\n el.hidden=!S.run||!p;\n if(!p)return;\n const img=el.querySelector('img');\n if(p.img){img.src=p.img;img.hidden=false}else{img.removeAttribute('src');img.hidden=true}\n el.querySelector('.u11-name').textContent=p.name||p.sn||'Jugador';\n el.querySelector('.u11-meta').textContent='GRL '+(p.grl||'—')+' · '+(p.pos||'—')+' · '+(TN[p.t]||'Equipo');\n el.querySelector('.u11-stamina i').style.width=Math.round((p.e||0)*100)+'%';\n}\nfunction aimLine(to,color){\n const p=ctrl,S2=(x,y)=>[cv.width/2+(H-y-camX)*sc*Z,cv.height/2+(x-camY)*sc*Z],a=S2(p.x,p.y),b=S2(to.x,to.y);\n g.save();g.setTransform(1,0,0,1,0,0);g.strokeStyle=color;g.lineWidth=4;g.setLineDash([12,8]);\n g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.setLineDash([]);g.beginPath();g.arc(b[0],b[1],14,0,7);g.stroke();g.restore();\n}\nfunction drawAims(){\n const p=ctrl;if(S.sp||!S.run||!p||B.o!==p)return;\n const now=performance.now(),m=hyp(K.jx,K.jy);\n if(leftPress&&aimPt){const c=clamp((now-leftPress.started)/1200,0,1),q=pickToward(p,aimPt,c);aimLine(q||aimPt,'#ffd23f')}\n else if(K.pt){const c=clamp((now-K.pt)/1200,0,1),ax=m>.2?K.jx/m:p.dx,ay=m>.2?K.jy/m:p.dy,q=passPick(p,ax,ay,c);aimLine(q||{x:p.x+ax*300,y:p.y+ay*300},'#ffd23f')}\n if(rightPress&&aimPt)aimLine(aimPt,'#ff4d4d');\n else if(K.sh)aimLine({x:W/2+(TOUCH?K.am||0:K.jx)*GW*(TOUCH?.46:.42),y:0},'#ff4d4d');\n}\nfunction renderAim(){\n drawAims();\n const q=S.sp,el=$('u11-power-label');if(!el)return;\n el.hidden=!q||q.ph!==0||q.t!==0;\n const view=q&&spCamera(q,cv.height);\n if(q&&q.ph===0&&q.t===0)el.textContent=(q.ty==='pen'?'PENAL':'TIRO LIBRE · '+Math.round(view.distance/22)+' m')+' · POTENCIA '+Math.round((K.ch||0)*100)+'% · mueve el mouse para apuntar';\n if(!q||q.ph!==0||q.t!==0)return;\n const h=cv.height,{gw,gt,gh}=view,cx=cv.width/2,gy=gt+gh;\n const fk=q.ty==='fk',bd=fk?.78:.62,sx=cx-(fk?.05:0)*gw/2,sy=gy+bd*h*.4-h*.008;\n const tx=cx+q.rx*gw/2,ty=gt+(1-q.ry)*gh;\n g.save();g.setTransform(1,0,0,1,0,0);g.strokeStyle='#ffd23f';g.fillStyle='#ffd23f';g.lineWidth=Math.max(2,h*.004);g.setLineDash([8,6]);\n g.beginPath();g.moveTo(sx,sy);g.lineTo(tx,ty);g.stroke();g.setLineDash([]);\n const a=Math.atan2(ty-sy,tx-sx),head=Math.max(9,h*.018);g.beginPath();g.moveTo(tx,ty);g.lineTo(tx-head*Math.cos(a-.45),ty-head*Math.sin(a-.45));g.lineTo(tx-head*Math.cos(a+.45),ty-head*Math.sin(a+.45));g.closePath();g.fill();\n g.beginPath();g.arc(tx,ty,Math.max(7,h*.013),0,Math.PI*2);g.stroke();g.restore();\n}\n\nconst originalAiPass=aiPass;\naiPass=function(p,mode){\n /* mode 'carry' = pase opcional del que lleva la pelota: no vale tocar para atrás si puede seguir avanzando */\n const opponents=P.filter(q=>q.t!==p.t&&q.r),carry=mode==='carry',\n  press=opponents.length?Math.min(...opponents.map(q=>hyp(q.x-p.x,q.y-p.y))):999;\n let best=null,bestScore=-1e9;\n for(const m of P){\n  if(m.t!==p.t||m===p||!m.r)continue;\n  const dx=m.x-p.x,dy=m.y-p.y,d=hyp(dx,dy);\n  if(d<80||d>850)continue;\n  const forward=p.t?dy:-dy,back=forward<-35;\n  /* pase hacia atrás: solo si lo están ahogando; si no, conduce hacia adelante */\n  if(back&&carry&&(press>58||(p.t?H-p.y:p.y)<H*.62))continue;\n  let laneRisk=0;\n  for(const q of opponents){\n   const vx=dx,vy=dy,len2=vx*vx+vy*vy||1;\n   const u=clamp(((q.x-p.x)*vx+(q.y-p.y)*vy)/len2,0,1);\n   const gap=hyp(q.x-(p.x+u*vx),q.y-(p.y+u*vy));\n   laneRisk=Math.max(laneRisk,clamp((95-gap)/95,0,1)*(1-u*.25));\n  }\n  const space=Math.min(...opponents.map(q=>hyp(q.x-m.x,q.y-m.y)));\n  const skill=(p.ps||.6)*.55+(m.ps||.6)*.2;\n  const score=forward*.62+clamp(space/200,0,1.4)*145-d*.19-laneRisk*210+skill*45+(rnd()-.5)*(diff===2?18:diff===0?70:38)-(back?170+(-forward)*.45:0);\n  if(score>bestScore){bestScore=score;best=m}\n }\n if(best&&bestScore>-120){passTo(p,best,'p',bestScore>250?'r':'');return true}\n if(carry)return false; /* sin buen pase: sigue avanzando con la pelota */\n originalAiPass(p);return true;\n};\nwindow.u11FoulChance=function(tackler,carrier,behind){\n if(!(tackler.sl>0))return 0;\n const inBox=Math.abs(carrier.x-W/2)<BX&&(tackler.t?carrier.y<BD:carrier.y>H-BD);\n const goalDistance=Math.abs((tackler.t?0:H)-carrier.y);\n const lastMoment=inBox&&goalDistance<155&&hyp(tackler.x-carrier.x,tackler.y-carrier.y)<54;\n let chance=(tackler.sl>0?.11:.045)+(behind?.07:0);\n chance*=1-clamp((tackler.df||.5)*.25,0,.3);\n if(inBox)chance*=lastMoment?.55:.07;\n return clamp(chance,.004,.22);\n};\nconst originalAiOff=aiOff;\naiOff=function(p,dt,f){\n p.aiSlideCd=Math.max(0,(p.aiSlideCd||0)-dt);\n const carrier=B.o;\n if(carrier&&carrier.t!==p.t&&carrier.r&&p.aiSlideCd<=0&&p.sl<=0&&p.dn<=0){\n  const dx=carrier.x-p.x,dy=carrier.y-p.y,d=hyp(dx,dy)||1;\n  const goalDistance=Math.abs((p.t?0:H)-carrier.y);\n  const inBox=Math.abs(carrier.x-W/2)<BX&&(p.t?carrier.y<BD:carrier.y>H-BD);\n  const lastMoment=inBox&&goalDistance<145&&d<72;\n  const safeToSlide=!inBox||goalDistance>330||lastMoment;\n  const closing=p.vx*dx+p.vy*dy>-25||d<32;\n  const skill=clamp(.16+(p.df||.6)*.24+(diff-1)*.07,.08,.56);\n  if(d<48+(p.df||.6)*12&&safeToSlide&&closing&&rnd()<skill*dt*1.25&&((dx*carrier.dx+dy*carrier.dy)/d<.5||rnd()<.12)){\n   p.aiSlideCd=2.8+rnd()*.8+(1-(p.df||.6))*.8;\n   p.sl=.24;p.sc=Math.max(p.sc||0,3.5);\n   const ang=Math.atan2(B.y-p.y,B.x-p.x)+(rnd()-.5)*(1-(p.df||.6))*1.1;p.vx=Math.cos(ang)*250;p.vy=Math.sin(ang)*250;return;\n  }\n }\n originalAiOff(p,dt,f);\n};\naiOwn=function(p,dt,f){\n const dir=p.t?1:-1,goalY=p.t?H:0,distGoal=Math.abs(goalY-p.y);\n const opponents=P.filter(q=>q.t!==p.t&&q.r);\n const pressure=Math.min(...opponents.map(q=>hyp(q.x-p.x,q.y-p.y)));\n p.aiDribbleCd=Math.max(0,(p.aiDribbleCd||0)-dt);\n p.aiDribbleT=Math.max(0,(p.aiDribbleT||0)-dt);\n const urgency=p.t&&S.t>T*.72&&S.sc[1]<S.sc[0]?1:0;\n p.at-=dt;\n if(p.at<=0){\n  p.at=.32+rnd()*.22;\n  const lane=Math.abs(p.x-W/2),inside=distGoal<490&&lane<GW*.95+distGoal*.15;\n  const shotChance=clamp(.12+(490-distGoal)/490*.28+(p.sh||.55)*.24+\n   (pressure>100?.08:-.1)+(diff-1)*.055+urgency*.18,.06,.72);\n  if(inside&&rnd()<shotChance){\n   const targetX=W/2+(rnd()-.5)*GW*.68;\n   const precision=clamp(p.sh||.55,.35,1.1),error=(1-precision)*.22+(diff===0?.12:diff===2?.025:.06);\n   kick(p,Math.atan2(goalY-p.y,targetX-p.x)+(rnd()-.5)*error*2,620+precision*250+rnd()*100,'s',rnd()<.15?180:0);\n   return;\n  }\n  const wide=lane>GW*.9&&distGoal<660;\n  if(wide&&rnd()<.5){\n   const runners=P.filter(q=>q.t===p.t&&q.r&&q!==p&&Math.abs(q.y-goalY)<620)\n    .sort((a,b)=>Math.abs(a.y-goalY)-Math.abs(b.y-goalY));\n   if(runners[0]){passTo(p,runners[0],'p','u');return}\n  }\n  if(pressure<112||rnd()<clamp(.2+(p.ps||.55)*.24+(diff-1)*.08+urgency*.12,.12,.62)){\n   if(aiPass(p,'carry'))return;\n  }\n }\n let ax=W/2-p.x,ay=goalY-p.y;const n=hyp(ax,ay)||1;\n ax/=n;ay/=n;\n const dribbling=clamp(p.drb||p.sh||.6,.35,1.08);\n let tx=p.x+ax*120,ty=p.y+ay*120;\n for(const q of opponents){\n  const dx=p.x-q.x,dy=p.y-q.y,d=hyp(dx,dy);\n  if(d<125&&d>0){const weight=(125-d)/125*(.45+dribbling*.7);tx+=dx/d*weight*100;ty+=dy/d*weight*55}\n }\n if(pressure>72&&pressure<152&&p.aiDribbleCd<=0&&rnd()<clamp(.1+(dribbling-.5)*.45,.04,.32)*dt*1.8){\n  const left=opponents.reduce((m,q)=>Math.min(m,hyp(q.x-(p.x-ay*78),q.y-(p.y+ax*78))),1e6);\n  const right=opponents.reduce((m,q)=>Math.min(m,hyp(q.x-(p.x+ay*78),q.y-(p.y-ax*78))),1e6);\n  p.aiDribbleSide=left>right?1:-1;p.aiDribbleT=.34;\n  p.aiDribbleCd=1.8+(1-dribbling)*2.1+rnd()*.7;\n }\n if(p.aiDribbleT>0){\n  const side=p.aiDribbleSide||1;\n  tx+=-ay*side*62;ty+=ax*side*62;\n }\n mv(p,tx,ty,spd(p)*(.86+dribbling*.08)*f,dt);\n};\nspUpd=function(dt){\n const q=S.sp;if(!q)return;\n q.tm+=dt;\n if(q.ph===0){\n  if(q.t===0){\n   if(K.sh)K.ch=Math.min(1.15,K.ch+dt*1.1);\n   if(K.sh&&!q.mouseAim){q.rx=clamp((K.bx||0)/95,-1,1);q.ry=clamp(.5-(K.by||0)/100,0,1)}\n   if(K.fire>=0){\n    q.pw=clamp(K.fire,.12,1);K.fire=-1;\n    const skill=clamp(q.k&&q.k.sh||.55,.35,1.05),spread=(1-skill)*.2+Math.max(0,q.pw-.82)*.36+(q.ty==='fk'?.4:0);\n    q.fx=clamp(q.rx+(rnd()-.5)*spread-(q.curve||0)*.1,-1.25,1.25);\n    q.fy=clamp(q.ry+(rnd()-.5)*spread*.72+(q.chip?.18:0),-.25,1.25);\n    q.curve=0;q.chip=false;\n    q.gx=(rnd()-.5)*1.5;q.gy=.25+rnd()*.5;q.dv=q.gy>.58?1:0;q.ph=1;q.tm=0;\n   }\n  }else if(K.pass||q.tm>(q.sel!=null?q.sel+.35:5)){\n   if(K.pass){q.dive=K.gd==='r'?1:K.gd==='l'?-1:0;q.dv=K.gd==='u'?1:0}\n   K.pass=0;\n   const skill=clamp(q.k&&q.k.sh||.55,.35,1.05),targets=[-.78,-.42,0,.42,.78];\n   q.rx=targets[Math.floor(rnd()*targets.length)];q.ry=rnd()<.22?(.76+rnd()*.2):(.08+rnd()*.42);\n   q.pw=.62+skill*.24;q.fx=clamp(q.rx+(rnd()-.5)*(1-skill)*.17,-1,1);q.fy=q.ry;\n   if(q.ty==='fk'&&rnd()<.18){if(rnd()<.5)q.fx=(q.fx<0?-1:1)*(1.04+rnd()*.15);else q.fy=1.05+rnd()*.15}\n   q.gx=q.dive*.68;q.gy=q.dv?.86:.22;q.ph=1;q.tm=0;\n  }\n }else if(q.ph===1&&q.tm>1.05){\n  const outside=Math.abs(q.fx)>1||q.fy<0||q.fy>1,fk=q.ty==='fk';\n  const keeper=P.find(p=>p.t!==q.t&&!p.r),ks=keeper?gkSt(keeper).q:.5;\n  const wall=fk&&q.fy<.72&&Math.abs(q.fx)<.85&&rnd()<.42;\n  let saveP;\n  if(q.t===1){ /* atajás vos: manda la zona que elegiste */\n   const col=q.fx<-.25?-1:q.fx>.25?1:0,alto=q.fy>.5?1:0;\n   saveP=col!==q.dive?0:alto===q.dv?(fk?.92:.85):(fk?.55:.35);\n  }else{\n   if(fk&&rnd()<.7){q.gx=clamp(q.fx+(rnd()-.5)*.4,-.85,.85);q.gy=clamp(q.fy+(rnd()-.5)*.3,.15,.9);q.dv=q.gy>.58?1:0} /* el arquero lee el tiro libre */\n   const covered=Math.abs(q.gx-q.fx)<.14+ks*.26&&Math.abs(q.gy-q.fy)<(q.fy>.68?.15+ks*.24:.17+ks*.16);\n   saveP=!covered?0:clamp((fk?.45:.24)+ks*.42+(q.pw<.8?.08:0),.2,fk?.85:.72);\n   if(fk&&q.fy>.72&&Math.abs(q.fx)>.7)saveP*=.75; /* al ángulo cuesta más */\n  }\n  q.res=outside?'out':wall?'wall':rnd()<saveP?'save':'goal';\n  q.ph=2;q.tm=0;\n }else if(q.ph===2&&q.tm>1.65){\n  S.sp=null;\n  if(q.res==='goal'){B.kp=q.k||null;B.lastTouch=q.k||null;B.type=q.ty;goal(q.t)}\n  else restart(1-q.t,W/2,q.t?H-90:90,q.res==='save'?'¡Atajada!':'Tiro perdido',1);\n }\n};\n/* ===== elegir en pantalla dónde tirarte (penales y tiros libres) ===== */\nconst zonas=document.createElement('div');zonas.id='u11-zonas';\nzonas.style.cssText='position:fixed;z-index:80;display:none;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:4px;touch-action:none';\n[['↖',-1,1],['↑',0,1],['↗',1,1],['↙',-1,0],['•',0,0],['↘',1,0]].forEach(([ic,d,v])=>{\n const b=document.createElement('button');b.type='button';b.textContent=ic;b.dataset.z=d+','+v;\n b.style.cssText='border:2px dashed #ffd23f;border-radius:10px;background:#0006;color:#fff;font:900 26px system-ui;cursor:pointer;padding:0';\n b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const q=S.sp;if(!q||q.ph!==0||q.t!==1||q.sel!=null)return;q.dive=d;q.dv=v;q.sel=q.tm;b.style.background='#ffd23fcc'});\n ['mousedown','mouseup','click','touchstart','touchend','pointerup','contextmenu'].forEach(n=>b.addEventListener(n,e=>{e.preventDefault();e.stopPropagation()}));\n zonas.appendChild(b)});\ndocument.body.appendChild(zonas);\nlet zonaSp=null;\n(function verZonas(){\n const q=S.sp,on=!!(q&&S.run&&q.ph===0&&q.t===1);\n zonas.style.display=on?'grid':'none';\n if(on){\n  if(zonaSp!==q){zonaSp=q;[...zonas.children].forEach(b=>b.style.background='#0006')}\n  const r=cv.getBoundingClientRect(),k=r.width/cv.width,c=spCamera(q,cv.height);\n  zonas.style.left=r.left+(cv.width/2-c.gw/2)*k+'px';zonas.style.top=r.top+c.gt*k+'px';zonas.style.width=c.gw*k+'px';zonas.style.height=c.gh*k+'px';\n }\n requestAnimationFrame(verZonas);\n})();\nconst originalDraw=draw;\ndraw=function(){originalDraw();renderAim()};\nconst originalHud=hud;\nhud=function(){originalHud();renderSelected();const h=$('u11-hint');if(h)h.textContent=S.sp&&S.sp.t===1?'':S.sp?'Mueve el mouse para apuntar · mantén TIRO para cargar · suelta para disparar':'WASD mover · clic pase (mantén: largo) · F: pase por arriba · clic derecho tiro (doble: picada) · Z/X + clic derecho: trivela'};\nconst originalStart=start;\nstart=function(){selected=null;manualLock=false;manualAt=0;lastOwner=null;autoTimer=0;switchCooldown=0;clearInputs();originalStart();};\nconst originalPause=pauseGame;\npauseGame=function(v){if(v)clearInputs();originalPause(v)};\nconst originalUpdate=upd;\nupd=function(dt){\n const speed=B.o?0:hyp(B.vx||0,B.vy||0),steps=!S.sp&&speed*dt>18?Math.min(5,Math.ceil(speed*dt/18)):1;\n for(let i=0;i<steps;i++){gkPre();originalUpdate(dt/steps)}\n};\n\n/* ===== ARQUEROS v18 · activos: salen, achican el ángulo, cortan pases y centros, le sacan la pelota al delantero y atajan según su nivel ===== */\nconst gkcl=(v,a,b)=>v<a?a:v>b?b:v;\n/* Estadísticas del arquero a partir de su GRL (60 = flojo, 78 = bueno, 96+ = élite). Todo escala con q. */\ngkSt=function(p){\n if(p._gs&&p._gg===p.grl)return p._gs;\n const q=gkcl((p.grl-60)/36,0,1.15);p._gg=p.grl;\n return p._gs={q,\n  rt:.37-.18*q,            /* tiempo de reacción ante un tiro (s) */\n  vp:118+62*q,             /* velocidad al acomodarse (px/s) */\n  vc:140+55*q,             /* velocidad al salir a buscar / achicar (px/s) */\n  vd:220+140*q,            /* velocidad de la lanzada */\n  dmax:42+36*q,            /* distancia lateral máxima de una lanzada */\n  rs:R+15+5*q,             /* alcance parado */\n  rd:R+20+16*q,            /* alcance estirado */\n  zs:30+9*q, zd:42+15*q,   /* altura alcanzable parado / lanzado */\n  err:78-58*q,             /* error al leer hacia dónde va el tiro (px) */\n  rec:.95-.4*q,            /* recuperación tras lanzarse (s) */\n  aggr:.25+.75*Math.min(1,q)}; /* cuánto se anima a salir */\n};\n/* trayectoria de la pelota suelta (misma física que el motor) */\nfunction gkBallAt(tmax,step){\n const out=[];let x=B.x,y=B.y,vx=B.vx,vy=B.vy,z=B.z||0,vz=B.vz||0,cu=B.cu||0;\n for(let t=step;t<=tmax+1e-6;t+=step){\n  x+=vx*step;y+=vy*step;\n  if(z>0||vz>0){z+=vz*step;vz-=900*step;if(z<=0){z=0;vz=vz<-220?-vz*.4:0}}\n  const f=Math.exp(-(z>0?.35:1.3)*step);vx*=f;vy*=f;\n  if(cu){const a=cu*step,c=Math.cos(a),n=Math.sin(a),w=vx;vx=w*c-vy*n;vy=w*n+vy*c;cu*=Math.exp(-.7*step)}\n  out.push({t,x,y,z})}\n return out;\n}\n/* primer punto de la trayectoria al que el arquero llega a tiempo (y antes que un rival) */\nfunction gkIntercept(p,gs,f,oy,s){\n const cx=W/2,vc=gs.vc*f,zone=BD+20+70*gs.aggr,pts=[{t:0,x:B.x,y:B.y,z:B.z||0}].concat(gkBallAt(2.4,.1));\n for(const q of pts){\n  const din=(q.y-oy)*s;\n  if(din<2)break;\n  if(din>zone||Math.abs(q.x-cx)>BX+50||q.z>gs.zd-3)continue;\n  const ta=gs.rt*.4+Math.max(0,hyp(q.x-p.x,q.y-p.y)-gs.rs*.8)/vc;\n  if(ta>q.t+.03)continue;\n  let ot=9,mt=9;\n  for(const m of P){\n   if(!m.r)continue;\n   const tt=Math.max(0,hyp(m.x-q.x,m.y-q.y)-R-4)/(spd(m)*(m.t==p.t?1:1.12)+25);\n   if(m.t==p.t){if(tt<mt)mt=tt}else if(tt<ot)ot=tt;\n  }\n  return ta<=ot+.22+.2*gs.q&&ta<=mt+.35?{x:q.x,y:q.y,t:q.t,ta}:null;\n }\n return null;\n}\n/* sale jugando: pase al compañero más libre, o despeje largo si lo aprietan */\nfunction gkDistribute(p){\n const s=p.t?1:-1,opp=P.filter(q=>q.t!==p.t&&q.r),mates=P.filter(m=>m.t===p.t&&m.r>0);\n const press=Math.min(...opp.map(q=>hyp(q.x-p.x,q.y-p.y)));\n let best=null,bs=-1e9;\n for(const m of mates){\n  const dx=m.x-p.x,dy=m.y-p.y,d=hyp(dx,dy);\n  if(d<130||d>900)continue;\n  let risk=0;\n  for(const q of opp){\n   const len2=dx*dx+dy*dy||1,u=clamp(((q.x-p.x)*dx+(q.y-p.y)*dy)/len2,0,1),gap=hyp(q.x-(p.x+u*dx),q.y-(p.y+u*dy));\n   risk=Math.max(risk,clamp((90-gap)/90,0,1));\n  }\n  const space=Math.min(...opp.map(q=>hyp(q.x-m.x,q.y-m.y)));\n  const sc=clamp(space/220,0,1.3)*150+dy*s*.12-d*.08-risk*260+(rnd()-.5)*30;\n  if(sc>bs){bs=sc;best=m}\n }\n if(best&&bs>-30&&press>170){passTo(p,best,'g',hyp(best.x-p.x,best.y-p.y)>520?'u':'');return}\n const far=mates.filter(m=>m.r>1).sort((a,b)=>(b.y-a.y)*s-(0))[0];\n const tx=far?far.x:W/2+(rnd()-.5)*500;\n kick(p,Math.atan2(s*600,(tx-p.x)*.8+(rnd()-.5)*160),760+rnd()*140,'g',320,0);\n}\n/* tira el cuerpo a los pies del delantero y se queda con la pelota */\nfunction gkSmother(p,op){\n const sg=Math.sign(op.x-p.x)||1;\n op.cd=.8;op.vx*=.2;op.vy*=.2;B.o=null;take(p);\n p.dvk=1;p.dvT=.36;p.dv=p.dvT;p.dvx=p.x+sg*12;p.dvd=sg;p.recA=.3;p.rec=p.dvT+p.recA;\n}\n/* contacto del arquero con la pelota: la agarra, la rechaza o se le escapa según el nivel y la dureza del remate */\nfunction gkPre(){\n if(!S.run||S.sp||S.pause>0||(typeof GX!=='undefined'&&GX))return;\n const holder=B.o&&!B.o.r?B.o:null;\n for(const p of P){\n  if(p.r){if(holder&&p.t!==holder.t)p.tk=Math.max(p.tk,.06);continue}\n  p.tk=Math.max(p.tk,.06); /* el arquero no hace entradas: ataja o achica */\n  if(B.o||p.cd>0||B.lt===p.t)continue;\n  const gs=gkSt(p),[r0,zr]=gkReach(p),rr=r0*(p.rec>0&&!(p.dv>0)?.7:1);\n  if(B.z>zr)continue;\n  const d=hyp(p.x-B.x,p.y-B.y);if(d>rr)continue;\n  const sp=hyp(B.vx,B.vy),q=gs.q,s=p.t?1:-1,hard=clamp((sp-280)/720,0,1),edge=d/rr;\n  let pc=.98-hard*(.66-.3*q)-edge*(.28-.12*q)-(p.dv>0?.05:0);\n  if(sp<300&&edge<.9)pc=.99;\n  pc=clamp(pc,.06,.97);\n  const hold=sp<=520?pc:pc*(.45+.4*q),r=rnd();\n  if(r<hold){take(p);p.cd=.25;break}\n  if(r<pc+(1-pc)*(.35+.3*q)){ /* rechazo */\n   const side=(B.x>=p.x?1:-1)*(rnd()<.8?1:-1);\n   if(sp>600&&Math.abs(B.x-W/2)<GW/2+20&&rnd()<.28*(.6+.4*q)){B.vx=side*(80+rnd()*80);B.vy=-s*(150+rnd()*60);B.vz=540;B.z=Math.max(B.z||0,6)} /* la manda al córner por arriba del travesaño */\n   else{B.vx=side*(140+rnd()*160+sp*.12);B.vy=s*(90+sp*.2*(.5+.5*q));B.vz=rnd()<.3?180:0;B.z=0}\n   B.cu=0;B.lt=p.t;B.type=0;B.off=[];p.cd=.45;S.msg='¡Atajada!';break;\n  }\n  B.vx*=.85;B.vy*=.85;B.vx+=(rnd()-.5)*120;p.cd=.28;break; /* se le escapa */\n }\n}\nconst gkPrevMan=man;\nman=function(p){\n if(!p.r&&p.gready&&p.arm==null&&!(p.dv>0)&&!(p.sl>0)&&!(p.dn>0))p=Object.assign({},p,{arm:1}); /* brazos abiertos cuando está en alerta */\n gkPrevMan(p);\n};\naiGK=function(p,dt){\n const oy=p.t?0:H,s=p.t?1:-1,f=p.t?[.82,1,1.12][diff]:1,o=B.o,gs=gkSt(p),cx=W/2,q=gs.q;\n p.gready=0;\n if(SPM.hold&&S.pause<=0&&B.o===SPM.c&&p.tx!=null){mv(p,p.tx,p.ty,200,dt);return}\n if(o===p){ /* con la pelota en las manos */\n  p.hold+=dt;mv(p,p.x,p.y,0,dt);\n  if(!p.hl)p.hl=.7+rnd()*.6;\n  if(p.hold>p.hl){p.hold=0;p.hl=0;gkDistribute(p)}\n  return;\n }\n p.hold=0;p.hl=0;\n const sp=hyp(B.vx,B.vy);\n if(p.dv>0){mv(p,p.dvx,oy+s*20,gs.vd*f*1.1,dt);return}   /* lanzada en curso */\n if(p.rec>0){mv(p,p.x,oy+s*24,gs.vp*.15,dt);return}      /* levantándose */\n /* ---- lectura del tiro ---- */\n const sh=!o&&B.type=='s'&&B.lt!=p.t&&sp>70&&Math.abs(B.vy)>24&&(oy-B.y)*B.vy>0;\n if(!sh)p.gsh=0;\n if(sh&&p.gsh!=2){\n  p.gready=1;\n  if(!p.gsh){p.gsh=1;p.grt=gs.rt*(.85+rnd()*.3)/f;p.gerr=(rnd()-.5)*2*(p.t?[1.25,1,.8][diff]:1)}\n  p.grt-=dt;\n  const dist=Math.abs(oy-B.y),dr=(B.z>8||B.vz>0)?.35:1.3,ratio=dist*dr/Math.abs(B.vy);\n  if(ratio<.97){\n   const tt=-Math.log(1-ratio)/dr,px=B.x+B.vx*(oy-B.y)/B.vy;\n   if(p.grt<=0&&tt<(sp<300?2.2:1.1)&&Math.abs(px-cx)<GW/2+25){\n    const tx=gkcl(px+p.gerr*gs.err*(.2+.8*gkcl(Math.abs(px-p.x)/110,0,1)),cx-GW/2-8,cx+GW/2+8),disp=tx-p.x;\n    const ef=.75+.5*rnd(),reach=Math.min(gs.dmax*ef,gs.vd*f*Math.max(0,tt-.12)),mvx=Math.sign(disp)*Math.min(Math.abs(disp),reach); /* ef: no todas las lanzadas salen igual de bien */\n    const need=Math.max(0,Math.abs(disp)-gs.rs),zp=B.z+B.vz*tt-450*tt*tt;\n    let k=need<6?0:need<gs.dmax*.5?1:2;if(zp>gs.zs*.9&&k<1)k=1;if(zp>gs.zs*1.15)k=2;\n    p.dvk=k;p.dvT=[.38,.58,.82][k];p.dv=p.dvT;p.dvx=p.x+mvx;p.dvd=Math.sign(mvx);\n    p.recA=gs.rec*[.3,.75,1.25][k];p.rec=p.dvT+p.recA;p.gsh=2;return;\n   }\n   mv(p,cx+gkcl((B.x-cx)*.3,-GW*.3,GW*.3),oy+s*26,gs.vp*.6*f,dt);return; /* todavía reaccionando */\n  }\n }\n /* ---- pelota suelta o pase al área: ir a buscarla si llega primero ---- */\n if(!o){\n  const hit=gkIntercept(p,gs,f,oy,s);\n  if(hit){p.gready=1;mv(p,hit.x,hit.y,hyp(hit.x-p.x,hit.y-p.y)>20?gs.vc*f:gs.vp*f,dt);return}\n }\n /* ---- rival con la pelota: achicar y quitársela ---- */\n const op=o&&o.t!=p.t?o:null;\n if(op){\n  const dIn=(op.y-oy)*s,lat=Math.abs(op.x-cx),dk=hyp(op.x-p.x,op.y-p.y);\n  if(dk<2*R+14&&dIn<BD+60){\n   const rate=(.9+1.9*q)*(op.dr>0?.45:1)*(1.12-.3*(op.drb||.6));\n   if(rnd()<rate*dt){gkSmother(p,op);return}\n  }\n  if(dIn<BD+30+60*gs.aggr&&lat<BX+70){\n   p.gready=1;p.gct=(p.gct||0)-dt;\n   if(p.gct<=0){p.gct=.45+rnd()*.35;p.gcg=dk<430&&rnd()<gkcl(gs.aggr*(.45+.9*(1-dk/430)),0,.95)}\n   if(p.gcg&&dk<470){\n    const gx=cx-op.x,gy=oy-op.y,n=hyp(gx,gy)||1;\n    mv(p,op.x+op.vx*.2+gx/n*16,op.y+op.vy*.2+gy/n*16,gs.vc*f*(dk>110?1:.85),dt);return;\n   }\n  }else p.gcg=0;\n }\n /* ---- posición: sobre la línea pelota-arco; cuanto más cerca el peligro, más sale ---- */\n const ref=op||{x:B.x+B.vx*.2,y:B.y+B.vy*.2},dx=ref.x-cx,dy=Math.max(10,(ref.y-oy)*s),D=hyp(dx,dy);\n const th=op?gkcl(1-D/760,0,1):gkcl(1-D/1100,0,1)*.55;\n let r=24+th*(30+100*gs.aggr);\n r=Math.min(r,Math.max(26,D*.55));\n if(!op&&(!o||o.t==p.t)&&dy>H*.55)r+=gs.aggr*gkcl((dy-H*.55)/(H*.3),0,1)*60; /* su equipo ataja arriba: adelanta la línea */\n if(th>.28||(op&&D<900))p.gready=1;\n const tx=cx+gkcl(dx/D*r+dx*.09,-GW*.4,GW*.4),ty=oy+s*(dy/D*r),dd=hyp(tx-p.x,ty-p.y);\n mv(p,tx,ty,(dd>90?gs.vc*.85:gs.vp*1.15)*f,dt);\n};\n\naddControlsHelp();\nwindow.addEventListener('keydown',handleKeyDown,true);\nwindow.addEventListener('keyup',handleKeyUp,true);\nwindow.addEventListener('keydown',e=>{if(e.key==='p'||e.key==='Escape')clearInputs()},true);\ncv.addEventListener('pointerdown',mouseStart);\ncv.addEventListener('contextmenu',e=>e.preventDefault());\nwindow.addEventListener('pointermove',mouseMove,true);\nwindow.addEventListener('pointerup',mouseEnd,true);\nwindow.addEventListener('blur',clearInputs);\ndocument.addEventListener('visibilitychange',()=>{if(document.hidden)clearInputs()});\nif($('pz'))$('pz').addEventListener('click',clearInputs);\n\n/* ===== GOL: carta, festejo a elección y repetición ===== */\nconst REC_SEC=5,CEL_SEC=4.2,AUTO_HOLD=2.6,REP_TAIL=.9,REP_SLOW=1.6,REP_MIN=24;\nlet GT=0,REC=[],LKP=null,LKT=-99,ASSIST=null,GX=null,GOALX=null;\nfunction recSnap(){\n const ps=P.map(q=>Object.assign({},q)),b=Object.assign({},B);\n b.bo=B.o?P.indexOf(B.o):-1;b.o=null;\n REC.push({at:GT,p:ps,b});\n while(REC.length&&REC[0].at<GT-REC_SEC)REC.shift();\n}\nconst kickBeforeGoalFx=kick;\nkick=function(p,a,pw,ty,vz,cu){\n if(p&&p.r){\n  const fresh=LKP&&LKP!==p&&LKP.t===p.t&&LKP.r&&GT-LKT<8;\n  if(fresh)ASSIST=LKP;else if(LKP!==p)ASSIST=null;\n  if(ty==='s')LKP=null;else{LKP=p;LKT=GT}\n }else{ASSIST=null;LKP=null}\n kickBeforeGoalFx(p,a,pw,ty,vz,cu);\n};\nconst restartBeforeGoalFx=restart;\nrestart=function(){REC.length=0;LKP=null;ASSIST=null;restartBeforeGoalFx.apply(null,arguments)};\nconst kickoffBeforeGoalFx=kickoff;\nkickoff=function(t){REC.length=0;LKP=null;ASSIST=null;kickoffBeforeGoalFx(t)};\nconst hostBeforeGoalFx=host;\nhost=function(o){\n if(o&&o.k==='goal'&&GOALX){o.as=GOALX.as?{id:GOALX.as.pid,name:GOALX.as.name}:null;o.opt=o.t===0&&!o.own;o.rep=GOALX.rep}\n hostBeforeGoalFx(o);\n};\nconst goalBeforeGoalFx=goal;\ngoal=function(t){\n const k=B.kp,setPiece=B.type==='pen'||B.type==='fk',sc0=k&&k.r?k:null,own=!!(sc0&&sc0.t!==t);\n GOALX={as:!own&&!setPiece&&sc0&&ASSIST&&ASSIST!==sc0&&ASSIST.t===t?ASSIST:null,rep:!setPiece&&REC.length>=REP_MIN};\n goalBeforeGoalFx(t);\n const rep=GOALX.rep;GOALX=null;\n clearInputs();\n if(window.CFG.riv){REC.length=0;return}GX={t,own,user:t===0&&!own,scorer:S.cs,after:S.after,ph:'hold',tm:0,c:0,i:0,frames:rep?REC.slice():[]};\n REC.length=0;S.after=null;S.cs=null;S.pause=1e9;S.ct=0;\n};\nfunction gxNext(){\n const g=GX;if(!g)return;\n if(g.frames.length<REP_MIN){gxFinish();return}\n g.ph='replay';g.realP=P;g.realB=B;g.c=0;g.i=0;\n g.t0=g.frames[0].at;g.dur=g.frames[g.frames.length-1].at-g.t0;\n S.pause=0;S.cs=null;S.gt=-1;S.ct=0;\n gxShow(0);for(let i=0;i<50;i++)draw();\n host({k:'greplay'});\n}\nfunction gxShow(i){\n const f=GX.frames[i];P=f.p;B=f.b;B.o=B.bo>=0?P[B.bo]:null;\n}\nfunction gxReplay(dt){\n const g=GX,left=g.dur-g.c;\n g.c+=dt*(left<REP_SLOW&&left>0?.5:1);\n while(g.i<g.frames.length-1&&g.frames[g.i+1].at-g.t0<=g.c)g.i++;\n gxShow(g.i);\n if(g.c>g.dur+REP_TAIL)gxFinish();\n}\nfunction gxFinish(){\n const g=GX;if(!g)return;\n if(g.realP){P=g.realP;B=g.realB}\n GX=null;REC.length=0;\n S.pause=0;S.cs=null;S.gt=-1;S.ct=0;\n host({k:'gend'});\n if(g.after)g.after();\n}\nfunction gxStep(dt,base){\n const g=GX;\n if(g.ph==='hold'){if(!g.user){g.tm+=dt;if(g.tm>AUTO_HOLD)gxNext()}return}\n if(g.ph==='celeb'){if(S.pause<=0){gxNext();return}base(dt);return}\n if(g.ph==='replay')gxReplay(dt);\n}\nconst updBeforeGoalFx=upd;\nupd=function(dt){\n GT+=dt;\n if(GX){gxStep(dt,updBeforeGoalFx);return}\n updBeforeGoalFx(dt);\n if(GX)return;\n if(B.o&&LKP&&B.o.t!==LKP.t)LKP=null;\n if(S.sp){REC.length=0;return}\n if(S.run&&S.pause<=0)recSnap();\n};\nwindow.addEventListener('message',e=>{\n const d=e.data;if(!d||!d.u11cmd||e.source!==window.parent||!GX)return;\n if(d.u11cmd==='skip'){if(GX.ph==='hold')gxFinish();else if(GX.ph==='celeb')gxNext();else if(GX.ph==='replay')gxFinish()}\n else if(d.u11cmd==='pick'&&GX.ph==='hold'&&GX.user){\n  const n=Math.max(0,Math.min(GCEL_N-1,d.n|0));\n  GX.ph='celeb';S.ctp=n;S.cs=GX.scorer;S.ct=0;S.pause=CEL_SEC;\n  host({k:'gcel'});\n }\n});\nconst GCEL_N=7;\nwindow.u11GoalState=()=>GX?{ph:GX.ph,user:GX.user,frames:GX.frames.length}:null;\n\n/* ===== DEFENSA INTELIGENTE: frenar de cerca, cubrir, bloque compacto y sin barridas a lo loco ===== */\nconst aiOffPrevDef=aiOff;\naiOff=function(p,dt,f){\n const c=B.o,t=p.t,def=c?(c.t!==t&&c.r):(B.lt!==t);\n /* con la pelota propia, en pelotas paradas o en desafíos: comportamiento de siempre */\n if(!def||window.CFG.riv||window.CFG.drill||SPM.hold||(!c&&CH[t].includes(p)))return aiOffPrevDef(p,dt,f);\n p.aiSlideCd=Math.max(0,(p.aiSlideCd||0)-dt);\n const oy=t?0:H,g=t?-1:1,s0=spd(p)*f,depth=y=>Math.abs(y-oy),atD=d=>oy-g*d,cz=(v,a,b)=>Math.max(a,Math.min(b,v));\n let press=c?CH[t][0]:null;\n /* si vos ya estás encima del rival, tu compañero no se tira encima: cubre */\n if(press&&ctrl&&ctrl.t===t&&hyp(ctrl.x-c.x,ctrl.y-c.y)<90)press=null;\n if(c&&p===press){\n  const lead=[.12,.2,.26][t?diff:1],px=c.x+c.vx*lead,py=c.y+c.vy*lead;\n  const gx=W/2-px,gyy=oy-py,n=hyp(gx,gyy)||1,dx=c.x-p.x,dy=c.y-p.y,d=hyp(dx,dy)||1;\n  const goalSide=depth(p.y)<depth(c.y)+8;\n  const expuesta=(-dx*c.dx-dy*c.dy)/d>.45; /* la pelota quedó de mi lado */\n  const bd=hyp(B.x-p.x,B.y-p.y);\n  /* barrida solo como último recurso: de frente, pelota antes que rival y lejos de la zona de tiro libre */\n  if(p.aiSlideCd<=0&&goalSide&&expuesta&&depth(c.y)>650&&depth(c.y)<H*.6&&d>30&&d<52&&bd<d-9&&hyp(c.vx,c.vy)>90&&rnd()<dt*.5){\n   p.aiSlideCd=8+rnd()*4;p.sl=.24;p.sc=Math.max(p.sc||0,3.5);\n   const a=Math.atan2(B.y-p.y,B.x-p.x);p.vx=Math.cos(a)*250;p.vy=Math.sin(a)*250;return;\n  }\n  let tx,ty,sp;\n  if(goalSide&&expuesta&&d<85){tx=B.x;ty=B.y;sp=s0*.95} /* meter el pie de parado */\n  else{\n   const gap=depth(c.y)<520?32:44;tx=px+gx/n*gap;ty=py+gyy/n*gap;\n   sp=d>150||!goalSide?s0*1.08:Math.min(s0*1.05,hyp(c.vx,c.vy)+hyp(tx-p.x,ty-p.y)*3);\n  }\n  mv(p,tx,ty,sp,dt);return;\n }\n const ref=c||B,bD=depth(ref.y);\n /* cobertura: el compañero mejor ubicado se para detrás del que presiona */\n if(c){\n  const n=hyp(W/2-c.x,oy-c.y)||1,k=Math.min(130,n*.5),kx=c.x+(W/2-c.x)/n*k,ky=c.y+(oy-c.y)/n*k;\n  let cov=null,best=330;\n  for(const q of P){if(q.t!==t||!q.r||q===CH[t][0]&&press||q===ctrl||q.dn>0)continue;const d=hyp(q.x-kx,q.y-ky);if(d<best){best=d;cov=q}}\n  if(p===cov){mv(p,kx,ky,s0,dt);return}\n }\n /* bloque: líneas juntas, basculando hacia el lado de la pelota */\n const hx=t?W-p.fx*W:p.fx*W;\n let tx=W/2+(hx-W/2)*.72+(ref.x-W/2)*.42,td;\n if(p.r===1)td=cz(bD-190,Math.min(190,Math.max(90,bD-20)),H*.48);\n else if(p.r===2)td=cz(bD-30,340,H*.62);\n else td=cz(bD+320,H*.34,H*.74);\n const m=p.mk;\n if(m&&p.r<3&&depth(m.y)<td+100&&Math.abs(m.x-tx)<240){tx=m.x+(W/2-m.x)*.08;td=Math.max(90,Math.min(td,depth(m.y)-38))}\n tx=cz(tx,40,W-40);\n const ty=atD(td),d=hyp(tx-p.x,ty-p.y);\n p.gx=tx;p.gy=ty;\n mv(p,tx,ty,s0*(depth(p.y)>td+60?1.08:.95)*Math.min(1,d/50+.25),dt);\n};\n\n/* ===== SAQUE INICIAL: el partido no arranca hasta que hagas el primer pase ===== */\nlet koWait=null;\nconst KO_MSG='\\u00a1Hac\\u00e9 un pase para empezar!';\nconst updBeforeKo=upd;\nupd=function(dt){\n /* durante la pausa del saque inicial de tu equipo, se arma la espera */\n if(!window.CFG.riv&&!window.CFG.beach&&!S.sp&&!GX&&S.pause>0&&S.msg==='\\u00a1Saque inicial!'&&B.o&&B.o.t===0&&B.o.r)koWait=B.o;\n if(koWait&&(S.sp||GX||B.o!==koWait))koWait=null;\n if(!koWait||S.pause>0){updBeforeKo(dt);return}\n /* esperando el primer pase: todos quietos y el reloj no corre */\n const snap=P.map(q=>[q.x,q.y]),t0=S.t,pos0=S.pos?S.pos.slice():null,holder=koWait;\n updBeforeKo(dt);\n if(B.o===holder){\n  P.forEach((q,i)=>{q.x=snap[i][0];q.y=snap[i][1];q.vx=q.vy=0});\n  B.x=holder.x+holder.dx*(R+3);B.y=holder.y+holder.dy*(R+3);B.vx=B.vy=0;\n  S.t=t0;if(pos0)S.pos=pos0;\n }else koWait=null;\n};\nconst hudBeforeKo=hud;\nhud=function(){hudBeforeKo();{const z=leftPress||rightPress;if(z)$('chb').firstChild.style.width=Math.min(100,(performance.now()-z.started)/10)+'%'}if(koWait&&S.pause<=0&&!S.sp&&!GX)$('msg').textContent=KO_MSG};\n/* el foco del teclado tiene que estar en el partido desde el primer momento */\ntry{window.focus()}catch(e){}\n})();\n/* U11_MATCH_ENHANCEMENTS_END */\n\n/* pelota parada: todos quietos en su lugar hasta que se patea */\nconst _u9=upd;upd=function(dt){const quieto=()=>(SPM.k==='fk'||SPM.k==='pen')&&!S.sp&&B.o===SPM.c;\n if(!quieto()){_u9(dt);return}\n if(!SPM.snap){SPM.snap=1;P.forEach(q=>{if(q!==SPM.c&&q.tx!=null){q.x=q.tx;q.y=q.ty}})}\n const m=SPM,pos=P.map(q=>[q.x,q.y]);_u9(dt);\n if(SPM===m&&quieto()){P.forEach((q,i)=>{q.x=pos[i][0];q.y=pos[i][1];q.vx=q.vy=0});B.x=B.o.x+B.o.dx*(R+3);B.y=B.o.y+B.o.dy*(R+3)}};\n/* regate en PC: C (o L) + dirección */\naddEventListener('keydown',e=>{const k=e.key.toLowerCase();if((k==='c'||k==='l')&&!e.repeat&&S.run){e.stopImmediatePropagation();K.gd=kk.w||kk.arrowup?'u':kk.s||kk.arrowdown?'d':kk.d||kk.arrowright?'r':kk.a||kk.arrowleft?'l':'';K.dbl=1}},true);\nif(matchMedia('(pointer:fine)').matches)document.body.insertAdjacentHTML('beforeend','<div style=\"position:fixed;left:50%;bottom:36px;transform:translateX(-50%);z-index:4;font:12px sans-serif;color:#fff;background:#0008;padding:3px 10px;border-radius:9px;pointer-events:none\">C + dirección: regate</div>');\n/* cambios sobre la cancha con barra de cansancio */\nsubUI=function(a,i){const o=$('ov'),face=(p,b,cl)=>'<button class=\"sb\" '+cl+'>'+(p.img?'<img src=\"'+p.img+'\">':'')+'<b>'+Math.round(p.grl)+' '+p.sn+'</b>'+b+'</button>',\n bar=p=>{const v=Math.round((p.e??1)*100);return'<u><s style=\"width:'+v+'%;background:'+(v>60?'#22e57a':v>30?'#ffd21f':'#ef4444')+'\"></s></u><small>'+v+'%</small>'};\n const mine=P.filter(p=>p.t==0),out=i!=null?P[i]:null;\n o.innerHTML='<style>.sbp{position:relative;width:min(92vw,520px);height:58vh;flex:none;border:2px solid #fff8;border-radius:12px;background:#146b32}.sbp .sb{position:absolute;transform:translate(-50%,50%)}.sb{width:70px;padding:2px;border:1px solid #2bb8ff;border-radius:7px;background:#07163c;color:#fff;font-size:10px;cursor:pointer}.sb img{width:30px;height:30px;object-fit:cover;display:block;margin:auto}.sb b{display:block;overflow:hidden;white-space:nowrap}.sb u{display:block;height:5px;background:#000}.sb s{display:block;height:100%}.sb.on{border:3px solid #ffd21f}.sbb{display:flex;flex-wrap:wrap;gap:5px;justify-content:center}</style><h2>'+(out?'Entra por '+out.sn+': elegí un suplente':'Mi equipo: tocá quién sale')+' ('+(5-SUBN)+')</h2><div class=\"sbp\">'+mine.map(p=>face(p,bar(p),'style=\"left:'+(8+p.fx*84)+'%;bottom:'+(9+Math.min(.82,p.fy)*90)+'%\" onclick=\"subUI(1,'+P.indexOf(p)+')\"'+(p===out?' data-on':''))).join('')+'</div><div class=\"sbb\">'+SUBS.map((s,j)=>s.u?'':face(s,'<small>'+s.pos+'</small>',out&&SUBN<5&&(s.r==0)==(out.r==0)?'onclick=\"doSub('+i+','+j+')\"':'disabled')).join('')+'</div><button class=\"btn\" onclick=\"subBack()\">Volver</button>';\n o.querySelector('[data-on]')?.classList.add('on')};\nconst _ds=doSub;doSub=function(i,j){const s=SUBS[j],p=P[i];if(s&&!s.u&&SUBN<5)p.img=s.img;_ds(i,j)};\n/* los cambios se muestran con la pantalla de Mi equipo del juego */\nsubUI=function(){host({k:'subs',left:5-SUBN,field:P.filter(p=>p.t==0).map(p=>({i:P.indexOf(p),id:p.pid,num:p.num,gk:p.r==0})),bench:SUBS.map((s,j)=>({j,id:s.id,used:!!s.u,gk:s.r==0}))})};\nconst _pgs=pauseGame;pauseGame=function(v){if(!v)host({k:'subsclose'});_pgs(v)};\n\nif(CF&&CF.br70){const _pt=pitch;pitch=function(){_pt();g.save();g.strokeStyle='#ffd21f';g.lineWidth=12;g.strokeRect(-6,-6,H+12,W+12);g.globalAlpha=.22;g.fillStyle='#ffd21f';g.textAlign='center';g.font='bold 90px sans-serif';g.fillText('★ MÉXICO 70 ★',H/2,W*.3);g.fillText('BRASIL 1970',H/2,W*.75);g.restore()}}\n\nif(CF&&CF.crest){const h=$('hud'),m=x=>{const s=document.createElement('span');s.innerHTML=x;s.style.cssText='display:inline-block;vertical-align:middle;margin:0 6px;width:30px';const i=s.firstElementChild;if(i&&i.style){i.style.maxWidth='30px';i.style.maxHeight='34px'}return s};h.insertBefore(m(CF.crest[0]),$('sc'));h.insertBefore(m(CF.crest[1]),$('tm'))}\n\nconst TOUCH=matchMedia('(pointer:coarse)').matches;\nfunction abandonar(b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Tocá de nuevo para abandonar';return}S.sc=[0,3];S.pz=0;S.run=0;end();host({k:'exit'})}\nif(TOUCH){const D={joy:[11,73,36],bs:[91,62,25],bp:[80,80,23],br:[93,88,17],bd:[69,83,17],bc:[80,55,15]},C=Object.assign(D,CF&&CF.ctl);\n for(const k in C){const[x,y,s]=C[k],el=$(k);el.style.cssText+=';left:'+x+'%;top:'+y+'%;right:auto;bottom:auto;width:'+s+'vmin;height:'+s+'vmin;transform:translate(-50%,-50%);font-size:'+s*.15+'vmin'}\n $('kn').style.cssText='left:26%;top:26%;width:46%;height:46%';\n $('pz').style.cssText+=';width:11vmin;height:11vmin;font-size:4vmin';\n const mjR=()=>$('joy').offsetWidth*.36;\n mj=function(ev){let dx=ev.clientX-jc[0],dy=ev.clientY-jc[1];const d=hyp(dx,dy),m=mjR()||55;if(d>m){dx*=m/d;dy*=m/d}K.jx=dy/m;K.jy=-dx/m;kn.style.transform='translate('+dx+'px,'+dy+'px)'};\n const u0=upd;upd=function(dt){if(K.sh&&hyp(K.jx,K.jy)>.15)K.am=Math.max(-1,Math.min(1,K.jx*1.5));u0(dt)};\n const d0=draw;draw=function(){d0();if(!K.sh||S.sp||!B.o||B.o!==ctrl)return;const tx=W/2+(K.am||0)*GW*.46;g.save();g.setTransform(1,0,0,1,0,0);g.translate(cv.width/2,cv.height/2);g.scale(sc*Z,sc*Z);g.translate(-camX,-camY);\n  g.strokeStyle='#ffd23f';g.lineWidth=3;g.setLineDash([10,8]);g.beginPath();g.moveTo(H-B.y,B.x);g.lineTo(H,tx);g.stroke();g.setLineDash([]);g.beginPath();g.arc(H,tx,14,0,7);g.stroke();g.restore()};\n}\n\n/* red de seguridad: si aparece un valor inválido (NaN), avisa y vuelve al menú sin contar el partido */\n{const ok=Number.isFinite;let roto=0;\nconst falla=()=>[B.x,B.y,B.vx,B.vy].every(ok)?P.findIndex(p=>![p.x,p.y,p.vx,p.vy,p.dx,p.dy].every(ok)):'B';\nconst error=c=>{if(roto)return;roto=1;S.run=0;const o=document.createElement('div');\n o.style.cssText='position:fixed;inset:0;z-index:99999;background:#050b1cee;color:#fff;display:flex;flex-direction:column;gap:14px;align-items:center;justify-content:center;text-align:center;padding:24px;font:600 18px sans-serif';\n o.innerHTML='<div style=\"font-size:26px\">⚠️ Ocurrió un error cargando los valores</div><div>Hay que reiniciar el partido. No cuenta como derrota.</div><small style=\"opacity:.6\">Código: '+c+'</small><button class=\"btn\">Volver al menú</button>';\n o.querySelector('button').onclick=()=>host({k:'exit'});document.body.append(o)};\nconst uS=upd;upd=function(dt){if(roto||!ok(dt)||dt<=0)return;uS(dt);const i=falla();\n if(i!==-1){const p=P[i];error(i==='B'?'pelota-'+(B.kp?B.kp.i+'-'+B.kp.grl+'-'+B.kp.ps:'?'):'jugador-'+i+'-'+p.grl)}};\nconst dS=draw;draw=function(){if(!roto)dS()};}\n/* Escuela de Maldini: tres lecciones guiadas (CF.esc = 1, 2 o 3) */\nif(CF&&CF.esc){\nconst N=CF.esc,PC=!matchMedia('(pointer:coarse)').matches;\nconst me=P.find(p=>!p.t&&p.r===3)||P.find(p=>!p.t&&p.r),mate=P.find(p=>!p.t&&p.r&&p!==me),gk=P.find(p=>p.t&&!p.r),defs=P.filter(p=>p.t&&p.r===1).slice(0,2);\nconst K_=k=>'<kbd>'+k+'</kbd>';\nlet i=0,show=[me],fix=[],mark=null,last=null,wait=0,idle=0,msg='',fin=0;\nconst ball=(x,y)=>{me.x=x;me.y=y;me.vx=me.vy=me.sl=me.dn=me.dr=me.cd=0;me.dx=0;me.dy=-1;B.o=me;B.lt=0;B.x=x;B.y=y-R;B.vx=B.vy=B.vz=B.z=B.cu=0;last=null;idle=0};\nconst stay=(p,x,y)=>{p.x=x;p.y=y;p.vx=p.vy=0};\nconst near=()=>mark&&hyp(me.x-mark[0],me.y-mark[1])<45;\nconst solo=()=>{show=[me,gk];fix=[];mark=null;stay(gk,W/2,40);ball(W/2,330)};\nconst marca=()=>{show=[me,gk,...defs];fix=[];mark=null;stay(gk,W/2,40);defs.forEach((d,n)=>{stay(d,W/2+(n?110:-110),230);d.sl=d.dn=0});ball(W/2,470)};\nconst pase=()=>{show=[me,mate];fix=[[mate,W/2+170,H/2-200]];mark=null;ball(W/2,H/2)};\nconst libre=()=>{show=[me];fix=[];ball(W/2,H/2)};\n/* paso: [texto celu, texto PC, botones a señalar, condición (sin condición = Siguiente), preparación] */\nconst L={1:[\n ['¡Hola! Soy Maldini. Primero te muestro los controles.','¡Hola! Soy Maldini. Primero te muestro las teclas.',[],0,libre],\n ['Este es el JOYSTICK: mueve a tu jugador y apunta pases y tiros.','Te movés con '+K_('W A S D')+' o las flechas.',['joy']],\n ['CORRER: mantenelo para el sprint. Gasta energía.','Para correr mantené '+K_('Shift')+'. Gasta energía.',['br']],\n ['PASE / ENTRADA: con pelota pasa, sin pelota te tirás a quitarla.','Pase corto '+K_('E')+' o '+K_('J')+', largo '+K_('F')+'. Sin pelota, '+K_('Espacio')+' hace la entrada.',['bp']],\n ['TIRO: mantené para cargar y soltá para patear.','Tiro: '+K_('K')+' o clic derecho. Mantené para cargar.',['bs']],\n ['REGATE: tocalo con la pelota. CAMBIAR pasa a otro compañero.','Regate '+K_('L')+' o '+K_('C')+'. Cambiar jugador '+K_('Q')+', compañero cercano '+K_('R')+'.',['bd','bc']],\n ['Ahora vos. Andá hasta el círculo amarillo.','Ahora vos. Andá con WASD hasta el círculo amarillo.',['joy'],near,()=>{libre();mark=[W/2,H/2-230]}],\n ['¡Muy bien! Ahora al otro círculo.','¡Muy bien! Ahora al otro círculo.',['joy'],near,()=>{mark=[W/2+200,H/2-120]}],\n ['Llegá CORRIENDO: mantené CORRER mientras movés el joystick.','Llegá CORRIENDO: mantené Shift mientras te movés.',['joy','br'],()=>near()&&K.spr,()=>{mark=[W/2-200,H/2-380]}]],\n2:[\n ['Pase corto: apuntá a tu compañero y tocá PASE.','Pase corto: apuntá a tu compañero y apretá E.',['joy','bp'],()=>last&&last.ty=='p'&&B.o===mate,pase],\n ['Pase elevado: deslizá el dedo hacia ARRIBA desde PASE.','Pase largo: apretá F.',['bp'],()=>last&&last.vz>0,pase],\n ['Regate: tocá REGATE con la pelota en los pies.','Regate: apretá L o C (con una dirección cambia la gambeta).',['bd'],()=>me.dr>0,libre],\n ['Tiro: mantené TIRO para cargar. La línea amarilla muestra a dónde va.','Tiro: mantené K o clic derecho y soltá.',['joy','bs'],()=>last&&last.ty=='s',()=>{show=[me];fix=[];ball(W/2,380)}],\n ['Tiro colocado: mantené TIRO y deslizá hacia la DERECHA. A la izquierda es trivela.','Trivela: mantené Z (izquierda) o X (derecha) y hacé clic derecho.',['bs'],()=>last&&last.ty=='s',()=>ball(W/2-120,380)],\n ['Picada: mantené TIRO y deslizá hacia ARRIBA.','Picada: doble clic derecho.',['bs'],()=>last&&last.ty=='s'&&last.vz>0,()=>ball(W/2,300)]],\n3:[\n ['Mano a mano: estás solo contra el arquero. Buscá un palo con el joystick y definí.','Mano a mano: apuntá a un palo con W o S y definí.',['joy','bs'],'gol',solo],\n ['¡Golazo! Ahora con defensores: gambeteá o buscá el hueco y hacé el gol.','¡Golazo! Ahora con defensores: gambeteá o buscá el hueco y hacé el gol.',['bd','bs'],'gol',marca]]}[N];\nconst box=document.createElement('div');box.id='esc';\ndocument.head.insertAdjacentHTML('beforeend','<style>#esc{position:fixed;z-index:50;width:min(440px,46vw);display:flex;gap:8px;align-items:center;background:#08142ff2;border:2px solid #ffd23f;border-radius:14px;padding:8px;color:#fff;font:600 max(14px,3.6vmin)/1.3 sans-serif;pointer-events:none}#esc img{width:16vmin;max-width:90px}#esc b{color:#ffd23f}#esc button{pointer-events:auto;margin-top:6px;background:#ffd23f;border:0;border-radius:8px;padding:8px 16px;font-weight:800}#esc kbd{background:#fff;color:#000;border-radius:4px;padding:0 5px}.esc-hl{box-shadow:0 0 0 6px #ffd23f,0 0 30px 14px #ffd23fcc!important;opacity:1!important;animation:eh .7s infinite alternate}@keyframes eh{to{filter:brightness(1.6)}}</style>');\ndocument.body.append(box);\n/* Maldini se corre si tapa un control */\nconst ubicar=()=>{const pos=[['50%','12%','-50%'],['2%','34%','0'],['98%','16%','-100%'],['50%','62%','-50%'],['2%','2%','0']],ctr=['joy','bs','bp','br','bd','bc','pz'].map(k=>$(k).getBoundingClientRect()).filter(r=>r.width);\n for(const[x,y,t]of pos){Object.assign(box.style,{left:x,top:y,transform:'translateX('+t+')'});const a=box.getBoundingClientRect();if(!ctr.some(r=>a.left<r.right&&a.right>r.left&&a.top<r.bottom&&a.bottom>r.top))break}};\nconst pinta=()=>{const s=L[i];document.querySelectorAll('.esc-hl').forEach(e=>e.classList.remove('esc-hl'));if(!PC)s[2].forEach(k=>$(k).classList.add('esc-hl'));\n box.innerHTML='<img src=\"img/tut/maldini.webp\" alt=\"\"><div><b>MALDINI · '+(i+1)+'/'+L.length+'</b><div>'+(msg?msg+' ':'')+s[PC?1:0]+'</div>'+(s[3]?'':'<button>Siguiente</button>')+'</div>';\n const b=box.querySelector('button');if(b)b.onclick=sigue;ubicar()};\nconst prep=()=>{const s=L[i];if(s[4])s[4]();pinta()};\nconst sigue=()=>{if(fin)return;msg='';if(++i<L.length)return prep();fin=1;box.innerHTML='<div><b>MALDINI</b><div>¡Excelente! Lección superada.</div></div>';setTimeout(()=>{S.sc=[1,0];S.run=0;end()},1800)};\nconst otra=t=>{msg=t;(L[i][4]||libre)();pinta()};\nconst k0=kick;kick=function(p,a,pw,ty,vz,cu){k0(p,a,pw,ty,vz,cu);if(p===me)last={ty,vz:vz||0}};\nconst ocultar=()=>P.forEach(p=>{if(!show.includes(p))stay(p,-4000-p.i*90-p.t*1500,-4000-p.i*70)});\nconst u0=upd;upd=function(dt){S.sp=null;SPM={};S.pause=0;ctrl=me;ocultar();\n const s=L[i];if(fin)return;if(!s[3]){K.pass=K.sw=K.dbl=0;K.fire=-1;return}\n K.sw=0;const nx=B.x+B.vx*dt,ny=B.y+B.vy*dt;\n if(wait>0){wait-=dt;if(wait<=0){wait=0;sigue()}return}\n if(s[3]==='gol'){if(ny<=2&&Math.abs(nx-W/2)<GW/2){B.vx=B.vy=0;B.y=-12;box.querySelector('div div').textContent='¡GOOOL! ¡Así se define!';wait=1.6;return}\n  if(B.o&&B.o.t)return otra('Te la sacaron, va de nuevo.')}\n if(nx<4||nx>W-4||ny<4||ny>H-4)return otra('Se fue afuera, probá otra vez.');\n idle=B.o===me?0:idle+dt;if(idle>3.5)return otra(s[3]==='gol'?'Casi. Otra vez.':'Probá de nuevo.');\n u0(dt);fix.forEach(f=>stay(...f));ocultar();\n if(s[3]!=='gol'&&s[3]()){wait=1.2;box.querySelector('b').textContent='MALDINI · ¡BIEN HECHO!'}};\nconst d0=draw;draw=function(){d0();if(!mark)return;g.save();g.setTransform(1,0,0,1,0,0);g.translate(cv.width/2,cv.height/2);g.scale(sc*Z,sc*Z);g.translate(-camX,-camY);g.strokeStyle='#ffd23f';g.lineWidth=7;g.beginPath();g.arc(H-mark[1],mark[0],40,0,7);g.stroke();g.restore()};\naddEventListener('resize',ubicar);prep();ocultar();\n}\n/* desempate (CF.ko): tiempo extra y, si sigue igualado, tanda de penales con la misma pantalla y controles del partido */\nif(CF&&CF.ko){\nconst takers=t=>P.filter(p=>p.t==t&&p.r).sort((a,b)=>b.sh-a.sh);\nconst shoot=()=>{const so=S.so,t=so.turn,l=takers(t),k=l[so.k[t]%l.length];SPM={};LASTSP=null;S.pause=0;S.after=null;S.cs=null;S.rs=null;S.ov=null;S.run=1;k.x=W/2;k.y=t?H-200:200;k.vx=k.vy=0;B.x=k.x;B.y=k.y;B.z=B.vz=0;ctrl=t?ctrl:k;_s2('pen',t,k)};\nconst over=()=>{const{k,g:s}=S.so,a=k[0].length,b=k[1].length;return a<=5&&b<=5&&(s[0]+5-a<s[1]||s[1]+5-b<s[0])||a>=5&&a==b&&s[0]!=s[1]};\nconst _end=end;end=function(){const tie=S.sc[0]==S.sc[1];\n if(tie&&!S.et){S.et=1;S.run=1;S.t=T*2/3;S.pause=2.5;S.msg='¡Tiempo extra!';S.sp=null;S.after=()=>kickoff(0);return}\n if(tie&&!S.so){S.so={turn:0,k:[[],[]],g:[0,0]};shoot();return}\n if(!tie)S.so=null;S.sp=null;_end();\n if(S.so)$('ov').insertAdjacentHTML('afterbegin','<h2>'+(S.so.g[0]>S.so.g[1]?'Ganaste':'Perdiste')+' por penales '+S.so.g[0]+' - '+S.so.g[1]+'<\\/h2>')};\nconst _sp=spUpd;spUpd=function(dt){const q=S.sp,so=S.so;\n if(!so||!q||q.ph!==2||q.tm+dt<=1.65){_sp(dt);return}\n const gol=q.res==='goal';S.sp=null;so.k[q.t].push(gol);if(gol)so.g[q.t]++;so.turn=1-q.t;\n if(over()){S.run=0;end()}else shoot()};\nconst _h=hud;hud=function(){_h();if(S.so)$('tm').textContent='PEN '+S.so.g[0]+'-'+S.so.g[1]};\nconst _ho=host;host=function(o){if(o&&o.k==='end'&&S.so)o.pen=S.so.g.slice();_ho(o)};\n}\n\n</script></body></html>\n";

const DIFFS=["Fácil","Normal","Difícil"],HALVES=[{n:"2 × 1:00",T:120},{n:"2 × 1:30",T:180},{n:"2 × 3:00",T:360}],CEL=["Siuuu","Rodilla","Baile","Avión"];
const cfg={d:1,h:1,c:0},NUMS=[1,3,4,5,2,8,6,10,11,9,7];
const rate=[-5,0,3];

/* ---------- personajes: apariencia estable por jugador ---------- */
const hs32=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const SK=["#f6d5b8","#f1c27d","#e0ac69","#c68642","#8d5524","#5c3a21"];
const SKW={BR:[1,2,3,3,2,1],AR:[3,4,2,1,.1,0],ES:[3,4,2,1,.1,0],IT:[3,4,2,1,.1,0],DE:[4,3,1,.5,.3,.3],FR:[2,2,1.5,1.5,2,2],NL:[3,3,1.5,1,1,1],PT:[2,3,3,2,1,.2],UY:[2,3,3,2,1,.3],GB:[3,3,1.5,1,1.5,1.5]};
const HR=["#111111","#2b1b10","#5a3a1c","#8b5a2b","#c9a227","#d9c17a","#7a2e12"];
const BOOT=["#222222","#ffffff","#f5c542","#ef4444","#22d3ee","#a78bfa"];
const pick=(r,w)=>{const t=w.reduce((a,b)=>a+b,0);let x=r()*t;for(let i=0;i<w.length;i++){if((x-=w[i])<0)return i}return w.length-1};
/* retoques puntuales (se identifican por apellido); el resto sale del hash */
const OVR={batistuta:{hs:2,hair:"#5a3a1c",skin:"#f1c27d"},pele:{skin:"#5c3a21",hs:1,hair:"#111111",beard:false},pirlo:{hs:2,beard:true,hair:"#5a3a1c"},
 ibrahimovic:{hs:4,beard:true,hair:"#111111",skin:"#e0ac69"},messi:{beard:true,hair:"#5a3a1c",skin:"#f1c27d",hs:0},ramos:{beard:true,hs:4,hair:"#5a3a1c"},
 lahm:{hs:0,hair:"#8b5a2b",skin:"#f6d5b8",beard:false},buffon:{hs:4,hair:"#111111",skin:"#f1c27d"},totti:{hs:0,hair:"#2b1b10",skin:"#f1c27d"},
 cech:{hs:0,hair:"#5a3a1c",skin:"#f6d5b8",beard:false},bebeto:{hs:0,hair:"#111111",skin:"#c68642",beard:false}};
function lookOf(p){
 const r=mul(hs32(p.name+"|"+(p.nat||""))),sk=pick(r,SKW[p.nat]||[2,3,2,1.5,1,.7]),dark=sk>=4;
 const light=["DE","NL","GB"].includes(p.nat),hc=dark?(r()<.85?0:1):pick(r,[light?.2:.32,.34,.2,.07,light?.18:.06,light?.08:.01,.03]);
 const hs=pick(r,[.42,.12,.09,dark?.5:0,.25]);
 const gkF=p.pos==="POR",dfF=["DFC","LI","LD"].includes(p.pos);
 let L={skin:SK[sk],hair:HR[hc],hs:[0,1,2,3,4][hs],beard:r()<.28,h:+((gkF?1.04:dfF?1.0:.95)+r()*.08).toFixed(3),b:+(.94+r()*.14).toFixed(3),boot:BOOT[pick(r,[4,2,1,1,1,1])]};
 const nm=p.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 for(const k in OVR)if(nm.includes(k)){L=Object.assign(L,OVR[k]);break}
 L.st=UQH.LEG[L.hs];L.bd=L.beard?2:0;L.vol=1;
  const db=APDB[apk(p.name)];if(db)Object.assign(L,db);
  let u={};try{u=JSON.parse(localStorage.getItem('u11_ap'))||{}}catch(e){}
  return Object.assign(L,window.U11AP&&window.U11AP[apk(p.name)],u[apk(p.name)],S.looks&&S.looks[p.id])}

/* ---------- configuración del partido ---------- */
const conv=f=>f.map(([pos,x,y])=>[x/100,+(.04+((100-y-8)/72)*.66).toFixed(3),pos==="POR"?0:["DFC","LI","LD"].includes(pos)?1:["SD","EI","ED","DC"].includes(pos)?3:2]);
const sn=n=>{const w=n.replace(/\s+(Jr\.?|Sr\.?)$/i,"").split(" ");if(w.length>1&&/^(de|van|von|da|di|dos|ter|le|al|el|mac|mc)$/i.test(w[w.length-2]))return w.slice(-2).join(" ");return w[w.length-1]};
const AIKITS=[{m:"#e63946",s:"#ffffff",pat:"hoops",sh:"#ffffff",so:"#e63946"},{m:"#ffffff",s:"#111111",pat:"vert",sh:"#111111",so:"#111111",nc:"#111"},{m:"#16a34a",s:"#fde047",pat:"half",sh:"#14532d",so:"#16a34a"},{m:"#f97316",s:"#ffffff",pat:"band",sh:"#111111",so:"#f97316"}];
const F5=[["POR",50,92],["DFC",27,70],["DFC",73,70],["MC",50,52],["DC",50,28]];
/* resultado del partido: 1 gana, 0 empata, -1 pierde (incluye la tanda de penales) */
window.U11W=d=>Math.sign(d.sc[0]-d.sc[1]||(d.pen?d.pen[0]-d.pen[1]:0));
/* modos que necesitan ganador: alargue y penales. Amistosos, ligas y Rivals conservan el empate */
const needsWinner=ev=>!!ev&&!ev.rd&&!ev.drill&&!ev.riv&&ev.tutd==null&&!!(ev.evt||ev.gt||ev.arbol||ev.br70||ev.oro||ev.beach==="m"||(ev.d3&&ev.d3!=="g")||ev.camino);
function mkCfg(ev){const c=mkCfg0(ev);window.U11CFG&&U11CFG(c,ev);c.ko=needsWinner(ev)?1:0;return c}
function mkCfg0(ev){
 window.U11F=ev&&ev.five?F5:FM[((ev&&ev.team)||team()).form];
 const t=(ev&&ev.team)||(ev&&ev.five?team5():team()),F=ev&&ev.five?F5:FM[t.form],mine=t.slots.map(id=>P[id]),have=mine.filter(Boolean),avg=have.length?have.reduce((a,p)=>a+grlOf(p),0)/have.length:72;
 const CH=chemOf(t,F),me=F.map((s,i)=>{const p=mine[i];return p?{id:p.id,name:p.name,sn:sn(p.name),grl:grlAt(p,s[0])+CH.b[i],pos:s[0],num:NUMS[i],look:lookOf(p),img:imgOf(p)}:{id:null,name:"Jugador "+(i+1),sn:"J"+(i+1),grl:Math.round(avg-6),pos:s[0],num:NUMS[i],look:null,img:null}});
 const forms=Object.keys(FM).filter(k=>!(S.customForms&&S.customForms[k])),fm=forms[Math.floor(Math.random()*forms.length)],used=new Set(t.slots),tgt=avg+(ev?ev.gap:rate[cfg.d]),all=Object.values(P).filter(p=>!ev||!ev.lo||(p.grl>=ev.lo&&p.grl<=ev.hi&&!/^(nav|chr|mkt|tienda|bundle):/.test(p.id)));
 const ai=(ev&&ev.five?F5:FM[ev&&ev.form&&FM[ev.form]?ev.form:fm]).map((s,i)=>{let best=null,bs=1e9;for(const p of all){const pn=pen(p,s[0]);if(used.has(p.id)||pn===null)continue;const v=Math.abs(p.grl-tgt)+Math.random()*7+pn*9;if(v<bs){bs=v;best=p}}
  if(best){used.add(best.id);return{id:best.id,name:best.name,sn:sn(best.name),grl:grlAt(best,s[0]),pos:s[0],num:NUMS[i],look:lookOf(best),img:imgOf(best)}}
  return{id:null,name:"Rival "+(i+1),sn:"R"+(i+1),grl:Math.round(tgt),pos:s[0],num:NUMS[i],look:null,img:null}});
 const k0=Object.assign({m:"#7c3aed",s:"#f5c542",pat:"band",sh:"#1e1b4b",so:"#7c3aed",gk:"#a3e635",gs:"#222222"},S.kit||{});
 return{teams:[{f:conv(F),pl:me},{f:conv(ev&&ev.five?F5:FM[ev&&ev.form&&FM[ev.form]?ev.form:fm]),pl:ai}],drill:ev&&ev.drill||0,riv:ev&&ev.riv||0,five:!!(ev&&ev.five),diff:ev?ev.dd:cfg.d,celeb:cfg.c,T:ev?HALVES[ev.half??1].T:HALVES[cfg.h].T,n0:((S.club&&S.club.n)||S.name||"TÚ").toUpperCase().slice(0,14),n1:ev?ev.rv.toUpperCase():"RIVAL FC",subs:SUBCFG(t),kits:[k0,Object.assign({gk:"#fb923c",gs:"#222222"},AIKITS[Math.floor(Math.random()*AIKITS.length)])]}}

/* ---------- pantalla EVENTOS ---------- */
GO.partidos=()=>{
 const t=team(),ps=t.slots.map(id=>P[id]).filter(Boolean),avg=ps.length?Math.round(ps.reduce((a,p)=>a+grlOf(p),0)/ps.length):0,v=S.vs||{w:0,d:0,l:0,gf:0,ga:0};
 const ch=(arr,key,sel)=>arr.map((o,i)=>`<button data-ev="${key}" data-v="${i}" class="${i===sel?"on":""}">${o.n||o}</button>`).join("");
 return`<div class="bg"></div><div class="beams"></div><div class="grass"></div>
 <div class="evw"><h2 class="d">PARTIDOS</h2>
 <div class="evg">
  <div class="evt main"><span class="tag">DISPONIBLE</span>
   <h3 class="d">VS IA ⚽</h3>
   <p>Partido 11 contra 11 con tu equipo titular contra jugadores de la IA. Cada jugador sale con su propio personaje y, cuando meta un gol, vas a ver su carta.</p>
   <div class="evmini">${ps.map(p=>card(p,5)).join("")||'<small style="color:var(--mut)">Todavía no tenés jugadores titulares: armá tu once en “Mi equipo”.</small>'}</div>
   <div class="evo"><span class="cl">Suplentes (${t.subs.length}/${NSUB})</span><div class="evch">${t.subs.map(i=>P[i]).filter(Boolean).map(p=>`<button data-go="equipo">${p.sn} ${grlOf(p)}</button>`).join("")||"<small>Sin suplentes</small>"}<button data-go="equipo">Editar equipo ›</button></div></div>
    <div class="evo"><span class="cl">Dificultad</span><div class="evch">${ch(DIFFS,"d",cfg.d)}</div></div>
   <div class="evo"><span class="cl">Duración</span><div class="evch">${ch(HALVES,"h",cfg.h)}</div></div>
   <div class="evo"><span class="cl">Festejo de gol</span><div class="evch">${ch(CEL,"c",cfg.c)}</div></div>
   ${ps.length<11?`<p style="color:#fca5a5;font-size:13px">Tu equipo tiene ${11-ps.length} puesto(s) vacío(s): se completan con jugadores genéricos.</p>`:""}
   <div class="evrw"><div class="inf"><span>Tu equipo · ${t.form} · Récord ${v.w}G ${v.d}E ${v.l}P</span><b class="d">GRL medio ${avg}</b></div><button class="go d" data-ev="start">JUGAR ›</button></div>
  </div>
  <div style="display:grid;gap:16px;align-content:start">
   <div class="evt"><span class="tag">EVENTO</span><h3 class="d">ROAD TO GLORY</h3><p>Partidos propios con rival, requisitos y premios.</p><button class="go d" data-go="eventos">IR A EVENTOS</button></div>
   <div class="evt"><span class="tag">EVENTO</span><h3 class="d">HOLANDA PRIME</h3><p>Desafío de leyendas para conseguir al DT Johan Cruyff.</p><button class="go d" data-go="eventos">IR A EVENTOS</button></div>
  </div></div></div>`};
GO.eventos=()=>{const t=team(),ps=t.slots.map(id=>P[id]).filter(Boolean),avg=ps.length?Math.round(ps.reduce((a,p)=>a+grlOf(p),0)/ps.length):0,E=S.ev=S.ev||{};
 return`<div class="bg"></div><div class="beams"></div><div class="grass"></div><div class="evw"><h2 class="d">EVENTOS</h2><button class="nvb nv-ev" data-go="navidad"><span class="d">EVENTO PERMANENTE</span><b class="d">NAVIDAD INVERNAL</b></button><div class="evg">${EVT.map(e=>{const n=E[e.id]||0,done=n>=e.st.length;return`<div class="evt main"><span class="tag">${done?"COMPLETADO":"DISPONIBLE"}</span><h3 class="d">${e.ic} ${e.n}</h3><p>${e.d}</p>${e.st.map((s,i)=>`<div class="hl2"><span>${i<n?"✔":i===n?"▶":"🔒"} ${s.n} · vs ${s.rv}<br><small>Requisitos: once completo · GRL medio ${s.min}+ · ganar</small></span><span>${rwT(s.rw)}</span></div>`).join("")}<div class="evrw"><div class="inf"><span>Tu GRL medio</span><b class="d">${avg}</b></div>${done?"":`<button class="go d" data-evx="${e.id}">JUGAR ${e.st[n].n.toUpperCase()} ›</button>`}</div></div>`}).join("")}</div></div>`};

document.addEventListener("click",e=>{
 const b=e.target.closest("[data-ev]");if(!b)return;const a=b.dataset.ev;
 if(a==="d"||a==="h"||a==="c"){cfg[a]=+b.dataset.v;const sc=document.querySelector(".evw");const y=sc?sc.scrollTop:0;go("partidos");const n=document.querySelector(".evw");if(n)n.scrollTop=y;return}
 if(a==="start")startVs()});

/* ===== APARIENCIA 2D: biblioteca de peinados + editor (usa drawHead, el mismo dibujo del partido) ===== */
UQ_HAIR_SETUP(window);
const UQH=window.UQH,apk=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");
const APDB={};
`Pelé|2|0|9|0|1
Diego Maradona|6|1|3|0|2
Lionel Messi|14|2|2|2|1
Ronaldo Nazário|1|0|3|0|1
Zinedine Zidane|17|0|3|1|1
Cristiano Ronaldo|10|1|3|1|2
Johan Cruyff|8|3|1|0|1|1
Paolo Maldini|10|1|2|0|1
Ronaldinho|8|0|6|3|1|1
Kylian Mbappé|2|0|8|0|1
Neymar Jr.|13|13|4|1|1
Xavi Hernández|16|2|2|0|1
Andrés Iniesta|17|2|1|0|1
Thierry Henry|1|0|9|1|1
Alfredo Di Stéfano|10|1|1|0|1
Franz Beckenbauer|8|2|1|0|1|1
Lothar Matthäus|17|3|1|0|1
Erling Haaland|19|5|0|0|1
Jude Bellingham|3|1|5|0|1
Manuel Neuer|16|4|1|1|1
Gianluigi Buffon|16|1|2|1|1
Andrea Pirlo|9|2|2|2|1|1
Kaká|2|1|3|0|1
Zlatan Ibrahimović|19|1|3|2|1
Wayne Rooney|1|3|1|0|1
Luka Modrić|10|4|1|0|1
Garrincha|16|0|6|0|1
Patrick Vieira|1|0|9|0|1
Romário|16|0|3|4|1
Karl-Heinz Rummenigge|8|5|1|0|1
Arjen Robben|17|4|1|0|0
Sergio Ramos|10|0|2|2|1
Francesco Totti|10|1|3|1|1
Sergio Agüero|6|0|2|1|1
Gareth Bale|19|1|1|1|1
Vinícius Jr.|6|0|8|0|1
Thibaut Courtois|15|4|1|0|1
Michel Platini|8|2|1|0|1
Gerd Müller|8|3|1|0|1
Alessandro Nesta|10|1|2|0|1
Carles Puyol|9|1|2|2|1|2
Gabriel Batistuta|9|3|2|0|1|2
Samuel Eto'o|1|0|8|0|1
Pavel Nedvěd|9|6|0|0|1|1
David Beckham|10|4|1|1|1
Eusébio|16|0|8|0|1
Ferenc Puskás|17|1|1|0|1
Marco van Basten|14|4|1|0|1
Florian Wirtz|12|3|1|0|1
Philipp Lahm|14|3|1|0|1
Sergio Busquets|5|1|2|0|1
Robin van Persie|2|3|1|1|1
Petr Čech|14|3|1|0|1
David Silva|2|1|3|1|1
Roy Keane|1|2|1|0|1
Lev Yashin|10|1|1|0|1
Bobby Charlton|17|3|1|0|0
Roberto Baggio|19|1|2|0|1
Lamine Yamal|6|0|6|0|1
Khvicha Kvaratskhelia|15|1|2|1|1
Andriy Shevchenko|16|3|1|0|1
Giorgio Chiellini|10|0|2|2|1
Xabi Alonso|14|2|1|1|1
Didier Drogba|0|0|9|0|1
Víctor Valdés|5|1|2|1|1
Robert Pirès|8|1|3|0|1|1
Harry Kane|3|2|1|1|1
Paolo Rossi|14|1|1|0|1
Eric Cantona|10|1|1|1|1|1
John Terry|1|2|1|0|1
Michael Ballack|16|1|1|1|1
Jean-Pierre Papin|16|1|1|4|1
Lúcio|1|0|6|3|1
Bebeto|16|0|6|4|1
Hajime Moriyasu|16|0|2|0|1
Deco|1|0|3|1|1
Toni Kroos|14|5|0|0|1
Thiago Silva|2|12|5|1|1
Mehmet Scholl|8|1|2|1|1
Edin Džeko|2|2|2|1|1
Joe Hart|2|1|1|1|1
Federico Dimarco|3|1|2|1|1
Franco Baresi|10|1|2|0|1
Steven Gerrard|2|3|1|0|1
Dennis Bergkamp|16|3|1|0|1
Rivaldo|1|0|5|4|1
George Best|9|1|1|0|1|1
Iker Casillas|10|1|2|0|1
Oliver Kahn|10|1|1|1|1
Vinícius Júnior|6|0|8|0|1
Rodri|16|1|2|0|1
Dani Alves|5|13|5|2|1
Rio Ferdinand|2|0|8|0|1
Adriano|1|0|6|1|1
Edinson Cavani|10|1|2|2|2|1
Ousmane Dembélé|2|0|8|1|1
Marco Verratti|13|1|1|1|1
Raí|17|1|4|0|1
Philippe Coutinho|6|1|2|0|1
Cafu|1|0|8|0|1
Roberto Carlos|1|0|5|0|1
Gaetano Scirea|8|1|1|0|1
Frank Lampard|5|1|1|0|1
Raúl|14|1|1|0|1
Hristo Stoichkov|8|1|1|4|1|1
Michael Laudrup|14|4|1|0|1
Peter Schmeichel|16|4|0|0|1
Jamal Musiala|6|1|4|0|1
Rúben Dias|10|1|2|1|1
Federico Valverde|3|1|2|1|1
Clarence Seedorf|1|0|8|1|1
Fernando Redondo|9|1|1|0|1|1
Marcelo|6|0|5|1|1
Juninho Pernambucano|1|0|5|3|1
Mesut Özil|14|1|3|1|1
Gheorghe Hagi|8|1|1|4|1|1
Michael Owen|2|3|1|0|1
Fermín López|5|1|2|0|1
Anthony Gordon|2|1|1|0|1
Paulo Dybala|15|1|1|1|1
Gianluigi Donnarumma|5|1|2|1|1
Ángel Di María|14|1|2|1|1
Pauleta|17|0|2|1|1
Rui Costa|10|1|2|0|1
Gianfranco Zola|16|1|2|0|1
Kenny Dalglish|6|2|1|0|1
Matthias Sammer|14|9|0|0|1
Pau Cubarsí|5|1|2|0|1
Bukayo Saka|3|0|8|0|1
Pedri|14|1|2|0|1
Phil Foden|5|6|0|0|1
Gerard Piqué|5|1|1|1|1
Bastian Schweinsteiger|14|4|0|1|1
Wesley Sneijder|1|3|1|1|1
Nemanja Vidić|1|1|1|0|1
Edwin van der Sar|16|6|0|0|1
Javier Zanetti|14|1|1|0|1
Álvaro Recoba|14|1|2|0|1|1
Ariel Ortega|8|1|2|0|1|1
Jay-Jay Okocha|18|0|8|0|1
Abedi Pelé|2|0|9|0|1
Marquinhos|3|0|5|1|1
Achraf Hakimi|4|0|4|1|1
Maghnes Akliouche|5|1|5|0|1
Patrick Kluivert|1|0|8|0|1
Edgar Davids|18|0|9|0|1
Claude Makélélé|1|0|8|0|1
Lilian Thuram|1|0|9|0|1
Carlos Tevez|1|0|3|1|1
Thomas Müller|5|4|0|0|1
Marco Reus|15|3|1|1|1
Rafael Márquez|8|0|3|1|1|1
Claudio Taffarel|16|1|1|4|1
Dunga|16|1|1|0|1
Cuauhtémoc Blanco|17|0|3|1|1
Claudio Caniggia|9|5|1|0|1|2
Gabriel Heinze|16|1|2|1|1
Javier Saviola|5|1|2|0|1
Paolo Montero|1|0|2|0|1
Nwankwo Kanu|1|0|8|0|1
Roger Milla|0|0|9|0|1
Adel Taarabt|5|0|4|2|1
Keylor Navas|5|1|3|1|1
Vitinha|14|1|1|0|1
João Neves|15|1|1|0|1
Thiago Motta|10|1|1|2|1
George Weah|1|0|9|0|1
David Ginola|9|1|1|0|1|1`.split("\n").filter(Boolean).forEach(l=>{const a=l.split("|");APDB[apk(a[0])]={st:+a[1],hair:UQH.HC[+a[2]][1],skin:UQH.SKT[+a[3]][1],bd:+a[4],vol:+a[5],len:a[6]===undefined?undefined:+a[6]}});
APDB[apk("Cristiano Ronaldo")]=Object.assign({},APDB[apk("Cristiano Ronaldo")],{st:34,hair:"#2b1b10",bd:0,len:0});
[["Ronaldo Nazário",36,"#111111",0],["Paolo Maldini",37,"#2b1b10",0],["Johan Cruyff",38,"#5a3a1c",0]].forEach(([n,st,hair,bd])=>{APDB[apk(n)]=Object.assign({},APDB[apk(n)],{st,hair,bd,len:0,vol:1})});
/* apariencia de jugadores reales (st,pelo,piel,barba) */
Object.entries({"Ruud Gullit":"9,1,7,4","Juan Román Riquelme":"16,1,3,0","Enzo Francescoli":"16,1,3,0","Ángel Labruna":"16,1,3,0","Juan Fernando Quintero":"2,1,3,1","Lee Kang-in":"2,1,3,1","Fabio Cannavaro":"1,1,4,0","Pepe":"35,0,5,1","Martín Palermo":"12,1,3,0","Tostão":"12,1,3,0","Pablo Aimar":"12,1,3,0","Gennaro Gattuso":"9,1,3,1","Daniel Passarella":"9,1,3,1","Roque Santa Cruz":"9,1,3,1","Guti":"10,1,2,1","Xabi Alonso":"10,1,2,1","Lucas Pratto":"17,2,3,2","David Trezeguet":"2,0,2,0","Marco Asensio":"2,0,2,0","Diego Forlán":"9,5,1,0","Brito":"9,5,1,0","Giuseppe Bergomi":"16,1,2,0","Riccardo Ferri":"16,1,2,0","Gerd Müller":"16,1,2,0","Roberto Abbondanzieri":"35,0,1,0","Fabien Barthez":"35,0,1,0","Zico":"8,0,5,4","Rivelino":"8,0,5,4","Rivellino":"8,0,5,4","Félix":"16,0,5,0","Carlos Alberto":"16,0,5,0","Everaldo":"16,0,5,0","Carlos Alberto Torres":"16,0,5,0","Clodoaldo":"16,0,5,0","Obdulio Varela":"16,0,5,0","Gérson":"8,1,4,4","Jairzinho":"7,0,8,0","Luís Figo":"2,1,3,0","Ángel Correa":"2,1,3,0","Nico Paz":"2,1,3,0","Exequiel Palacios":"2,1,3,0","Julio Enciso":"2,1,3,0","Nicolás De La Cruz":"2,1,3,0","Raphinha":"4,0,5,1","Lautaro Martínez":"4,0,5,1","Alexis Mac Allister":"4,0,5,1","Franco Mastantuono":"4,0,5,1","Manuel Ugarte":"4,0,5,1","Christian Vieri":"16,1,2,0","Luis Suárez":"16,1,2,0","Javier Hernández":"16,1,2,0","Martin Ødegaard":"10,5,0,1","Kevin De Bruyne":"10,5,0,1","Federico Chiesa":"9,1,2,1","Niko Kovač":"9,1,2,1","Moisés Caicedo":"4,0,6,1","Willian Pacho":"4,0,6,1","William Saliba":"28,0,7,1","Ferland Mendy":"28,0,7,1","Jonathan David":"28,0,7,1","Piazza":"16,0,3,4","Teófilo Cubillas":"16,0,3,4","Takashi Usami":"5,0,3,0","Keisuke Honda":"5,0,3,0","Shinji Kagawa":"5,0,3,0","Nuno Mendes":"4,0,7,1","Declan Rice":"4,0,7,1","Julián Álvarez":"3,0,3,1","Enzo Fernández":"3,0,3,1","Leandro Paredes":"3,0,3,1","Alan Varela":"3,0,3,1","Bobby Moore":"17,5,1,0","Cole Palmer":"3,1,1,1","Phil Neal":"3,1,1,1","Mohamed Salah":"6,0,5,2","Sofyan Amrabat":"6,0,5,2","Virgil van Dijk":"19,0,6,2","Alisson Becker":"16,2,1,2","Alisson":"16,2,1,2","Ricardo Carvalho":"6,1,2,0","Andrea Barzagli":"6,1,2,0","Sol Campbell":"9,0,9,1","David Luiz":"7,1,4,2","Axel Witsel":"7,1,4,2","Milan Škriniar":"3,1,1,1","Fabián Ruiz":"3,1,1,1","Marcel Sabitzer":"3,1,1,1","Patrik Schick":"3,1,1,1","Désiré Doué":"28,0,7,0","Eduardo Camavinga":"28,0,7,0","Warren Zaïre-Emery":"28,0,7,0","Bradley Barcola":"28,0,7,0","Ray Clemence":"16,1,1,0","Sepp Maier":"16,1,1,0","Dino Zoff":"16,1,1,0","David Alaba":"2,2,3,2","Pierre-Emerick Aubameyang":"4,13,9,1","Romelu Lukaku":"1,0,9,2","Antonio Rüdiger":"1,0,9,2","Frank Rijkaard":"10,1,7,4","İlkay Gündoğan":"2,1,3,1","Hakan Çalhanoğlu":"2,1,3,1","Bryan Robson":"17,3,1,0","Alphonso Davies":"4,0,8,0","Alexander Isak":"4,0,8,0","Randal Kolo Muani":"4,0,8,0","Sócrates":"7,0,5,2","Gordon Banks":"16,2,1,0","Gary Lineker":"16,2,1,0","Mario Kempes":"9,0,3,0","Osvaldo Ardiles":"9,0,3,0","Elías Figueroa":"6,0,4,0","Bernardo Silva":"3,1,3,1","Lucas Hernández":"3,1,3,1","Gonçalo Ramos":"3,1,3,1","Joshua Kimmich":"23,5,1,1","Toni Kroos":"23,5,1,1","Emiliano Martínez":"4,0,3,2","Nahuel Molina":"4,0,3,2","Javier Mascherano":"1,0,4,1","Lucho González":"1,0,4,1","Diego Godín":"2,1,3,2","Isco":"2,1,3,2","Diego Milito":"2,1,3,2","Gabriel Milito":"2,1,3,2","Fernando Torres":"9,5,1,0","David Villa":"5,0,2,1","Juan Mata":"5,0,2,1","Antoine Griezmann":"10,5,1,1","N'Golo Kanté":"1,0,9,0","José Luis Chilavert":"16,0,4,0","Roberto Ayala":"16,0,4,0","Ubaldo Fillol":"16,0,4,0","Marcel Desailly":"35,0,9,0","David Seaman":"30,2,1,4","Ashley Cole":"2,0,8,1","Massimo Ambrosini":"2,1,3,1","Presnel Kimpembe":"2,0,7,1","Georginio Wijnaldum":"2,0,7,1","Adrien Rabiot":"7,0,7,1","Serge Aurier":"7,0,7,1","César Azpilicueta":"9,0,3,1","Ander Herrera":"9,0,3,1","Éver Banega":"9,0,3,1","Graeme Souness":"6,1,2,4","Andy Robertson":"2,3,1,1","Fabinho":"1,0,5,2","Roberto Firmino":"21,0,4,1","Hirving Lozano":"21,0,4,1","Yassine Bounou":"35,0,4,2","Filippo Galli":"16,0,3,0","Stefano Eranio":"16,0,3,0","Gianni Rivera":"8,0,3,0","Daniele Massaro":"8,0,3,0","Jürgen Klinsmann":"12,6,0,0","Rudi Völler":"12,6,0,0","Hugo Sánchez":"9,0,5,0","Carlos Valderrama":"7,5,4,4","Victor Osimhen":"32,13,9,1","Rodrygo":"4,0,6,0","Gabriel Jesus":"4,0,6,0","Bruno Fernandes":"5,1,2,1","Mehdi Taremi":"5,1,2,1","Rafael Leão":"26,0,8,1","Marc-André ter Stegen":"21,4,1,1","James Maddison":"21,4,1,1","Cristian Romero":"9,0,2,2","Nemanja Matić":"9,0,2,2","Nico Williams":"32,0,6,0","Jules Koundé":"32,0,6,0","Walter Samuel":"9,1,3,1","Gonzalo Higuaín":"9,1,3,1","Cesc Fàbregas":"8,1,2,1","Pablo Zabaleta":"8,1,2,1","Dida":"35,0,8,0","Raphaël Varane":"28,0,8,3","Hugo Ekitiké":"33,0,8,1","Michael Olise":"33,0,8,1","John Barnes":"4,0,8,1","Aurélien Tchouaméni":"4,0,8,1","Marcus Rashford":"4,0,8,1","Mario Balotelli":"32,0,8,0","Julian Draxler":"4,0,7,0","Mauro Icardi":"4,0,3,1","Youri Tielemans":"4,0,3,1","Leonardo Balerdi":"4,0,3,1","Lucas Moura":"3,0,6,3","Mario Götze":"8,5,1,0","Jorginho":"3,2,1,1","Kai Havertz":"3,2,1,1","Christian Pulisic":"3,2,1,1","Dominik Szoboszlai":"3,2,1,1","Hakim Ziyech":"2,0,4,1","Noussair Mazraoui":"2,0,4,1","Arda Güler":"2,0,4,1","Paco Gento":"16,0,1,4","Ivan Perišić":"2,1,2,1","Manuel Akanji":"2,1,2,1","Granit Xhaka":"24,1,1,2","Yann Sommer":"24,1,1,2","Ruud van Nistelrooy":"17,4,0,0","Andreas Brehme":"12,4,1,0","Paul Breitner":"7,2,1,5","Hernán Crespo":"9,0,3,0","Diego Simeone":"16,0,4,0","Iván Zamorano":"16,0,4,0","Frenkie de Jong":"2,4,1,0","Joe Cole":"2,4,1,0","Dani Olmo":"5,0,2,1","Esteban Cambiasso":"16,1,2,1","Paul Pogba":"32,13,8,1","Mike Maignan":"4,0,7,1","Kyle Walker":"4,0,7,1","Juan Sebastián Verón":"10,1,2,0","René Higuita":"6,0,5,4","Gavi":"5,1,2,0","Théo Hernández":"4,0,4,1","Fernando Gago":"4,0,4,1","Olivier Giroud":"21,1,2,2","Giovani dos Santos":"4,0,7,0","Danilo Pereira":"4,0,7,0","Idrissa Gueye":"4,0,7,0","Alphonse Areola":"4,0,7,0","Emmanuel Petit":"9,5,1,0","Xavi Simons":"9,5,1,0","Alexandre Lacazette":"2,0,6,3","Memphis Depay":"26,13,6,3","Dele Alli":"33,0,6,1","Willian":"3,0,5,2","Xherdan Shaqiri":"24,5,0,1","Oleksandr Zinchenko":"24,5,0,1","Dejan Kulusevski":"24,5,0,1","Pierre-Emile Højbjerg":"2,4,0,1","Marek Jankulovski":"9,4,1,0"}).forEach(([n,c])=>{const[st,h,sk,bd]=c.split(",").map(Number);APDB[apk(n)]={st,hair:UQH.HC[h][1],skin:UQH.SKT[sk][1],bd,vol:1,len:0}});
const AP={id:null,q:"",all:0};
const apOwned=()=>{const m=new Map();owned().forEach(p=>m.set(p.id,p));return[...m.values()].sort((a,b)=>grlOf(b)-grlOf(a))};
function apDraw(cv,L,back,sc,hx,hy){const g=cv.getContext("2d");g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.save();g.scale(sc,sc);const k=Object.assign({m:"#7c3aed"},S.kit||{});g.fillStyle=k.m;g.fillRect(hx-8,hy+7,16,22);g.fillStyle=L.skin;g.fillRect(hx-2.2,hy+5,4.4,3);window.drawHead(g,hx,hy,L,back,0);g.restore()}
function apSet(k,v){const p=P[AP.id];if(!p)return;S.looks=S.looks||{};const o=S.looks[p.id]=S.looks[p.id]||{};o[k]=v;Object.values(P).forEach(q=>{if(apk(q.name)===apk(p.name))S.looks[q.id]=Object.assign({},o)});save();apRender()}
function apList(){const l=document.getElementById("apl");if(!l)return;const q=apk(AP.q||""),src=AP.all?Object.values(P).filter(p=>p.grl>=80&&!p.shop):apOwned();
 const arr=src.filter(p=>!q||apk(p.name).includes(q)).sort((a,b)=>grlOf(b)-grlOf(a)).slice(0,80);
 l.innerHTML=arr.length?arr.map(p=>`<button class="apr ${p.id===AP.id?"on":""}" data-ap="pick" data-v="${p.id}"><span>${p.name}</span><small>${p.pos} ${grlOf(p)}</small></button>`).join(""):'<small style="color:var(--mut)">Sin jugadores para mostrar.</small>'}
function apRender(){const w=document.getElementById("apw");if(!w)return;const p=P[AP.id];
 if(!p){w.innerHTML='<p style="color:var(--mut)">Elegí un jugador de la lista.</p>';return}
 const y=w.scrollTop,L=lookOf(p),st=L.st==null?UQH.LEG[L.hs|0]:L.st,bd=L.bd==null?(L.beard?2:0):L.bd,vol=L.vol==null?1:L.vol,ln=L.len==null?(st==9?2:0):L.len;
 const sw=(arr,key,cur)=>arr.map(a=>`<button class="aps ${a[1]===cur?"on":""}" style="background:${a[1]}" title="${a[0]}" data-ap="${key}" data-v="${a[1]}"></button>`).join("");
 const ch=(arr,key,cur)=>arr.map((n,i)=>`<button class="apb ${i===cur?"on":""}" data-ap="${key}" data-v="${i}">${n}</button>`).join("");
 w.innerHTML=`<div><b class="d" style="font-size:22px">${p.name}</b> <small style="color:var(--mut)">${p.pos} · GRL ${grlOf(p)}</small></div>
 <div class="apv"><canvas id="apc0" width="190" height="200"></canvas><canvas id="apc1" width="190" height="200"></canvas></div>
 <div class="apl">Peinado</div><div class="apst">${UQH.ST.map((n,i)=>`<button class="apt ${i===st?"on":""}" data-ap="st" data-v="${i}"><canvas width="64" height="64" data-t="${i}"></canvas><small>${n}</small></button>`).join("")}</div>
 <div class="apl">Color de pelo</div><div class="apsw">${sw(UQH.HC,"hair",L.hair)}</div>
 <div class="apl">Tono de piel</div><div class="apsw">${sw(UQH.SKT,"skin",L.skin)}</div>
 <div class="apl">Volumen</div><div class="apch">${ch(["Poco","Normal","Mucho"],"vol",vol)}</div>
 <div class="apl">Largo del pelo</div><div class="apch">${ch(["Corto","Medio","Largo"],"len",ln)}</div>
 <div class="apl">Barba y bigote</div><div class="apch">${ch(UQH.BDN,"bd",bd)}</div>
 <div class="apch" style="margin-top:8px"><button class="apb" data-ap="reset">Restablecer apariencia original</button></div>`;
 apDraw(w.querySelector("#apc0"),L,false,7,13.5,12.5);apDraw(w.querySelector("#apc1"),L,true,7,13.5,12.5);
 w.querySelectorAll("canvas[data-t]").forEach(cv=>apDraw(cv,Object.assign({},L,{st:+cv.dataset.t,bd:0,len:undefined}),false,2.9,11,11));
 w.scrollTop=y}
GO.apariencia=()=>{if(!AP.id||!P[AP.id]){const f=(team().slots||[]).find(Boolean);AP.id=f||(apOwned()[0]||{}).id||null}
 setTimeout(()=>{apList();apRender()},0);
 return`<div class="bg"></div><div class="beams"></div><div class="grass"></div><div class="evw"><h2 class="d">APARIENCIA</h2><div class="apg"><div class="apside"><input id="apq" placeholder="Buscar jugador…" value="${AP.q}" autocomplete="off"><div class="apch"><button class="apb ${AP.all?"":"on"}" data-ap="mine">Mis jugadores</button><button class="apb ${AP.all?"on":""}" data-ap="all">Todos (GRL 80+)</button></div><div id="apl"></div></div><div id="apw"></div></div></div>`};
document.addEventListener("input",e=>{if(e.target.id==="apq"){AP.q=e.target.value;apList()}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-ap]");if(!b)return;const k=b.dataset.ap,v=b.dataset.v;
 if(k==="pick"){AP.id=v;apList();apRender();return}
 if(k==="mine"||k==="all"){AP.all=k==="all"?1:0;go("apariencia");return}
 if(k==="reset"){if(S.looks)Object.values(P).forEach(q=>{if(apk(q.name)===apk(P[AP.id].name))delete S.looks[q.id]});save();apRender();return}
 if(k==="st"||k==="vol"||k==="len"||k==="bd")apSet(k,+v);else apSet(k,v)});
(function(){const s=document.createElement("style");s.textContent=".apg{display:grid;grid-template-columns:260px 1fr;gap:16px;align-items:start}.apside{background:#0c0a22cc;border:1px solid var(--line);border-radius:14px;padding:10px;display:grid;gap:8px;align-content:start}.apside input{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid var(--line);background:#120f33;color:#fff}#apl{overflow:auto;display:grid;gap:4px;max-height:52vh}.apr{display:flex;justify-content:space-between;gap:6px;padding:7px 10px;border-radius:8px;background:#1a1547;color:#fff;font-size:13px;text-align:left}.apr.on{background:var(--vio)}#apw{background:#0c0a22cc;border:1px solid var(--line);border-radius:14px;padding:14px;display:grid;gap:8px;align-content:start}.apv{display:flex;gap:10px;justify-content:center}.apv canvas{background:#1b1650;border-radius:12px;max-width:45%;height:auto}.apl{color:var(--mut);font-size:12px;text-transform:uppercase;letter-spacing:.08em;margin-top:6px}.apst{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:6px}.apt,.apb{background:#1a1547;color:#fff;border:2px solid transparent;border-radius:10px;padding:4px;font-size:11px}.apt canvas{width:100%;height:auto;background:#241d63;border-radius:8px}.apt.on,.apb.on{border-color:var(--gold)}.apb{padding:8px 12px;font-size:13px}.apch,.apsw{display:flex;flex-wrap:wrap;gap:6px}.aps{width:32px;height:32px;border-radius:50%;border:2px solid #fff3}.aps.on{border-color:var(--gold);transform:scale(1.15)}@media(max-width:820px){.apg{grid-template-columns:1fr}}";document.head.appendChild(s)})();

/* ---------- partido ---------- */
let hostEl=null,goalT=0,EVC=null;
const rcl=ps=>ps==="POR"?0:["DFC","LI","LD"].includes(ps)?1:["SD","EI","ED","DC"].includes(ps)?3:2;
const SUBCFG=t=>t.subs.map(id=>P[id]).filter(Boolean).slice(0,7).map(p=>({id:p.id,name:p.name,sn:sn(p.name),grl:grlOf(p),pos:p.pos,r:rcl(p.pos),look:lookOf(p)}));
const EVT=[
 {id:"rtg",n:"ROAD TO GLORY",ic:"🏆",d:"Cinco partidos hasta la final. Cada victoria da premios.",st:[
  {n:"Fase de grupos",rv:"Club Ámbar",dd:0,gap:-6,min:0,rw:{reds:3000,xp:80}},
  {n:"Octavos",rv:"Real Aurora",dd:1,gap:-3,min:70,rw:{reds:5000,xp:120,gold:30}},
  {n:"Cuartos",rv:"Atlético Boreal",dd:1,gap:0,min:76,rw:{reds:8000,xp:160,gold:50}},
  {n:"Semifinal",rv:"Dínamo Zenit",dd:2,gap:1,min:80,rw:{reds:12000,xp:220,gold:80,pp:100}},
  {n:"Final",rv:"Titanes FC",dd:2,gap:3,min:84,rw:{reds:25000,xp:500,gold:300,pp:300}}]},
 {id:"holanda",n:"LA NARANJA MECÁNICA",ic:"🏆",ko:1,d:"Desafío de leyendas: si no ganás, se reinicia. Completalo para conseguir al DT Johan Cruyff.",st:[
  {back:"partidos",n:"Holanda Prime",rv:"Holanda Prime",hp:1,dd:1,gap:2,min:0,rw:{}},
  {back:"partidos",n:"Leyendas I",rv:"Imperio Real",lv:[91,92],dd:1,gap:3,min:0,rw:{}},
  {back:"partidos",n:"Leyendas II",rv:"Dinastía Azul",lv:[92,93],dd:2,gap:3,min:0,rw:{}},
  {back:"partidos",n:"Leyendas III",rv:"Inmortales FC",lv:[94,95],dd:2,gap:4,min:0,rw:{}},
  {back:"partidos",n:"Gran final",rv:"Olimpo XI",lv:[96,96],dd:2,gap:5,min:0,rw:{}}]},
 {id:"era",n:"LA ERA DE LOS ENTRENADORES",ic:"🏆",d:"Camino de 4 partidos. Recompensa final: DT Pep Guardiola.",st:[
  {back:"era",n:"La pizarra",rv:"Escuela Táctica",dd:0,gap:-4,min:0,rw:{reds:3000,xp:80}},
  {back:"era",n:"La presión",rv:"Bloque Alto",dd:1,gap:-2,min:0,rw:{reds:5000,gold:30}},
  {back:"era",n:"El contraataque",rv:"Línea de Cinco",dd:1,gap:0,min:0,rw:{reds:8000,pp:100}},
  {back:"era",n:"El maestro",rv:"Once Maestro",dd:2,gap:2,min:0,rw:{reds:12000,gold:80}}]}];
const rwT=r=>[r.reds&&"🔴 "+fmt(r.reds),r.gold&&"🟡 "+r.gold,r.pp&&"🔷 "+r.pp,r.xp&&"XP "+r.xp,r.spins&&Object.entries(r.spins).map(([k,n])=>"🎁 "+n+" "+BX[k].n).join(" ")].filter(Boolean).join(" · ");
function giveRw(r,source=""){if(r.reds)S.reds+=r.reds;if(r.gold)S.gold+=r.gold;if(r.pp)S.pp+=r.pp;if(r.xp)addXp(r.xp);for(const[k,n]of Object.entries(r.spins||{})){if(source)for(let i=0;i<n;i++)grantFreeSpin(k,1,source+":"+k+":"+i);else grantFreeSpin(k,n,"")}}
function evEnd(a,b,r=Math.sign(a-b)){const e=EVC;if(!e||e.done||!e.evt)return;const E=S.ev=S.ev||{},V=S.evPaid=S.evPaid||{},id=e.evt.id;let m;
 /* evPaid recuerda hasta dónde se cobró aunque el torneo se reinicie */
 V[id]=Math.max(V[id]||0,E[id]||0);
 if(r>0){e.done=1;if(e.i===(E[id]||0))E[id]=e.i+1;if(!e.rep){V[id]=Math.max(V[id],e.i+1);giveRw(e.rw,"evt:"+id+":"+e.i)}m="¡Victoria!"+(e.rep?" Repetición: sin premios.":rwT(e.rw)?" Premios: "+rwT(e.rw):"")}
 else if(e.i<(E[id]||0))m="Repetición: tu progreso no cambia."
 else{if(e.evt.ko)E[id]=0;m=(r<0?"Derrota":"Empate")+(e.evt.ko?": el torneo se reinicia.":": tenés que ganar para avanzar.")}
 save();hud();toast(m)}
window.EVX={list:EVT,play:(id,i)=>startEv(id,i)};
function startEv(id,i){const ev=EVT.find(x=>x.id===id),n=i??((S.ev||{})[id]||0),s=ev&&ev.st[n];if(!s)return;
 const t=team(),f=t.slots.filter(x=>!x).length;if(f){needTeam(f);return}
 const avg=Math.round(t.slots.reduce((a,i)=>a+grlOf(P[i]),0)/11);if(avg<s.min){toast("Requisito: GRL medio "+s.min+" (tu equipo: "+avg+")");return}
 startVs(Object.assign({},s,{evt:ev,i:n}))}
document.addEventListener("click",e=>{const b=e.target.closest("[data-evx]");if(b)startEv(b.dataset.evx);
 const r=e.target.closest("[data-evr]");if(r){const[id,i]=r.dataset.evr.split(":");startEv(id,+i)}});
/* Desafíos ya ganados: se pueden repetir, pero no pagan nada ni mueven progreso */
const yaGanado=ev=>!!ev&&(ev.d3?ev.i<((S.d3||{})[ev.d3]||0):ev.oro?ev.stage<(S.oro||0):ev.evt?ev.i<Math.max((S.ev||{})[ev.evt.id]||0,(S.evPaid||{})[ev.evt.id]||0):false);
/* saltear con 5 o más de ventaja (menos Ataque Enfrentado, prácticas, tutorial y Gol de Oro). Se ejecuta dentro del partido */
function U11_SALTEAR(){
 if(!window.CFG.skip)return;
 setInterval(()=>{
  /* espera a que terminen el festejo y la repetición del gol */
  if(!S.run||S.pz||S.asked||window.u11GoalState?.()||S.so||S.after||S.sc[0]-S.sc[1]<5)return;
  S.asked=1;pauseGame(true);
  panel('<h1>¡Vas ganando '+S.sc[0]+' - '+S.sc[1]+'!</h1><h2>¿Querés saltear el resto del partido?</h2><button class="btn" id="u11sk">⏭ SALTEAR</button><button class="btn d" id="u11se">SEGUIR JUGANDO</button>');
  document.getElementById('u11sk').onclick=()=>{S.pz=0;S.run=0;end()};
  document.getElementById('u11se').onclick=()=>pauseGame(false);
 },250);
}
function startVs(ev){
 if(ev)ev.rep=yaGanado(ev);
 closeVs();EVC=ev||null;
 const c=mkCfg(ev);if(ev&&ev.secs){c.T=ev.secs;const av=i=>c.teams[i].pl.reduce((x,p)=>x+p.grl,0)/c.teams[i].pl.length;c.dif=av(0)-av(1);c.riv=Math.max(.15,Math.min(.65,ev.riv+(av(1)-av(0))/100))}c.skip=!(ev&&(ev.drill||ev.riv||ev.rd==="atk"||ev.tutd!=null||ev.oro));const json=JSON.stringify(c).replace(/</g,"\\u003c"),html=ENGINE.replace("<!--CFGINJECT-->",()=>platCss()+"<script>"+UQ_HAIR_SETUP.toString()+";UQ_HAIR_SETUP(window)<\/script><script>window.CFG="+json+"<\/script>"+(window.U11EXTRA?U11EXTRA():""));
 const fin=html.lastIndexOf("</body>"),page=html.slice(0,fin)+"<script>("+U11_SALTEAR+")()<\/script>"+html.slice(fin);
 versus(c,ev,()=>{const d=document.createElement("div");d.id="vs";d.innerHTML='<iframe id="vsf" allow="autoplay;fullscreen" title="Partido"></iframe><div id="vsg"></div>';
 document.body.appendChild(d);hostEl=d;
 const fr=d.querySelector("iframe");
 /* el botón que abrió el partido no puede quedarse con el foco: Espacio/Enter lo volvían a "clickear" y reiniciaban el partido */
 try{if(document.activeElement&&document.activeElement!==document.body)document.activeElement.blur()}catch(x){}
 fr.addEventListener("load",vsFocus);fr.srcdoc=page;vsFocus();
 window.addEventListener("keydown",vsKeyGuard,true);window.addEventListener("keyup",vsKeyGuard,true);
 window.addEventListener("message",onMsg)})}
function vsFocus(){const f=hostEl&&hostEl.querySelector("iframe");if(!f)return;try{f.focus();f.contentWindow&&f.contentWindow.focus()}catch(x){}}
function vsKeyGuard(e){if(!hostEl||e.ctrlKey||e.metaKey||e.altKey||/^F\d+$/.test(e.key))return;e.preventDefault();e.stopPropagation();if(e.type==="keydown")vsFocus()}
function closeVs(){window.removeEventListener("message",onMsg);window.removeEventListener("keydown",vsKeyGuard,true);window.removeEventListener("keyup",vsKeyGuard,true);if(hostEl){hostEl.remove();hostEl=null}clearTimeout(goalT)}
function onMsg(e){
 const f=hostEl&&hostEl.querySelector("iframe");if(!f||e.source!==f.contentWindow)return;const d=e.data;if(!d||!d.u11)return;
 if(d.k==="goal"){if(!d.t&&!(EVC&&EVC.riv))showGoal(d)}
 else if(d.k==="gcel"||d.k==="gend")goalHide();
 else if(d.k==="greplay")goalReplay();
 else if(d.k==="subs")subsPanel(d);else if(d.k==="subsclose")document.getElementById("vsub")?.remove();
 else if(d.k==="end"){const v=S.vs=S.vs||{w:0,d:0,l:0,gf:0,ga:0},a=d.sc[0],b=d.sc[1],r=U11W(d);if(r>0)v.w++;else if(r<0)v.l++;else v.d++;v.gf+=a;v.ga+=b;save();if(EVC)evEnd(a,b,r)}
 else if(d.k==="exit"){const w=(EVC&&EVC.back)||(EVC?"eventos":"partidos");EVC=null;closeVs();go(w)}}
/* cambios en el partido: misma cancha y cartas que Mi equipo */
function subsPanel(d){document.getElementById("vsub")?.remove();const o=document.createElement("div");o.id="vsub";hostEl.appendChild(o);let out=null;
 const F=window.U11F,pos=p=>F[NUMS.indexOf(p.num)],small=(id,at)=>card(P[id],12,"",at).replace(" data-p="," data-x=");
 const draw=()=>{const sel=d.field.find(p=>p.i===out),bench=d.bench.filter(s=>!s.used&&(!sel||s.gk===sel.gk));
  o.innerHTML=`<div class="eq"><div class="pitch"><i class="pa"></i><i class="pa b"></i>${d.field.map(p=>{const s=pos(p);if(!s)return"";const[at,x,y]=s;return`<button class="sl${out===p.i?" sel":""}" style="left:${x}%;top:${y}%" data-out="${p.i}">${P[p.id]?card(P[p.id],0,"",at).replace("--s:0px","--s:min(1.35vh,2.2vw)").replace(" data-p="," data-x="):`<span class="em">${at}</span>`}<span class="spl">${at}</span></button>`}).join("")}</div>
  <div class="panel"><h2 class="d">CAMBIOS · te quedan ${d.left}</h2><p>${sel?`Sale ${P[sel.id]?P[sel.id].name:"el jugador marcado"}. Elegí quién entra.`:"Tocá en la cancha al jugador que querés sacar."}</p>
  <small>Suplentes (${bench.length})</small><div class="bn">${bench.map(s=>`<button data-in="${s.j}">${small(s.id)}</button>`).join("")||"<small>No hay suplentes para ese puesto.</small>"}</div>
  <button class="go d" data-back>VOLVER AL PARTIDO</button></div></div>`};
 o.onclick=e=>{e.stopPropagation();const t=e.target.closest("button");if(!t)return;const w=hostEl.querySelector("iframe").contentWindow;
  if(t.dataset.out!=null){out=+t.dataset.out;draw()}
  else if(t.dataset.in!=null){if(out==null){toast("Primero elegí quién sale");return}o.remove();w.doSub(out,+t.dataset.in);vsFocus()}
  else{o.remove();w.subBack();vsFocus()}};
 draw()}
function showGoal(d){
 const p=d.id?P[d.id]:null,el=document.getElementById("vsg");if(!el)return;
 const who=d.own?"GOL EN CONTRA":d.t?"GOL DE "+(window.U11RV||"RIVAL FC"):"¡GOOOL!";
 el.className=d.t?"ai":"me";el._d=d;
 el.innerHTML=`${p?`<div class="vgc">${card(p,13)}</div>`:""}<div class="vgi"><div class="vgt d">${who}</div><div class="vgn d">${d.name}</div><div class="vgm">${d.min}'  ·  ${d.sc[0]} - ${d.sc[1]}</div>${d.as&&d.as.name?`<div class="vga">Asistencia: <b>${d.as.name}</b></div>`:""}<div class="vgb">${d.opt?goalBtns():""}</div></div>`;
 el.classList.remove("on");void el.offsetWidth;el.classList.add("on")}
const GCEL=[["Siuuu",0],["Rodilla",1],["Baile",2],["Avión",3],["Saludo",6]];
function goalBtns(){return`<button class="vgbtn alt" data-vg="skip">Saltear</button><button class="vgbtn" data-vg="cel">Celebrar</button>`}
function goalHide(){const el=document.getElementById("vsg");if(el)el.classList.remove("on")}
function goalReplay(){const el=document.getElementById("vsg");if(!el)return;el.className="rep";el.innerHTML=`<div class="vgr d">● REPETICIÓN</div><button class="vgbtn alt" data-vg="skip">Saltear</button>`;void el.offsetWidth;el.classList.add("on")}
function vsCmd(c,n){const f=hostEl&&hostEl.querySelector("iframe");if(!f||!f.contentWindow)return;f.contentWindow.postMessage({u11cmd:c,n:n},"*");try{f.contentWindow.focus()}catch(x){}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-vg]");if(!b||!hostEl)return;const el=document.getElementById("vsg"),a=b.dataset.vg;
 if(a==="skip"){vsCmd("skip");goalHide()}
 else if(a==="pick"){vsCmd("pick",+b.dataset.n);goalHide()}
 else if(a==="cel"&&el){const g=el.querySelector(".vgi");g.innerHTML=`<div class="vgt d">ELEGÍ TU FESTEJO</div><div class="vgl">${GCEL.map(c=>`<button class="vgbtn" data-vg="pick" data-n="${c[1]}">${c[0]}</button>`).join("")}</div><div class="vgb"><button class="vgbtn alt" data-vg="back">‹ Volver</button></div>`}
 else if(a==="back"&&el&&el._d)showGoal(el._d)});
window.giveRw=giveRw;window.U11=Object.assign(window.U11||{},{lookOf,startVs,mkCfg,giveRw,rwT,closeVs,getEvc:()=>EVC,setEvc:v=>{EVC=v}});
})();


(function(){let d=null,ld=0;
 document.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;const r=e.target.closest('.row,.tabs,.stabs');if(r)d={r,x:e.clientX,s:r.scrollLeft,m:0}});
 addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x;if(Math.abs(dx)>6)d.m=1;if(d.m){d.r.classList.add('drg');d.r.scrollLeft=d.s-dx}});
 addEventListener('pointerup',()=>{if(d){if(d.m)ld=Date.now();const r=d.r;d=null;setTimeout(()=>r.classList.remove('drg'),0)}});
 document.addEventListener('click',e=>{if(Date.now()-ld<150){e.stopPropagation();e.preventDefault()}},true);
 document.addEventListener('wheel',e=>{const r=e.target.closest('.row');if(!r||r.scrollWidth<=r.clientWidth+2)return;const v=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX,mx=r.scrollWidth-r.clientWidth;if((v<0&&r.scrollLeft<=0)||(v>0&&r.scrollLeft>=mx-1))return;r.scrollLeft+=v;e.preventDefault()},{passive:false});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-cs]');if(!b)return;const r=b.parentElement.querySelector('.row');r.scrollBy({left:+b.dataset.cs*r.clientWidth*.8,behavior:'smooth'})});
 setInterval(()=>document.querySelectorAll('.car').forEach(c=>{const r=c.querySelector('.row');c.classList.toggle('lf',r.scrollLeft>8);c.classList.toggle('rf',r.scrollLeft<r.scrollWidth-r.clientWidth-8)}),250)})();

/* ===== QUÍMICA, MEJOR EQUIPO Y FORMACIONES PROPIAS ===== */
const CLUBS={RMA:["Real Madrid","ES"],BAR:["Barcelona","ES"],ATM:["Atlético","ES"],VAL:["Valencia","ES"],SEV:["Sevilla","ES"],DEP:["Deportivo","ES"],BAY:["Bayern","DE"],BVB:["Dortmund","DE"],B04:["Leverkusen","DE"],STU:["Stuttgart","DE"],MUN:["Man. United","EN"],MCI:["Man. City","EN"],CHE:["Chelsea","EN"],ARS:["Arsenal","EN"],LIV:["Liverpool","EN"],TOT:["Tottenham","EN"],NEW:["Newcastle","EN"],EVE:["Everton","EN"],LEE:["Leeds","EN"],MIL:["Milan","IT"],INT:["Inter","IT"],JUV:["Juventus","IT"],ROM:["Roma","IT"],LAZ:["Lazio","IT"],NAP:["Napoli","IT"],FIO:["Fiorentina","IT"],PAR:["Parma","IT"],PSG:["PSG","FR"],OM:["Marsella","FR"],OL:["Lyon","FR"],ASM:["Mónaco","FR"],AJA:["Ajax","NL"],PSV:["PSV","NL"],BEN:["Benfica","PT"],FCP:["Porto","PT"],BOC:["Boca","AR"],RIV:["River","AR"],SAN:["Santos","BR"],FLA:["Flamengo","BR"],BOT:["Botafogo","BR"],SPA:["São Paulo","BR"],DYN:["Dinamo Moscú","RU"],SNF:["Sanfrecce","JP"],AME:["América","MX"]};
const CLDB=`Pelé|SAN
Diego Maradona|BOC,BAR,NAP
Lionel Messi|BAR,PSG
Ronaldo Nazário|BAR,INT,RMA,MIL
Zinedine Zidane|JUV,RMA
Cristiano Ronaldo|MUN,RMA,JUV
Johan Cruyff|AJA,BAR
Paolo Maldini|MIL
Ronaldinho|PSG,BAR,MIL
Kylian Mbappé|ASM,PSG,RMA
Neymar Jr.|SAN,BAR,PSG
Xavi Hernández|BAR
Andrés Iniesta|BAR
Thierry Henry|ASM,JUV,ARS,BAR
Alfredo Di Stéfano|RIV,RMA
Franz Beckenbauer|BAY
Lothar Matthäus|BAY,INT
Erling Haaland|BVB,MCI
Jude Bellingham|BVB,RMA
Manuel Neuer|BAY
Gianluigi Buffon|PAR,JUV
Andrea Pirlo|INT,MIL,JUV
Kaká|MIL,RMA
Zlatan Ibrahimović|AJA,INT,MIL,PSG
Wayne Rooney|EVE,MUN
Luka Modrić|TOT,RMA
Garrincha|BOT
Patrick Vieira|ARS,JUV,INT
Romário|PSV,BAR,FLA
Karl-Heinz Rummenigge|BAY,INT
Arjen Robben|CHE,RMA,BAY
Sergio Ramos|SEV,RMA,PSG
Francesco Totti|ROM
Sergio Agüero|ATM,MCI
Gareth Bale|TOT,RMA
Vinícius Jr.|FLA,RMA
Vinícius Júnior|FLA,RMA
Thibaut Courtois|CHE,ATM,RMA
Michel Platini|JUV
Gerd Müller|BAY
Alessandro Nesta|LAZ,MIL
Carles Puyol|BAR
Gabriel Batistuta|FIO,ROM,BOC
Samuel Eto'o|BAR,INT
Pavel Nedvěd|LAZ,JUV
David Beckham|MUN,RMA,MIL,PSG
Eusébio|BEN
Ferenc Puskás|RMA
Marco van Basten|AJA,MIL
Florian Wirtz|B04,LIV
Philipp Lahm|BAY
Sergio Busquets|BAR
Robin van Persie|ARS,MUN
Petr Čech|CHE,ARS
David Silva|VAL,MCI
Roy Keane|MUN
Lev Yashin|DYN
Bobby Charlton|MUN
Roberto Baggio|JUV,MIL,INT
Lamine Yamal|BAR
Khvicha Kvaratskhelia|NAP,PSG
Andriy Shevchenko|MIL,CHE
Giorgio Chiellini|JUV
Xabi Alonso|LIV,RMA,BAY
Didier Drogba|OM,CHE
Víctor Valdés|BAR
Robert Pirès|OM,ARS
Harry Kane|TOT,BAY
Paolo Rossi|JUV
Eric Cantona|OM,LEE,MUN
John Terry|CHE
Michael Ballack|B04,BAY,CHE
Jean-Pierre Papin|OM,MIL
Lúcio|B04,BAY,INT
Bebeto|FLA,DEP
Hajime Moriyasu|SNF
Deco|FCP,BAR,CHE
Toni Kroos|BAY,RMA
Thiago Silva|MIL,PSG,CHE
Mehmet Scholl|BAY
Edin Džeko|MCI,INT,ROM
Joe Hart|MCI
Federico Dimarco|INT
Franco Baresi|MIL
Steven Gerrard|LIV
Dennis Bergkamp|AJA,INT,ARS
Rivaldo|BAR,MIL
George Best|MUN
Iker Casillas|RMA,FCP
Oliver Kahn|BAY
Rodri|ATM,MCI
Dani Alves|SEV,BAR,JUV,PSG
Rio Ferdinand|LEE,MUN
Adriano|INT
Edinson Cavani|NAP,PSG,MUN
Ousmane Dembélé|BVB,BAR,PSG
Marco Verratti|PSG
Raí|SPA,PSG
Philippe Coutinho|LIV,BAR
Cafu|ROM,MIL
Roberto Carlos|RMA,INT
Gaetano Scirea|JUV
Frank Lampard|CHE
Raúl|RMA
Hristo Stoichkov|BAR
Michael Laudrup|JUV,BAR,RMA
Peter Schmeichel|MUN
Jamal Musiala|BAY
Rúben Dias|BEN,MCI
Federico Valverde|RMA
Clarence Seedorf|AJA,RMA,INT,MIL
Fernando Redondo|RMA,MIL
Marcelo|RMA
Juninho Pernambucano|OL
Mesut Özil|RMA,ARS
Gheorghe Hagi|RMA,BAR
Michael Owen|LIV,RMA
Fermín López|BAR
Anthony Gordon|NEW
Paulo Dybala|JUV,ROM
Gianluigi Donnarumma|MIL,PSG,MCI
Ángel Di María|BEN,RMA,PSG,JUV
Pauleta|PSG
Rui Costa|BEN,FIO,MIL
Gianfranco Zola|NAP,PAR,CHE
Kenny Dalglish|LIV
Matthias Sammer|BVB,INT
Pau Cubarsí|BAR
Bukayo Saka|ARS
Pedri|BAR
Phil Foden|MCI
Gerard Piqué|BAR,MUN
Bastian Schweinsteiger|BAY,MUN
Wesley Sneijder|AJA,RMA,INT
Nemanja Vidić|MUN,INT
Edwin van der Sar|AJA,JUV,MUN
Javier Zanetti|INT
Álvaro Recoba|INT
Ariel Ortega|RIV,PAR
Jay-Jay Okocha|PSG
Abedi Pelé|OM
Marquinhos|PSG
Achraf Hakimi|RMA,BVB,INT,PSG
Maghnes Akliouche|ASM
Patrick Kluivert|AJA,BAR
Edgar Davids|AJA,JUV,INT
Claude Makélélé|RMA,CHE,PSG
Lilian Thuram|PAR,JUV,BAR
Carlos Tevez|BOC,MUN,MCI,JUV
Thomas Müller|BAY
Marco Reus|BVB
Rafael Márquez|ASM,BAR
Claudio Taffarel|PAR
Dunga|STU,FIO
Cuauhtémoc Blanco|AME
Claudio Caniggia|BOC,ROM
Gabriel Heinze|MUN,RMA,PSG
Javier Saviola|BAR,RMA,RIV
Paolo Montero|JUV
Nwankwo Kanu|AJA,INT,ARS
Keylor Navas|RMA,PSG
Vitinha|PSG,FCP
João Neves|BEN,PSG
Thiago Motta|BAR,INT,PSG
George Weah|ASM,PSG,MIL
David Ginola|PSG,NEW,TOT`,PCL={},apk2=n=>nz(n).replace(/[^a-z0-9]/g,"");
/* Clubes que faltaban: sin ellos esas cartas nunca sumaban club ni liga. */
const CLDB2=`Ruud Gullit|PSV,MIL,CHE
Rudi Völler|ROM,OM,B04
Gary Lineker|EVE,BAR,TOT
Zico|FLA
Sócrates|BOT,FIO,FLA,SAN
Jairzinho|BOT,OM
Carlos Alberto Torres|SAN,BOT,FLA
Gianni Rivera|MIL
Dino Zoff|NAP,JUV
Jürgen Klinsmann|STU,INT,ASM,TOT,BAY
Andreas Brehme|BAY,INT
Paul Breitner|BAY,RMA
Sepp Maier|BAY
Hugo Sánchez|ATM,RMA,AME
Enzo Francescoli|RIV,OM
Mario Kempes|VAL,RIV
Daniel Passarella|RIV,FIO,INT
Osvaldo Ardiles|TOT,PSG
Ubaldo Fillol|RIV,FLA,ATM
Juan Román Riquelme|BOC,BAR
Hernán Crespo|RIV,PAR,LAZ,INT,CHE,MIL
Juan Sebastián Verón|BOC,PAR,LAZ,MUN,CHE,INT
Diego Simeone|SEV,ATM,INT,LAZ
Pablo Aimar|RIV,VAL,BEN
Roberto Ayala|RIV,NAP,MIL,VAL
Iván Zamorano|SEV,RMA,INT,AME
Fernando Hierro|RMA
Emilio Butragueño|RMA
Pep Guardiola|BAR,ROM
Luis Enrique|RMA,BAR
Gaizka Mendieta|VAL,LAZ,BAR
Fernando Morientes|RMA,ASM,LIV,VAL,OM
Peter Beardsley|NEW,LIV,EVE,MUN
Ian Rush|LIV,JUV,LEE,NEW
Alan Shearer|NEW
Ryan Giggs|MUN
Paul Scholes|MUN
Gianluca Zambrotta|JUV,BAR,MIL
Fabio Cannavaro|NAP,PAR,INT,JUV,RMA
Gennaro Gattuso|MIL
Alessandro Del Piero|JUV
Christian Vieri|JUV,ATM,LAZ,INT,MIL,FIO
Gianluca Vialli|JUV,CHE
Roberto Mancini|LAZ
Dejan Savićević|MIL
Predrag Mijatović|VAL,RMA,FIO
Davor Šuker|SEV,RMA,ARS
Zvonimir Boban|MIL
Robert Prosinečki|RMA,BAR,SEV
Jari Litmanen|AJA,BAR,LIV
Cole Palmer|MCI,CHE
Lautaro Martínez|INT
Julián Álvarez|RIV,MCI,ATM
Victor Osimhen|NAP
William Saliba|ARS,OM
Alphonso Davies|BAY
Mohamed Salah|CHE,FIO,ROM,LIV
Kevin De Bruyne|CHE,MCI,NAP
Virgil van Dijk|LIV
Alisson Becker|ROM,LIV
Raphinha|LEE,BAR
Rodrygo|SAN,RMA
Bernardo Silva|BEN,ASM,MCI
Bruno Fernandes|MUN
Rafael Leão|MIL
Martin Ødegaard|RMA,ARS
Declan Rice|ARS
Joshua Kimmich|STU,BAY
Antonio Rüdiger|STU,ROM,CHE,RMA
Marc-André ter Stegen|BAR
Alexis Mac Allister|BOC,LIV
Enzo Fernández|RIV,BEN,CHE
Emiliano Martínez|ARS
Cristian Romero|JUV,TOT
Dani Olmo|BAR
Gavi|BAR
Frenkie de Jong|AJA,BAR
Théo Hernández|ATM,RMA,MIL
Jules Koundé|SEV,BAR
Alexander Isak|BVB,NEW,LIV
Bryan Mbeumo|MUN
Rasmus Højlund|MUN,NAP
Gabriel Martinelli|ARS
Gabriel Jesus|MCI,ARS
Gabriel Magalhães|ARS
Bruno Guimarães|OL,NEW
Lucas Paquetá|FLA,MIL,OL
Éder Militão|SPA,FCP,RMA
Casemiro|SPA,RMA,FCP,MUN
Ederson|BEN,MCI
Richarlison|EVE,TOT
Federico Chiesa|FIO,JUV,LIV
Nicolò Barella|INT
Alessandro Bastoni|INT
Sandro Tonali|MIL,NEW
Mateo Retegui|BOC
Dušan Vlahović|FIO,JUV
Sergej Milinković-Savić|LAZ
Aleksandar Mitrović|NEW
Joško Gvardiol|MCI
Mateo Kovačić|INT,RMA,CHE,MCI
Robert Lewandowski|BVB,BAY,BAR
Wojciech Szczęsny|ARS,ROM,JUV,BAR
Piotr Zieliński|NAP,INT
Son Heung-min|B04,TOT
Kim Min-jae|NAP,BAY
Takehiro Tomiyasu|ARS
Christian Pulisic|BVB,CHE,MIL
Weston McKennie|JUV,LEE
Sadio Mané|LIV,BAY
Kalidou Koulibaly|NAP,CHE
Édouard Mendy|CHE
Riyad Mahrez|MCI
Luis Díaz|FCP,LIV,BAY
James Rodríguez|FCP,ASM,RMA,BAY,EVE,SPA
Darwin Núñez|BEN,LIV
Ronald Araújo|BAR
Rodrigo Bentancur|BOC,JUV,TOT
Álvaro Morata|RMA,JUV,CHE,ATM,MIL
Dani Carvajal|RMA,B04
Rodrigo De Paul|VAL,ATM
Javier Mascherano|RIV,LIV,BAR
Esteban Cambiasso|RMA,RIV,INT
Diego Milito|INT
Walter Samuel|BOC,ROM,RMA,INT
Gonzalo Higuaín|RIV,RMA,NAP,JUV,MIL,CHE
Luis Suárez|AJA,LIV,BAR,ATM
Diego Godín|ATM,INT
Diego Forlán|MUN,ATM,INT
Fernando Torres|ATM,LIV,CHE,MIL
David Villa|VAL,BAR,ATM
Cesc Fàbregas|ARS,BAR,CHE,ASM
Juan Mata|VAL,CHE,MUN
Yaya Touré|ASM,BAR,MCI
Vincent Kompany|MCI
Eden Hazard|CHE,RMA
Samir Nasri|OM,ARS,MCI,SEV
Franck Ribéry|OM,BAY,FIO
Karim Benzema|OL,RMA
Hugo Lloris|OL,TOT
Patrice Evra|ASM,MUN,JUV,OM
Dida|MIL
Antoine Griezmann|ATM,BAR
Olivier Giroud|ARS,CHE,MIL
N'Golo Kanté|CHE
Paul Pogba|MUN,JUV,ASM
Raphaël Varane|RMA,MUN
Aurélien Tchouaméni|ASM,RMA
Eduardo Camavinga|RMA
Mike Maignan|PSG,MIL
Ferland Mendy|OL,RMA
Marcus Rashford|MUN,BAR
Kyle Walker|TOT,MCI,MIL
Jordan Pickford|EVE
John Stones|EVE,MCI
Trent Alexander-Arnold|LIV,RMA
Jack Grealish|MCI,EVE
Mason Mount|CHE,MUN
Jordan Henderson|LIV,AJA
Raheem Sterling|LIV,MCI,CHE,ARS
Kieran Trippier|TOT,ATM,NEW
Luke Shaw|MUN
Martín Palermo|BOC
Pablo Zabaleta|MCI,ROM
Gabriel Milito|BAR
Fernando Gago|BOC,RMA,ROM,VAL
Éver Banega|BOC,VAL,ATM,SEV,INT
Lucho González|RIV,FCP,OM
Roque Santa Cruz|BAY,MCI
Javier Hernández|MUN,RMA,B04,SEV
Hirving Lozano|PSV,NAP
Giovani dos Santos|BAR,TOT,AME
Guillermo Ochoa|AME
Edson Álvarez|AME,AJA
Raúl Jiménez|AME,ATM,BEN
Santiago Giménez|MIL
Alexis Sánchez|RIV,BAR,ARS,MUN,INT,OM,SEV
Arturo Vidal|B04,JUV,BAY,BAR,INT,FLA
Claudio Bravo|BAR,MCI
Gary Medel|BOC,SEV,INT
Fabien Barthez|OM,ASM,MUN
Marcel Desailly|OM,MIL,CHE
Emmanuel Petit|ASM,ARS,BAR,CHE
David Seaman|ARS,MCI
Xavi|BAR
Luís Figo|BAR,RMA,INT
Hugo Ekitiké|PSG,LIV
Ashley Cole|ARS,CHE,ROM
Michael Olise|BAY
Massimo Ambrosini|MIL,FIO
Ricardo Carvalho|FCP,CHE,RMA,ASM
Phil Neal|LIV
Adel Taarabt|TOT,MIL,BEN
Alisson|ROM,LIV
Ray Clemence|LIV,TOT
César Azpilicueta|OM,CHE,ATM,SEV
Graeme Souness|TOT,LIV
Lucas Vázquez|RMA,B04
Isco|VAL,RMA,SEV
Mario Götze|BVB,BAY,PSV
David Alaba|BAY,RMA
Andy Robertson|LIV
Fabinho|ASM,LIV
Pierre-Emerick Aubameyang|MIL,ASM,BVB,ARS,BAR,CHE,OM
Romelu Lukaku|CHE,EVE,MUN,INT,ROM,NAP
Alexandre Lacazette|OL,ARS
Memphis Depay|PSV,MUN,OL,BAR,ATM
Wilfried Zaha|MUN
Roberto Firmino|LIV
Carlos Bacca|SEV,MIL
Frank Rijkaard|AJA,MIL
İlkay Gündoğan|BVB,MCI,BAR
Nemanja Matić|CHE,BEN,MUN,ROM,OL
Dele Alli|TOT,EVE
Jorginho|NAP,CHE,ARS,FLA
Bryan Robson|MUN
Naby Keïta|LIV
James Maddison|TOT
Kai Havertz|B04,CHE,ARS
Moisés Caicedo|CHE
Idrissa Gueye|EVE,PSG
Youri Tielemans|ASM
Willian|CHE,ARS
Juan Cuadrado|FIO,CHE,JUV,INT
Joe Cole|CHE,LIV
Hakim Ziyech|AJA,CHE
Noussair Mazraoui|AJA,BAY,MUN
Yassine Bounou|ATM,SEV
Sofyan Amrabat|FIO,MUN
Victor Moses|CHE,LIV,INT
Shinji Kagawa|BVB,MUN
Thiago Almada|BOT,OL,ATM
Stefano Eranio|MIL
Wataru Endo|STU,LIV
Mehdi Taremi|FCP,INT
Paolo Guerrero|BAY,FLA
Jonathan David|JUV
Jaap Stam|PSV,MUN,LAZ,MIL,AJA
Christian Panucci|MIL,RMA,INT,CHE,ASM,ROM,PAR
Massimo Oddo|LAZ,MIL,BAY
Axel Witsel|BEN,BVB,ATM
Paco Gento|RMA
Yannick Carrasco|ASM,ATM
Ivan Perišić|BVB,INT,BAY,TOT,PSV
Granit Xhaka|ARS,B04
Xherdan Shaqiri|BAY,INT,LIV,OL
Yann Sommer|BAY,INT
Manuel Akanji|BVB,MCI,INT
Pierre-Emile Højbjerg|BAY,TOT,OM
Marcel Sabitzer|BAY,MUN,BVB
Marko Arnautović|INT
Roberto Donadoni|MIL
Victor Lindelöf|BEN,MUN
Dejan Kulusevski|PAR,JUV,TOT
Patrik Schick|ROM,B04
Oleksandr Zinchenko|MCI,ARS
Hakan Çalhanoğlu|B04,MIL,INT
Arda Güler|RMA
Seamus Coleman|EVE
Filippo Galli|MIL
Filippo Inzaghi|PAR,JUV,MIL
Marek Jankulovski|NAP,MIL
Demetrio Albertini|MIL,ATM,LAZ,BAR
Alessandro Costacurta|MIL
Marco Simone|MIL,PSG,ASM
Daniele Massaro|FIO,MIL,ROM
Alberto Gilardino|PAR,MIL,FIO
Giuseppe Bergomi|INT
Riccardo Ferri|INT
Pepe|FCP,RMA
Guti|RMA
Ruud van Nistelrooy|PSV,MUN,RMA
Roberto Abbondanzieri|BOC
Leandro Paredes|BOC,ROM,PSG,JUV
Agustín Marchesín|AME,FCP,BOC
Esteban Andrada|BOC
Agustín Rossi|BOC,FLA
Luis Advíncula|BOC
Marcos Rojo|MUN,BOC
Ander Herrera|MUN,PSG,BOC
Nahitan Nández|BOC
Leonardo Balerdi|BOC,BVB,OM
Nahuel Molina|BOC,ATM
Valentín Barco|BOC
Darío Benedetto|BOC,AME,OM
Lisandro López|BOC,BEN,INT
Frank Fabra|BOC
Alan Varela|BOC,FCP
Juan Fernando Quintero|RIV,FCP
Lucas Pratto|RIV,BOC,SPA
Ángel Labruna|RIV
Franco Armani|RIV
Fernando Muslera|LAZ
Gonzalo Montiel|RIV,SEV
Nicolás Otamendi|FCP,VAL,MCI,BEN
Lucas Martínez Quarta|RIV,FIO
Germán Pezzella|RIV,FIO
Marcos Acuña|SEV,RIV
Enzo Pérez|BEN,VAL,RIV
Manuel Lanzini|RIV
Franco Mastantuono|RIV,RMA
Claudio Echeverri|RIV,MCI
Exequiel Palacios|RIV,B04
Nicolás De La Cruz|RIV,FLA
Lucas Beltrán|RIV,FIO
Miguel Borja|RIV
Matías Suárez|RIV
Rafael Santos Borré|RIV,ATM
Javier Pinola|RIV,ATM
Leonardo Ponzio|RIV
David Trezeguet|ASM,JUV,RIV
Tony Adams|ARS
Dimitar Berbatov|B04,TOT,MUN,ASM
Juninho Pernambucano|OL
Gheorghe Hagi|RMA,BAR
Nico Paz|RMA
Nuno Mendes|PSG
Mario Balotelli|INT,MCI,MIL,LIV,OM
Takefusa Kubo|RMA
John Barnes|LIV,NEW
Sol Campbell|TOT,ARS,NEW
Alan Hansen|LIV
David Luiz|BEN,CHE,PSG,ARS,FLA`;
(CLDB+"\n"+CLDB2).split("\n").filter(Boolean).forEach(l=>{const a=l.split("|"),k=apk2(a[0]);PCL[k]=[...new Set([...(PCL[k]||[]),...a[1].split(",")])]});
const CHEM_YELLOW=3; /* atributos compartidos (país, club, liga) para el eslabón amarillo */
const PRESETF=new Set(Object.keys(FM));
/* La caja PSG solo tiene jugadores del PSG: ese club vale para todas las cartas del mismo nombre. City y Arsenal traen relleno y no sirven para deducirlo. */
(BX.d_psg?BX.d_psg.list:[]).forEach(p=>{const k=apk2(p.name);if(p.real)PCL[k]=[...new Set([...(PCL[k]||[]),"PSG"])]});
function clubsOf(p){return p._cl||(p._cl=PCL[apk2(p.name)]||[])}
function linkOf(a,b){let n=0;if(a.nat&&a.nat===b.nat)n++;const ca=clubsOf(a),cb=clubsOf(b);if(ca.some(c=>cb.includes(c)))n++;const la=ca.map(c=>CLUBS[c]&&CLUBS[c][1]),lb=cb.map(c=>CLUBS[c]&&CLUBS[c][1]);if(la.some(l=>l&&lb.includes(l)))n++;return n}
function edgesOf(F){const E=new Set(),d=(i,j)=>Math.hypot(F[i][1]-F[j][1],(F[i][2]-F[j][2])*1.25);F.forEach((_,i)=>{F.map((_,j)=>j).filter(j=>j!==i).sort((a,b)=>d(i,a)-d(i,b)).slice(0,3).forEach(j=>E.add(i<j?i+"-"+j:j+"-"+i))});return[...E].map(s=>s.split("-").map(Number))}
function chemOf(t,F){t=t||team();F=F||FM[t.form];const pts=Array(11).fill(0),links=edgesOf(F).map(([i,j])=>{const a=t.slots[i]&&P[t.slots[i]],b=t.slots[j]&&P[t.slots[j]];let l=-1;if(a&&b){const n=linkOf(a,b);l=n>CHEM_YELLOW-1?2:n>=1?1:0;pts[i]+=Math.max(l,0);pts[j]+=Math.max(l,0)}return{i,j,l}});
 const b=pts.map(x=>Math.min(3,Math.floor(x/2)));return{links,pts,b,sum:b.reduce((a,x)=>a+x,0)}}
function bestTeam(mode){mode=mode||"eq";const W={eq:1,quim:25,grl:.01}[mode];const t=team(),F=FM[t.form],own=owned();if(own.length<11){toast("Necesitás al menos 11 jugadores");return}
 const cand=F.map(s=>own.filter(p=>can(p,s[0])).sort((a,b)=>grlAt(b,s[0])-grlAt(a,s[0])).slice(0,mode==="quim"?90:30)),pr=[];
 F.forEach((s,i)=>cand[i].forEach(p=>pr.push([grlAt(p,s[0]),p.id,i])));pr.sort((a,b)=>b[0]-a[0]);
 let sl=Array(11).fill(null);const used=new Set();pr.forEach(([g,id,i])=>{if(!sl[i]&&!used.has(id)){sl[i]=id;used.add(id)}});
 const sc=s=>s.reduce((a,id,i)=>a+(id?grlAt(P[id],F[i][0]):-50),0)+W*chemOf({form:t.form,slots:s}).sum;
 let cur=sc(sl),imp=true,it=0;
 while(imp&&it++<(mode==="quim"?10:6)){imp=false;for(let i=0;i<11;i++)for(const p of cand[i]){if(sl[i]===p.id)continue;const j=sl.indexOf(p.id),n=sl.slice();
  if(j>=0){if(sl[i]&&!can(P[sl[i]],F[j][0]))continue;n[j]=sl[i];n[i]=p.id}else n[i]=p.id;
  const v=sc(n);if(v>cur+.01){sl=n;cur=v;imp=true}}}
 if(mode==="quim"){const climb=s0=>{let s=s0,v=sc(s),m=true,n0=0;while(m&&n0++<8){m=false;for(let i=0;i<11;i++)for(const p of cand[i]){if(s[i]===p.id)continue;const j=s.indexOf(p.id),n=s.slice();if(j>=0){if(s[i]&&!can(P[s[i]],F[j][0]))continue;n[j]=s[i];n[i]=p.id}else n[i]=p.id;const x=sc(n);if(x>v+.01){s=n;v=x;m=true}}}return[s,v]};
  const freq={};own.forEach(p=>[p.nat&&"n:"+p.nat,...clubsOf(p).map(c=>"c:"+c)].filter(Boolean).forEach(k=>freq[k]=(freq[k]||0)+1));
  Object.keys(freq).sort((a,b)=>freq[b]-freq[a]).slice(0,6).forEach(k=>{const has=p=>k[0]==="n"?p.nat===k.slice(2):clubsOf(p).includes(k.slice(2)),s=Array(11).fill(null),u=new Set();
   pr.slice().sort((a,b)=>has(P[b[1]])-has(P[a[1]])||b[0]-a[0]).forEach(([g,id,i])=>{if(!s[i]&&!u.has(id)){s[i]=id;u.add(id)}});const[n,v]=climb(s);if(v>cur){sl=n;cur=v}})}
 t.slots=sl;const xi=new Set(sl.filter(Boolean)),rest=own.filter(p=>!xi.has(p.id)).sort((a,b)=>grlOf(b)-grlOf(a)),gk=rest.find(p=>p.pos==="POR");
 t.subs=[...(gk?[gk]:[]),...rest.filter(p=>p!==gk)].slice(0,NSUB).map(p=>p.id);save();team();const c=chemOf(t);
 toast({eq:"Equilibrado",quim:"Mayor química",grl:"Mayor GRL"}[mode]+" · química +"+c.sum);go("equipo")}
function FMINIT(){Object.entries(S.customForms||{}).forEach(([n,f])=>{if(Array.isArray(f)&&f.length===11&&!PRESETF.has(n))FM[n]=f})}
let FE=null,fd=null;
const POSL=POS.filter(x=>x!=="POR");
function feName(){const i=document.getElementById("fen");if(FE&&i)FE.name=i.value}
function feView(){const f=FE.f,s=FE.sel;return`<div class="bg"></div><div class="beams"></div><div class="eq"><div class="pitch" id="fep"><i class="pa"></i><i class="pa b"></i>${f.map(([pos,x,y],i)=>`<div class="sl" data-fe="${i}" style="left:${x}%;top:${y}%;touch-action:none;cursor:grab;z-index:3"><div class="em" style="${i===s?"border-color:#f5c542;box-shadow:0 0 0 3px #f5c54266":""}">${pos}</div></div>`).join("")}</div>
 <div class="panel"><b class="d" style="font-size:24px">CREAR FORMACIÓN</b><p style="color:var(--mut)">Arrastrá cada círculo para moverlo. Tocá uno para elegir su posición.</p>
 <div class="apl">Posición del puesto ${s+1}</div>${s===0?'<small style="color:var(--mut)">El arquero no se puede cambiar.</small>':`<div class="apch">${POSL.map(p=>`<button class="apb ${f[s][0]===p?"on":""}" data-fe-pos="${p}">${p}</button>`).join("")}</div>`}
 <div class="apl">Nombre</div><input id="fen" maxlength="14" placeholder="Mi 4-3-3" value="${FE.name}" style="padding:8px 10px;border-radius:8px;border:1px solid var(--line);background:#120f33;color:#fff;width:100%;box-sizing:border-box">
 <div class="apch" style="margin-top:10px"><button class="go d" data-fe-save="1">GUARDAR</button><button class="go alt d" data-fe-cancel="1">CANCELAR</button></div></div></div>`}
const _eqGO=GO.equipo;
GO.equipo=()=>{if(FE)return feView();const t=team(),c=chemOf(t),F=FM[t.form];let h=_eqGO();
 const svg=`<svg class="chem" viewBox="0 0 100 100" preserveAspectRatio="none">${c.links.map(({i,j,l})=>`<line x1="${F[i][1]}" y1="${F[i][2]}" x2="${F[j][1]}" y2="${F[j][2]}" stroke="${l===2?"#facc15":l===1?"#22c55e":"#ffffff44"}" stroke-width="${l>0?3.2:1.6}" ${l<=0?'stroke-dasharray="4 4"':""} vector-effect="non-scaling-stroke"/>`).join("")}</svg>`;
 h=h.replace('<i class="pa b"></i>','<i class="pa b"></i>'+svg);
 const cust=S.customForms&&S.customForms[t.form];
 const bar=`<div class="apch" style="margin:6px 0"><button class="go d" data-eq="best">⚡ MEJOR EQUIPO</button><button class="go alt d" data-eq="newform">✏️ CREAR FORMACIÓN</button>${cust?'<button class="go alt d" data-eq="delform">🗑 BORRAR '+t.form+'</button>':""}</div><div class="tg"><b class="d" style="color:#facc15">+${c.sum}</b><span>Química (sube el GRL en el partido)<br><small><i style="color:#facc15">━</i> comparten país, club y liga · <i style="color:#22c55e">━</i> comparten algo · <i style="color:#aaa">┄</i> nada</small></span></div>`;
 return h.replace('<div class="fm">',bar+'<div class="fm">')};
document.addEventListener("click",e=>{const b=e.target.closest("[data-eq],[data-fe-pos],[data-fe-save],[data-fe-cancel]");if(!b)return;
 if(b.dataset.eq==="best"){const o=document.createElement("div");o.id="eqsel";o.style.cssText="position:fixed;inset:0;z-index:997;display:grid;place-content:center;gap:10px;background:#07051ce6;padding:16px;text-align:center;color:#fff";
  o.innerHTML='<b class="d" style="font-size:28px">¿CÓMO ARMO TU EQUIPO?</b><button class="go d" data-m="eq">⚖️ EQUILIBRADO</button><button class="go d" data-m="quim">🔗 MAYOR QUÍMICA</button><button class="go d" data-m="grl">⭐ MAYOR GRL</button><button class="go alt d" data-m="">CANCELAR</button>';
  o.onclick=ev=>{const m=ev.target.closest("[data-m]");if(!m&&ev.target!==o)return;ev.stopPropagation();o.remove();if(m&&m.dataset.m)bestTeam(m.dataset.m)};document.body.appendChild(o);return}
 if(b.dataset.eq==="newform"){const t=team();FE={name:"",f:FM[t.form].map(x=>x.slice()),sel:1};go("equipo");return}
 if(b.dataset.eq==="delform"){const t=team(),n=t.form;if(S.customForms)delete S.customForms[n];delete FM[n];save();setForm("4-3-3");return}
 if(!FE)return;
 if(b.dataset.fePos){feName();FE.f[FE.sel][0]=b.dataset.fePos;go("equipo");return}
 if(b.dataset.feCancel){FE=null;go("equipo");return}
 if(b.dataset.feSave){feName();const n=(FE.name||"").replace(/[<>"'&]/g,"").trim().slice(0,14);
  if(!n){toast("Ponele un nombre a la formación");return}
  if(PRESETF.has(n)){toast("Ese nombre ya existe, elegí otro");return}
  S.customForms=S.customForms||{};if(!S.customForms[n]&&Object.keys(S.customForms).length>=6){toast("Máximo 6 formaciones propias: borrá alguna");return}
  const f=FE.f.map(x=>x.slice());S.customForms[n]=f;FM[n]=f;FE=null;save();setForm(n);toast("Formación “"+n+"” guardada")}});
document.addEventListener("pointerdown",e=>{const el=e.target.closest("[data-fe]"),p=document.getElementById("fep");if(!el||!FE||!p)return;e.preventDefault();feName();fd={i:+el.dataset.fe,el,r:p.getBoundingClientRect()};FE.sel=fd.i});
addEventListener("pointermove",e=>{if(!fd)return;const r=fd.r,i=fd.i;let x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
 x=i===0?Math.max(35,Math.min(65,x)):Math.max(6,Math.min(94,x));y=i===0?Math.max(86,Math.min(95,y)):Math.max(10,Math.min(84,y));
 FE.f[i][1]=Math.round(x);FE.f[i][2]=Math.round(y);fd.el.style.left=FE.f[i][1]+"%";fd.el.style.top=FE.f[i][2]+"%"});
addEventListener("pointerup",()=>{if(fd){fd=null;if(FE)go("equipo")}});
(function(){const s=document.createElement("style");s.textContent=".chem{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}.pitch .sl{z-index:2}";document.head.appendChild(s)})();

/* partidas anteriores: los destacados que ya estaban en el inventario de cada caja quedan como descubiertos */
function migrCajas(){if(S.cajas)return;S.cajas={};for(const id in ECO.CAJAS){const inv=new Set(S.inv[id]||[]);caja(id).got=destDe(id).filter(p=>inv.has(p.id)).map(p=>p.id);
 if(cajaCompleta(id))compensarTickets(id)}save()}
function migr(){migrCajas();
 {const c=caja("n_navidena");if(!c.nv){c.nv=1;const inv=new Set(S.inv.n_navidena||[]);c.got=destDe("n_navidena").filter(p=>inv.has(p.id)).map(p=>p.id);c.n=Math.min(39,S.navSin||0)}}
 for(const id in ECO.CAJAS)ticketSobrante(id);if(S.bd&&S.bd.moriyasu){const a=S.inv.bundle=S.inv.bundle||[];if(!a.includes("bundle:moriyasu0"))a.push("bundle:moriyasu0");save()}}
ARG.boca.concat(ARG.river).forEach(a=>{const k=ARG.boca.includes(a)?"n_boca":"n_river",p=BX[k].list.find(q=>q.name===a[1]);if(p)p.full=`img/arg/${a[0]}.jpg`});
/* Navideña: nuevos destacados (al final, para no mover ids guardados) y probabilidades por GRL */
(function(){const b=BX.n_navidena;[["Gerard Piqué","DFC",90,"ES","pique"],["Luís Figo","ED",89,"PT","figo"],["Luis Suárez","DC",90,"UY","suarez"]].forEach(([name,pos,grl,nat,f])=>{let p=b.list.find(q=>ck({name:q.name,grl:0})===ck({name,grl:0}));if(!p){const id=b.id+":"+b.list.length;p=P[id]={id,box:b.id,name,sn:name.split(" ").pop(),pos,sec:SEC[pos]||[],rar:"leyenda",nat,real:1,dw:1};b.list.push(p)}Object.assign(p,{grl,max:grl,full:"img/nav3/"+f+".png"})});b.tot=b.list.length;DEST.n_navidena=b.list.filter(p=>p.grl>=89).map(p=>p.name);
const SH={89:12,90:9,91:6.5,92:5,93:3},grp=g=>b.list.filter(p=>p.grl===g),rest=b.list.filter(p=>p.grl<89||p.grl>93);
b.list.forEach(p=>{p.dw=(SH[p.grl]?SH[p.grl]/grp(p.grl).length:64.5/rest.length)/W[p.rar]})})();
/* Leyendas: Ronaldo 96 sale 0,8% por giro */
(function(){const l=BX.n_leyendas.list,r=l.find(p=>/^Ronaldo Naz/.test(p.name)),t=l.filter(p=>p!==r).reduce((a,p)=>a+W[p.rar]*p.dw,0);r.dw=t*.008/.992/W[r.rar]})();
S=load();FMINIT();migr();save();daily();go("inicio");addEventListener("DOMContentLoaded",()=>team());

/* Aviso rojo: botón Giros y cajas en las que tenés un ticket */
(function(){
const css=document.createElement("style");
css.textContent=`[data-go="giros"].rj:not(.bk){position:relative;background:#dc2626!important;color:#fff!important;box-shadow:0 0 14px #ef4444}
.bx.rj{outline:3px solid #ef4444;box-shadow:0 0 22px #ef4444}
.bx.rj .go,.go[data-tk],.go[data-fspin]{background:#dc2626!important;color:#fff!important}
.rjt{background:#dc2626;color:#fff;border-radius:6px;padding:3px 8px;font-weight:800;text-align:center}`;
document.head.appendChild(css);
const cuantos=id=>BX[id]&&!cajaCompleta(id)?ticketsDe(id):0;
function avisar(){
 const libres=(S.inv.giros||[]).filter(x=>typeof x==="object");
 const hay=libres.length>0||BOXES.some(b=>!b.hid&&cuantos(b.id)>0);
 document.querySelectorAll('[data-go="giros"]').forEach(x=>x.classList.toggle("rj",hay));
 document.querySelectorAll(".bx[data-box]").forEach(x=>{const n=cuantos(x.dataset.box);x.classList.toggle("rj",n>0);
  let t=x.querySelector(".rjt");if(!n){if(t)t.remove();return}
  if(!t){t=document.createElement("div");t.className="rjt";x.querySelector(".go").before(t)}
  const v="🎟 TENÉS "+n;if(t.textContent!==v)t.textContent=v});
}
setInterval(avisar,500);avisar();
})();
