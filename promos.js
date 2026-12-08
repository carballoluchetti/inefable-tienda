;(function(){
// CALENDARIO DE PROMOS de la franja de arriba (home-banner-promotional). Se prende y apaga sola, con la hora de Argentina.
// - Fechas de regalo (Navidad, Día de la Madre, Día del Padre): la fecha límite de pedido se calcula sola con los plazos de entrega
//   (10 días hábiles en general, 7 en la línea Living) para que llegue el día anterior. Se anuncia desde 3 semanas antes del límite.
//   Primero "PEDÍ HASTA EL …" y, pasado el límite general, "LÍNEA LIVING: PEDÍ HASTA EL …".
// - Fin de año (26 al 31/12) y las fechas fijas de ESP (Hot Sale, Cyber, Black Friday: Tiendanube/CACE las anuncian cada año).
// - Sin promo: la franja normal. Hasta el 31/01/2027 se fuerza la normal para tapar la regla vieja del 9/12 que quedó en el CSS del panel.
// Días hábiles: lunes a viernes, sin feriados nacionales (lista FER) ni 24 y 31 de diciembre. Revisar FER cada año.
var FER="2026-12-08 2026-12-25 2027-01-01 2027-02-08 2027-02-09 2027-03-24 2027-03-25 2027-03-26 2027-04-02 2027-05-01 2027-05-25 2027-06-20 2027-06-21 2027-07-09 2027-08-16 2027-10-11 2027-11-22 2027-12-08 2027-12-25";
var ESP=[ // fechas especiales a mano: {desde:"AAAA-MM-DD",hasta:"AAAA-MM-DD",txt:"TEXTO EN MAYÚSCULAS"}
];
var FINAÑO="FIN DE AÑO: ESTRENÁ MUEBLES EN ENERO";
var NORMAL_HASTA="2027-01-31";
var DIAS=["DOMINGO","LUNES","MARTES","MIÉRCOLES","JUEVES","VIERNES","SÁBADO"];
function ymd(x){return x.getUTCFullYear()+"-"+("0"+(x.getUTCMonth()+1)).slice(-2)+"-"+("0"+x.getUTCDate()).slice(-2)}
function D(a,m,d){return new Date(Date.UTC(a,m-1,d))}
function mas(x,n){return new Date(x.getTime()+n*864e5)}
function habil(x){var w=x.getUTCDay(),s=ymd(x);return w>0&&w<6&&FER.indexOf(s)<0&&!/-12-(24|31)$/.test(s)}
// último día para pedir: N días hábiles después del pedido tiene que estar entregado el día "llega"
function limite(llega,n){var x=llega;while(!habil(x))x=mas(x,-1);for(var i=1;i<n;i++){x=mas(x,-1);while(!habil(x))x=mas(x,-1)}x=mas(x,-1);while(!habil(x))x=mas(x,-1);return x}
function domingo3(a,m){var x=D(a,m,1);while(x.getUTCDay())x=mas(x,1);return mas(x,14)}
function fmt(x){return DIAS[x.getUTCDay()]+" "+x.getUTCDate()+"/"+(x.getUTCMonth()+1)}
window.ixPromo=function(ahora){
  var hoy=new Date(ahora-3*36e5),h=ymd(hoy),a=hoy.getUTCFullYear(),r=null;
  ESP.forEach(function(e){if(!r&&h>=e.desde&&h<=e.hasta)r={txt:e.txt}});
  if(r)return r;
  [a,a+1].forEach(function(y){[["DE NAVIDAD",D(y,12,25)],["DEL DÍA DE LA MADRE",domingo3(y,10)],["DEL DÍA DEL PADRE",domingo3(y,6)]].forEach(function(f){
    if(r)return;var llega=mas(f[1],-1),j=limite(llega,10),l=limite(llega,7);
    if(h>=ymd(mas(j,-21))&&h<=ymd(j))r={txt:"PEDÍ HASTA EL "+fmt(j)+" Y TE LLEGA ANTES "+f[0]};
    else if(h>ymd(j)&&h<=ymd(l))r={txt:"LÍNEA LIVING: PEDÍ HASTA EL "+fmt(l)+" Y TE LLEGA ANTES "+f[0]};
  })});
  if(!r&&/-12-(2[6-9]|3[01])$/.test(h))r={txt:FINAÑO};
  if(!r&&h<=NORMAL_HASTA)r={txt:"",normal:1};
  return r;
};
var p=window.ixPromo(Date.now());if(!p)return;
var b="   •   ",m=(p.txt?p.txt+b:"")+"25% DE DESCUENTO EN EFECTIVO"+b+"LOS MUEBLES SE ENTREGAN ARMADOS"+b,s=m+m+m+m;
var col=p.normal?"background:#f6ede4!important;color:#1b1b1b!important":"background:#1e4434!important;color:#f3dfae!important";
var st=document.createElement("style");st.id="ixnav";st.textContent='html body section[data-store="home-banner-promotional"]::before,html body [data-store="home-banner-promotional"]::before{content:"'+s+'"!important;'+col+'}';(document.head||document.documentElement).appendChild(st);
})();
