;(function(){
if(window.__ixwr)return;window.__ixwr=1;
if(Date.now()>Date.UTC(2027,1,1,3,0,0))return; // visible hasta el 31/01/2027
var B="https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@bdbbf73/wr/",B2="https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@adc4149/wr/",N=11,WA="5491124684500",d=document;
function img(i){return B+(i<9?"0":"")+(i+1)+".webp"}
function sv(i){return B2+"s"+(i<9?"0":"")+(i+1)+".webp"}
function th(i){return B+"t"+(i<9?"0":"")+(i+1)+".webp"}
function tk(n,p){try{window.ixTrack&&window.ixTrack(n,p||{})}catch(e){}}
function q(s,c){return(c||d).querySelector(s)}
var css=
".wrb{display:inline-flex;align-items:center;gap:7px;background:#0b0b0b;color:#fff!important;border-radius:999px;padding:7px 13px;font-weight:800;font-size:12px;letter-spacing:.04em;line-height:1;text-decoration:none!important;white-space:nowrap;position:relative;border:0}"+
".wrb:before{content:'';position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:linear-gradient(90deg,#b5ee3a,#f06fb0,#ff6a1a,#8b3dff);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}"+
".wrb i{font-style:normal;color:#b5ee3a}.wrb em{font-style:normal;font-size:10px;border:1px solid #b5ee3a;color:#b5ee3a;border-radius:999px;padding:2px 6px}"+
".wrb-li{display:inline-flex;align-items:center;vertical-align:middle;padding:0 12px}"+
"ul.nav-list .wrb-li{display:flex;padding:0}ul.nav-list .wrb{margin:10px 16px 6px;font-size:14px;padding:10px 16px}"+
".wrs{background:#060606;color:#fff;border-radius:22px;margin:28px auto;max-width:1200px;overflow:hidden;position:relative;padding:34px 0 30px}"+
".wrs-w{margin:0 16px}@media(min-width:1232px){.wrs-w{margin:0 auto;max-width:1200px}}"+
".wrs:before{content:'';position:absolute;inset:-40% -10% auto auto;width:70%;height:120%;background:radial-gradient(closest-side,rgba(139,61,255,.45),transparent),radial-gradient(closest-side at 70% 80%,rgba(255,106,26,.35),transparent);pointer-events:none}"+
".wrs-h{position:relative;padding:0 28px;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px}"+
".wrs-k{font-size:12px;font-weight:800;letter-spacing:.08em}.wrs-k i{font-style:normal;color:#b5ee3a}"+
".wrs h2{color:#fff;font-size:clamp(30px,5vw,52px);line-height:.95;font-weight:900;margin:8px 0 10px;text-transform:uppercase;letter-spacing:-.01em}"+
".wrs h2 b{background:linear-gradient(90deg,#b5ee3a,#f06fb0,#ff6a1a);-webkit-background-clip:text;background-clip:text;color:transparent}"+
".wrs p{color:#d6d6d6;margin:0;font-size:15px;max-width:440px}"+
".wrs-go{display:inline-flex;align-items:center;gap:8px;background:#b5ee3a;color:#0b0b0b!important;border:0;border-radius:999px;padding:13px 22px;font-weight:800;font-size:15px;cursor:pointer;text-decoration:none!important}"+
".wrs-go:hover{filter:brightness(1.07)}"+
".wrs-r{position:relative;display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:22px 28px 6px;scrollbar-width:none}.wrs-r::-webkit-scrollbar{display:none}"+
".wrs-r button{flex:0 0 auto;width:150px;aspect-ratio:4/5;border:0;padding:0;border-radius:12px;overflow:hidden;cursor:pointer;scroll-snap-align:start;background:#111;transition:transform .2s}"+
".wrs-r button:hover{transform:translateY(-3px)}.wrs-r img{width:100%;height:100%;object-fit:cover;display:block}"+
"@media(min-width:768px){.wrs-r button{width:180px}}"+
".wrv{position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;align-items:center;justify-content:center;touch-action:pan-y;-webkit-user-select:none;user-select:none}"+
".wrv[hidden]{display:none!important}"+
".wrv-f{position:relative;height:94dvh;width:min(100vw,52.875dvh);border-radius:16px;overflow:hidden;background:#000;color:#fff}"+
"@media(max-width:600px){.wrv-f{width:100vw;height:100dvh;border-radius:0}}"+
".wrv-bg{position:absolute;inset:-12%;background-size:cover;background-position:center;filter:blur(28px) brightness(.42) saturate(1.2);transform:scale(1.05);transition:background-image .2s}"+
".wrv-im{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;pointer-events:none}"+
".wrv-hd{position:absolute;top:0;left:0;right:0;z-index:3;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 18px;background:linear-gradient(rgba(0,0,0,.55),transparent);pointer-events:none}"+
".wrv-p{display:flex;gap:4px}"+
".wrv-p span{flex:1;height:2.5px;border-radius:3px;background:rgba(255,255,255,.32);overflow:hidden}.wrv-p span i{display:block;height:100%;width:0;background:#fff}"+
".wrv-p span.dn i{width:100%}"+
".wrv-u{display:flex;align-items:center;gap:9px;margin-top:11px}"+
".wrv-av{width:38px;height:38px;border-radius:50%;padding:2px;background:linear-gradient(45deg,#b5ee3a,#f06fb0,#ff6a1a,#8b3dff);flex:0 0 auto}"+
".wrv-av img{display:block;width:100%;height:100%;border-radius:50%;border:2px solid #000;object-fit:cover}"+
".wrv-u strong{font-size:14px;font-weight:700}.wrv-u small{font-size:13px;color:rgba(255,255,255,.7)}"+
".wrv-x{pointer-events:auto;margin-left:auto;width:38px;height:38px;border:0;background:none;color:#fff;font-size:30px;line-height:38px;cursor:pointer;padding:0}"+
".wrv-z{position:absolute;top:0;bottom:0;z-index:1;cursor:pointer}.wrv-zl{left:0;width:35%}.wrv-zr{right:0;width:65%}"+
".wrv-a{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:46px;height:46px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:26px;cursor:pointer;display:none}"+
"@media(min-width:900px){.wrv-a{display:block}}.wrv-al{left:calc(50% - 26.5dvh - 70px)}.wrv-ar{right:calc(50% - 26.5dvh - 70px)}"+
".wrv-c{position:absolute;left:0;right:0;bottom:0;z-index:3;display:flex;flex-direction:column;gap:10px;padding:18px 18px calc(20px + env(safe-area-inset-bottom,0px));background:linear-gradient(transparent,rgba(0,0,0,.6))}"+
".wrv-c a{border-radius:999px;padding:14px 20px;font-weight:800;font-size:15px;text-align:center;text-decoration:none!important}"+
".wrv-c .w1{background:#fff;color:#0b0b0b!important}.wrv-c .w2{border:1.5px solid #fff;color:#fff!important}"+
".wrv-c[data-on='0']{visibility:hidden;pointer-events:none}"+
"html.wrv-o,html.wrv-o body{overflow:hidden!important}";
var st=d.createElement("style");st.id="ixwrc";st.textContent=css;(d.head||d.documentElement).appendChild(st);

/* ---------- visor ---------- */
var V,cur=0,tm=null,t0=0,el=0,DUR=6500,paused=false,seen={};
function build(){
 if(V)return;
 V=d.createElement("div");V.className="wrv";V.hidden=true;V.setAttribute("role","dialog");V.setAttribute("aria-label","Inefable Wrapped 2026");
 var p="";for(var i=0;i<N;i++)p+="<span><i></i></span>";
 V.innerHTML='<button class="wrv-a wrv-al" aria-label="Anterior">‹</button><button class="wrv-a wrv-ar" aria-label="Siguiente">›</button>'+
 '<div class="wrv-f"><div class="wrv-bg"></div><img class="wrv-im" alt=""><div class="wrv-z wrv-zl"></div><div class="wrv-z wrv-zr"></div>'+
 '<div class="wrv-hd"><div class="wrv-p">'+p+'</div><div class="wrv-u"><span class="wrv-av"><img src="'+B2+'logo.webp" alt="Inefable"></span><strong>inefable muebles</strong><small>Wrapped 2026</small><button class="wrv-x" aria-label="Cerrar">×</button></div></div>'+
 '<div class="wrv-c" data-on="0"><a class="w1" href="https://wa.me/'+WA+'?text='+encodeURIComponent("¡Hola! Vi el Inefable Wrapped 2026 y quiero consultar por un mueble.")+'" target="_blank" rel="noopener">Escribinos por WhatsApp</a><a class="w2" href="/productos/">Ver la tienda</a></div></div>';
 d.body.appendChild(V);
 q(".wrv-x",V).onclick=close;
 q(".wrv-al",V).onclick=function(){go(cur-1)};q(".wrv-ar",V).onclick=function(){go(cur+1)};
 var zl=q(".wrv-zl",V),zr=q(".wrv-zr",V),f=q(".wrv-f",V),sx=0,sy=0,hd=0,mv=0;
 f.addEventListener("pointerdown",function(e){if(e.target.closest&&e.target.closest(".wrv-x,.wrv-c a"))return;sx=e.clientX;sy=e.clientY;mv=0;hd=setTimeout(function(){paused=true},180)});
 f.addEventListener("pointermove",function(e){if(Math.abs(e.clientX-sx)>12)mv=1});
 f.addEventListener("pointerup",function(e){clearTimeout(hd);if(e.target.closest&&e.target.closest(".wrv-x,.wrv-c a")){paused=false;return}var dx=e.clientX-sx,dy=e.clientY-sy,was=paused;paused=false;
  if(Math.abs(dy)>90&&Math.abs(dy)>Math.abs(dx)){if(dy>0)close();return}
  if(Math.abs(dx)>50){go(dx<0?cur+1:cur-1);return}
  if(was)return;
  if(e.target===zl)go(cur-1);else go(cur+1)});
 f.addEventListener("pointercancel",function(){clearTimeout(hd);paused=false});
 q(".wrv-c .w1",V).addEventListener("click",function(){tk("wrapped_whatsapp",{placa:cur+1})});
 q(".wrv-c .w2",V).addEventListener("click",function(){tk("wrapped_ver_tienda",{placa:cur+1})});
 d.addEventListener("keydown",function(e){if(V.hidden)return;if(e.key==="Escape")close();else if(e.key==="ArrowRight")go(cur+1);else if(e.key==="ArrowLeft")go(cur-1)});
 d.addEventListener("visibilitychange",function(){paused=d.hidden});
}
function bars(){var s=V.querySelectorAll(".wrv-p span");for(var i=0;i<N;i++){s[i].className=i<cur?"dn":"";s[i].firstChild.style.width=i<cur?"100%":"0"}}
function go(i){
 if(i<0)i=0;
 if(i>=N){close();return}
 cur=i;el=0;t0=performance.now();
 q(".wrv-bg",V).style.backgroundImage="url("+th(i)+")";q(".wrv-im",V).src=sv(i);q(".wrv-im",V).alt="Inefable Wrapped 2026, placa "+(i+1)+" de "+N;
 if(i+1<N){var p=new Image();p.src=sv(i+1)}
 bars();
 q(".wrv-c",V).setAttribute("data-on",i===N-1?"1":"0");
 if(!seen[i]){seen[i]=1;tk("wrapped_placa",{placa:i+1});if(i===N-1)tk("wrapped_completo",{})}
}
function loop(){
 if(!V||V.hidden){tm=null;return}
 var now=performance.now();
 if(paused||cur===N-1){t0=now-el}else{el=now-t0}
 var b=V.querySelectorAll(".wrv-p span i")[cur];if(b)b.style.width=(cur===N-1?100:Math.min(100,el/DUR*100))+"%";
 if(!paused&&cur<N-1&&el>=DUR){go(cur+1)}
 tm=requestAnimationFrame(loop);
}
function open(i,src){
 build();V.hidden=false;d.documentElement.classList.add("wrv-o");seen={};
 go(i||0);if(!tm)tm=requestAnimationFrame(loop);
 tk("wrapped_abrir",{origen:src||""});
 if(location.hash!=="#wrapped")try{history.replaceState(null,"",location.pathname+location.search+"#wrapped")}catch(e){}
}
function close(){
 if(!V||V.hidden)return;V.hidden=true;d.documentElement.classList.remove("wrv-o");
 if(location.hash==="#wrapped")try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
}
window.ixWrapped=open;

/* ---------- botón del menú (como el de Black Friday) ---------- */
function navBtn(cls){var li=d.createElement("li");li.className=cls+" wrb-li";li.innerHTML='<a class="wrb" href="/#wrapped" aria-label="Inefable Wrapped 2026">INEFABLE <i>WRAPPED</i> <em>2026</em></a>';return li}
function after(ul){var a=[].slice.call(ul.children).filter(function(l){return l.tagName==="LI"&&/cocina/i.test(l.textContent)&&!/wrb-li|bft-li/.test(l.className)})[0];if(a)return a.nextSibling;var b=[].slice.call(ul.children).filter(function(l){return/dise/i.test(l.textContent)})[0];return b||null}
function nav(){
 var a=q("ul.js-nav-desktop-list");if(a&&!q(".wrb-li",a))a.insertBefore(navBtn("js-desktop-nav-item js-nav-main-item nav-main-item nav-item-desktop nav-item"),after(a));
 var o=q("ul.nav-list");if(o&&!q(".wrb-li",o))o.insertBefore(navBtn("nav-item"),after(o));
}

/* ---------- sección del inicio ---------- */
function hero(){var a=[].slice.call(d.querySelectorAll(".section-banners-home")),r=a.filter(function(e){return/reseñas/i.test(e.textContent)})[0];if(r){var n=r.nextElementSibling;if(n&&/más reseñas/i.test(n.textContent)&&!n.classList.contains("wrs-w"))return n;return r}return a.filter(function(e){return q(".js-home-banner-promotional",e)})[0]||a[0]||null}
function home(){
 if(location.pathname!=="/")return;
 var s=q(".ig2")||hero();if(!s)return; // Wrapped abajo de todo (pedido de Astor 11/12/2026)
 var ex=q(".wrs-w");if(ex){if(ex.previousElementSibling!==s)s.insertAdjacentElement("afterend",ex);return}
 var r="";for(var i=0;i<N;i++)r+='<button type="button" data-i="'+i+'" aria-label="Ver placa '+(i+1)+'"><img loading="lazy" src="'+th(i)+'" alt="" width="400" height="500"></button>';
 var w=d.createElement("div");w.className="wrs-w";
 w.innerHTML='<section class="wrs" aria-label="Inefable Wrapped 2026"><div class="wrs-h"><div><div class="wrs-k">INEFABLE <i>WRAPPED</i> · 2026</div><h2>Resumen del año <b>Inefable</b></h2><p>Lo que eligieron nuestros clientes en 2026, en 11 placas: el mueble del año, el combo más pedido, nuestro mes más fuerte y mucho más.</p></div><button type="button" class="wrs-go">Ver el Wrapped <span aria-hidden="true">→</span></button></div><div class="wrs-r">'+r+'</div></section>';
 s.insertAdjacentElement("afterend",w);
 q(".wrs-go",w).onclick=function(){open(0,"inicio_boton")};
 [].forEach.call(w.querySelectorAll(".wrs-r button"),function(b){b.onclick=function(){open(+b.getAttribute("data-i"),"inicio_miniatura")}});
}

/* ---------- arranque ---------- */
d.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a.wrb");if(!a)return;tk("wrapped_menu",{});if(location.pathname==="/"){e.preventDefault();var m=a.closest("#nav-hamburger"),c=m&&q(".js-modal-close",m);if(c)c.click();open(0,"menu")}},true);
addEventListener("hashchange",function(){if(location.hash==="#wrapped")open(0,"enlace")});
var k=0,iv=setInterval(function(){nav();home();if(++k>60)clearInterval(iv)},500);
function boot(){nav();home();if(location.hash==="#wrapped")open(0,location.pathname==="/"&&d.referrer.indexOf(location.host)>0?"menu":"enlace")}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",boot);else boot();
})();
