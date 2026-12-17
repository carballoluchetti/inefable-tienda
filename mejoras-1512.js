;(function(){
// 14/12/2026, pedido por Astor:
// 1) Menú: en el desplegable de Categorías no dice "Línea" (los tres links de arriba se cambiaron en Tiendanube → Menús).
// 2) Inicio: reseñas más rápidas y cuatro a la vez en computadora.
// 3) Celular: el círculo de WhatsApp se esconde mientras taparía el botón de comprar, el nombre, el precio o el envío.
// 4) Ficha: "¿Necesitás otra medida?" al lado de las opciones; abre el cálculo que ya existe más abajo.
if(window.__ixm15)return;window.__ixm15=1;
var d=document;
function q(s,r){return(r||d).querySelector(s)}
function qa(s,r){return[].slice.call((r||d).querySelectorAll(s))}
function menu(){
  qa(".js-head-main a,#nav-hamburger a,#nav-hamburger .js-toggle-menu-back,.footer-menu-link").forEach(function(a){
    if(a.__l||!/^\s*Línea /.test(a.textContent))return;a.__l=1;
    var w=d.createTreeWalker(a,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode())if(/^\s*Línea /.test(n.nodeValue)){n.nodeValue=n.nodeValue.replace("Línea ","");break}
  });
}
var LISTO=false;
function resenas(){
  if(LISTO)return;var c=q(".js-swiper-banners-news"),s=c&&c.swiper;
  if(!s)return; // espera a que la tienda arme el carrusel
  LISTO=true;c.dataset.ap=1;
  [].forEach.call(c.querySelectorAll("[data-srcset]"),function(n){n.srcset=n.dataset.srcset});
  var C=s.constructor;s.destroy(true,true);
  var ns=new C(c,{loop:true,slidesPerView:1.15,spaceBetween:15,breakpoints:{768:{slidesPerView:3},1200:{slidesPerView:4}},speed:innerWidth<768?4800:3800,autoplay:{delay:0,disableOnInteraction:false}});
  // se frena cuando no está en pantalla (16/12/2026)
  // 17/12/2026: a veces quedaba trabado a mitad de un movimiento (no terminaba nunca). Si está en pantalla y no se movió en 2 s, se reinicia.
  if(!ns.autoplay)return;
  var tocando=false,ult=null,vig=null,ver=false;
  c.addEventListener("pointerdown",function(){tocando=true},{passive:true});
  addEventListener("pointerup",function(){tocando=false},{passive:true});addEventListener("pointercancel",function(){tocando=false},{passive:true});
  function revivir(){try{ns.autoplay.stop();ns.animating=false;ns.autoplay.paused=false;ns.setTransition(0);ns.slideTo(ns.activeIndex,0,false);ns.autoplay.start()}catch(x){}}
  function mirar(){if(!ver||tocando||document.hidden){ult=null;return}var t=Math.round(ns.getTranslate());if(ult!==null&&t===ult)revivir();ult=t}
  if("IntersectionObserver"in window)new IntersectionObserver(function(e){ver=e[0].isIntersecting;ult=null;
    if(ver){revivir();if(!vig)vig=setInterval(mirar,2000)}else{try{ns.autoplay.stop()}catch(x){}clearInterval(vig);vig=null}}).observe(c);
  else setInterval(function(){ver=true;mirar()},2000);
}
function tapa(){
  var w=q(".wa-fl");if(!w)return;var si=false;
  if(innerWidth<768&&(/^\/productos\/[^\/]+/.test(location.pathname)||/^\/comprar/.test(location.pathname))){
    var W=58,right=innerWidth-18,left=right-W,b=innerHeight-(parseFloat(getComputedStyle(w).bottom)||18),t=b-W;
    si=qa('#product_form .js-addtocart,.js-product-detail h1,h1.js-product-name,.nf-p,.nf-o>strong,.ad-o,.om,[name="go_to_checkout"],form:not(.js-ajax-cart-panel) .js-shipping-method + *,form:not(.js-ajax-cart-panel) .nc-en,.nc .nc-r,.nc .nc-h').some(function(e){
      var r=e.getBoundingClientRect();return r.height&&r.width&&r.bottom>t-6&&r.top<b+6&&r.right>left-4&&r.left<right});
  }
  w.classList.toggle("wa-tapa",si);
}
function medida(){
  if(q(".om"))return;var f=q("#product_form"),v=f&&q(".js-product-variants",f),m=q(".md");if(!v||!m)return;
  var p=d.createElement("button");p.type="button";p.className="om";p.innerHTML="<span><b>¿Necesitás otra medida?</b> Calculá el precio</span><i>›</i>";
  v.insertAdjacentElement("afterend",p);
  p.addEventListener("click",function(){
    var bt=q(".md-tg"),pn=q(".md-pm");if(m.tagName==="DETAILS")m.open=true;else if(bt&&pn&&pn.hidden)bt.click();
    try{window.ixTrack&&ixTrack("ficha_otra_medida",{})}catch(e){}
    setTimeout(function(){var y=(q(".pm")||m).getBoundingClientRect().top+scrollY-90;scrollTo({top:m.tagName==="DETAILS"?m.getBoundingClientRect().top+scrollY-90:y,behavior:"smooth"})},60);
  });
}
function todo(){[menu,resenas,medida,tapa].forEach(function(g){try{g()}catch(e){}})}
todo();var k=0,iv=setInterval(function(){todo();if(++k>60)clearInterval(iv)},400);
var pend=0;function sc(){if(pend)return;pend=1;requestAnimationFrame(function(){pend=0;try{tapa()}catch(e){}})}
addEventListener("scroll",sc,{passive:true});addEventListener("resize",sc);
})();

// 15/12/2026, pedido por Astor: en las tarjetas de producto, "o 3 cuotas de $X" sin centavos
(function(){
function pasar(){
  document.querySelectorAll(".item-description .js-max-installments").forEach(function(c){
    if(c.getAttribute("data-tj"))return;
    var v=c.querySelector(".js-installment-price"),n=c.querySelector(".js-installment-amount");if(!v||!n)return;
    var x=+v.textContent.replace(/[^\d,]/g,"").replace(",",".");if(!x)return;
    c.setAttribute("data-tj","1");
    c.textContent="o "+n.textContent.trim()+" cuotas de $"+Math.round(x).toLocaleString("es-AR");
  });
}
ixVigilar(pasar,{cada:1000});
})();
