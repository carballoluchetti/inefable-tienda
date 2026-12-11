;(function(){
// Videos del 11/12/2026 (pedido de Astor). Los archivos están en la carpeta vd (comprimidos, con portada .jpg).
// 1) Inicio, "Mirá nuestros muebles": se suman videos a los 4 que ya había (esos 4 los pone el código del panel).
//    Orden pedido: 2º mesa ratona, 4º "empezar un proyecto juntos", 7º "mudanza capítulo 8".
// 2) Páginas de producto: el video va segundo en la galería (con su miniatura en la compu y su puntito en el celular)
//    y también abajo, en la sección "Miralo en video" después de la descripción.
if(window.__ix1112)return;window.__ix1112=1;
var d=document,V="https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@12120d6/vd/";
function q(s,c){return(c||d).querySelector(s)}
function qa(s,c){return[].slice.call((c||d).querySelectorAll(s))}
function tk(n,p){try{window.ixTrack&&window.ixTrack(n,p||{})}catch(e){}}

// Inicio: posición final (empezando en 1) → video. Los lugares libres los ocupan los 4 que ya estaban, en su orden.
var INICIO=[[2,"mesa-ratona-elevable"],[4,"proyecto-juntos"],[7,"mudanza-8"],[8,"tres-funciones"],[9,"te-mudas"],
  [10,"expectativas"],[11,"es-funcional"],[12,"audios-clientes"],[13,"historias-comoda-6"]];

// Producto (lo que va después de /productos/) → videos
var VAJ="vajilleros",PROD={
  "comoda-4-cajones":["comoda-4-cajones"],"barra-mn":["barra-mn"],"rack-34":["rack-34"],
  "mesa-ratona-elevable":["mesa-ratona-elevable"],"combo-living-rack-34-mesa-ratona-elevable":["rack-34","mesa-ratona-elevable"],
  "modulo-moderno-2-40":["modulo-moderno"],"modulo-inferior-vigilante":["vigilante"],"biblioteca-venecia":["biblioteca-venecia"],
  "comoda-6-cajones-chico":["historias-comoda-6"],"comoda-6-cajones-mediano":["historias-comoda-6"],"comoda-6-cajones-grande":["historias-comoda-6"],
  "vajillero-noa-mediano":[VAJ],"vajillero-noa-grande":[VAJ],"vajillero-hades":[VAJ],"vajillero-frank":[VAJ],"vajillero-frank-xl":[VAJ],
  "vajillero-ares":[VAJ],"vajillero-ares-xl":[VAJ],"vajillero-astuk":[VAJ],"vajillero-madrid-mediano":[VAJ],"vajillero-biblioteca":[VAJ]
};

function video(n,extra){
  return '<video class="ixv-v'+(extra||"")+'" muted loop playsinline webkit-playsinline preload="none" poster="'+V+n+'.jpg" src="'+V+n+'.mp4" data-ixv="'+n+'"></video>';
}
function pantalla(v){
  try{if(v.requestFullscreen)v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else if(v.webkitRequestFullscreen)v.webkitRequestFullscreen()}catch(e){}
}
// Reproduce solo los videos que se ven (sin sonido); los demás quedan en pausa
var io="IntersectionObserver"in window?new IntersectionObserver(function(es){es.forEach(function(x){
  var v=x.target;if(x.isIntersecting&&x.intersectionRatio>.5){var p=v.play();p&&p.catch&&p.catch(function(){})}else if(!v.paused)v.pause();
})},{threshold:[0,.5,.6]}):null;
function mirar(v){if(io)io.observe(v);else v.preload="metadata"}

/* 1) Inicio */
function inicio(){
  var r=q(".ivr");if(!r||r.__ixv)return;
  var ps=qa(":scope > p",r);if(ps.length<4)return;r.__ixv=1;
  INICIO.forEach(function(x){
    var p=d.createElement("p");p.className="ixv-p";
    p.innerHTML=video(x[1])+'<a role="button" aria-label="Activar sonido"></a><a role="button" aria-label="Pantalla completa"></a>';
    var ref=r.children[x[0]-1];ref?r.insertBefore(p,ref):r.appendChild(p);
    mirar(q("video",p));
  });
  r.classList.add("ixv-ok");
  // Botones de sonido y pantalla completa de nuestros videos (los de los 4 viejos los maneja el panel)
  r.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a"),p=a&&a.parentNode,v=p&&q("video",p);if(!v)return;
    e.preventDefault();e.stopPropagation();
    if(a.nextElementSibling){
      var on=v.muted;qa("video.ixv-v",r).forEach(function(o){if(o!==v){o.muted=true}});
      qa("a.on",r).forEach(function(o){if(o!==a&&q("video",o.parentNode))o.classList.remove("on")});
      v.muted=!on;a.classList.toggle("on",on);if(on){var pl=v.play();pl&&pl.catch&&pl.catch(function(){})}
      tk("video_sonido",{video:v.dataset.ixv});
    }else{pantalla(v);tk("video_pantalla",{video:v.dataset.ixv})}
  },true);
  // Flechas en la compu (con 13 videos la fila no entra en la pantalla)
  if(!q(".ixv-fl")&&r.parentNode){
    var w=d.createElement("div");w.className="ixv-w";r.parentNode.insertBefore(w,r);w.appendChild(r);
    w.insertAdjacentHTML("beforeend",'<button type="button" class="ixv-fl ixv-l" aria-label="Videos anteriores">‹</button><button type="button" class="ixv-fl ixv-r" aria-label="Más videos">›</button>');
    function paso(k){r.scrollBy({left:k*Math.max(200,r.clientWidth*.8),behavior:"smooth"})}
    q(".ixv-l",w).addEventListener("click",function(){paso(-1)});q(".ixv-r",w).addEventListener("click",function(){paso(1)});
  }
}

/* 2) Página de producto */
// a) En la galería: segundo lugar (después de la primera foto). Se renumeran fotos y miniaturas para que
//    la tienda siga mostrando la foto correcta al elegir un color (la busca por su número de posición).
// b) Debajo de la descripción: sección "Miralo en video".
function botones(s,v,n){
  q(".ixv-son",s).addEventListener("click",function(e){e.preventDefault();e.stopPropagation();v.muted=!v.muted;this.classList.toggle("on",!v.muted);if(!v.muted){var p=v.play();p&&p.catch&&p.catch(function(){})}tk("video_sonido",{video:n})});
  q(".ixv-pan",s).addEventListener("click",function(e){e.preventDefault();e.stopPropagation();pantalla(v);tk("video_pantalla",{video:n})});
}
var BOT='<button type="button" class="ixv-b ixv-son" aria-label="Activar sonido"></button><button type="button" class="ixv-b ixv-pan" aria-label="Pantalla completa"></button>';
function numerar(w,tw){
  var J=window.jQueryNuvem||window.jQuery;
  [].slice.call(w.children).forEach(function(s,i){s.setAttribute("data-image-position",i);try{J&&J(s).data("imagePosition",i)}catch(e){}});
  if(tw)qa(".js-product-thumb",tw).forEach(function(a,i){a.setAttribute("data-thumb-loop",i);try{J&&J(a).data("thumbLoop",i)}catch(e){}});
}
function producto(){
  var m=location.pathname.match(/\/productos\/([^\/?#]+)/);if(!m)return;
  var lista=PROD[m[1]];if(!lista)return;
  var sw=q(".js-swiper-product");if(!sw||!sw.swiper||sw.__ixv)return;sw.__ixv=1;
  var w=q(".swiper-wrapper",sw),ts=q(".js-swiper-product-thumbs"),tw=ts&&q(".swiper-wrapper",ts);
  lista.forEach(function(n,k){
    var s=d.createElement("div");s.className="swiper-slide slider-slide product-slide ixv-s";
    s.innerHTML='<div class="ixv-in">'+video(n)+BOT+'</div>';
    var ref=w.children[1+k];ref?w.insertBefore(s,ref):w.appendChild(s);
    var v=q("video",s);botones(s,v,n);
    if(tw){
      var t=d.createElement("div");t.className="swiper-slide h-auto w-auto";
      t.innerHTML='<a href="#" class="js-product-thumb product-thumb d-block position-relative mr-3 mr-md-0 mb-md-3 ixv-t" style="padding-bottom:100%" aria-label="Ver video"><img class="img-absolute img-absolute-centered" src="'+V+n+'.jpg" alt="Video"></a>';
      var tref=tw.children[1+k];tref?tw.insertBefore(t,tref):tw.appendChild(t);
      q("a",t).addEventListener("click",function(e){e.preventDefault();e.stopPropagation();sw.swiper.slideTo([].indexOf.call(w.children,s));qa(".js-product-thumb.selected").forEach(function(o){o.classList.remove("selected")});this.classList.add("selected");tk("video_producto",{video:n})});
    }
  });
  numerar(w,tw);
  try{sw.swiper.update();ts&&ts.swiper&&ts.swiper.update();sw.swiper.slideTo(0,0)}catch(e){}
  // El recuadro de la galería tiene un alto propio (según la pantalla): el video se acomoda a ese alto para verse entero.
  function ajustar(){
    var h=sw.clientHeight,wd=sw.clientWidth;
    qa(".ixv-in",sw).forEach(function(x){x.style.paddingBottom="0";x.style.height=(h>80?Math.min(h,wd):wd)+"px"});
  }
  // Arranca solo el video de la foto que se está mirando, y solo si la galería está a la vista
  var visible=true;
  function activo(){
    var s=sw.swiper.slides[sw.swiper.activeIndex];
    qa(".ixv-s video",sw).forEach(function(v){
      if(visible&&s&&s.contains(v)){var p=v.play();p&&p.catch&&p.catch(function(){})}else if(!v.paused)v.pause();
    });
  }
  if("IntersectionObserver"in window)new IntersectionObserver(function(es){visible=es[0].isIntersecting;activo()},{threshold:.3}).observe(sw);
  ajustar();sw.swiper.on("slideChange",function(){ajustar();activo()});sw.swiper.on("slideChangeTransitionEnd",ajustar);
  addEventListener("resize",ajustar);[600,1500,3500].forEach(function(t){setTimeout(ajustar,t)});
  abajo(lista);
}
function abajo(lista){
  if(q(".ixv-ab"))return;
  var h=qa("h5,h4,h3,h2").filter(function(x){return /^\s*Descripci[oó]n\s*$/.test(x.textContent)})[0];
  var caja=h&&h.parentNode;if(!caja||!caja.parentNode)return;
  var sec=d.createElement("div");sec.className="ixv-ab px-md-3 pb-4";
  sec.innerHTML='<h5 class="font-big mb-3">Miralo en video</h5><div class="ixv-fila">'+lista.map(function(n){return '<div class="ixv-it">'+video(n)+BOT+'</div>'}).join("")+'</div>';
  caja.parentNode.insertBefore(sec,caja.nextSibling);
  qa(".ixv-it",sec).forEach(function(it,k){var v=q("video",it);botones(it,v,lista[k]);mirar(v)});
}

function todo(){try{inicio()}catch(e){}try{producto()}catch(e){}}
var k=0,iv=setInterval(function(){todo();if(++k>40)clearInterval(iv)},500);todo();
})();
