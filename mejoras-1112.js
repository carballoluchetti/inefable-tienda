;(function(){
// Videos del 11/12/2026 (pedido de Astor). Los archivos están en la carpeta vd (comprimidos, con portada .jpg).
// 1) Inicio, "Mirá nuestros muebles": se suman videos a los 4 que ya había (esos 4 los pone el código del panel).
//    Orden pedido: 2º mesa ratona, 4º "empezar un proyecto juntos", último "mudanza capítulo 8". Debajo de cada video, etiqueta del producto (ETQ).
// 2) Páginas de producto: el video va segundo en la galería (con su miniatura en la compu y su puntito en el celular)
//    y también abajo, en la sección "Miralo en video" después de la descripción.
if(window.__ix1112)return;window.__ix1112=1;
var d=document,V="https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@12120d6/vd/";
function q(s,c){return(c||d).querySelector(s)}
function qa(s,c){return[].slice.call((c||d).querySelectorAll(s))}
function tk(n,p){try{window.ixTrack&&window.ixTrack(n,p||{})}catch(e){}}

// Inicio: posición final (empezando en 1) → video. Los lugares libres los ocupan los 4 que ya estaban, en su orden.
var INICIO=[[2,"mesa-ratona-elevable"],[4,"proyecto-juntos"],[7,"tres-funciones"],[8,"te-mudas"],
  [9,"expectativas"],[10,"es-funcional"],[11,"audios-clientes"],[12,"historias-comoda-6"],[13,"mudanza-8"]];

// Inicio: etiqueta debajo de cada video (video o código del video viejo → qué mostrar). Elegido por Astor el 11/12/2026.
// Un producto: nombre y precios se leen de su página, así siempre están al día.
// "@todos" = Ver productos, "@living" = Ver línea Living, "@funciones" = botones de las 3 funciones de la tienda.
var C34="combo-living-rack-34-mesa-ratona-elevable";
var ETQ={
  "7b2de4a0":"@todos","004acbd3":"@living","aabb0c15":"@todos","c70cc690":"@todos",
  "mesa-ratona-elevable":"mesa-ratona-elevable","proyecto-juntos":"rack-34","tres-funciones":"@funciones",
  "te-mudas":C34,"expectativas":"comoda-9-cajones-mediano","es-funcional":"@todos",
  "audios-clientes":"comoda-8-cajones-grande","historias-comoda-6":"comoda-6-cajones-grande","mudanza-8":C34
};
var LINK={"@todos":["Todos nuestros muebles","Ver productos","/productos/"],"@living":["Línea Living","Ver línea Living","/linea-living/"]};
var PRE={};try{PRE=JSON.parse(sessionStorage.getItem("ixpre2")||"{}")}catch(e){}
function datos(slug,cb){
  if(PRE[slug])return cb(PRE[slug]);
  fetch("/productos/"+slug+"/",{credentials:"same-origin"}).then(function(r){return r.text()}).then(function(h){
    var doc=new DOMParser().parseFromString(h,"text/html"),el=q("[data-variants]",doc),h1=q("h1",doc);if(!el||!h1)return;
    var vs=JSON.parse(el.getAttribute("data-variants")).filter(function(v){return v.price_number>0});if(!vs.length)return;
    var m=vs.reduce(function(a,b){return b.price_number<a.price_number?b:a});
    var lis="$"+Math.round(m.price_number).toLocaleString("es-AR");
    // Efectivo = el precio con descuento que da la tienda. En los combos se resta el ahorro por combo ($30.000),
    // igual que en la página del combo.
    var efn=Math.round(parseFloat(String(m.price_with_payment_discount_short||"").replace(/[^\d,]/g,"").replace(",","."))||m.price_number*.75);
    if(/^combo-/.test(slug))efn-=30000;
    var ef="$"+efn.toLocaleString("es-AR");
    var dist=vs.some(function(v){return v.price_number!==m.price_number});
    PRE[slug]={n:h1.textContent.trim(),ef:ef,li:lis,desde:dist};try{sessionStorage.setItem("ixpre2",JSON.stringify(PRE))}catch(e){}
    cb(PRE[slug]);
  }).catch(function(){});
}
function etiqueta(p,clave){
  var slug=ETQ[clave];if(!slug||q(".ixv-et",p))return;
  var e=d.createElement("div");e.className="ixv-et";
  var media=q("video,iframe",p);
  if(slug==="@funciones"){
    e.classList.add("ixv-fn");
    e.innerHTML='<b class="ixv-en">Nuestras funciones</b><span class="ixv-eb" data-f="amb">Armá tu ambiente</span><span class="ixv-eb" data-f="dis">Diseñá tu mueble</span><span class="ixv-eb" data-f="quiz">Ayudame a elegir</span>';
    qa(".ixv-eb",e).forEach(function(b){b.setAttribute("role","button");b.tabIndex=0;function go(){
      var f=b.getAttribute("data-f");tk("video_funcion",{funcion:f});
      var t=f!=="dis"&&q('.ixt-b[data-t="'+f+'"]');if(t)t.click();else location.href=f==="quiz"?"/productos/":"/disena-tu-mueble/";
    }b.addEventListener("click",go);b.addEventListener("keydown",function(k){if(k.key==="Enter")go()})});
  }else{
    var lk=LINK[slug],url=lk?lk[2]:"/productos/"+slug+"/";
    e.setAttribute("role","link");e.tabIndex=0;
    e.innerHTML=lk?'<b class="ixv-en">'+lk[0]+'</b><span class="ixv-eb">'+lk[1]+'</span>'
      :'<b class="ixv-en">&nbsp;</b><span class="ixv-ep">&nbsp;</span><s class="ixv-el">&nbsp;</s><span class="ixv-eb">Ver producto</span>';
    var ir=function(){tk("video_ver_producto",{producto:slug});location.href=url};
    e.addEventListener("click",ir);e.addEventListener("keydown",function(k){if(k.key==="Enter")ir()});
    if(!lk)datos(slug,function(x){
      q(".ixv-en",e).textContent=x.n;
      q(".ixv-ep",e).innerHTML=(x.desde?'<small>desde </small>':'')+x.ef+'<small class="ixv-ee"> en efectivo</small>';
      q(".ixv-el",e).textContent=x.li;
    });
  }
  media.parentNode.insertBefore(e,media.nextSibling);p.classList.add("ixv-con");
}

// Producto (lo que va después de /productos/) → videos
var VAJ="vajilleros",PROD={
  "comoda-4-cajones":["comoda-4-cajones"],"barra-mn":["barra-mn"],"rack-34":["rack-34"],"rack-34-1-60":["rack-34"],"rack-34-2-00":["rack-34"],"rack-34-2-20":["rack-34"],
  "mesa-ratona-elevable":["mesa-ratona-elevable"],"combo-living-rack-34-mesa-ratona-elevable":["rack-34","mesa-ratona-elevable"],
  "modulo-moderno-2-40":["modulo-moderno"],"modulo-moderno-2-00":["modulo-moderno"],"modulo-inferior-vigilante":["vigilante"],"biblioteca-venecia":["biblioteca-venecia"],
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
  // Etiquetas de producto: se cargan cuando la fila de videos está cerca de la pantalla
  function poner(){qa(":scope > p",r).forEach(function(p){
    var v=q("video",p),f=q("iframe",p),k=v?v.dataset.ixv:((f&&(f.getAttribute("data-src")||f.src)||"").split("/")[3]||"").slice(0,8);
    etiqueta(p,k);
  })}
  if("IntersectionObserver"in window){var o2=new IntersectionObserver(function(es){if(es[0].isIntersecting){o2.disconnect();poner()}},{rootMargin:"600px"});o2.observe(r)}else poner();
  // Botones de sonido y pantalla completa de nuestros videos (los de los 4 viejos los maneja el panel)
  r.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a"),p=a&&a.parentNode,v=p&&q("video",p);if(!v)return;
    e.preventDefault();e.stopPropagation();
    if(/sonido/i.test(a.getAttribute("aria-label")||"")){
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
