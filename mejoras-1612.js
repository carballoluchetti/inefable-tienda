// 16/12/2026, pedido por Astor: portada con 2 muebles que pasan solos + 4 tarjetas grandes en lugar de los banners (los banners viejos quedan escondidos)
(function(){
if(!document.body.classList.contains("template-home"))return;
var sec=document.querySelector('[data-store="home-banner-promotional"]');if(!sec||document.querySelector(".hx"))return;
// ---- lo que se cambia por campaña ----
// Portada: 2 muebles que pasan solos cada 6 segundos (se frena si el cliente la toca).
var F="https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@c1b35a7/pt/";
var PORTADA=[
 {slug:"modulo-moderno-2-40",etiqueta:"#1 más vendido",cel:F+"modulo-cel.jpg",pc:F+"modulo-pc.jpg"},
 {slug:"comoda-9-cajones-grande",etiqueta:"#2 más vendido",cel:F+"comoda-cel.jpg",pc:F+"comoda-pc.jpg"},
];
var TARJ=[
 {t:"Combos de dormitorio",d:"Cómoda + mesas de luz · ahorrás $30.000",l:"/combos-ltm0n/",f:"https://acdn-us.mitiendanube.com/stores/005/222/383/products/combo-portada-384285679-2-0ab8087ff4b559380717959061793402-640-0.webp"},
 {t:"Así quedaron en casa",d:"Fotos reales de clientes",l:"#en-casa",f:"https://acdn-us.mitiendanube.com/stores/005/222/383/products/comoda-9-cajones-grande-real-2-f8f5eb21892c19157e17960618470078-640-0.webp"},
 {t:"¿No sabés cuál elegir?",d:"Respondé 4 preguntas y te recomendamos",l:"/?abrir=test#test",f:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@fddbf29/amb/living.webp"},
 {t:"Diseñá tu ambiente en 3D",d:"Probá colores y medidas antes de pedir",l:"/?abrir=3d#ambiente-3d",f:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@fddbf29/amb/estudio.webp"}
];
// --------------------------------------
var de=document.documentElement;de.classList.add("hx-on");
var $=function(s,r){return(r||document).querySelector(s)};
var num=function(t){return +String(t||"").replace(/[^\d,]/g,"").replace(",",".")||0};
var pe=function(n){return "$"+Math.round(n).toLocaleString("es-AR")};
var big=function(img){var s=img&&(img.getAttribute("data-srcset")||img.getAttribute("srcset"))||"";var m=s.match(/\/\/[^\s,]+-640-0\.\w+/)||s.match(/\/\/[^\s,]+/);return m?"https:"+m[0]:""};
var pagina=function(u){return fetch(u).then(function(r){return r.text()}).then(function(t){return new DOMParser().parseFromString(t,"text/html")})};
// los banners viejos se esconden (CSS)

sec.insertAdjacentHTML("beforebegin",
 '<section class="hx"><div class="hx-r">'+PORTADA.map(function(p,i){return '<div class="hx-s" data-i="'+i+'"><a class="hx-f" href="/productos/'+p.slug+'/" tabindex="-1"><picture><source media="(min-width:768px)" srcset="'+p.pc+'"><img src="'+p.cel+'" alt=""'+(i?' loading="lazy"':' fetchpriority="high"')+'></picture></a>'+
 '<div class="hx-x"><span class="hx-k">'+p.etiqueta+'</span><h2 class="hx-n">&nbsp;</h2>'+
 '<p class="hx-p"><b class="hx-ef">&nbsp;</b> <span>en efectivo</span><span class="hx-a"></span></p>'+
 '<div class="hx-bs"><a class="b1" href="/productos/'+p.slug+'/">VER EL MUEBLE</a><a class="b2" href="/productos/">VER TODOS</a></div></div></div>'}).join("")+
 '</div>'+(PORTADA.length>1?'<div class="hx-dots">'+PORTADA.map(function(p,i){return '<button type="button" aria-label="Mueble '+(i+1)+'"'+(i?"":' class="on"')+'></button>'}).join("")+'</div>':"")+'</section>'+
 '<section class="tjc"><div class="tjc-r">'+TARJ.map(function(c){return '<a href="'+c.l+'" style="background-image:url('+c.f+')"><div><b>'+c.t+'</b><span>'+c.d+'</span><i>Ver →</i></div></a>'}).join("")+'</div></section>');

// portada: nombre y precio desde la ficha de cada mueble
PORTADA.forEach(function(p,i){var sl=$('.hx-s[data-i="'+i+'"]');pagina("/productos/"+p.slug+"/").then(function(d){
  var n=($('[data-store^="product-name-"]',d)||{}).textContent,ef=num(($(".js-payment-discount-price-product",d)||{}).textContent),li=num(($(".js-price-display",d)||{}).textContent);
  if(n)$(".hx-n",sl).textContent=n.trim();if(ef){$(".hx-ef",sl).textContent=pe(ef);if(li>ef)$(".hx-a",sl).textContent="Ahorrás "+pe(li-ef)}}).catch(function(){})});
var rr=$(".hx-r"),dots=$(".hx-dots");
if(dots){rr.addEventListener("scroll",function(){var k=Math.round(rr.scrollLeft/rr.clientWidth);[].forEach.call(dots.children,function(b,j){b.classList.toggle("on",j===k)})},{passive:true});
  [].forEach.call(dots.children,function(b,j){b.onclick=function(){rr.scrollTo({left:j*rr.clientWidth,behavior:"smooth"})}})}
// pasan solos; se frenan si el cliente toca, si no se ve o si pidió menos movimiento
if(dots&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var parado=0,vis=1,k=0;
  rr.addEventListener("pointerdown",function(){parado=1});rr.addEventListener("touchstart",function(){parado=1},{passive:true});
  new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(rr);
  setInterval(function(){if(parado||!vis||document.hidden)return;k=(Math.round(rr.scrollLeft/rr.clientWidth)+1)%PORTADA.length;rr.scrollTo({left:k*rr.clientWidth,behavior:"smooth"})},6000)}
// "Así quedaron en casa": baja a la sección de Instagram con fotos reales
var ec=$('.tjc-r a[href="#en-casa"]');if(ec)ec.addEventListener("click",function(e){var s=$(".ig2");if(s){e.preventDefault();s.scrollIntoView({behavior:"smooth"})}else{ec.href="https://www.instagram.com/inefable.muebles/"}});
// menú transparente sobre la portada
var hd=$("header");de.style.setProperty("--hxh",hd.offsetHeight+"px");
var pend=0;function paso(){pend=0;de.classList.toggle("hx-top",scrollY<30)}
paso();addEventListener("scroll",function(){if(!pend){pend=1;requestAnimationFrame(paso)}},{passive:true});
})();
