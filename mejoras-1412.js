;(function(){
// Ficha: instalación y soporte para TV junto a "Elegí cómo lo querés" (14/12/2026, aprobado por Astor). En la ficha no se muestran los valores con tarjeta.
// Muebles para TV de más de 65": no se ofrece el soporte (ni en la ficha, ni en el carrito, ni en las preguntas).
if(window.__ixad)return;window.__ixad=1;
var d=document,GRANDE=/^(modulo-moderno-2-40|modulo-moderno-2-00|combo-living-modulo-moderno-2-40-mesa-ratona-clasica|modulo-inferior-vigilante|rack-moderno|rack-vigilante)$/,X=[
 {k:"ins",id:"381282471",v:"1639824252",n:"Instalación a domicilio",t:"Instalación en la pared",s:"El día de la entrega",p:40000},
 {k:"sop",id:"381282528",v:"1639824493",n:"Soporte fijo",t:"Soporte fijo para TV",s:'Para TV de hasta 65"',p:20000}];
function q(s,r){return(r||d).querySelector(s)}
function qa(s,r){return[].slice.call((r||d).querySelectorAll(s))}
function pl(n){return"$"+Math.round(n).toLocaleString("es-AR")}
function slug(u){return(String(u||"").match(/\/productos\/([^\/?#]+)/)||[])[1]||""}
function nom(i){return((q(".cart-item-name",i)||{}).textContent||"").trim()}
function enCarrito(x){return qa(".js-cart-item").some(function(i){return nom(i).indexOf(x.n)===0})}
function llevaSoporte(h){return/^(rack-|panel-|modulo-|combo-living-)/.test(h)&&!GRANDE.test(h)}
var sel={};
function armar(){
  var f=q("#product_form"),h=slug(location.pathname),vr=f&&q(".js-product-variants",f);
  if(!f||!vr||!/^(rack-|panel-|modulo-|estante-flotante|combo-living-)/.test(h))return;
  var op=qa("select",vr).filter(function(s){return qa("option",s).some(function(o){return/^Flotante/i.test(o.textContent.trim())})})[0];
  var cuelga=/^(panel-|estante-|combo-living-panel)/.test(h)||!!op&&/^Flotante/i.test(((op.options[op.selectedIndex]||{}).textContent||"").trim());
  var ver={ins:cuelga,sop:llevaSoporte(h)},b=q(".ad");
  if(!b){
    b=d.createElement("div");b.className="ad";
    b.innerHTML='<p class="ad-h">¿Le sumás algo? <span>Opcional</span></p>'+X.map(function(x){return'<label class="ad-o" data-k="'+x.k+'"><input type="checkbox"><span><b>'+x.t+"</b><small>"+x.s+"</small></span><em>+"+pl(x.p)+"<small>en efectivo</small></em></label>"}).join("")+
      '<p class="ad-n"><b>En efectivo con seña:</b> lo pagás cuando recibís el mueble. <b>Con tarjeta:</b> se suma a las 3 cuotas.</p>';
    vr.insertAdjacentElement("afterend",b);
    b.addEventListener("change",function(e){var l=e.target.closest(".ad-o");if(l){sel[l.getAttribute("data-k")]=e.target.checked;armar()}});
  }
  qa(".ad-o",b).forEach(function(l){var k=l.getAttribute("data-k"),i=q("input",l);if(!ver[k])sel[k]=false;l.style.display=ver[k]?"":"none";i.checked=!!sel[k];l.classList.toggle("on",!!sel[k])});
  b.style.display=ver.ins||ver.sop?"":"none";
}
function preguntas(){
  var h=slug(location.pathname);if(!h)return;
  qa("details").forEach(function(x){
    if(x.getAttribute("data-ad"))return;var s=q("summary",x),t=s?s.textContent:"",r=s&&s.nextElementSibling;if(!r)return;
    if(/Hacen la instalación/.test(t)){x.setAttribute("data-ad",1);r.textContent="Sí, lo instalamos cuando te entregamos el mueble: "+pl(40000)+" en efectivo al recibir. Si pagás con tarjeta, se suma a las 3 cuotas. Lo tildás antes de agregar el mueble al carrito."}
    else if(/soporte de la TV/.test(t)){x.setAttribute("data-ad",1);r.textContent=llevaSoporte(h)?'No viene incluido, pero podés sumar un soporte fijo para TV de hasta 65": '+pl(20000)+" en efectivo al recibir. Si pagás con tarjeta, se suma a las 3 cuotas.":"No, el soporte de la TV no está incluido."}
  });
}
function carrito(){
  var hs=qa(".js-cart-item").map(function(i){var a=q('a[href*="/productos/"]',i);return slug(a&&a.getAttribute("href"))}),sop=hs.some(llevaSoporte);
  qa(".js-cart-item").forEach(function(i){
    var x=X.filter(function(x){return nom(i).indexOf(x.n)===0})[0];if(!x)return;i.classList.add("ad-it");
    var c=parseInt((q(".js-cart-quantity-input",i)||{}).value,10)||1,p=q(".ad-p",i);if(!p){p=d.createElement("span");p.className="ad-p";(q(".js-cart-item-subtotal",i)||q(".cart-item-name",i)).insertAdjacentElement("afterend",p)}
    if(p.getAttribute("data-c")!=c){p.setAttribute("data-c",c);p.innerHTML='<i class="ad-ef">'+pl(x.p*c)+' en efectivo</i><i class="ad-tj">'+pl(x.p*c/.75)+"</i>"}
    var nn=q(".cart-item-name",i),tx=[].slice.call(nn.childNodes).concat(qa("*",nn).reduce(function(a,e){return a.concat([].slice.call(e.childNodes))},[]));
    tx.forEach(function(n){if(n.nodeType===3&&/\(se abona/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/\s*\(se abona[^)]*\)/,"")});
  });
  qa(".ckx-o").forEach(function(o){
    var i=q("input",o),x=X.filter(function(x){return x.id===i.getAttribute("data-x")})[0];if(!x)return;
    if(x.k==="sop")o.style.display=sop||i.checked?"":"none";
    var m=q("em i",o),t="en efectivo · "+pl(x.p/.75)+" con tarjeta";if(m&&m.textContent!==t)m.textContent=t;
  });
}
// al agregar el mueble, primero entran los adicionales elegidos (los mismos que ya existen en el carrito)
var listo=false;
d.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("#product_form .js-addtocart:not(.js-addtocart-placeholder)");if(!b||listo)return;
  var v=X.filter(function(x){return sel[x.k]&&!enCarrito(x)});if(!v.length)return;
  e.preventDefault();e.stopImmediatePropagation();b.disabled=true;
  v.reduce(function(p,x){return p.then(function(){var o=new FormData;o.append("add_to_cart",x.id);o.append("variant_id",x.v);o.append("quantity","1");return fetch("/comprar/",{method:"POST",body:o,credentials:"same-origin"})})},Promise.resolve())
   .catch(function(){}).then(function(){b.disabled=false;listo=true;b.click();listo=false});
},true);
function todo(){try{armar()}catch(e){}try{preguntas()}catch(e){}try{carrito()}catch(e){}}
ixVigilar(todo,{cada:400});
})();
