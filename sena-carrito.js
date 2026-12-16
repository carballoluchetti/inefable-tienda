;(function(){
// Carrito: "Reservá con seña por WhatsApp" debajo de "Iniciar compra", para quien duda en el pago. Manda la lista del carrito armada.
if(window.__ixsn||!/^\/comprar\/?$/.test(location.pathname))return;window.__ixsn=1;
var d=document,WA="5491124684500";
function txt(){var it=[].slice.call(d.querySelectorAll(".js-cart-item")).map(function(e){var n=e.querySelector(".cart-item-name"),q=e.querySelector(".js-cart-quantity-input");var s=n?n.textContent.replace(/\s+/g," ").trim():"";var c=q?parseInt(q.value,10)||1:1;return s?"• "+(c>1?c+" x ":"")+s:""}).filter(Boolean);
var ef=d.querySelector(".ef"),t="";if(ef){var m=ef.innerText.match(/\$\s?[\d.]+(,\d+)?/);t=m?m[0]:""}if(window.__ixTot)t=window.__ixTot.ef;
return"¡Hola! Quiero reservar con seña:\n"+it.join("\n")+(t?"\nTotal en efectivo: "+t:"")}
function put(){var b=d.getElementById("go-to-checkout")||d.querySelector('[name="go_to_checkout"]');if(!b||d.querySelector(".ixsn-w"))return!!b;
var w=d.createElement("div");w.className="ixsn-w";w.innerHTML='<p>¿Preferís hablar con alguien? Reservás con una seña y pagás el resto cuando te llega.</p><a class="ixsn" href="#" target="_blank" rel="noopener"><svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.1 19.7L3 29l6.5-1.8A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.7-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.3z"/></svg>Reservar con seña por WhatsApp</a>';
b.insertAdjacentElement("afterend",w);var a=w.querySelector("a");var up=function(){a.href="https://wa.me/"+WA+"?text="+encodeURIComponent(txt())};up();a.addEventListener("mousedown",up);a.addEventListener("touchstart",up,{passive:!0});a.addEventListener("click",up,!0);return!0}
var st=d.createElement("style");st.textContent=".ixsn-w{margin:4px 0 12px;text-align:center}.ixsn-w p{font-size:12px;color:#666;margin:0 0 6px;line-height:1.3}.ixsn{display:flex;align-items:center;justify-content:center;gap:8px;border:1.5px solid #25d366;color:#128c4a!important;border-radius:4px;padding:10px 12px;font-weight:700;font-size:13px;text-decoration:none!important;background:#fff}.ixsn:hover{background:#f1fcf5}";d.head.appendChild(st);
var k=0,iv=setInterval(function(){try{put()}catch(e){}if(++k>40)clearInterval(iv)},500);
})();
