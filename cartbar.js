;(function(){
if(window.__ixcb||!/^\/comprar\/?$/.test(location.pathname))return;window.__ixcb=1;
var d=document;
function go(){var b=d.querySelector('input[value="Iniciar Compra"],.js-cart-checkout-btn input,[name="go_to_checkout"]');return b}
function tot(){var t=d.querySelector(".ef-t b,.ef-t span:last-child"),p=d.querySelector(".ef-p");var r=d.querySelector(".ef");if(!r)return"";var rows=r.innerText.split("\n");for(var i=0;i<rows.length;i++){if(/total en efectivo/i.test(rows[i]))return(rows[i].match(/\$\s?[\d.]+/)||[rows[i+1]||""])[0]}return p?p.textContent.trim():""}
var st=d.createElement("style");st.textContent=".ixcb{position:fixed;left:0;right:0;bottom:0;z-index:999;background:#fff;box-shadow:0 -2px 12px rgba(0,0,0,.12);padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));display:none;align-items:center;gap:12px}.ixcb.on{display:flex}.ixcb span{flex:1;line-height:1.15;font-size:12px;color:#555}.ixcb b{display:block;font-size:18px;color:#1e1a16}.ixcb button{flex:none;background:#c29a62;color:#fff;border:0;border-radius:4px;padding:12px 18px;font-weight:700;letter-spacing:.04em;font-size:13px;text-transform:uppercase}body.ixcb-on .wa-fl,body.ixcb-on .whatsapp-float,body.ixcb-on [class*='wa-fl']{bottom:84px!important}@media(min-width:768px){.ixcb{display:none!important}}";d.head.appendChild(st);
var bar=d.createElement("div");bar.className="ixcb";bar.innerHTML='<span>Total en efectivo<b></b></span><button type="button">Iniciar compra</button>';d.body.appendChild(bar);
bar.querySelector("button").addEventListener("click",function(){try{window.ixTrack&&ixTrack("carrito_barra_iniciar")}catch(e){}var b=go();b&&b.click()});
var vis=!1;function upd(){var b=go(),t=tot();bar.querySelector("b").textContent=t;var show=!!b&&!!t&&!vis&&innerWidth<768;bar.classList.toggle("on",show);d.body.classList.toggle("ixcb-on",show)}
var k=0,iv=setInterval(function(){var b=go();if(b&&!b.__io&&"IntersectionObserver"in window){b.__io=1;new IntersectionObserver(function(e){vis=e[0].isIntersecting;upd()}).observe(b)}upd();if(++k>400)clearInterval(iv)},700);
})();
