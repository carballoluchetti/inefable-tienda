// 22/12/2026, pedido por Astor: Módulo Moderno.
// 1) Botones de medida arriba de los colores: cada medida es un producto propio y al cambiar se conservan los colores y la forma de colocarlo.
//    (No puede ser una variante: Tiendanube deja 3 opciones por producto y ya están las 3 usadas.)
// 2) "Así quedan en casas reales" y "Opiniones de clientes" más arriba: en celular antes de las preguntas, en compu antes de "Productos similares".
(function(){
var d=document,h=(location.pathname.match(/\/productos\/([^\/]+)/)||[])[1];
// Para sumar una medida: crear el producto en Tiendanube y agregarlo acá.
var MED=[["1,60 m","modulo-moderno-1-60"],["1,80 m","modulo-moderno-chico"],["2 m","modulo-moderno-2-00"],["2,40 m","modulo-moderno-2-40"]],K="ixmoderno";
if(!MED.some(function(m){return m[1]===h}))return;
function q(s,r){return(r||d).querySelector(s)}
function sel(){return[].slice.call(d.querySelectorAll("#product_form select.js-variation-option"))}
function botones(){
  var v=q("#product_form .js-product-variants");if(!v||q(".mdm"))return;
  var c=d.createElement("div");c.className="mdm";
  c.innerHTML='<div class="mdm-l">Medida: <b>'+MED.filter(function(m){return m[1]===h})[0][0]+'</b></div><div class="mdm-b">'+MED.map(function(m){
    return m[1]===h?'<span class="on" aria-current="true">'+m[0]+"</span>":'<a href="/productos/'+m[1]+'/">'+m[0]+"</a>"}).join("")+'<button type="button">Otra</button></div>';
  v.parentNode.insertBefore(c,v);
  c.addEventListener("click",function(e){
    var a=e.target.closest("a");
    if(a){try{sessionStorage[K]=JSON.stringify(sel().map(function(s){return s.value}))}catch(x){}}
    else if(e.target.closest("button")){var o=q(".om");o&&o.click();return}
    else return;
    try{window.ixTrack&&ixTrack("ficha_medida",{medida:a.textContent})}catch(x){}
  });
}
// Al llegar desde otra medida: mismos colores y misma forma de colocarlo
var pedido=null;try{pedido=JSON.parse(sessionStorage[K]||"null");sessionStorage.removeItem(K)}catch(x){}
function conservar(){
  var s=sel();if(!pedido||s.length<pedido.length||!q("#product_form .sw-wrap"))return;
  var p=pedido;pedido=null;
  setTimeout(function(){s.forEach(function(x,i){
    if(x.value===p[i]||![].some.call(x.options,function(o){return o.value===p[i]}))return;
    var g=x.closest(".js-product-variants-group"),b=g&&[].filter.call(g.querySelectorAll(".sw-wrap [data-v]"),function(y){return y.getAttribute("data-v")===p[i]})[0];
    if(b)b.click();else{x.value=p[i];if(window.jQuery)jQuery(x).trigger("change");else x.dispatchEvent(new Event("change",{bubbles:true}))}
  })},700);
}
function subir(){
  var f=q("#single-product .fq"),rel=q("#related-products"),cel=innerWidth<768&&f,ref=cel?f:rel;if(!ref)return;
  [".csr",".prv"].forEach(function(s){var x=q("section"+s);if(!x||x.getAttribute("data-sub"))return;
    x.setAttribute("data-sub","1");x.classList.toggle("sub-cel",!!cel);
    var o=s===".csr"&&q("section.prv[data-sub]");ref.parentNode.insertBefore(x,o||ref)});
}
ixVigilar(function(){botones();conservar();subir()},{cada:400,seg:12});
})();
