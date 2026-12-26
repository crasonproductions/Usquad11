(function(){
"use strict";
const B={
 "Harry Kane":"assets/bundle-harry-kane.jpg",
 "Rivaldo":"assets/bundle-rivaldo.jpg",
 "Ronaldinho":"assets/bundle-ronaldinho.jpg",
 "Paulo Dybala":"assets/bundle-paulo-dybala.jpg",
 "Marquinhos":"assets/bundle-marquinhos.jpg",
 "Gabriel Jesus":"assets/bundle-gabriel-jesus.jpg",
 "Virgil van Dijk":"assets/bundle-virgil-van-dijk.jpg",
 "Julio Enciso":"assets/bundle-julio-enciso.jpg",
 "Robin van Persie":"assets/bundle-robin-van-persie.jpg",
 "Hajime Moriyasu":"assets/image-053.jpg"
};
Object.values(P).forEach(p=>{
 if(p.box!=="bundle")return;
 if(p.name==="Alisson"){
  ART.players[p.id]="assets/Alisson_Becker.png";
  ARTF.add(p.id);
 }else if(B[p.name]){
  ART.players[p.id]=B[p.name];
  ARTF.add(p.id);
 }
});
})();
