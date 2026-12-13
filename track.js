;(function(){
if(window.__ixtk)return;window.__ixtk=1;
var WA="5491124684500",d=document;
function send(n,p){p=p||{};try{if(window.gtag)window.gtag("event",n,p);else if(window.dataLayerTN){var a=function(){window.dataLayerTN.push(arguments)};a("event",n,Object.assign({send_to:"G-R80GLPTFXF"},p))}}catch(e){}try{window.fbq&&window.fbq("trackCustom",n,p)}catch(e){}}
function slug(){var m=location.pathname.match(/\/productos\/([^/]+)/);return m?m[1]:location.pathname}
window.ixTrack=function(n,p){p=p||{};if(!p.pagina)p.pagina=slug();send(n,p)};
var R=[
[".qz-o button",function(e){var h=e.closest(".qz-o"),s=h&&h.parentElement,t=s&&s.querySelector(".qz-n");return["quiz_respuesta",{paso:t?t.textContent.replace(/\D+/g," ").trim().split(" ")[0]:"",opcion:(e.querySelector("b")||e).textContent.trim().slice(0,60)}]}],
[".qz-c",function(e){return["quiz_ver_mueble",{destino:(e.getAttribute("href")||"").split("/")[2]||"",mejor:e.querySelector("em")?1:0}]}],
[".qz-all",function(e){return["quiz_ver_todos",{destino:e.getAttribute("href")||""}]}],
[".qz-wa",function(){return["quiz_whatsapp",{}]}],
[".qz-re",function(){return["quiz_reiniciar",{}]}],
[".a3-nm",function(e){return["amb3d_ver_producto",{destino:(e.getAttribute("href")||"").split("/")[2]||""}]}],
[".a3-ch",function(){return["amb3d_cambiar_mueble",{}]}],
[".ix-cmp-b",function(){return["comparar_abrir",{}]}],
[".cx-go",function(e){return["comparar_ver_producto",{destino:(e.getAttribute("href")||"").split("/")[2]||""}]}],
[".md-tg",function(){return["medida_abrir",{}]}],
[".md-go",function(){var v=[].slice.call(d.querySelectorAll(".md-in input")).map(function(i){return i.value}).join("x");return["medida_calcular",{medidas:v}]}],
[".ixcol-it",function(e){return["color_miniatura",{color:(e.querySelector("span")||e).textContent.trim()}]}],
[".dz-pill",function(e){return["linea_boton",{tipo:e.classList.contains("dz-p2")?"ambiente_3d":e.classList.contains("dz-p3")?"quiz":"disenador"}]}],
[".ixt-b",function(e){return["inicio_boton",{tipo:e.getAttribute("data-t")==="amb"?"ambiente_3d":"quiz"}]}],
[".dzh-ph",function(){return["inicio_disenador",{}]}],
[".v3m-amb",function(){return["3d_ir_ambiente",{}]}],
[".tvg button",function(e){return["guia_tele",{pulgadas:e.textContent.trim()}]}],
[".ixsn",function(){return["carrito_sena_whatsapp",{}]}],
["a[href*='wa.me'],a[href*='whatsapp']",function(e){var c=(e.closest("[class]")||e).className||"";return["whatsapp_click",{ubicacion:/nc-w/.test(c)?"carrito":/ixwa/.test(c)?(living()?"ficha_living":"ficha"):/wa-fl/.test(c)?"flotante":/ftn/.test(c)?"pie":/qz/.test(c)?"quiz":/tvg/.test(c)?"guia_tele":String(c).split(" ")[0].slice(0,30)}]}]
];
d.addEventListener("click",function(ev){var t=ev.target;if(!t||!t.closest)return;for(var i=0;i<R.length;i++){var e=t.closest(R[i][0]);if(e){var r=R[i][1](e);if(r){r[1].pagina=slug();send(r[0],r[1]);if(r[0]==="whatsapp_click"||r[0]==="carrito_sena_whatsapp"){try{window.fbq&&window.fbq("track","Contact")}catch(x){}}}return}}},!0);
function living(){var b=d.querySelector(".breadcrumbs,.breadcrumb");return!!(b&&/L[ií]nea Living/i.test(b.textContent))&&!!d.querySelector(".js-product-form")}
function opts(){return[].slice.call(d.querySelectorAll(".js-product-form select[name^='variation']")).map(function(s){return s.value}).filter(Boolean).join(", ")}
function wa(){if(d.querySelector(".ixwa"))return;var b=d.querySelector(".js-product-form input.js-addtocart"),row=b&&b.closest(".row");if(!row)return;var n=((d.querySelector("h1")||{}).textContent||"").trim();
var w=d.createElement("div");w.className="ixwa";w.innerHTML='<a href="#" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3z"/></svg><span><b>¿Dudas con la medida o el color?</b><small>Consultanos por WhatsApp y te asesoramos</small></span></a>';
row.insertAdjacentElement("afterend",w);var a=w.querySelector("a");var up=function(){var o=opts();a.href="https://wa.me/"+WA+"?text="+encodeURIComponent("Hola! Quiero consultar por el "+n+(o?" ("+o+")":"")+". "+location.href.split("?")[0])};up();a.addEventListener("mouseenter",up);a.addEventListener("touchstart",up,{passive:!0});a.addEventListener("focus",up)}
var st=d.createElement("style");st.textContent=".ixwa{margin:-8px 0 16px}.ixwa a{display:flex;align-items:center;gap:10px;border:1.5px solid #25a35a;border-radius:6px;padding:9px 14px;color:#1d7f46;text-decoration:none;background:#f4fbf6}.ixwa a:hover{background:#e8f6ed}.ixwa svg{flex:none;color:#25a35a}.ixwa span{display:flex;flex-direction:column;line-height:1.25}.ixwa b{font-size:14px;font-weight:600}.ixwa small{font-size:12.5px;color:#3c6b4e}";d.head.appendChild(st);
var k=0,iv=setInterval(function(){try{wa()}catch(e){}if(++k>20)clearInterval(iv)},600);
})();
