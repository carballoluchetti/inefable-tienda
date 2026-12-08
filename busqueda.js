;(function(){
// Búsqueda que perdona errores: "vajiyero" → vajillero, "zapatero" → botinero, "ropero" → placard, "bibloteca" → biblioteca…
// Corrige al buscar y, si una búsqueda da 0 resultados, prueba con la palabra corregida y avisa "Mostramos resultados de…".
if(window.__ixbq)return;window.__ixbq=1;
var d=document;
var V="vajillero chifonier comoda botinero placard biblioteca escritorio rack respaldo desayunador desayunadora modulo panel estante ratona barra mostrador recibidor recibidora mesa cama cajones dormitorio living comedor flotante moderno vigilante venecia kendall wengue macadam blanco negro larice".split(" ");
var F={"mesa de centro":"mesa ratona","mesa de living":"mesa ratona","centro de entretenimiento":"rack","juego de dormitorio":"dormitorio","mueble de tv":"rack","mueble para tv":"rack","porta tv":"rack","mesa de noche":"mesa de luz","mesita de noche":"mesa de luz","mesa de comedor":"mesa comedor"};
var S={zapatero:"botinero",zapatera:"botinero",zapateros:"botinero",zapatera:"botinero",ropero:"placard",roperos:"placard",armario:"placard",armarios:"placard",guardarropa:"placard",guardarropas:"placard",closet:"placard",placar:"placard",placares:"placard",aparador:"vajillero",aparadores:"vajillero",alacena:"vajillero",modular:"rack",modulares:"rack",cajonera:"comoda",cajoneras:"comoda",sinfonier:"chifonier",sifonier:"chifonier",chiffonier:"chifonier",chifonie:"chifonier",cabecera:"respaldo",respaldar:"respaldo",estanteria:"estante",repisa:"estante",repisas:"estante",mesita:"mesa",tocador:"comoda",cuna:"cama"};
var NO=" de la el los las con para por sin una uno y en del ";
function n(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/\s+/g," ").trim()}
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;var p=[],i,j;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){var c=[i];for(j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
function fix(q){var s=n(q);Object.keys(F).forEach(function(k){s=(" "+s+" ").split(" "+k+" ").join(" "+F[k]+" ").trim()});
return s.split(" ").map(function(w){if(S[w]!=null)return S[w];if(w.length<5||NO.indexOf(" "+w+" ")>=0||/\d/.test(w))return w;var b=w.replace(/(es|s)$/,"");if(V.indexOf(w)>=0||V.indexOf(b)>=0)return w;
var best=w,bd=9;V.forEach(function(v){var x=lev(w,v);if(x<bd){bd=x;best=v}});return bd<=(w.length>=7?2:1)?best:w}).join(" ")}
window.ixBuscar=fix;
function tk(n,p){try{window.ixTrack&&window.ixTrack(n,p)}catch(e){}}
d.addEventListener("submit",function(e){var f=e.target;if(!f||!/\/search\/?$/.test(f.getAttribute("action")||f.action||""))return;var i=f.querySelector('[name="q"]');if(!i)return;var o=i.value,c=fix(o);if(c&&c!==n(o)){i.value=c;var h=d.createElement("input");h.type="hidden";h.name="ixq";h.value=o;f.appendChild(h);tk("busqueda_corregida",{busco:o.slice(0,40),corregido:c})}},!0);
if(/^\/search\/?$/.test(location.pathname)){var P=new URLSearchParams(location.search),q=P.get("q")||"",o=P.get("ixq");
  if(!o){var go=function(){if(d.querySelector(".js-item-product"))return;var c=fix(q);if(c&&c!==n(q)){tk("busqueda_corregida",{busco:q.slice(0,40),corregido:c});location.replace("/search/?q="+encodeURIComponent(c)+"&ixq="+encodeURIComponent(q))}};d.readyState==="loading"?d.addEventListener("DOMContentLoaded",go):go()}
  else{var put=function(){var t=d.querySelector("h1")||d.querySelector(".js-product-table,.js-search-container,main");if(!t||d.querySelector(".ixbq"))return;var p=d.createElement("p");p.className="ixbq";p.style.cssText="margin:8px 0 14px;font-size:14px;color:#555";p.textContent="Mostramos resultados de “"+q+"” (buscaste “"+o+"”).";t.insertAdjacentElement("afterend",p)};d.readyState==="loading"?d.addEventListener("DOMContentLoaded",put):put()}}
})();
