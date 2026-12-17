// Fiestas 2026: gorrito de Navidad en la esquina de la última E del logo. Se prende solo del 16/12 al 6/1 (hora de Argentina). Pedido de Astor 16/12/2026.
(function(){
var ar=new Date(Date.now()-3*3600e3),m=ar.getUTCMonth()+1,d=ar.getUTCDate();
if(!((m===12&&d>=16)||(m===1&&d<=6)))return;
var NG=0;function GORRO(){var n="fz"+(++NG),u=function(x){return 'url(#'+n+x+')'};return '<svg viewBox="0 0 120 120" aria-hidden="true"><defs>'+
 '<linearGradient id="'+n+'r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e5483b"/><stop offset=".5" stop-color="#c12d23"/><stop offset="1" stop-color="#861812"/></linearGradient>'+
 '<linearGradient id="'+n+'d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9241c"/><stop offset="1" stop-color="#6e110c"/></linearGradient>'+
 '<linearGradient id="'+n+'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f3eee6"/><stop offset="1" stop-color="#d6ccbd"/></linearGradient>'+
 '<radialGradient id="'+n+'p" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f1ebe1"/><stop offset="1" stop-color="#cfc4b4"/></radialGradient>'+
 '<filter id="'+n+'f" x="-15%" y="-25%" width="130%" height="150%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4.5" xChannelSelector="R" yChannelSelector="G"/></filter>'+
 '<filter id="'+n+'v" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="2" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .18 0"/><feComposite in2="SourceGraphic" operator="in" result="m"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="m"/></feMerge></filter>'+
 '</defs><g transform="rotate(20 47 70)">'+
 // cuerpo de terciopelo: sube, hace la punta y cae a la derecha
 '<path d="M16 66 C15 40 30 20 54 16 C75 13 92 25 98 45 C101 56 102 66 100 80 C95 66 89 56 81 50 C79 56 78 61 79 66 Z" fill="'+u("r")+'" filter="'+u("v")+'"/>'+
 '<path d="M81 50 C89 56 95 66 100 80 C101 64 99 50 93 38 C88 41 84 45 81 50 Z" fill="'+u("d")+'"/>'+
 '<path d="M28 64 C29 44 38 28 56 20 C44 33 40 48 41 64 Z" fill="#fff" opacity=".13"/>'+
 '<path d="M62 64 C63 50 67 38 77 29 C71 41 69 52 71 65 Z" fill="#000" opacity=".12"/>'+
 // pompón
 '<circle cx="100" cy="86" r="10.5" fill="'+u("p")+'" filter="'+u("f")+'"/>'+
 // borde de piel
 '<path d="M9 63 Q47 54 85 62 Q88 71 85 79 Q47 70 10 81 Q6 72 9 63 Z" fill="'+u("b")+'" filter="'+u("f")+'"/>'+
 '<path d="M12 76 Q47 66 84 73" stroke="#c9bdab" stroke-width="1.4" fill="none" opacity=".55" filter="'+u("f")+'"/>'+
 '</g></svg>'}
// ubica el gorro arriba de la última "E" según cómo se ve el logo (en el celular se muestra recortado)
function ubicar(i,g){if(!g)return;var w=i.clientWidth,h=i.clientHeight,nw=i.naturalWidth||480,nh=i.naturalHeight||480;if(!w||!h)return;
  var f=getComputedStyle(i).objectFit,sx=w/nw,sy=h/nh,ox=0,oy=0;
  if(f==="cover"||f==="contain"){var s=f==="cover"?Math.max(sx,sy):Math.min(sx,sy);sx=sy=s;ox=(w-nw*s)/2;oy=(h-nh*s)/2}
  var W=Math.max(20,118*sx),k=W/120;g.style.width=W+"px";g.style.left=(452*sx+ox-47*k)+"px";g.style.top=(188*sy+oy-70*k)+"px"}
function poner(){
  [].forEach.call(document.querySelectorAll("img.logo-img"),function(i){var w=i.parentNode,g;
    if(!w.classList.contains("fz-lw")){w=document.createElement("span");w.className="fz-lw";i.parentNode.insertBefore(w,i);w.appendChild(i);
      g=document.createElement("span");g.className="fz-g";g.innerHTML=GORRO();w.appendChild(g);
      if("ResizeObserver"in window)new ResizeObserver(function(){ubicar(i,w.querySelector(".fz-g"))}).observe(i);i.addEventListener("load",function(){ubicar(i,w.querySelector(".fz-g"))})}
    else g=w.querySelector(".fz-g");if(!g){g=document.createElement("span");g.className="fz-g";g.innerHTML=GORRO();w.appendChild(g)}ubicar(i,g)});
}

// guirnalda de pino con bolitas: arriba de las reseñas del inicio y arriba del pie de página
function guirnalda(W){var H=58,s="",rnd=function(a){a=Math.sin(a*12.9898)*43758.5453;return a-Math.floor(a)},verdes=["#2f5d3a","#3d7347","#24492d","#4f8656"];
  var y=function(x){var q=((x-W/2+160)%320+320)%320;return 10+(1-Math.cos(q/320*Math.PI*2))*4};
  for(var x=-6;x<W+6;x+=2.2){var yy=y(x);for(var k=0;k<3;k++){var r=rnd(x*3+k),a=(r-.5)*2.6+(k-1)*.9,L=7+r*6;s+='<line x1="'+x.toFixed(1)+'" y1="'+yy.toFixed(1)+'" x2="'+(x+Math.cos(a)*L).toFixed(1)+'" y2="'+(yy+Math.sin(a)*L).toFixed(1)+'" stroke="'+verdes[(k+Math.floor(r*4))%4]+'" stroke-width="1.3" stroke-linecap="round"/>'}}
  for(x=W/2%80;x<W;x+=80){var yb=y(x)+3;s+='<circle cx="'+(x-3)+'" cy="'+yb+'" r="2.3" fill="#b8372f"/><circle cx="'+(x+2)+'" cy="'+(yb+1.5)+'" r="2.3" fill="#c8443c"/><circle cx="'+x+'" cy="'+(yb-2)+'" r="2" fill="#a82a22"/>'}
  for(x=W/2%320;x<W;x+=320){var yo=y(x)+6,c=["#c9a24f","#b8372f","#d8c3a0"][Math.abs(Math.round((x-W/2)/320))%3];s+='<line x1="'+x+'" y1="'+yo+'" x2="'+x+'" y2="'+(yo+10)+'" stroke="#8a7350" stroke-width="1"/><rect x="'+(x-2.5)+'" y="'+(yo+9)+'" width="5" height="3" rx="1" fill="#c9a24f"/><circle cx="'+x+'" cy="'+(yo+18)+'" r="7" fill="'+c+'"/><circle cx="'+(x-2.5)+'" cy="'+(yo+15.5)+'" r="2" fill="#fff" opacity=".45"/>'}
  return '<svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'+s+'</svg>'}

var NM=0;function MONO(){var n="fzm"+(++NM),u=function(x){return 'url(#'+n+x+')'};return '<svg viewBox="0 0 60 50" aria-hidden="true"><defs>'+
 '<linearGradient id="'+n+'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ea5a4c"/><stop offset=".55" stop-color="#c22f25"/><stop offset="1" stop-color="#8a1812"/></linearGradient>'+
 '<radialGradient id="'+n+'i" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#5e0d09"/><stop offset="1" stop-color="#9d221a"/></radialGradient>'+
 '<linearGradient id="'+n+'t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3271f"/><stop offset="1" stop-color="#7d1510"/></linearGradient></defs>'+
 // cintas que caen
 '<path d="M27 25 C24 32 20 39 15 47 L21 45.5 L23.5 50 C26 42 28.5 34 30 26 Z" fill="'+u("t")+'"/>'+
 '<path d="M33 25 C36 32 40 39 45 47 L39 45.5 L36.5 50 C34 42 31.5 34 30 26 Z" fill="'+u("t")+'"/>'+
 // lazos
 '<path d="M29 22 C22 10 8 4 4 11 C0 18 6 29 29 26 Z" fill="'+u("a")+'"/>'+
 '<path d="M31 22 C38 10 52 4 56 11 C60 18 54 29 31 26 Z" fill="'+u("a")+'"/>'+
 // interior de los lazos (hueco)
 '<path d="M26 22.5 C20 15 12 12 10 15 C8.5 18 13 23 26 24 Z" fill="'+u("i")+'" opacity=".85"/>'+
 '<path d="M34 22.5 C40 15 48 12 50 15 C51.5 18 47 23 34 24 Z" fill="'+u("i")+'" opacity=".85"/>'+
 // brillo
 '<path d="M8 10 C13 6 20 9 25 15" stroke="#fff" stroke-width="1.6" fill="none" opacity=".35" stroke-linecap="round"/>'+
 '<path d="M52 10 C47 6 40 9 35 15" stroke="#fff" stroke-width="1.6" fill="none" opacity=".25" stroke-linecap="round"/>'+
 // nudo
 '<rect x="25" y="18.5" width="10" height="10" rx="3.5" fill="'+u("a")+'"/>'+
 '<path d="M27 20.5 C29 19.6 31 19.6 33 20.5" stroke="#fff" stroke-width="1" fill="none" opacity=".4"/>'+
 '</svg>'}
function extras(){
  [].forEach.call(document.querySelectorAll("header svg.cart-icon"),function(s){var a=s.parentNode;if(a.querySelector(".fz-mn"))return;var m=document.createElement("span");m.className="fz-mn";m.innerHTML=MONO();a.appendChild(m)});
  var h=document.querySelector(".js-products-featured-title");if(h&&!h.querySelector(".fz-es")){var t=h.lastChild;if(t&&t.nodeType===3){var tx=t.nodeValue.replace(/\s+$/,""),i=tx.lastIndexOf(" ")+1,nw=document.createElement("span");nw.style.whiteSpace="nowrap";nw.textContent=tx.slice(i);t.nodeValue=tx.slice(0,i);
    var e=document.createElement("span");e.className="fz-es";e.setAttribute("aria-hidden","true");e.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 1 L14.2 9.8 L23 12 L14.2 14.2 L12 23 L9.8 14.2 L1 12 L9.8 9.8 Z" fill="#d4a940"/></svg>';nw.appendChild(e);h.appendChild(nw)}}
  var fb=document.querySelector("footer .ftn-b > p");if(fb&&!document.querySelector(".fz-msj")){var p=document.createElement("p");p.className="fz-msj";p.innerHTML='¡Felices fiestas! 🎄 Gracias por elegirnos este año.';fb.parentNode.insertBefore(p,fb)}
}
// 17/12/2026: la guirnalda va ADENTRO de su sección (antes iba al lado y otro código reordenaba las secciones cada segundo: aparecía y desaparecía)
function ponerG(){[['[data-store="home-banner-news"]',"fz-gu-r"],["footer.js-footer, body>footer","fz-gu-f"]].forEach(function(p){var el=document.querySelector(p[0]);if(!el)return;var ya=document.querySelector("."+p[1]);if(ya&&ya.parentNode===el)return;if(ya)ya.remove();
  var g=document.createElement("div");g.className="fz-gu "+p[1];g.innerHTML=guirnalda(Math.max(2600,document.documentElement.clientWidth,screen.width||0));/* 18/12: ancha y centrada, así no queda cortada si la ventana se agranda o el zoom cambia */el.insertBefore(g,el.firstChild);el.classList.add("fz-con-"+p[1].slice(-1))})}
addEventListener("resize",poner);poner();ponerG();extras();var k=0,iv=setInterval(function(){poner();ponerG();extras();if(++k>30)clearInterval(iv)},1000);
})();
