// 17/12/2026, pedido por Astor: en el inicio el menú de arriba es transparente desde que abre la página.
// Se pinta solo cuando la persona baja (clase hx-sc en <html>).
(function(){
if(!document.body||!document.body.classList.contains("template-home"))return;
var de=document.documentElement,pend=0;
function paso(){pend=0;de.classList.toggle("hx-sc",scrollY>=30)}
paso();addEventListener("scroll",function(){if(!pend){pend=1;requestAnimationFrame(paso)}},{passive:true});
})();

// 17/12/2026 Placard Oxford en stock (oferta única, 1 unidad), pedido por Astor:
// en su ficha: punto rojo que titila "¡Último!" y botón de WhatsApp; en las fichas de los otros placards: aviso con el precio.
// Cuando se venda: borrar este bloque, su CSS en mejoras-1712.css y la línea del placard en PORTADA (mejoras-1612.js).
(function(){
var URL_OF="/productos/placard-oxford-en-stock-pcqr8/",P=location.pathname;
if(P.indexOf("/productos/")!==0)return;
var IMG="https://acdn-us.mitiendanube.com/stores/005/222/383/products/placard-oxford-kendall-frente-blanco-0bcd16f8167574e35e17960875328415-640-0.webp";
var WA="https://wa.me/5491124684500?text="+encodeURIComponent("Hola! Me interesa el Placard Oxford en stock (Kendall con frente blanco) a $350.000. ¿Sigue disponible?");
function ficha(){
 var h=document.querySelector("h1.js-product-name");if(!h)return;
 if(!document.querySelector(".ixof-ult")){var u=document.createElement("p");u.className="ixof-ult";u.innerHTML="<i></i>¡Último! Queda 1 sola unidad en stock";h.after(u)}
 if(!document.querySelector(".ixof-wa")){var ref=document.querySelector(".price-container .nf-a")||document.querySelector(".price-container");if(!ref)return;
  var a=document.createElement("a");a.className="ixof-wa";a.href=WA;a.target="_blank";a.rel="noopener";
  a.innerHTML="<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.6 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.1.1-1.8-.1a16 16 0 0 1-1.6-.6 12.6 12.6 0 0 1-4.8-4.3c-.4-.5-1-1.5-1-2.8 0-1.3.7-2 1-2.3.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.2.5.1.6 0l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.3z\"/></svg>Consultá por WhatsApp";
  if(ref.classList.contains("nf-a"))ref.after(a);else ref.appendChild(a)}
}
function aviso(){
 if(document.querySelector(".ixofa"))return true;
 var t=(document.querySelector("h1")||{}).textContent||"";if(!/placard/i.test(t))return true;
 var ref=document.querySelector(".js-product-form");if(!ref)return false;
 var a=document.createElement("a");a.className="ixofa";a.href=URL_OF;
 a.innerHTML="<i style=\"background-image:url("+IMG+")\"></i><div><b>Placard Oxford en stock · Oferta única</b><span class=\"pr\"><em></em>$350.000 <small>en efectivo</small></span>Kendall con frente blanco · 1 sola unidad <u>Ver oferta →</u></div>";
 ref.parentNode.insertBefore(a,ref);return true}
var n=0,iv=setInterval(function(){if(P===URL_OF)ficha();else if(aviso())clearInterval(iv);if(++n>30)clearInterval(iv)},500);
if(P===URL_OF)ficha();else aviso();
})();
