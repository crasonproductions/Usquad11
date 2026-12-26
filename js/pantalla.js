/* App Android: algunas apps ignoran <meta viewport> y el juego queda amontonado.
   Solo en ese caso se abre el juego dentro de un marco del tamaño correcto y se achica para que entre.
   En PC y en navegadores que respetan el viewport no hace nada. */
(function(){
"use strict";
if(window!==window.parent)return;
if(!matchMedia("(pointer:coarse)").matches||Math.min(screen.width,screen.height)>=600)return;
const root=document.documentElement,meta=document.querySelector("meta[name=viewport]");
/* mismo ancho que usa vistaPlat() en plataforma.js */
function ancho(vertical){
  const largo=Math.max(screen.width,screen.height),corto=Math.min(screen.width,screen.height);
  return vertical?520:Math.round(Math.max(1100,Math.min(1450,480*largo/Math.max(1,corto-80))));
}
const w=ancho(matchMedia("(orientation:portrait)").matches);
meta.content="width="+w+", viewport-fit=cover";
if(root.clientWidth>=w*.85)return; /* el viewport funciona */
const src=location.href;
window.stop();
root.innerHTML='<head><meta charset="utf-8"><title>uSquad11</title></head><body style="margin:0;overflow:hidden;background:#07051c"></body>';
const f=document.createElement("iframe");
f.allow="autoplay; fullscreen";
f.style.cssText="position:fixed;left:0;top:0;border:0;transform-origin:0 0";
function ajustar(){
  const W=innerWidth,H=innerHeight,an=ancho(H>W),k=Math.min(1,W/an);
  f.style.width=W/k+"px";f.style.height=H/k+"px";f.style.transform="scale("+k+")";
}
ajustar();
addEventListener("resize",ajustar);
f.src=src;
document.body.appendChild(f);
})();
