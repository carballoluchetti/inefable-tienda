;(function(){
// Ficha y carrito nuevos (13/12/2026, aprobados por Astor en la maqueta).
// 1) Ficha: precio de lista tachado, efectivo, ahorro y dos recuadros (Efectivo con la seña / Tarjeta en cuotas).
//    Los montos se leen de la página: si cambia el precio, la medida o la opción, cambian solos.
// 2) Carrito (el que se abre al costado y la página /comprar): se elige Efectivo o Tarjeta y se ve cuánto se paga hoy y cuánto
//    en la entrega, con el envío ya incluido. Elegir acá solo muestra las cuentas: la forma de pago se elige al pagar.
// 3) Inicio: en "Más vendidos", "3 cuotas de $…".
// Nada de esto cambia precios, descuentos ni envíos. Si falta algún dato, queda lo que muestra Tiendanube.
if(window.__ixfc)return;window.__ixfc=1;
var d=document,WA="5491124684500";
function q(s,r){return(r||d).querySelector(s)}
function qa(s,r){return[].slice.call((r||d).querySelectorAll(s))}
function num(t){t=String(t||"").replace(/[^\d,]/g,"").replace(",",".");return t?+t||0:0}
function pl(n){return"$"+Math.round(n).toLocaleString("es-AR")}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function wa(t){return"https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
var LOGO='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" aria-hidden="true"><path d="M1.96,253.94C1.96,113.91,115.86,0,255.9,0c67.78,0,131.7,26.46,179.61,74.48,47.42,47.54,76.49,111.17,76.49,179.57,0,140.36-116.49,253.94-256.1,253.94h-.1c-39.03,0-77.43-8.96-112.17-26.11l-111.52,29.28c-8.85,2.32-18.26-.25-24.7-6.76-6.43-6.5-8.91-15.94-6.49-24.77l29.67-108.31C11.79,335.17,1.96,294.97,1.96,253.94ZM255.9,51.2c-111.76,0-202.74,90.98-202.74,202.74,0,35.75,9.32,70.64,27.03,101.4,3.41,5.92,4.31,12.95,2.5,19.53l-20.68,75.5,78.15-20.52c6.32-1.66,13.04-.84,18.77,2.29,29.54,16.14,62.86,24.64,96.86,24.64h.1c111.98,0,204.9-91.3,204.9-202.74,0-53.59-22.77-104.54-61.54-143.41-38.28-38.38-89.15-59.44-143.36-59.44Zm77.8,220.85c5.21,1.98,33.12,16.73,38.74,19.81,5.62,2.97,9.4,4.51,10.73,7.26,1.43,2.53,1.43,14.75-3.27,29.05-4.7,14.31-27.29,27.29-38.23,29.05-17.99,2.86-32.09,1.43-68.07-15.3-56.93-26.52-94.03-88.15-96.9-92.22-2.76-4.07-23.1-33.12-23.1-63.17s14.62-44.79,19.83-50.95c5.21-6.05,11.35-7.59,15.13-7.59s7.56,0,10.83,.22c3.48,.22,8.18-1.43,12.78,10.45,4.7,12.22,16.05,42.26,17.48,45.34,1.43,3.08,2.35,6.6,.51,10.67-10.83,23.33-22.49,22.56-16.66,33.34,21.98,40.61,43.85,54.69,77.17,72.63,5.62,3.08,9,2.53,12.27-1.54,3.37-4.18,14.21-17.83,17.99-23.99,3.78-6.16,7.56-5.17,12.77-3.08Z"></path></svg>';

/* ---------- seña y plazos ---------- */
var SENA={uno:30000,varios:60000,living:50000};
function esLiving(h){return/^(rack-|panel-|modulo-|mesa-ratona|estante-flotante|combo-living)/.test(h)}
function unidades(h){return/^(combo-|par-de-)/.test(h)?2:1}
function senaDe(jul,liv){return(jul>=2?SENA.varios:jul?SENA.uno:0)+(liv?SENA.living:0)}
function slug(u){return(String(u||"").match(/\/productos\/([^\/?#]+)/)||[])[1]||""}

/* ---------- 1) ficha ---------- */
function ficha(){
  var pc=q(".price-container"),h=slug(location.pathname);if(!pc||!h||!q(".js-product-form"))return;
  var l=num((q("#price_display",pc)||{}).textContent),e=num((q(".js-payment-discount-price-product",pc)||{}).textContent);
  var b=q(".nf",pc);
  if(!l||!e||e>=l){if(b){b.remove();d.body.classList.remove("nf-on")}return}
  var cn=num((q(".js-installment-amount",pc)||{}).textContent)||3,cp=num((q(".js-installment-price",pc)||{}).textContent)||l/cn;
  if(Math.abs(cp*cn-l)>cn)cp=l/cn;
  var liv=esLiving(h),s=liv?senaDe(0,1):senaDe(unidades(h),0),firma=[l,e,cn,s].join("|");
  if(!b){
    b=d.createElement("div");b.className="nf";pc.insertBefore(b,pc.firstChild);d.body.classList.add("nf-on");
    b.addEventListener("click",function(ev){if(ev.target.closest(".nf-tj")){var m=q(".js-product-payments-container",pc);m&&m.click()}});
  }
  if(b.getAttribute("data-f")!==firma){
    b.setAttribute("data-f",firma);
    b.innerHTML='<s>'+pl(l)+'</s><div class="nf-p"><b>'+pl(e)+'</b> en efectivo</div><div class="nf-a">Ahorrás '+pl(l-e)+' pagando en efectivo</div>'+
      '<div class="nf-o nf-ef"><b>Efectivo</b><strong>'+pl(e)+'</strong><span>Hoy pagás <b>solo '+pl(s)+' de seña</b> por transferencia. El resto, en efectivo cuando te llega.</span></div>'+
      '<div class="nf-o nf-tj" role="button" tabindex="0"><b>Tarjeta</b><strong>'+cn+' x '+pl(cp)+'</strong><span>Los muebles se pagan online en '+cn+' cuotas. El envío se abona en efectivo en la entrega.</span></div>';
  }
  var st=q(".ix-steps ol");
  if(st&&!st.getAttribute("data-nf")){
    st.setAttribute("data-nf",1);var li=qa("li",st);
    if(li.length===4){
      var fab=q("span",li[1]).innerHTML,fin=liv?" Si es flotante, la instalación en la pared es opcional.":"";
      q("span",li[1]).innerHTML="<b>Transferís la seña de "+pl(s)+"</b>Te mostramos los datos al terminar y nos mandás el comprobante por WhatsApp";
      q("span",li[2]).innerHTML=fab;
      q("span",li[3]).innerHTML="<b>Te llega armado</b>Coordinamos día y horario por WhatsApp. El resto se paga en efectivo al recibir."+fin;
    }
  }
}

/* ---------- 2) carrito ---------- */
var pago="ef";try{pago=sessionStorage.ixpago==="tj"?"tj":"ef"}catch(e){}
var avisado=false;
function carritos(){var r=[],m=q("#modal-cart form"),p=/^\/comprar\/?$/.test(location.pathname)&&q('form[data-store="cart-form"]:not(.js-ajax-cart-panel)');if(m)r.push(m);if(p)r.push(p);return r}
function envio(r){
  var i=qa("input.js-shipping-method",r).filter(function(x){return x.checked})[0];
  if(!i)return null;
  var n=i.getAttribute("data-name")||"",m=n.match(/\$\s?([\d.]+)/),pr=+i.getAttribute("data-price")||0;
  if(/retir/i.test(n))return{v:0,ret:true};
  if(m)return{v:num(m[1])};
  return pr?{v:pr}:{v:null};
}
function opciones(r){
  qa("input.js-shipping-method",r).forEach(function(i){
    var l=i.closest("label"),t=l&&q(".shipping-option-name",l);if(!t||q(".nc-en",t))return;
    var n=i.getAttribute("data-name")||"",ret=/retir/i.test(n),m=n.match(/\$\s?[\d.]+/);
    if(!ret&&!m)return;
    var tit=ret?n.split(/[,.]/)[0]:n.split(":")[0],sub=ret?"Coordiná por WhatsApp":"En efectivo al recibir";
    t.innerHTML='<span class="nc-en"><span>'+esc(tit)+"<small>"+esc(sub)+"</small></span><b>"+(ret?"Gratis":esc(m[0].replace(/\s/g,"")))+"</b></span>";
    var g=q('[data-component="option.price"]',l);if(g)g.style.display="none";
  });
}
function datos(r){
  var it=qa(".js-cart-item",r),jul=0,liv=0,aho=0,n=0,lin=[],ads=[];if(!it.length)return null;
  it.forEach(function(x){
    var a=q('a[href*="/productos/"]',x),h=slug(a&&a.getAttribute("href")),nm=((q(".cart-item-name",x)||{}).textContent||"").replace(/\s+/g," ").trim(),c=parseInt((q(".js-cart-quantity-input",x)||{}).value,10)||1;
    if(/^Ahorro por/i.test(nm)){var m=nm.match(/\$\s?([\d.]+)/);aho+=(m?num(m[1]):/mesas de luz/i.test(nm)?15000:30000)*c;return}
    lin.push("• "+(c>1?c+" x ":"")+nm);
    var ad=/^instalaci/i.test(nm)?["Instalación",40000]:/^soporte fijo/i.test(nm)?["Soporte para TV",20000]:null;if(ad){ads.push([ad[0],ad[1]*c,function(s){return/recibir/.test(s)?0:num(s)}((q(".js-cart-item-subtotal",x)||{}).textContent||"")]);return}
    var u=unidades(h)*c;n+=u;if(esLiving(h))liv+=u;else jul+=u;
  });
  var lista=num((q(".js-cart-total",r)||{}).textContent),p=q(".js-payment-discount-price-cart",r),ef=num((p||{}).textContent);
  if(!n||!lista||!ef||ef>lista)return null;
  if(n<2)aho=0;
  // adicionales: en efectivo se pagan al recibir; con tarjeta van a precio de lista, en las cuotas
  var rt=ef/lista,ae=0,al=0;ads=ads.map(function(a){var L=a[2]||a[1]/.75,E=a[2]?a[2]*rt:a[1];if(!a[2]){ef+=E;lista+=L}ae+=E;al+=L;return[a[0],E,L]});
  // en /comprar el precio en efectivo ya viene con el ahorro del combo restado
  if(p.getAttribute("data-ixs")===p.textContent)ef+=aho;
  var D=window.__ixD,sl=liv&&!jul;
  return{ef:ef-aho,bruto:ef-ae,lista:lista,mlista:lista-al,aho:aho,ads:ads,sena:senaDe(jul,liv),lin:lin,env:envio(r),pct:Math.round((1-ef/lista)*100),
    nom:((q(".js-payment-discount-name-cart",r)||{}).textContent||"").trim()||"Efectivo – 25% OFF",
    dias:sl?"5 a 7 días":"8 a 10 días hábiles",f1:D?D.za(sl?D.gt(5):D.At(8)):"",f2:D?D.za(sl?D.gt(7):D.At(10)):""};
}
function fila(a,b,c){return'<div class="nc-r'+(c?" "+c:"")+'"><span>'+a+"</span><span>"+b+"</span></div>"}
function pintar(r){
  opciones(r);
  var t=datos(r),btn=q('[name="go_to_checkout"]',r),tot=q(".cart-totals-container",r),a=q(".nc",r),z=q(".nc2",r),n=q(".nc3",r),bb=btn&&(btn.closest(".js-ajax-cart-submit")||btn);
  if(!t||!btn||!tot){r.classList.remove("nc-on");if(a)a.style.display="none";if(z)z.style.display="none";if(n)n.style.display="none";return null}
  if(!a){a=d.createElement("div");a.className="nc";tot.parentNode.insertBefore(a,tot);
    a.addEventListener("click",function(e){
      var b=e.target.closest(".nc-s button");if(b){pago=b.getAttribute("data-g");try{sessionStorage.ixpago=pago}catch(x){}try{window.ixTrack&&ixTrack("carrito_forma_pago",{forma:pago==="tj"?"tarjeta":"efectivo"})}catch(x){}todo();return}
      if(e.target.closest(".nc-cp")){e.preventDefault();pedirCp(r)}});}
  if(!z){z=d.createElement("div");z.className="nc2";bb.insertAdjacentElement("afterend",z)}
  if(!n){n=d.createElement("p");n.className="nc3 nc-n"}
  if(bb.nextElementSibling!==n)bb.insertAdjacentElement("afterend",n); // siempre pegado al botón, antes de "Reservar con seña"
  r.classList.add("nc-on");r.classList.toggle("nc-tjt",pago==="tj");a.style.display=z.style.display="";n.style.display=pago==="ef"?"":"none";
  var calc=qa(".js-shipping-calculator-spinner",r).some(function(x){return x.offsetHeight>0}),ev=t.env,
    falta=calc?"Calculando…":'<a href="#" class="nc-cp">Poné tu código postal</a>',
    et=!ev?falta:ev.ret?"Gratis (retiro)":ev.v===null?"A coordinar":pl(ev.v),v=ev&&ev.v||0,fad=function(i){return t.ads.map(function(x){return fila(x[0],pl(x[i]))}).join("")};
  var f=JSON.stringify([pago,t,calc]);
  if(a.getAttribute("data-f")!==f){
    a.setAttribute("data-f",f);
    var h='<div class="nc-s"><button type="button" data-g="ef"'+(pago==="ef"?' class="on"':"")+"><b>Efectivo</b>"+t.pct+'% OFF · seña hoy</button><button type="button" data-g="tj"'+(pago==="tj"?' class="on"':"")+"><b>Tarjeta</b>Online en 3 cuotas</button></div>";
    if(pago==="ef"){
      h+=fila("Muebles",pl(t.bruto))+(t.aho?fila("Ahorro por combo","−"+pl(t.aho),"nc-ah"):"")+fad(1)+fila("Envío",et)+fila("Total en efectivo",pl(t.ef+v),"nc-t")+
      '<div class="nc-h"><div class="nc-h1"><span>Hoy pagás solo la seña</span><b>'+pl(t.sena)+"</b></div><p>Por transferencia. Al terminar la compra te mostramos los datos para transferir.</p>"+
      '<div class="nc-h2"><span>'+(ev&&ev.ret?"Restaría abonar en efectivo al retirar:":"Restaría abonar en efectivo en la entrega:")+"</span>"+(ev?"<b>"+pl(t.ef+v-t.sena)+"</b>":falta)+"</div>"+
      (ev&&ev.v===null?"<p>Sin el envío: te confirmamos el valor por WhatsApp.</p>":"")+"</div>";
    }else{
      h+=fila("Muebles",pl(t.mlista))+fad(2)+fila("Envío<small>Se abona en efectivo en la entrega</small>",et)+fila("Total con tarjeta",pl(t.lista),"nc-t")+fila("En 3 cuotas de","<b>"+pl(t.lista/3)+"</b>")+
      '<p class="nc-n">Pagando en efectivo te sale <b>'+pl(t.ef)+"</b> (ahorrás "+pl(t.lista-t.ef)+").</p>";
    }
    a.innerHTML=h;
    var pag=!r.classList.contains("js-ajax-cart-panel");
    var tl=num((q(".js-cart-total",r)||{}).textContent);
    // 22/12/2026: el pago arranca mostrando el precio de lista; se avisa antes para que no parezca que aumentó
    n.innerHTML="En la próxima pantalla vas a ver "+(tl>t.ef?"<b>"+pl(tl)+"</b>, que es el precio de lista":"el precio de lista")+". Al elegir <b>“"+esc(t.nom)+"”</b> se aplica el descuento.";
    z.innerHTML=""+
      (t.f1?'<div class="nc-e">🚚 Te lo entregamos <b>armado</b> entre el <b>'+t.f1+"</b> y el <b>"+t.f2+"</b><small>Fecha estimada · la coordinamos por WhatsApp</small></div>":"")+
      (pago==="ef"?'<div class="nc-q"><h3>Qué pasa después</h3><ol><li><i>1</i><div>Elegís y pagás<small>Al pagar, elegí <b>“'+esc(t.nom)+'”</b>.</small></div></li><li><i>2</i><div>Transferís la seña de '+pl(t.sena)+"<small>Te mostramos los datos al terminar y nos mandás el comprobante por WhatsApp.</small></div></li><li><i>3</i><div>Lo fabricamos<small>En "+t.dias+", en los colores que elegiste.</small></div></li><li><i>4</i><div>Te llega armado<small>Coordinamos día y horario por WhatsApp. El resto se paga en efectivo al recibir.</small></div></li></ol></div>":"")+
      (pag?"":'<a class="nc-w" target="_blank" rel="noopener" href="'+wa("¡Hola! Quiero consultar por este pedido:\n"+t.lin.join("\n"))+'">'+LOGO+"¿Dudas? Escribinos por WhatsApp</a>")+
      '<div class="nc-rs"><i>★★★★★</i>“Compramos online sin conocer el local y nos atendieron muy bien…”<small>Reseña de Google · 4,9 con más de 150 reseñas</small></div>';
  }
  return{tj:pago==="tj",ef:pl(t.ef+v),v:pago==="tj"?pl(t.lista):pl(t.ef+v)};
}
function pedirCp(r){
  var ch=q(".js-shipping-calculator-change-zipcode",r),i=q(".js-shipping-input",r);if(!i)return;
  if(ch&&ch.offsetHeight&&!qa("input.js-shipping-method",r).length)ch.click();
  i.classList.add("nc-falta");
  // 17/12/2026: además decir por qué no avanzó (antes solo marcaba el campo en rojo)
  var av=q(".nc-cpav",r);if(!av){av=d.createElement("p");av.className="nc-cpav";av.setAttribute("role","alert");(i.closest(".js-shipping-calculator-head")||i.closest(".input-append,.form-row")||i).insertAdjacentElement("afterend",av)}
  av.innerHTML="<b>Poné tu código postal</b> para ver el costo de envío y la fecha de entrega. Si preferís, volvé a tocar <b>Iniciar compra</b> y lo completás después.";
  i.addEventListener("input",function(){if(i.value.length>=4){i.classList.remove("nc-falta");av&&av.parentNode&&av.remove()}});
  try{i.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){}setTimeout(function(){i.focus({preventScroll:true})},350);
}
// "Iniciar compra" sin código postal: lo pide una vez (si vuelve a tocar, sigue igual para no trabar la compra)
d.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest('[name="go_to_checkout"]');if(!b||avisado)return;var r=b.closest("form");
  if(!r||!r.classList.contains("nc-on")||envio(r)||!q(".js-shipping-input",r))return;
  avisado=true;e.preventDefault();e.stopImmediatePropagation();pedirCp(r);
},true);
// "Consultas" por WhatsApp arriba del carrito
function cabeza(){
  var h=q("#modal-cart .modal-header .row");
  if(h&&!q(".nc-wa",h)){var c=d.createElement("div");c.className="col-auto";c.innerHTML='<a class="nc-wa" target="_blank" rel="noopener" href="'+wa("¡Hola! Tengo una consulta sobre mi carrito.")+'">'+LOGO+"Consultas</a>";h.insertBefore(c,h.lastElementChild);
    c.addEventListener("click",function(e){e.stopPropagation()})}
}

/* ---------- 3) inicio: "3 cuotas de $…" en los más vendidos ---------- */
function cuotas(){
  if(location.pathname!=="/")return;
  qa('[data-store="home-products-featured"] .product-installments').forEach(function(x){
    if(x.getAttribute("data-c"))return;var n=q(".js-installment-amount",x),p=q(".js-installment-price",x);if(!n||!p)return;
    x.setAttribute("data-c",1);qa("span",x).forEach(function(s){if(s!==n&&s!==p&&!s.contains(n)&&!s.contains(p))s.style.display="none"});
    n.insertAdjacentText("afterend"," cuotas de ");
  });
}
/* ---------- 4) listas: combos con el ahorro ya restado (igual que en su página) ---------- */
function precioCombos(){
  qa(".js-item-product").forEach(function(c){
    var a=q('a[href*="/productos/"]',c),h=slug(a&&a.getAttribute("href"));if(!/^(combo-|par-de-mesas)/.test(h))return;
    var p=q(".js-payment-discount-price-product",c);if(!p||p.getAttribute("data-nc"))return;
    var r=(+p.getAttribute("data-priceraw-without-shipping")||0)/100||num(p.textContent),par=/^par-/.test(h),ah=par?15000:30000;if(r<=ah)return;
    p.setAttribute("data-nc",1);if(!/^combo-living-(panel-9090-para-tv-65-modulo-moderno-1-80m|modulo-moderno-2-40-mesa-ratona-clasica)$/.test(h))p.textContent=pl(r-ah)+" ";/* esos 2 combos ya tienen el ahorro restado en Tiendanube */
    var t=d.createElement("div");t.className="nl-ah";t.textContent="Ya con "+pl(ah)+" de ahorro"+(par?"":" por combo");
    var b=p.closest(".js-payment-discount-price-product-container")||p;b.parentNode.insertBefore(t,b.nextSibling);
  });
}
/* ---------- 5) Línea Habitación: los combos van al final y hay botones por tipo de mueble ---------- */
var CATS=[["Cómodas","comodas"],["Mesas de luz","mesas-de-luz"],["Camas","camas-box"],["Placards","placard"],["Botineros","botineros"],["Chifoniers","chifonier"],["Combos","combos-1muao"]];
function habitacion(){
  if(!/^\/linea-habitacion\//.test(location.pathname))return;
  // si el cliente elige un orden (precio, más vendidos…), se respeta el suyo
  d.body.classList.toggle("nl-hab",!/[?&]sort_by=(?!user)/.test(location.search));
  if(location.pathname!=="/linea-habitacion/")return;
  var h=q(".page-header h1")||q("h1"),v=q(".nl-cats");if(!h)return;
  if(v){if(h.nextElementSibling!==v)h.insertAdjacentElement("afterend",v);return}
  var n=d.createElement("nav");n.className="nl-cats";n.setAttribute("aria-label","Tipos de mueble");
  n.innerHTML=CATS.map(function(c){return'<a href="/linea-habitacion/'+c[1]+'/">'+c[0]+"</a>"}).join("");h.insertAdjacentElement("afterend",n);
}
/* ---------- 6) ficha: qué no viene incluido (en las fotos se ven) ---------- */
function incluye(){
  var h=slug(location.pathname),f=q(".js-product-form");if(!f||q(".nf-no"))return;
  var t=/^mesa-(redonda|king|brooklyn)/.test(h)?"Las sillas no están incluidas.":/^(cama-|combo-dormitorio-cama)/.test(h)?"El colchón no está incluido.":"";if(!t)return;
  var p=d.createElement("p");p.className="nf-no";p.textContent=t;f.parentNode.insertBefore(p,f);
}
function todo(){
  try{precioCombos()}catch(e){}try{habitacion()}catch(e){}try{incluye()}catch(e){}
  try{ficha()}catch(e){}try{cabeza()}catch(e){}try{cuotas()}catch(e){}
  var u=null;carritos().forEach(function(r){try{var x=pintar(r);if(x&&!r.classList.contains("js-ajax-cart-panel"))u=x}catch(e){r.classList.remove("nc-on")}});
  window.__ixTot=u;
}
ixVigilar(todo,{cada:400});
})();
