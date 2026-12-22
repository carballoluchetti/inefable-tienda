;(function(){
// 16/12/2026: ayuda para las tareas que antes se repetían para siempre (setInterval cada 400–1500 ms).
// ixVigilar(fn): corre fn al empezar y unos segundos seguidos (por si la página termina de cargar tarde);
// después solo cuando algo cambia en la página (MutationObserver) o el cliente toca algo.
// Tope: como mucho 20 corridas cada 10 segundos, y nada mientras la pestaña está escondida.
// 21/12/2026: lo que toca el cliente (elegir medida, color…) corre siempre, aunque se haya llegado al tope: antes ese cambio se perdía
// y quedaba a la vista el precio de la medida anterior. Si el tope frena un cambio de la página, se hace apenas se libera.
if(window.ixVigilar)return;
// 22/12/2026 (tienda más liviana): ixCerca(el, fn, px) corre fn una sola vez, cuando la persona está por llegar a ese lugar de la página
// (px antes de que se vea). Si el lugar no existe, está escondido o el navegador es viejo, corre enseguida.
window.ixCerca=function(el,fn,px){
 if(!el||!("IntersectionObserver"in window)||!el.getClientRects().length)return fn();
 var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();fn()}},{rootMargin:(px||800)+"px 0px"});io.observe(el)};
window.ixVigilar=function(fn,o){o=o||{};
 var cada=o.cada||500,seg=o.seg||8,t0=Date.now(),pend=0,luego=0,t1,t2,n=0,ven=Date.now();
 function correr(){pend=0;if(document.hidden)return;var a=Date.now();if(a-ven>10000){ven=a;n=0}
  if(++n>20){if(!luego){luego=1;setTimeout(function(){luego=0;correr()},Math.max(200,ven+10050-a))}return}
  try{fn()}catch(e){}}
 function toco(){if(!document.hidden)try{fn()}catch(e){}}
 function pronto(){if(!pend){pend=1;setTimeout(correr,150)}}
 correr();
 var iv=setInterval(function(){correr();if(Date.now()-t0>seg*1000)clearInterval(iv)},cada);
 function obs(){var r=(typeof o.raiz==="string"?document.querySelector(o.raiz):o.raiz)||document.body;if(r&&"MutationObserver"in window)new MutationObserver(pronto).observe(r,{childList:true,subtree:true,characterData:true})}
 if(document.body)obs();else document.addEventListener("DOMContentLoaded",obs);
 ["click","change","input"].forEach(function(ev){document.addEventListener(ev,function(){clearTimeout(t1);clearTimeout(t2);t1=setTimeout(toco,300);t2=setTimeout(toco,1200)},true)});
 document.addEventListener("visibilitychange",pronto);
};
})();
