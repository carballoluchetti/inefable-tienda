// 17/12/2026, pedido por Astor: en el inicio el menú de arriba es transparente desde que abre la página.
// Se pinta solo cuando la persona baja (clase hx-sc en <html>).
(function(){
if(!document.body||!document.body.classList.contains("template-home"))return;
var de=document.documentElement,pend=0;
function paso(){pend=0;de.classList.toggle("hx-sc",scrollY>=30)}
paso();addEventListener("scroll",function(){if(!pend){pend=1;requestAnimationFrame(paso)}},{passive:true});
})();

// Muebles en stock (1 unidad de cada uno), pedido por Astor el 17/12 y el 21/12/2026:
//  - inicio: sección "En stock, a precio especial" debajo de la portada
//  - en su ficha: punto rojo "¡Último!" y botón de WhatsApp
//  - en las fichas de muebles parecidos ("en"): aviso con el precio
// El precio se lee de Tiendanube. Si un mueble queda sin stock o se oculta, se saca solo de la sección y de los avisos.
// Si se vende por WhatsApp: ponerle stock 0 en Tiendanube. Para sumar otro, agregar una línea.
// El banner "Muebles en stock" de la portada (mejoras-1612.js) usa el precio más bajo de esta lista.
(function(){
var FO="https://acdn-us.mitiendanube.com/stores/005/222/383/products/";
var STOCK=[
 {slug:"comoda-6-cajones-1-20m-en-stock-ledxx",n:"Cómoda 6 Cajones 1.20m",c:"Kendall con frente blanco",antes:311800,en:/c[oó]moda/i,f:FO+"comoda-6-cajones-kendall-frente-blanco-r2-e1d12dde0a6ade3b1117950120963904-640-0.webp"},
 {slug:"comoda-8-cajones-1-60m-en-stock-1oovj",n:"Cómoda 8 Cajones 1.60m",c:"Blanco",antes:417100,en:/c[oó]moda/i,f:FO+"comoda-8-cajones-blanca-r0-f741821389c36137b817950120775708-640-0.webp"},
 {slug:"placard-oxford-en-stock-pcqr8",n:"Placard Oxford",c:"Kendall con frente blanco",antes:384600,en:/placard/i,f:FO+"placard-oxford-kendall-frente-blanco-0bcd16f8167574e35e17960875328415-640-0.webp"}
];
var P=location.pathname,pe=function(n){return "$"+Math.round(n).toLocaleString("es-AR")};
// lee la ficha: devuelve el precio en efectivo, o 0 si ya no está a la venta
function mirar(x){return fetch("/productos/"+x.slug+"/").then(function(r){return r.ok?r.text():""}).then(function(t){
 var m=t.match(/data-variants="([^"]*)"/);if(!m)return 0;
 var v=JSON.parse(m[1].replace(/&quot;/g,'"').replace(/&amp;/g,"&"))[0];
 if(!v||!v.available||v.stock===0)return 0;
 return Math.round(+String(v.price_with_payment_discount_short||"").replace(/[^\d,]/g,"").replace(",","."))||0}).catch(function(){return 0})}
// 22/12/2026: los precios salen de una sola página (el buscador de la tienda con "en stock", ~77 KB) en vez de una ficha entera por mueble (~140 KB
// cada una), y se recuerdan 10 minutos. Por eso el nombre en Tiendanube tiene que decir "En stock". Si el buscador no trae ninguno, se miran las fichas.
var KS="ixstk1";
function buscar(){
 try{var g=JSON.parse(localStorage.getItem(KS)||"null");if(g&&Date.now()-g.t<6e5)return Promise.resolve(g.m)}catch(e){}
 return fetch("/search/?q=en+stock").then(function(r){return r.ok?r.text():""}).then(function(t){
  var doc=new DOMParser().parseFromString(t,"text/html"),m={},hubo=0;
  [].forEach.call(doc.querySelectorAll(".js-item-product"),function(c){
   var a=c.querySelector('a[href*="/productos/"]'),s=a&&(a.getAttribute("href").match(/\/productos\/([^\/?#]+)/)||[])[1],
       p=c.querySelector(".js-payment-discount-price-product"),n=p?Math.round(+p.textContent.replace(/[^\d,]/g,"").replace(",","."))||0:0;
   if(s&&n&&!/schema\.org\/OutOfStock/.test(c.innerHTML)&&STOCK.some(function(x){return x.slug===s})){m[s]=n;hubo=1}});
  if(!hubo)return null;
  try{localStorage.setItem(KS,JSON.stringify({t:Date.now(),m:m}))}catch(e){}
  return m}).catch(function(){return null})}
function hay(l){return buscar().then(function(m){return m?l.map(function(x){return m[x.slug]||0}):Promise.all(l.map(mirar))}).then(function(ps){return l.map(function(x,i){return {x:x,p:ps[i]}}).filter(function(o){return o.p>0})})}

// inicio
if(document.body&&document.body.classList.contains("template-home")){
 hay(STOCK).then(function(l){var hx=document.querySelector("section.hx"),b=document.querySelector(".hx-stk");
  if(b){if(l.length)b.querySelector(".hx-ef").textContent=pe(Math.min.apply(null,l.map(function(o){return o.p})));else{var d=document.querySelector(".hx-dots");if(d)d.lastChild.remove();b.remove()}}
  if(!hx||!l.length||document.querySelector(".stk"))return;
  var s=document.createElement("section");s.className="stk";s.id="en-stock";
  s.innerHTML="<h2>En stock, a precio especial</h2><p>"+(l.length>1?"Queda una sola unidad de cada uno, en este color y esta medida.":"Queda una sola unidad, en este color y esta medida.")+"</p><div class='stk-r'>"+l.map(function(o){return "<a class='stk-c' href='/productos/"+o.x.slug+"/'><span class='f'><img src='"+o.x.f+"' alt='"+o.x.n+" "+o.x.c+"' loading='lazy'></span><b>"+o.x.n+"</b><small>"+o.x.c+"</small><span class='p'>"+pe(o.p)+" <i>en efectivo</i></span>"+(o.x.antes>o.p?"<s>Antes "+pe(o.x.antes)+"</s>":"")+"<span class='u'>Queda 1 unidad</span></a>"}).join("")+"</div>";
  hx.after(s)});
 return}

if(P.indexOf("/productos/")!==0)return;
var yo=STOCK.filter(function(x){return P.indexOf("/productos/"+x.slug)===0})[0];
function ficha(){
 var h=document.querySelector("h1.js-product-name");if(!h)return;
 if(!document.querySelector(".ixof-ult")){var u=document.createElement("p");u.className="ixof-ult";u.innerHTML="<i></i>¡Último! Queda 1 sola unidad en stock";h.after(u)}
 if(!document.querySelector(".ixof-wa")){var ref=document.querySelector(".price-container .nf-a")||document.querySelector(".price-container");if(!ref)return;
  var a=document.createElement("a");a.className="ixof-wa";a.target="_blank";a.rel="noopener";
  a.href="https://wa.me/5491124684500?text="+encodeURIComponent("Hola! Me interesa "+(/^C/.test(yo.n)?"la ":"el ")+yo.n+" en stock ("+yo.c+"). ¿Sigue disponible?");
  a.innerHTML="<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.6 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.1.1-1.8-.1a16 16 0 0 1-1.6-.6 12.6 12.6 0 0 1-4.8-4.3c-.4-.5-1-1.5-1-2.8 0-1.3.7-2 1-2.3.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.2.5.1.6 0l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.3z\"/></svg>Consultá por WhatsApp";
  if(ref.classList.contains("nf-a"))ref.after(a);else ref.appendChild(a)}
}
// ya se vendió (stock 0 en Tiendanube): sin "¡Último!" ni botón de WhatsApp
function vendido(){var e=document.querySelector("[data-variants]");if(!e)return false;try{var v=JSON.parse(e.getAttribute("data-variants"))[0];return !!v&&(!v.available||v.stock===0)}catch(x){return false}}
// esta unidad ya está hecha: sin "pedilo a medida" (CSS) y el paso 3 no dice "en los colores que elegiste"
function pasos(){[].forEach.call(document.querySelectorAll(".ix-steps li span"),function(s){var b=s.querySelector("b");if(b&&b.textContent==="Lo fabricamos"){b.textContent="Lo preparamos";if(b.nextSibling)b.nextSibling.textContent="En 8 a 10 días hábiles"}})}
if(yo){document.documentElement.classList.add("ix-stock");var ficha0=ficha;ficha=function(){if(vendido()){[].forEach.call(document.querySelectorAll(".ixof-ult,.ixof-wa"),function(e){e.remove()});return}ficha0();pasos()};ficha();var n=0,iv=setInterval(function(){ficha();if(++n>30)clearInterval(iv)},500);return}
var t=(document.querySelector("h1")||{}).textContent||"";if(/combo/i.test(t))return;
var l0=STOCK.filter(function(x){return x.en.test(t)});if(!l0.length)return;
ixCerca(document.querySelector(".js-product-form"),function(){hay(l0).then(function(l){if(!l.length)return;var k=0;(function poner(){
 var ref=document.querySelector(".js-product-form");if(!ref){if(++k<30)setTimeout(poner,500);return}
 l.forEach(function(o){var a=document.createElement("a");a.className="ixofa";a.href="/productos/"+o.x.slug+"/";
 a.innerHTML="<i style=\"background-image:url("+o.x.f+")\"></i><div><b>"+o.x.n+" en stock · Oferta única</b><span class=\"pr\"><em></em>"+pe(o.p)+" <small>en efectivo</small></span>"+o.x.c+" · 1 sola unidad <u>Ver oferta →</u></div>";
 ref.parentNode.insertBefore(a,ref)})})()})},250);
})();

// 17/12/2026 Combos del inicio (.cbh, lo arma ix-base.js): filtros por tipo, precio "separados" tachado y flechas en compu.
(function(){
if(!document.body||!document.body.classList.contains("template-home"))return;
var pe=function(n){return "$"+Math.round(n).toLocaleString("es-AR")};
var num=function(t){return +String(t||"").replace(/[^\d]/g,"")||0};
function tipo(h){return /par-de-mesas/.test(h)?"m":/cama/.test(h)?"c":/living|rack/.test(h)?"l":"d"}
var PF=/\/productos\/(combo-living-panel-9090-para-tv-65-modulo-moderno-1-80m|combo-living-modulo-moderno-2-40-mesa-ratona-clasica)\//;
var FOTO={panel:"50% 12%"};function tipoFoto(h){return /combo-living-panel-9090/.test(h)?"panel":""}
var NOM={d:"Cómoda + mesas de luz",c:"Cama + mesas de luz",l:"Living",m:"Mesas de luz"};
function armar(){
 var s=document.querySelector("section.cbh");if(!s||s.getAttribute("data-ix"))return !!s;
 var row=s.querySelector(".cbh-row"),cs=[].slice.call(s.querySelectorAll(".cbh-c"));if(!row||!cs.length)return false;
 s.setAttribute("data-ix","1");
 var h2=s.querySelector("h2"),p=s.querySelector(".cbh-hd p:not(.cbh-eb)");
 if(h2)h2.innerHTML="Armá tu combo y <span>ahorrá hasta $30.000</span>";
 if(p)p.textContent="Mismos colores en todo el combo y elegís los modelos. El descuento es pagando en efectivo.";
 var cuenta={};
 cs.forEach(function(c){var t=tipo(c.getAttribute("href")||"");c.setAttribute("data-t",t);cuenta[t]=(cuenta[t]||0)+1;
  var ah=num((c.querySelector(".cbh-im em")||{}).textContent),pr=c.querySelector(".cbh-p"),ef=num(pr&&pr.firstChild&&pr.firstChild.textContent);
  // Combos cargados con el precio final (el ahorro ya está restado en Tiendanube): ix-base les resta el ahorro otra vez, se corrige acá.
  var hr=c.getAttribute("href")||"";if(ah&&ef&&pr&&PF.test(hr)&&!c.getAttribute("data-pf")){c.setAttribute("data-pf","1");ef+=ah;pr.firstChild.textContent=pr.firstChild.textContent.replace(/\$[\d.]+/,pe(ef))}
  var im=c.querySelector(".cbh-im img");if(im&&FOTO[tipoFoto(hr)])im.style.objectPosition=FOTO[tipoFoto(hr)];
  var tl=c.querySelector(".cbh-l"),li=num(tl&&tl.textContent);if(tl&&li&&!/cuotas/.test(tl.textContent))tl.textContent="o 3 cuotas de "+pe(li/3);
  if(ah&&ef&&pr&&!c.querySelector(".cbh-s")){var x=document.createElement("span");x.className="cbh-s";x.innerHTML="Separados <s>"+pe(ef+ah)+"</s>";pr.before(x)}});
 var ch=document.createElement("div");ch.className="cbh-ch";
 ch.innerHTML='<button type="button" class="on" data-t="">Todos <i>'+cs.length+'</i></button>'+["d","c","l","m"].filter(function(t){return cuenta[t]}).map(function(t){return '<button type="button" data-t="'+t+'">'+NOM[t]+' <i>'+cuenta[t]+'</i></button>'}).join("");
 row.before(ch);
 ch.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var t=b.getAttribute("data-t");
  [].forEach.call(ch.children,function(x){x.classList.toggle("on",x===b)});
  cs.forEach(function(c){c.style.display=!t||c.getAttribute("data-t")===t?"":"none"});row.scrollLeft=0;flechas()});
 var w=document.createElement("div");w.className="cbh-w";row.before(w);w.appendChild(row);
 w.insertAdjacentHTML("beforeend",'<button type="button" class="cbh-fl cbh-fl-i" aria-label="Anteriores">‹</button><button type="button" class="cbh-fl cbh-fl-d" aria-label="Siguientes">›</button>');
 var fi=w.querySelector(".cbh-fl-i"),fd=w.querySelector(".cbh-fl-d");
 function flechas(){fi.hidden=row.scrollLeft<8;fd.hidden=row.scrollLeft+row.clientWidth>=row.scrollWidth-8}
 fi.onclick=function(){row.scrollBy({left:-row.clientWidth*.9,behavior:"smooth"})};fd.onclick=function(){row.scrollBy({left:row.clientWidth*.9,behavior:"smooth"})};
 row.addEventListener("scroll",flechas,{passive:true});addEventListener("resize",flechas);flechas();
 return true}
ixVigilar(armar,{cada:500,seg:8});/* los combos ahora llegan cuando la persona baja: se espera a que aparezcan */
})();
