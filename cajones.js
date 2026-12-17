;(function(){
// 17/12/2026 — Inicio: sección "Mirá cómo abren sus cajones" (de la maqueta del inicio nuevo).
// Un mueble en 3D (el mismo armador que el diseñador y "Ver en 3D"): el cliente desliza el dedo y se abren cajones y puertas.
// Es una segunda pestaña dentro de "Diseñá tu mueble" (pedido de Astor: no sumar secciones). three.js se carga recién
// cuando el cliente toca la pestaña, y solo se dibuja mientras lo mueve.
var d=document;if(location.pathname!=="/"||d.querySelector(".ixcj-in"))return;
var T="";
var MODS=[
 {b:"Cómoda",t:"Cómoda 6 Cajones 1.60m",s:"comoda-6-cajones-grande",m:[160,75,40],col:0,pal:"J",u:"/productos/comoda-6-cajones-grande/",v:"Ver la cómoda",tx:["Deslizá el dedo para abrir los cajones.","Cajones amplios, de punta a punta del mueble.","Si querés, los pedís con correderas telescópicas: abren hasta el fondo.","La hacemos en tu medida y en tus colores, y te llega armada."]},
 {b:"Vajillero",t:"Vajillero Ares 1.40m",s:"vajillero-ares",m:[140,80,35],col:2,pal:"J",u:"/productos/vajillero-ares/",v:"Ver el vajillero",tx:["Deslizá el dedo para abrirlo.","Puertas y cajones para guardar toda la vajilla.","Lo hacemos en tu medida y en tus colores, y te llega armado."]},
 {b:"Rack",t:"Rack 34",s:"rack-34",m:[180,45,40],col:0,pal:"L",u:"/productos/rack-34/",v:"Ver el rack",tx:["Deslizá el dedo para abrirlo.","Lugar para guardar todo lo del living.","Lo hacemos en tu medida y en tus colores, y te llega armado."]},
 {b:"Mesa de luz",t:"Mesa de Luz 3 Cajones",s:"mesa-de-luz-3-cajones",m:[45,60,35],col:4,pal:"J",u:"/productos/mesa-de-luz-3-cajones/",v:"Ver la mesa de luz",tx:["Deslizá el dedo para abrir los cajones.","Tres cajones al lado de la cama.","La hacemos en tu medida y en tus colores, y te llega armada."]},
 {b:"Botinero",t:"Botinero Francia",s:"botinero-francia",m:[80,100,30],col:3,pal:"J",u:"/productos/botinero-francia/",v:"Ver el botinero",tx:["Deslizá el dedo para abrirlo.","Tus zapatillas ordenadas y a mano.","Lo hacemos en tu medida y en tus colores, y te llega armado."]},
 {b:"Placard",t:"Placard",s:"placard-2",m:[120,195,55],col:1,pal:"J",u:"/linea-habitacion/placard/",v:"Ver placards",tx:["Deslizá el dedo para abrirlo.","Puertas amplias y lugar para toda tu ropa.","Lo hacemos en tu medida y en tus colores, y te llega armado."]}];
// colores que se venden: [nombre, cuerpo, frente, tapa]
var PAL={J:[["Kendall y blanco","Kendall","Blanco"],["Blanco","Blanco","Blanco"],["Negro y blanco","Negro","Blanco"],["Todo Kendall","Kendall","Kendall"],["Wengue y blanco","Wengue","Blanco"],["Gris y blanco","Macadam","Blanco"]],
 L:[["Negro y Riviera","Negro","Negro","Riviera"],["Blanco","Blanco","Blanco"],["Negro","Negro","Negro"],["Riviera","Riviera","Riviera"],["Wengue","Wengue","Wengue"],["Larice","Larice","Larice"]]};
// en la compu se arrastra con el mouse
var MOUSE=window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches;
function txt(t){return MOUSE?t.replace("Deslizá el dedo sobre el mueble","Arrastrá el mueble con el mouse").replace("Deslizá el dedo","Arrastrá con el mouse"):t}
var HEX={Blanco:"#f3f1ec",Negro:"#2b2b2b",Wengue:"#4b382c",Riviera:"#bb9670",Larice:"#cdbba5",Kendall:"#d2bd9d",Macadam:"#858783"};
function circ(p){var a=HEX[p[1]],b=HEX[p[3]||p[2]];return '<i style="background:'+(a===b?a:"linear-gradient(135deg,"+a+" 50%,"+b+" 50%)")+'"></i>'}

function poner(){
 if(d.querySelector(".ixcj-in"))return true;
 var sec=d.querySelector(".dzh"),din=sec&&sec.querySelector(".dzh-in");if(!din)return false;
 if(typeof window.__ixKt!=="function"||typeof window.__ixThree!=="function")return false;
 // dos pestañas dentro de la misma sección: "Diseñá tu mueble" (lo de siempre) y el 3D que se abre
 var tabs=d.createElement("div");tabs.className="ixcj-tabs";tabs.setAttribute("role","tablist");
 tabs.innerHTML='<button type="button" role="tab" aria-selected="true" class="on" data-p="dz">Diseñá tu mueble</button><button type="button" role="tab" aria-selected="false" data-p="cj">Mirá cómo se abre</button>';
 var s=d.createElement("div");s.className="ixcj-in";s.hidden=true;s.setAttribute("role","tabpanel");
 s.innerHTML='<div class="ixcj-top"><p class="ixcj-k" id="ixcjK">Cómoda 6 Cajones · en 3D</p><h2 id="ixcjH">Mirá cómo abren sus cajones</h2></div>'+
  '<div class="ixcj-mods">'+MODS.map(function(o,i){return '<button type="button" data-i="'+i+'"'+(i?"":' class="on"')+'>'+o.b+'</button>'}).join("")+'</div>'+
  '<div class="ixcj-esc"><div class="ixcj-hint">'+txt("Deslizá el dedo sobre el mueble para abrirlo")+' <i>→</i></div><div class="ixcj-ld">Cargando 3D…</div></div>'+
  '<div class="ixcj-pie"><div class="ixcj-sw"></div><div class="ixcj-cn">Colores: <b></b></div><p class="ixcj-tx">'+txt(MODS[0].tx[0])+'</p>'+
  '<div class="ixcj-bts"><a class="ixcj-bt p" href="/disena-tu-mueble/?m='+MODS[0].s+'">Diseñá el tuyo</a><a class="ixcj-bt ixcj-ver" href="'+MODS[0].u+'">'+MODS[0].v+'</a></div></div>';
 sec.classList.add("ixcj-sec");sec.insertBefore(tabs,din);din.after(s);
 var cargado=false;
 tabs.addEventListener("click",function(e){var bt=e.target.closest("button");if(!bt)return;var cj=bt.dataset.p==="cj";
  [].forEach.call(tabs.children,function(x){var on=x===bt;x.classList.toggle("on",on);x.setAttribute("aria-selected",on?"true":"false")});
  din.hidden=cj;s.hidden=!cj;
  var v=din.querySelector("video");if(v&&cj)try{v.pause()}catch(x){}
  if(cj&&!cargado){cargado=true;window.__ixThree().then(function(E){try{iniciar(s,E)}catch(x){fallo(s)}},function(){fallo(s)})}
  });
 return true;
}
function fallo(s){var l=s.querySelector(".ixcj-ld");if(l)l.textContent="No pudimos cargar el 3D en este dispositivo."}

function iniciar(s,E){
 var c0=d.createElement("canvas");if(!(c0.getContext("webgl")||c0.getContext("experimental-webgl")))return fallo(s);
 var q=function(x){return s.querySelector(x)},box=q(".ixcj-esc"),Wd=function(){return box.clientWidth},Hd=function(){return box.clientHeight};
 var r=new E.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(2,devicePixelRatio));r.setSize(Wd(),Hd());r.outputEncoding=E.sRGBEncoding;r.shadowMap.enabled=true;r.shadowMap.type=E.PCFSoftShadowMap;box.insertBefore(r.domElement,box.firstChild);
 var ld=q(".ixcj-ld");if(ld)ld.remove();
 var sc=new E.Scene(),cam=new E.PerspectiveCamera(30,Wd()/Hd(),.1,60);
 sc.add(new E.HemisphereLight(0xfff8ee,0x9c8670,.8));
 var sol=new E.DirectionalLight(0xffffff,.8);sol.position.set(2.5,4,3.5);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);sol.shadow.camera.left=-2;sol.shadow.camera.right=2;sol.shadow.camera.top=2.5;sol.shadow.camera.bottom=-2;sc.add(sol);
 var piso=new E.Mesh(new E.PlaneGeometry(12,12),new E.ShadowMaterial({opacity:.16}));piso.rotation.x=-Math.PI/2;piso.receiveShadow=true;sc.add(piso);
 var piv=new E.Group();sc.add(piv);
 var mod=null,mov=[],tam=new E.Vector3(),dist=1,nd=0,cur=0,col=0,val=0,ultV=-1,dib=1,visible=false,corre=false,hasta=0;
 // las texturas de madera llegan después del primer dibujo: al cargar, se vuelve a dibujar
 var lm=E.DefaultLoadingManager,prevOL=lm.onLoad;lm.onLoad=function(){try{prevOL&&prevOL.apply(this,arguments)}catch(x){}arrancar()};
 function encuadre(){var vf=cam.fov*Math.PI/360,hf=Math.atan(Math.tan(vf)*cam.aspect),an=Math.hypot(tam.x,tam.z+.5)*1.08,al=tam.y+.35;return Math.max(al/2/Math.tan(vf),an/2/Math.tan(hf))*1.08+tam.z*.6}
 function mover(x,A){var b=x.o;x.k==="s"?b.position.x=x.x+A*x.dx:x.k==="d"?b.position.z=x.z+A*x.d*1.45:x.k==="pl"?b.rotation.y=-A*1.65:x.k==="pr"?b.rotation.y=A*1.65:x.k==="f"?b.rotation.x=A*1.3:x.k==="b"?b.rotation.x=A*.6:(x.k==="F"||x.k==="G")&&(b.rotation.x=-A*1.15)}
 function pintarCol(){var o=MODS[cur];q(".ixcj-sw").innerHTML=PAL[o.pal].map(function(p,i){return '<button type="button" data-c="'+i+'" aria-label="'+p[0]+'"'+(i===col?' class="on"':"")+'>'+circ(p)+'</button>'}).join("")}
 function armar(){
  var o=MODS[cur],p=PAL[o.pal][col];if(mod)piv.remove(mod);
  var m=window.__ixKt(E,o.s,o.m[0],o.m[1],o.m[2],p[3]?{cb:p[1],cf:p[2],ct:p[3]}:{cb:p[1],cf:p[2]});if(m.dg&&m.dg.parent)m.dg.parent.remove(m.dg);
  m.g.traverse(function(x){if(x.isMesh)x.castShadow=x.receiveShadow=true});
  var bb=new E.Box3().setFromObject(m.g),cen=bb.getCenter(new E.Vector3());bb.getSize(tam);m.g.position.x-=cen.x;m.g.position.z-=cen.z;piv.add(m.g);mod=m.g;
  mov=m.movers.map(function(x){return {x:x,y:new E.Box3().setFromObject(x.o).getCenter(new E.Vector3())}}).sort(function(a,b){return (Math.round((b.y.y-a.y.y)*50))||(a.y.x-b.y.x)}).map(function(c){return c.x});
  nd=mov.filter(function(x){return x.k==="d"}).length;
  q("#ixcjK").textContent=o.t+" · en 3D";
  q("#ixcjH").textContent=nd===mov.length?"Mirá cómo abren sus cajones":nd===0?"Mirá cómo abren sus puertas":"Mirá cómo se abre";
  var v=q(".ixcj-ver");v.textContent=o.v;v.href=o.u;q(".ixcj-bt.p").href="/disena-tu-mueble/?m="+o.s;q(".ixcj-cn b").textContent=p[0];
  [].forEach.call(q(".ixcj-sw").children,function(x,i){x.classList.toggle("on",i===col)});
  dist=encuadre();val=0;ultV=-1;dib=1;arrancar();
 }
 function elegir(i){cur=i;col=MODS[i].col;pintarCol();[].forEach.call(q(".ixcj-mods").children,function(x,k){x.classList.toggle("on",k===i)});armar()}
 q(".ixcj-mods").addEventListener("click",function(e){var b=e.target.closest("button");if(b)elegir(+b.dataset.i)});
 q(".ixcj-sw").addEventListener("click",function(e){var b=e.target.closest("button");if(b){col=+b.dataset.c;armar()}});
 // deslizar el dedo sobre el mueble: a la derecha abre, a la izquierda cierra (subir y bajar sigue moviendo la página)
 var px=null,py=null,v0=0,horiz=null,tocado=false;
 box.addEventListener("pointerdown",function(e){px=e.clientX;py=e.clientY;v0=val;horiz=null});
 addEventListener("pointermove",function(e){if(px===null)return;var dx=e.clientX-px,dy=e.clientY-py;
  if(horiz===null&&Math.hypot(dx,dy)>6)horiz=Math.abs(dx)>Math.abs(dy);
  if(horiz){if(!tocado){tocado=true;q(".ixcj-hint").classList.add("off")}box.classList.add("arr");val=Math.min(1,Math.max(0,v0+dx/(Wd()*.7)));arrancar()}});
 function soltar(){px=null;box.classList.remove("arr")}addEventListener("pointerup",soltar);addEventListener("pointercancel",soltar);
 function loop(){
  if(!visible){corre=false;return}
  if(val!==ultV){ultV=val;var n=mov.length;
   mov.forEach(function(c,i){var a=Math.min(1,Math.max(0,val*n-i)),e=a<.5?2*a*a:1-Math.pow(-2*a+2,2)/2;mover(c,e)});
   var tx=MODS[cur].tx;q(".ixcj-tx").textContent=txt(tx[Math.min(tx.length-1,Math.floor(val*tx.length*.999))]);dib=1}
  if(dib){dib=0;var soloCaj=nd===mov.length;piv.rotation.y=soloCaj?-.28:-.14;
   var dir=new E.Vector3(.16,.5,1).normalize().multiplyScalar(dist);cam.position.copy(dir).add(new E.Vector3(0,tam.y/2,0));cam.lookAt(0,tam.y*.5,0);r.render(sc,cam)}
  if(px===null&&val===ultV&&performance.now()>hasta){corre=false;return} // quieto: no gasta batería
  dib=1;
  requestAnimationFrame(loop)}
 function arrancar(){dib=1;hasta=performance.now()+2500;if(!corre&&visible){corre=true;requestAnimationFrame(loop)}}
 new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)arrancar()},{threshold:.05}).observe(box);
 if("ResizeObserver"in window)new ResizeObserver(function(){r.setSize(Wd(),Hd());cam.aspect=Wd()/Hd();cam.updateProjectionMatrix();dist=encuadre();arrancar()}).observe(box);
 elegir(0);
}
ixVigilar(poner,{seg:10});
})();
