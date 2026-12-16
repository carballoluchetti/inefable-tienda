;(function(){
// Celular: mientras se ve el cartel de cookies, el botón de WhatsApp sube para no tapar "Entendido".
var k=0,iv=setInterval(function(){var b=document.querySelector(".js-notification-cookie-banner"),v=!!(b&&getComputedStyle(b).display!=="none"&&b.getBoundingClientRect().height>0);document.body&&document.body.classList.toggle("ck-show",v);if(++k>600)clearInterval(iv)},500);
})();
