;(function(){
// Celular: mientras se ve el cartel de cookies, el botón de WhatsApp y la barra "Comprar" de la ficha suben para no tapar "Entendido".
// body.ck-show = el cartel está a la vista; --ckh = su alto (16/12/2026: antes se revisaba cada medio segundo durante 5 minutos).
function chk(){var b=document.querySelector(".js-notification-cookie-banner"),h=b&&getComputedStyle(b).display!=="none"?b.getBoundingClientRect().height:0,v=h>0;
 if(!document.body)return;document.body.classList.toggle("ck-show",v);var nv=v?Math.round(h)+"px":"0px";if(document.documentElement.style.getPropertyValue("--ckh")!==nv)document.documentElement.style.setProperty("--ckh",nv)}
ixVigilar(chk,{seg:15});addEventListener("resize",chk);
})();
