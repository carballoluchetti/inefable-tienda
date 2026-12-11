;(function(){
// Mejoras del 10/12/2026 (pedido de Astor):
// 1) Inicio: bloque "inefable" estilo diccionario, abajo de todo (justo antes del pie de página). Desde el 11/12.
// 2) Buscador: escribe y borra ejemplos solo (Cómodas, Racks, Paneles TV…); se frena cuando el cliente toca para escribir.
// 3) Celular: el buscador deja de quedar fijo. Arriba de todo se ve; al bajar se esconde y queda una lupita al lado del carrito.
// 4) Banners principales del inicio: en bucle (después del último vuelve al primero sin saltos). Sin zoom desde el 11/12.
// 5) Lista de productos (categorías y búsqueda): las fotos se pasan con el dedo. Las demás fotos se cargan recién cuando
//    el cliente empieza a deslizar (o pasa el mouse), para que la página no se ponga lenta.
// La franja de arriba (arranca vacía y el texto entra desde la derecha) es solo CSS: ver "franja" en ix.css.
if(window.__ix1012)return;window.__ix1012=1;
var d=document,quieto=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function q(s,c){return(c||d).querySelector(s)}
function qa(s,c){return[].slice.call((c||d).querySelectorAll(s))}
function tk(n,p){try{window.ixTrack&&window.ixTrack(n,p||{})}catch(e){}}

/* 1) Diccionario */
function dicc(){
  var ks=q("section.ks"),pie=q("footer.js-footer")||q("body>footer");if(!ks||!pie)return;
  var s=q(".ixdic");
  if(!s){
    s=d.createElement("section");s.className="ixdic";
    s.innerHTML='<div class="ixdic-in"><div class="ixdic-w">inefable</div><div class="ixdic-t"><i>adjetivo</i></div>'+
      '<p class="ixdic-d"><b>1.</b> Que no se puede explicar con palabras.</p>'+
      '<p class="ixdic-n">Así queremos que se sienta tu casa.</p></div>';
  }
  // Siempre justo antes del pie (si otra sección se agrega al final después, se vuelve a acomodar)
  if(s.nextElementSibling!==pie)pie.parentNode.insertBefore(s,pie);
}

/* 2) Buscador que escribe solo */
var EJ=["Cómodas","Racks","Paneles TV","Mesas de luz","Placares","Vajilleros","Camas","Escritorios"];
function maquina(){
  var ins=qa("input.js-search-input");if(!ins.length)return;
  ins.forEach(function(i){if(!i.__ph0)i.__ph0=i.getAttribute("placeholder")||""});
  if(quieto){ins.forEach(function(i){i.setAttribute("placeholder","Buscá cómodas, racks, paneles…")});return}
  var w=0,n=0,borrando=0;
  function paso(){
    var activo=ins.some(function(i){return i===d.activeElement||i.value});
    if(d.hidden||activo){if(activo)ins.forEach(function(i){i.setAttribute("placeholder",i.__ph0)});n=0;borrando=0;return setTimeout(paso,600)}
    var p=EJ[w],t;
    if(!borrando){n++;t=n>=p.length?1400:85+Math.random()*50;if(n>=p.length)borrando=1}
    else{n--;t=n<=0?350:40;if(n<=0){borrando=0;w=(w+1)%EJ.length}}
    var txt="Buscá "+p.slice(0,n).toLowerCase()+"|";
    ins.forEach(function(i){i.setAttribute("placeholder",txt)});
    setTimeout(paso,t);
  }
  paso();
}

/* 3) Celular: buscador que se esconde al bajar + lupita */
function lupa(){
  var h=q(".js-head-main"),bar=h&&q(".js-big-search-mobile",h),cart=h&&q(".cart-summary",h);
  if(!h||!bar||!cart||q(".ixlu",h))return;
  var col=cart.closest(".col-auto");if(!col)return;
  var b=d.createElement("div");b.className="col-auto col-utility order-2 d-md-none ixlu";
  b.innerHTML='<a href="#" class="btn btn-utility" aria-label="Buscar"><svg class="icon-inline utilities-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M10.5 3.5a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM15.8 15.8 21 21"/></svg></a>';
  col.parentNode.insertBefore(b,col);
  var inp=q("input",bar),cerrado=0,ancla=0;
  function poner(c){if(c===cerrado)return;cerrado=c;h.classList.toggle("ixsq-c",!!c)}
  function mirar(){
    if(innerWidth>=768)return poner(0);
    var y=scrollY||d.documentElement.scrollTop||0;
    if(inp&&(inp===d.activeElement||inp.value))return;
    if(ancla){if(Math.abs(y-ancla)>120){ancla=0;poner(y>10?1:0)}return}
    if(y<10)poner(0);else if(y>120)poner(1);
  }
  b.querySelector("a").addEventListener("click",function(e){
    e.preventDefault();ancla=scrollY||1;poner(0);tk("buscador_lupa");
    setTimeout(function(){inp&&inp.focus()},60);
  });
  addEventListener("scroll",mirar,{passive:true});addEventListener("resize",mirar);mirar();
}

/* 4) Banners en bucle */
function bucle(){
  qa(".js-swiper-banners-promotional,.js-swiper-banners-promotional-mobile").forEach(function(c){
    var w=c.swiper;if(!w||w.__ixLoop||!w.loopCreate)return;
    if(w.slides.length<2)return;w.__ixLoop=1;
    try{
      var i=w.realIndex||0;
      w.params.loop=true;w.params.loopedSlides=w.slides.length;
      w.loopCreate();w.update();w.slideToLoop(i,0,false);
      if(w.autoplay&&w.params.autoplay&&w.params.autoplay.enabled){w.autoplay.stop();w.autoplay.start()}
    }catch(e){}
  });
}

/* 5) Fotos que se deslizan en la lista de productos */
var CACHE={};try{CACHE=JSON.parse(sessionStorage.getItem("ixgal")||"{}")}catch(e){}
function guardar(){try{sessionStorage.setItem("ixgal",JSON.stringify(CACHE))}catch(e){}}
function url640(img){
  var s=img.getAttribute("data-srcset")||img.getAttribute("srcset")||"";
  var l=s.split(",").map(function(x){return x.trim().split(" ")[0]}).filter(Boolean);
  return l.filter(function(u){return/-640-0\./.test(u)})[0]||l[l.length-1]||(/^data:/.test(img.src)?"":img.src);
}
function fotosDe(href,cb){
  var k=href.split("?")[0];if(CACHE[k])return cb(CACHE[k]);
  fetch(k,{credentials:"same-origin"}).then(function(r){return r.text()}).then(function(h){
    var doc=new DOMParser().parseFromString(h,"text/html"),vis={},out=[];
    qa(".js-product-slide img",doc).forEach(function(i){var u=url640(i);if(u&&!vis[u]){vis[u]=1;out.push(u)}});
    out=out.slice(0,8);CACHE[k]=out;guardar();cb(out);
  }).catch(function(){cb(null)});
}
function galeria(it){
  if(it.__ixg)return;it.__ixg=1;
  if(it.closest(".swiper-slide,.swiper-wrapper"))return;
  var box=q(".item-image",it),a=q("a[href*='/productos/']",it),f=box&&q("img.item-image-featured,img.product-item-image",box);
  if(!box||!a||!f)return;
  var sec=q("img.item-image-secondary",box),urls=[""];if(sec){var u2=url640(sec);if(u2)urls.push(u2)}
  var g=d.createElement("div");g.className="ixg";
  g.innerHTML='<div class="ixg-t"></div><div class="ixg-p"></div><button type="button" class="ixg-a ixg-l" aria-label="Foto anterior">‹</button><button type="button" class="ixg-a ixg-r" aria-label="Foto siguiente">›</button>';
  var t=q(".ixg-t",g),pts=q(".ixg-p",g),pedido=0;
  function slide(u){var s=d.createElement("a");s.className="ixg-s";s.href=a.href;s.setAttribute("tabindex","-1");if(u){var im=d.createElement("img");im.loading="lazy";im.alt="";im.src=u;s.appendChild(im);s.classList.add("ixg-f")}return s}
  function puntos(){var n=t.children.length;pts.innerHTML=n>1?new Array(n+1).join("<i></i>"):"";g.classList.toggle("ixg-1",n<2);marcar()}
  var pc=window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches,cur=0;if(pc)g.classList.add("ixg-pc");
  function idx(){return pc?cur:Math.round(t.scrollLeft/Math.max(1,t.clientWidth))}
  function marcar(){var i=idx();qa("i",pts).forEach(function(p,k){p.classList.toggle("on",k===i)})}
  urls.forEach(function(u){t.appendChild(slide(u))});puntos();
  // Compu: la 1ª foto también va dentro de la galería (tapa lo que haga la tienda abajo al pasar el mouse),
  // y el recuadro nunca se corre de lugar (antes el navegador lo desplazaba al hacer clic y quedaban dos fotos por la mitad).
  if(pc){
    g.addEventListener("scroll",function(){if(g.scrollLeft)g.scrollLeft=0});
    var lleno=0;g.addEventListener("mouseenter",function(){
      if(lleno)return;lleno=1;var u0=url640(f),s0=t.children[0];
      if(u0&&s0&&!s0.firstChild){var im=d.createElement("img");im.alt="";im.src=u0;s0.appendChild(im);s0.classList.add("ixg-f")}
    });
  }
  function mas(){
    if(pedido)return;pedido=1;
    fotosDe(a.href,function(l){
      if(!l)return;var ya={};urls.forEach(function(u){ya[u.replace(/-\d+-0\./,"-x-0.")]=1});
      var f0=url640(f);if(f0)ya[f0.replace(/-\d+-0\./,"-x-0.")]=1;
      l.forEach(function(u){var k=u.replace(/-\d+-0\./,"-x-0.");if(!ya[k]){ya[k]=1;t.appendChild(slide(u))}});puntos();
    });
  }
  var mov=0;
  t.addEventListener("scroll",function(){marcar();if(!mov){mov=1;tk("lista_fotos_deslizar")}mas()},{passive:true});
  g.addEventListener("touchstart",mas,{passive:true});g.addEventListener("mouseenter",mas);
  function ir(k){
    var n=t.children.length,i=Math.max(0,Math.min(n-1,idx()+k));
    if(!pc)return t.scrollTo({left:i*t.clientWidth,behavior:"smooth"});
    if(i===cur)return;cur=i;t.style.transform="translateX("+(-100*i)+"%)";marcar();if(!mov){mov=1;tk("lista_fotos_deslizar")}
  }
  if(pc){
    var ult=0;
    g.addEventListener("wheel",function(e){
      if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||Math.abs(e.deltaX)<6)return;
      e.preventDefault();var ah=Date.now();if(ah-ult<450)return;ult=ah;mas();ir(e.deltaX>0?1:-1);
    },{passive:false});
    var x0=null,arr=0;
    g.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse"&&e.button===0){x0=e.clientX;arr=0}});
    g.addEventListener("pointermove",function(e){if(x0!==null&&Math.abs(e.clientX-x0)>8)arr=1});
    g.addEventListener("pointerup",function(e){if(x0===null)return;var dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40){mas();ir(dx<0?1:-1)}});
    g.addEventListener("click",function(e){if(arr){e.preventDefault();e.stopPropagation();arr=0}},true);
    g.addEventListener("dragstart",function(e){e.preventDefault()});
  }
  q(".ixg-l",g).addEventListener("click",function(e){e.preventDefault();e.stopPropagation();ir(-1)});
  q(".ixg-r",g).addEventListener("click",function(e){e.preventDefault();e.stopPropagation();mas();ir(1)});
  box.appendChild(g);box.classList.add("ixg-on");
}
function lista(){
  // En todas las listas que no son carrusel (categorías, búsqueda, "Productos"). En la ficha, los "relacionados" son carrusel.
  qa(".js-item-product").forEach(galeria);
}

/* 6) Franja: más espacio entre los textos (11/12). El texto lo pone el panel; acá solo se agranda el espacio alrededor
   de cada separador (★ o •), así si cambia el texto en el panel la separación sigue igual. */
function franja(){
  if(q("#ixfr"))return;var sec=q('section.section-banners-home[data-store="home-banner-promotional"]');if(!sec)return;
  var c=getComputedStyle(sec,"::before").content;if(!c||c==="none"||c.length<3)return;
  var txt=c.slice(1,-1).replace(/\\"/g,'"');
  var sp=new Array(9).join(" "),nuevo=txt.replace(/\s*([★•])\s*/g,sp+"$1"+sp);
  if(nuevo===txt)return;
  var st=d.createElement("style");st.id="ixfr";
  st.textContent='html body section.section-banners-home[data-store="home-banner-promotional"]::before{content:"'+nuevo.replace(/"/g,'\\"')+'"!important}';
  d.head.appendChild(st);
}
/* 7) Inicio (11/12): después de "Más vendidos" va "Diseñá tu mueble", después los combos y después "¿Qué ambiente querés renovar?" */
function orden(){
  var prev=q("section.js-section-products-featured");if(!prev)return;
  ["section.dzh","section.cbh","section.ab"].forEach(function(s){
    var e=q(s);if(!e)return;if(prev.nextElementSibling!==e)prev.insertAdjacentElement("afterend",e);prev=e;
  });
}
function todo(){try{orden()}catch(e){}try{franja()}catch(e){}try{dicc()}catch(e){}try{lupa()}catch(e){}try{bucle()}catch(e){}try{lista()}catch(e){}}
var arr=0;function arranque(){if(arr)return;arr=1;try{maquina()}catch(e){}}
var k=0,iv=setInterval(function(){todo();if(q("input.js-search-input"))arranque();if(++k>30)clearInterval(iv)},500);
if("MutationObserver"in window){var mo=0;new MutationObserver(function(){clearTimeout(mo);mo=setTimeout(function(){try{lista()}catch(e){}},300)}).observe(d.documentElement,{childList:true,subtree:true})}
})();
