;(function(){
// Aviso de aumento: del 1 al 10/1/2027 (hora de Argentina), se prende y se apaga solo. Decidido por Astor y Ailin el 28/12/2026.
// Franja arriba, renglón en la ficha y en el carrito.
// No sale en los muebles que no aumentan ni en los "en stock" (tienen precio de oferta).
var ahora=Date.now(),local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if(!local&&(ahora<Date.parse("2027-01-01T00:00:00-03:00")||ahora>=Date.parse("2027-01-11T00:00:00-03:00")))return;
var d=document;
function q(s,r){return(r||d).querySelector(s)}
function slug(u){return(String(u||"").match(/\/productos\/([^\/?#]+)/)||[])[1]||""}
function sube(h){return!!h&&!/^(rack-|panel-|modulo-|mesa-ratona|estante-flotante|combo-living|instalaci|soporte)|en-stock|^ahorro/.test(h)}
var aca=slug(location.pathname);
function franja(){
  if(q(".av-f")||!d.body||(aca&&!sube(aca)))return;
  var f=d.createElement("div");f.className="av-f";f.setAttribute("role","note");
  f.innerHTML="<b>El 11/1 aumentan los precios.</b> <span class=\"av-c1\">Señá al precio de hoy.</span><span class=\"av-c2\">Comprá o señá hasta el 10/1 y mantenés el precio de hoy.</span>";
  d.body.insertBefore(f,d.body.firstChild);
}
function ficha(){
  var b=q(".price-container .nf");if(!b||!sube(aca)||q(".av-p",b))return;
  var p=d.createElement("p");p.className="av-p";
  p.innerHTML=(/^(combo-|comoda-nova|cama-2-plazas|cama-1-plaza-(4|con-6))/.test(aca)?"<b>Este precio es hasta el 10/1.</b> El 11 aumenta. ":"<b>Este precio es hasta el 10/1.</b> El 11 aumenta 5%. ")+"Con la seña lo mantenés.";
  var a=q(".nf-a",b);a?a.insertAdjacentElement("afterend",p):b.appendChild(p);
}
function carrito(){
  [].forEach.call(d.querySelectorAll('#modal-cart form,form[data-store="cart-form"]'),function(r){
    var n=q(".nc",r),hay=[].some.call(r.querySelectorAll(".js-cart-item"),function(x){
      var a=q('a[href*="/productos/"]',x),t=((q(".cart-item-name",x)||{}).textContent||"").trim();
      return a&&sube(slug(a.getAttribute("href")))&&!/^(ahorro por|instalaci|soporte fijo)/i.test(t)}),c=q(".av-c",r);
    if(!n||!hay||n.style.display==="none"){if(c)c.remove();return}
    if(!c){c=d.createElement("p");c.className="av-p av-c";c.innerHTML="<b>El 11/1 aumentan los precios.</b> Si comprás o señás hasta el 10/1, mantenés el de hoy.";n.parentNode.insertBefore(c,n)}
  });
}
function todo(){franja();ficha();carrito()}
if(window.ixVigilar)ixVigilar(todo);else todo();
})();
