// Arma ix.js e ix.css juntando los archivos sueltos EN ESTE ORDEN.
// Los archivos sueltos son la fuente: se edita el archivo suelto y después se corre `node armar.js`.
// (ix.js / ix.css no se editan a mano.)
var fs = require("fs");
var JS = [
  "comun.js",         // ixVigilar: ayuda para tareas que antes se repetían para siempre
  "sello-viejo.js",   // lo que estaba pegado en "Código de sello personalizado" (botón WhatsApp, barra Comprar, Instagram, números, Más vendido, videos)
  "ix-base.js",       // el código base de la tienda (calculadora, 3D, combos, reseñas, etc.)
  "track.js", "cartbar.js", "promos.js", "wrapped.js", "wa-cookies.js", "sena-carrito.js",
  "busqueda.js", "contadores.js",
  "mejoras-1012.js", "mejoras-1112.js", "mejoras-1312.js", "mejoras-1412.js", "mejoras-1512.js", "mejoras-1612.js",
  "fiestas.js",
  "cajones.js",       // inicio: "Mirá cómo abren sus cajones" (17/12/2026)
  "mejoras-1712.js", "mejoras-2212.js"
];
var CSS = [
  "sello-viejo.css", "ix-base.css",
  "mejoras-1012.css", "mejoras-1112.css", "mejoras-1312.css", "mejoras-1412.css", "mejoras-1512.css", "mejoras-1612.css",
  "fiestas.css",
  "cajones.css",
  "mejoras-1712.css", "mejoras-2212.css"
];
function juntar(lista) {
  return lista.filter(function (f) { return fs.existsSync(f); }).map(function (f) {
    return "/* ===== " + f + " ===== */\n" + fs.readFileSync(f, "utf8").replace(/\r/g, "").replace(/\s+$/, "") + "\n";
  }).join("\n");
}
var js = juntar(JS), css = juntar(CSS);
fs.writeFileSync("ix.js", js);
fs.writeFileSync("ix.css", css);
console.log("ix.js", js.length, "bytes · ix.css", css.length, "bytes");
