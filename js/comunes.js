/* Carpeta Comunes: fotos de los jugadores de 70-85 que salen en los giros.
   Se busca en Comunes/, comunes/ y assets/comunes/. El archivo se llama como el jugador
   ("Bruno Fernandes.png", "bruno-fernandes.png", "brunofernandes.png" o el apellido si no se repite).
   Los jugadores creados no llevan imagen. */
(function(){
"use strict";
/* Si una pantalla falla al abrir, muestra el motivo en vez de quedar trabada en silencio. */
const irA=go;go=function(s,a){try{irA(s,a)}catch(e){console.error(e);toast("Error al abrir "+s+": "+e.message)}};
const plano=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
/* Fotos que ya están en Comunes/: cargan al instante. Las nuevas se buscan solas por nombre. */
const FOTOS=["Alessandro Bastoni.png", "Alexandre Lacazette.png", "Alexis Mac Allister.png", "Alexis Sánchez.png", "Alisson Becker.png", "Alisson.png", "Alphonse Areola.png", "Antoine Griezmann.png", "Arda Güler.png", "Axel Witsel.png", "Bradley Barcola.png", "Bruno Fernandes.png", "Bruno Guimarães.png", "Bryan Mbeumo.png", "Casemiro.png", "Cole Palmer.png", "Cristian romero.png", "Dani Olmo.png", "Danilo Pereira.png", "Darwin Núñez.png", "David Alaba.png", "Declan Rice.png", "Dejan Kulusevski.png", "Dominik Szoboszlai.png", "Désiré Doué.png", "Edson Álvarez.png", "Emil Forsberg.png", "Emiliano Martínez.png", "Enzo Fernández.png", "Fabián Ruiz.png", "Federico Chiesa.png", "Gabriel Jesus.png", "Gabriel Martinelli.png", "Gavi.png", "Georginio Wijnaldum.png", "Gianluigi Donnarumma.png", "Gonçalo Ramos.png", "Granit Xhaka.png", "Hakan Çalhanoğlu.png", "Hakim Ziyech.png", "Hirving Lozano.png", "Hugo Lloris.png", "Iago Aspas.png", "Idrissa Gueye.png", "Jack Grealish.png", "James Maddison.png", "Jarrod Bowen.png", "John Stones.png", "Jordan Henderson.png", "Jordan Pickford.png", "Jorginho.png", "João Neves.png", "Joško Gvardiol.png", "Julio Enciso.png", "Julián Álvarez.png", "Kai Havertz.png", "Kalidou Koulibaly.png", "Kaoru Mitoma.png", "Kevin De Bruyne.png", "Kieran Trippier.png", "Kyle Walker.png", "Lautaro Martínez.png", "Leandro Paredes.png", "Lucas Chevalier.png", "Lucas Hernández.png", "Lucas Moura.png", "Lucas Paquetá.png", "Luis Suárez.png", "Luka Modrić.png", "Luke Shaw.png", "Manuel Akanji.png", "Manuel Ugarte.png", "Marcus Rashford.png", "Marquinhos.png", "Martin Ødegaard.png", "Mason Mount.png", "Mateo Kovačić.png", "Memphis Depay.png", "Mike Maignan.png", "Moisés Caicedo.png", "Nemanja Matić.png", "Nicolò Barella.png", "Noussair Mazraoui.png", "Nuno Mendes.png", "Ollie Watkins.png", "Ousmane Dembélé.png", "Piotr Zieliński.png", "Randal Kolo Muani.png", "Rasmus Højlund.png", "Raúl Jiménez.png", "Richarlison.png", "Robert Lewandowski.png", "Rodrigo Bentancur.png", "Rodrigo De Paul.png", "Sadio Mané.png", "Sandro Tonali.png", "Santiago Giménez.png", "Sergej Milinković-Savić.png", "Thibaut Courtois.png", "Thomas Meunier.png", "Théo Hernández.png", "Trent Alexander-Arnold.png", "Virgil van Dijk.png", "Warren Zaïre-Emery.png", "Wataru Endo.png", "William Saliba.png", "Willian Pacho.png", "Xavi Simons.png", "Yannick Carrasco.png", "Yassine Bounou.png", "Youri Tielemans.png", "isco.png", "rodrygo.png", "Ángel Di María.png", "Édouard Mendy.png"];
const clave=s=>plano(s).toLowerCase().replace(/[^a-z0-9]/g,""),lista={};
FOTOS.forEach(f=>lista[clave(f.replace(/\.[^.]+$/,""))]="Comunes/"+encodeURIComponent(f));
const porNombre={};
Object.values(BX).forEach(b=>{if(b.hid||["n_regalo","potw","bundle","tienda"].includes(b.id))return;(b.list||[]).forEach(p=>{if(p.name!=="Luis Díaz"&&p.real!==0&&p.grl>=70&&p.grl<=85)(porNombre[p.name]=porNombre[p.name]||[]).push(p)})});
const apellido=n=>slug(n.split(" ").slice(1).join(" ")),veces={};
Object.keys(porNombre).forEach(n=>{const a=apellido(n);veces[a]=(veces[a]||0)+1});
const DIRS=["Comunes/","assets/comunes/"],EXT=["png","jpg","jpeg","webp","jfif","avif","gif","png.png","jpg.jpg","PNG","JPG"];
const halladas=[];
/* Las imágenes que el juego ya tenía mandan: Comunes solo completa las cartas sin foto. */
const carga=src=>new Promise(r=>{if(!src)return r(false);const i=new Image();i.onload=()=>r(true);i.onerror=()=>r(false);i.src=src});
const buscar=()=>Object.entries(porNombre).map(async([nombre,todas])=>{
  const tiene=await Promise.all(todas.map(p=>carga(imgOf(p)))),cartas=todas.filter((p,i)=>!tiene[i]);
  if(!cartas.length)return;
  await new Promise(fin=>{
  const s=slug(nombre),a=apellido(nombre);
  const nombres=[...new Set([nombre,plano(nombre),s,s.replace(/-/g,""),a&&veces[a]===1?a:s])];
  const rutas=(lista[clave(nombre)]?[lista[clave(nombre)]]:[]).concat(DIRS.flatMap(d=>nombres.flatMap(n=>EXT.map(e=>d+encodeURIComponent(n)+"."+e))));
  const probar=i=>{if(i>=rutas.length)return fin();const img=new Image();
    img.onload=()=>{cartas.forEach(p=>{ART.players[p.id]=rutas[i];ARTF.add(p.id)});halladas.push(nombre);fin()};
    img.onerror=()=>probar(i+1);img.src=rutas[i]};
  probar(0);
  });
});
const arrancar=()=>Promise.all(buscar()).then(()=>{window.U11FOTOS=halladas});
window.U11COMUNES=Object.keys(porNombre);
if(document.readyState==="complete")arrancar();else addEventListener("load",()=>setTimeout(arrancar,0));
})();
