// 16/12/2026, pedido por Astor: portada con 2 muebles que pasan solos + 4 tarjetas grandes en lugar de los banners (los banners viejos quedan escondidos)
(function(){
if(!document.body.classList.contains("template-home"))return;
var sec=document.querySelector('[data-store="home-banner-promotional"]');if(!sec||document.querySelector(".hx"))return;
// ---- lo que se cambia por campaña ----
// Portada: 2 muebles que pasan solos cada 6 segundos (se frena si el cliente la toca).
var F="https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@c1b35a7/pt/";
var PORTADA=[
 // Muebles en stock: hoy no hay (30/12/2026). Cuando haya, sacar las barras del renglón de abajo y sumar el mueble en STOCK (mejoras-1712.js).
 // Sin stock tiene que quedar comentado: si no, la foto se ve un momento al entrar.
 // {stock:1,nombre:"Muebles en stock, a precio especial",etiqueta:"Stock · Oferta única",baja:1,cel:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@b464c6a11661/pt/stock-cel2.jpg",pc:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@20438e2c488b/pt/stock-pc2.jpg"},
 {slug:"modulo-moderno-2-40",nombre:"Módulo para TV Moderno 2.40m",etiqueta:"#1 más vendido",cel:F+"modulo-cel.jpg",pc:F+"modulo-pc.jpg"},
 {slug:"comoda-9-cajones-grande",nombre:"Cómoda 9 Cajones 1.80m",etiqueta:"#2 más vendido",cel:F+"comoda-cel.jpg",pc:F+"comoda-pc.jpg"},
];
// Banner del aumento (Astor, 31/12/2026): del 1 al 10/1/2027 va primero; se prende y se apaga solo. Va último en la lista para no correr el encuadre por foto de los otros (data-i).
var AH=Date.now(),LOC=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if(LOC||(AH>=Date.parse("2027-01-01T00:00:00-03:00")&&AH<Date.parse("2027-01-11T00:00:00-03:00")))
 PORTADA.push({aviso:1,link:"/linea-habitacion/",nombre:"Congelá el precio de tus muebles",etiqueta:"Hasta el 10 de enero",texto:"Señá hoy. El 11 de enero habrá aumentos.",cel:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@fddbf29/amb/habitacion.webp",pc:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@fddbf29/amb/habitacion.webp"});
var ORDEN=PORTADA.map(function(p,i){return i}).sort(function(a,b){return(PORTADA[b].aviso||0)-(PORTADA[a].aviso||0)||a-b});
var TARJ=[
 {t:"Combos de dormitorio",d:"Cómoda + mesas de luz · ahorrás $30.000",l:"/combos-ltm0n/",f:"https://acdn-us.mitiendanube.com/stores/005/222/383/products/combo-portada-384285679-2-0ab8087ff4b559380717959061793402-640-0.webp"},
 {t:"Así quedaron en casa",d:"Fotos reales de clientes",l:"#resenas",f:"https://acdn-us.mitiendanube.com/stores/005/222/383/products/comoda-9-cajones-grande-real-2-f8f5eb21892c19157e17960618470078-640-0.webp"},
 {t:"¿No sabés cuál elegir?",d:"Respondé 4 preguntas y te recomendamos",l:"/?abrir=test#test",abre:"test",f:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@fddbf29/amb/living.webp"},
 {t:"Diseñá tu ambiente en 3D",d:"Probá colores y medidas antes de pedir",l:"/?abrir=3d#ambiente-3d",abre:"3d",f:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@fddbf29/amb/estudio.webp"}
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
 '<section class="hx"><div class="hx-r">'+ORDEN.map(function(i,pos){var p=PORTADA[i],ir=p.link?p.link:p.stock?'#en-stock':'/productos/'+p.slug+'/';return '<div class="hx-s'+(p.baja?' hx-baja':'')+(p.stock?' hx-stk':'')+(p.aviso?' hx-av':'')+'" data-i="'+i+'"><a class="hx-f" href="'+ir+'" tabindex="-1"><picture><source media="(min-width:768px)" srcset="'+p.pc+'"><img src="'+p.cel+'" alt=""'+(pos?' loading="lazy"':' fetchpriority="high"')+'></picture></a>'+
 '<div class="hx-x"><span class="hx-k">'+p.etiqueta+'</span><h2 class="hx-n">'+(p.nombre||"&nbsp;")+'</h2>'+
 '<p class="hx-p">'+(p.aviso?'<span>'+p.texto+'</span>':(p.stock?'<span>Desde</span> ':'')+'<b class="hx-ef">&nbsp;</b> <span>en efectivo</span><span class="hx-a"></span>')+'</p>'+
 '<div class="hx-bs"><a class="b1" href="'+ir+'">'+(p.stock||p.link?'VER MUEBLES':'VER EL MUEBLE')+'</a><a class="b2" href="/productos/">VER TODOS</a></div></div></div>'}).join("")+
 '</div>'+(PORTADA.length>1?'<div class="hx-dots">'+PORTADA.map(function(p,i){return '<button type="button" aria-label="Mueble '+(i+1)+'"'+(i?"":' class="on"')+'></button>'}).join("")+'</div>':"")+'</section>'+
 '<section class="tjc"><div class="tjc-r">'+TARJ.map(function(c,i){return '<a data-i="'+i+'" href="'+c.l+'" style="background-image:url('+c.f+')"><div><b>'+c.t+'</b><span>'+c.d+'</span><i>Ver →</i></div></a>'}).join("")+'</div></section>');

// portada: nombre y precio desde la ficha de cada mueble
// 22/12/2026: si el mueble ya está en "Más vendidos" (en esta misma página) se lee de ahí y no se baja su ficha entera (~160 KB cada una).
function enInicio(slug){var a=$('.js-item-product a[href*="/productos/'+slug+'/"]'),c=a&&a.closest(".js-item-product");return c&&num(($(".js-payment-discount-price-product",c)||{}).textContent)&&$(".js-item-name",c)?Promise.resolve(c):pagina("/productos/"+slug+"/")}
PORTADA.forEach(function(p,i){if(p.stock||p.aviso)return;var sl=$('.hx-s[data-i="'+i+'"]');enInicio(p.slug).then(function(d){
  var n=($('[data-store^="product-name-"],.js-item-name',d)||{}).textContent,ef=num(($(".js-payment-discount-price-product",d)||{}).textContent),li=num(($(".js-price-display",d)||{}).textContent);
  if(n&&!p.antes)$(".hx-n",sl).textContent=n.trim();if(ef){$(".hx-ef",sl).textContent=pe(ef);if(p.antes)$(".hx-a",sl).innerHTML="Antes <s>"+pe(p.antes)+"</s>";else if(li>ef)$(".hx-a",sl).textContent="Ahorrás "+pe(li-ef)}}).catch(function(){})});
var rr=$(".hx-r"),dots=$(".hx-dots");
if(dots){rr.addEventListener("scroll",function(){var k=Math.round(rr.scrollLeft/rr.clientWidth);[].forEach.call(dots.children,function(b,j){b.classList.toggle("on",j===k)})},{passive:true});
  [].forEach.call(dots.children,function(b,j){b.onclick=function(){rr.scrollTo({left:j*rr.clientWidth,behavior:"smooth"})}})}
// pasan solos; se frenan si el cliente toca, si no se ve o si pidió menos movimiento
if(dots&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var parado=0,vis=1,k=0;
  rr.addEventListener("pointerdown",function(){parado=1});rr.addEventListener("touchstart",function(){parado=1},{passive:true});
  new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(rr);
  setInterval(function(){if(parado||!vis||document.hidden)return;k=(Math.round(rr.scrollLeft/rr.clientWidth)+1)%rr.children.length;rr.scrollTo({left:k*rr.clientWidth,behavior:"smooth"})},6000)}
// el zoom lento de las fotos se frena cuando la portada no está en pantalla (16/12/2026)
var hxr=document.querySelector(".hx");if(hxr&&"IntersectionObserver"in window)new IntersectionObserver(function(e){hxr.classList.toggle("hx-quieto",!e[0].isIntersecting)}).observe(hxr);
// tarjetas: el test y el 3D se abren en la misma página; "Así quedaron en casa" baja a las reseñas
[].forEach.call(document.querySelectorAll(".tjc-r a"),function(el){var c=TARJ[+el.getAttribute("data-i")];el.addEventListener("click",function(e){
  if(c.abre==="test"&&typeof window.ixQuiz==="function"){e.preventDefault();window.ixQuiz();return}
  if(c.abre==="3d"&&typeof window.ixAmb3d==="function"){e.preventDefault();window.ixAmb3d();return}
  if(c.l==="#resenas"){var s=$('[data-store="home-banner-news"]')||$(".ig2");e.preventDefault();if(s){var hh=($("header")||{}).offsetHeight||0;scrollTo({top:s.getBoundingClientRect().top+scrollY-hh-8,behavior:"smooth"})}}})});
// contadores (+5.000, 25% OFF…): el panel los anima al cargar, cuando todavía estaban arriba; se reinician para que se animen al llegar a la franja
(function(){var n=0,iv=setInterval(function(){var ts=[].slice.call(document.querySelectorAll("[data-cu]"));if(!ts.length&&++n<40)return;clearInterval(iv);if(!ts.length||!("IntersectionObserver"in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var fmt=function(v,d){return d?v.toLocaleString("es-AR",{minimumFractionDigits:d,maximumFractionDigits:d}):Math.round(v).toLocaleString("es-AR")};
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;io.unobserve(x.target);var t=x.target,v=parseFloat(t.getAttribute("data-cu")),d=+(t.getAttribute("data-d")||0),pre=t.getAttribute("data-pre")||"",suf=t.getAttribute("data-suf")||"",c0=0;
    t.setAttribute("data-cu-done","1");t.__ixs=Date.now()+1000;(function paso(m){c0||(c0=m);var o=Math.min(1,(m-c0)/1600),s=1-Math.pow(1-o,3);t.textContent=pre+fmt(v*s,d)+suf;if(o<1)requestAnimationFrame(paso)})(performance.now())})},{threshold:.4});
  ts.forEach(function(t){var r=t.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)return;t.removeAttribute("data-cu-done");t.__ixs=0;t.textContent=(t.getAttribute("data-pre")||"")+"0"+(t.getAttribute("data-suf")||"");io.observe(t)})},250)})();
// si cambia el tamaño de la ventana, la portada se acomoda en el mueble que estaba
addEventListener("resize",function(){var k=Math.round(rr.scrollLeft/rr.clientWidth);rr.scrollTo({left:k*rr.clientWidth})});
// menú transparente sobre la portada
var hd=$("header");function med(){if(scrollY<30&&hd.offsetHeight)de.style.setProperty("--hxh",hd.offsetHeight+"px")}med();
if("ResizeObserver"in window)new ResizeObserver(med).observe(hd);addEventListener("load",med);addEventListener("resize",med);setTimeout(med,1500);
var pend=0;function paso(){pend=0;de.classList.toggle("hx-top",scrollY<30)}
paso();addEventListener("scroll",function(){if(!pend){pend=1;requestAnimationFrame(paso)}},{passive:true});
})();
