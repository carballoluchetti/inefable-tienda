;(function(){
// Franja de Navidad (se cambia sola, hora de Argentina): hasta el 9/12 → todos los muebles; 10 al 14/12 → solo línea Living (5 a 7 días hábiles);
// desde el 15/12 → franja normal. Pisa la regla con la fecha 9/12 que está en el CSS del panel de Tiendanube (no se apaga sola). Hasta el 31/01/2027.
var t=Date.now(),AR=function(d,m,a){return Date.UTC(a||2026,m-1,d,3,0,0)};
if(t>=AR(31,1,2027))return;
var b="   •   ",fin=t>=AR(15,12),liv=t>=AR(10,12),m=(fin?"":(liv?"LÍNEA LIVING: PEDÍ HASTA EL LUNES 14/12 Y TE LLEGA ANTES DE NAVIDAD":"PEDÍ HASTA EL MIÉRCOLES 9/12 Y TE LLEGA ANTES DE NAVIDAD")+b)+"25% DE DESCUENTO EN EFECTIVO"+b+"LOS MUEBLES SE ENTREGAN ARMADOS"+b,s=m+m+m+m;
var col=fin?"background:#f6ede4!important;color:#1b1b1b!important":"background:#1e4434!important;color:#f3dfae!important";
var st=document.createElement("style");st.id="ixnav";st.textContent='html body section[data-store="home-banner-promotional"]::before,html body [data-store="home-banner-promotional"]::before{content:"'+s+'"!important;'+col+'}';(document.head||document.documentElement).appendChild(st);
})();
