;(function(){
// Contadores del inicio (+5.000 muebles, 4,9 ★, 150 reseñas…): el código del panel los pone en 0 y los anima al verlos.
// Red de seguridad: si la animación no termina (pestaña en segundo plano, celular lento) o quien mira es un buscador (Google),
// se muestra el número real. La animación sigue siendo solo un adorno.
if(window.__ixcu)return;window.__ixcu=1;
var d=document,bot=/bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent||"");
function fin(t){var v=parseFloat(t.getAttribute("data-cu")),n=+(t.getAttribute("data-d")||0);if(isNaN(v))return;
var s=n?v.toLocaleString("es-AR",{minimumFractionDigits:n,maximumFractionDigits:n}):Math.round(v).toLocaleString("es-AR");
var x=(t.getAttribute("data-pre")||"")+s+(t.getAttribute("data-suf")||"");if(t.textContent!==x)t.textContent=x}
var k=0,iv=setInterval(function(){[].slice.call(d.querySelectorAll("[data-cu]")).forEach(function(t){
  if(bot){t.setAttribute("data-cu-done","1");fin(t);return}
  if(t.getAttribute("data-cu-done")){if(!t.__ixs)t.__ixs=Date.now();else if(Date.now()-t.__ixs>2500)fin(t)}});
  if(++k>120)clearInterval(iv)},500);
})();
