// 17/12/2026, pedido por Astor: en el inicio el menú de arriba es transparente desde que abre la página.
// Se pinta solo cuando la persona baja (clase hx-sc en <html>).
(function(){
if(!document.body||!document.body.classList.contains("template-home"))return;
var de=document.documentElement,pend=0;
function paso(){pend=0;de.classList.toggle("hx-sc",scrollY>=30)}
paso();addEventListener("scroll",function(){if(!pend){pend=1;requestAnimationFrame(paso)}},{passive:true});
})();

// 17/12/2026 remate Placard Oxford en stock (1 unidad), pedido por Astor: aviso en las fichas de los otros placards.
// Cuando se venda: borrar este bloque, su CSS en mejoras-1712.css y la línea del placard en PORTADA (mejoras-1612.js).
(function(){
var URL_OF="/productos/placard-oxford-en-stock-pcqr8/";
if(location.pathname.indexOf("/productos/")!==0||location.pathname===URL_OF)return;
var IMG="https://acdn-us.mitiendanube.com/stores/005/222/383/products/placard-oxford-kendall-frente-blanco-0bcd16f8167574e35e17960875328415-640-0.webp";
function poner(){
 if(document.querySelector(".ixofa"))return true;
 var t=(document.querySelector("h1")||{}).textContent||"";if(!/placard/i.test(t))return true;
 var ref=document.querySelector(".js-product-form");if(!ref)return false;
 var a=document.createElement("a");a.className="ixofa";a.href=URL_OF;
 a.innerHTML='<i style="background-image:url('+IMG+')"></i><div><b>Tenemos un Placard Oxford a precio de remate</b>Kendall con frente blanco, 1 sola unidad: $350.000 en efectivo (precio normal $384.600). <u>Ver oferta →</u></div>';
 ref.parentNode.insertBefore(a,ref);return true}
if(!poner()){var n=0,iv=setInterval(function(){if(poner()||++n>20)clearInterval(iv)},500)}
})();
