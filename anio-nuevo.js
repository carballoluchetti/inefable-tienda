;(function(){
// Festejo de Año Nuevo (Astor, 31/12/2026): fuegos artificiales y "¡Feliz 2027!" al entrar al inicio.
// Del 1/1/2027 a las 00:00 al 2/1/2027 inclusive (hora de Argentina); si alguien ya está en el inicio a las 00, le sale en ese momento.
// Una vez por día por persona, dura unos 4 segundos. Va por encima, sin tapar: la tienda se ve y se puede tocar.
var ahora=Date.now(),d=document,local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if(!d.body||!d.body.classList.contains("template-home"))return;
var falta=local?0:Date.parse("2027-01-01T00:00:00-03:00")-ahora;
if(falta>6*36e5||(!local&&ahora>=Date.parse("2027-01-03T00:00:00-03:00")))return;if(falta<0)falta=0;
if(/abrir=/.test(location.search)||location.hash.length>1)return; // vino a algo puntual (test, 3D, stock)
var K="ixanio27",dia=new Date(ahora+falta-3*36e5).toISOString().slice(0,10);
try{if(!local&&localStorage.getItem(K)===dia)return}catch(e){}
var quieto=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function empezar(){
  if(d.hidden){d.addEventListener("visibilitychange",empezar,{once:true});return}
  if(d.querySelector(".an-w")||scrollY>200)return;
  try{localStorage.setItem(K,dia)}catch(e){}
  var w=d.createElement("div");w.className="an-w";w.setAttribute("role","status");
  w.innerHTML='<canvas aria-hidden="true"></canvas><p class="an-t"><span>¡Feliz</span> <b>2027!</b></p>';
  d.body.appendChild(w);
  var fin=0;function cerrar(){if(fin)return;fin=1;w.classList.remove("an-on");setTimeout(function(){fin=2;w.remove()},700)}
  requestAnimationFrame(function(){requestAnimationFrame(function(){w.classList.add("an-on")})});
  setTimeout(cerrar,quieto?3000:3900);
  if(quieto)return;
  var c=w.firstChild,x=c.getContext("2d"),W,H,R=Math.min(window.devicePixelRatio||1,2),P=[],S=[],t0=performance.now(),ult=t0,prox=0,n=0;
  function med(){W=w.clientWidth;H=w.clientHeight;c.width=W*R;c.height=H*R;x.setTransform(R,0,0,R,0,0)}med();addEventListener("resize",med);
  var COL=[["#ffb514","#fff1c2"],["#ff5a3c","#ffd9a8"],["#ffffff","#ffe08a"],["#19b89a","#d6fff4"],["#ff8a1f","#fff1c2"]];
  // lugares fijos para que siempre quede parejo y sin tapar el saludo
  var LUG=[[.22,.2],[.78,.16],[.5,.56],[.14,.52],[.86,.48],[.36,.1],[.7,.7],[.26,.74],[.88,.26],[.5,.12]];
  function tirar(){var l=LUG[n%LUG.length],px=W*l[0],py=H*l[1];S.push({x:px+(Math.random()-.5)*60,x1:px,y:H,y1:py,t:0,c:COL[n%COL.length]});n++}
  function abrir(s){var k=W<768?64:96,v=Math.min(W,H)*(W<768?.62:.5);
    for(var i=0;i<k;i++){var a=i/k*6.283+Math.random()*.08,z=v*(i%3?1:.55)*(.88+Math.random()*.2);P.push({x:s.x1,y:s.y1,vx:Math.cos(a)*z,vy:Math.sin(a)*z,l:0,m:.95+Math.random()*.5,c:s.c[i%3?0:1],g:i%3?2.6:2})}}
  (function cuadro(t){
    if(fin===2){removeEventListener("resize",med);return}
    var dt=Math.min((t-ult)/1000||0,.04),T=t-t0;ult=t;
    if(!fin&&T>prox&&T<2300){tirar();tirar();prox=T+380}
    x.globalCompositeOperation="destination-out";x.fillStyle="rgba(0,0,0,"+Math.min(1,dt*7)+")";x.fillRect(0,0,W,H);
    x.globalCompositeOperation="source-over";
    S=S.filter(function(s){s.t+=dt/.45;var e=1-Math.pow(1-Math.min(s.t,1),2),y=s.y+(s.y1-s.y)*e,X=s.x+(s.x1-s.x)*e;
      x.globalAlpha=.9;x.strokeStyle=s.c[1];x.lineWidth=2.4;x.lineCap="round";x.beginPath();x.moveTo(s.ax||X,s.ay||y);x.lineTo(X,y+.1);x.stroke();s.ax=X;s.ay=y;if(s.t>=1){abrir(s);return false}return true});
    P=P.filter(function(p){p.l+=dt;if(p.l>p.m)return false;var f=Math.exp(-2.6*dt);p.vx*=f;p.vy=p.vy*f+70*dt;var ox=p.x,oy=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;
      var q=1-p.l/p.m;x.globalAlpha=q<.35?q*(.6+Math.random()*2):1;x.strokeStyle=p.c;x.lineWidth=p.g;x.lineCap="round";x.beginPath();x.moveTo(ox,oy);x.lineTo(p.x+.1,p.y);x.stroke();return true});
    x.globalAlpha=1;requestAnimationFrame(cuadro)})(t0);
}
setTimeout(empezar,falta+700);
})();
