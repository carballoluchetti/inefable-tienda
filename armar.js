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
  "mejoras-1712.js", "mejoras-2212.js", "mejoras-2312.js",
  "anio-nuevo.js",     // festejo del 1 y 2/1/2027
  "aviso-aumento.js"   // aviso del 1 al 10/1/2027
];
var CSS = [
  "sello-viejo.css", "ix-base.css",
  "mejoras-1012.css", "mejoras-1112.css", "mejoras-1312.css", "mejoras-1412.css", "mejoras-1512.css", "mejoras-1612.css",
  "fiestas.css",
  "cajones.css",
  "mejoras-1712.css", "mejoras-2212.css", "mejoras-2312.css",
  "anio-nuevo.css",
  "aviso-aumento.css"
];
function juntar(lista) {
  return lista.filter(function (f) { return fs.existsSync(f); }).map(function (f) {
    return "/* ===== " + f + " ===== */\n" + fs.readFileSync(f, "utf8").replace(/\r/g, "").replace(/\s+$/, "") + "\n";
  }).join("\n");
}
// Los efectos de mouse (:hover) se dejan solo para computadora: en el celular quedaban "pegados" después de tocar.
function partir(t) {
  var r = [], n = 0, a = "";
  t.split("").forEach(function (c) { if (c === "(" || c === "[") n++; if (c === ")" || c === "]") n--; if (c === "," && !n) { r.push(a); a = "" } else a += c });
  return r.concat(a).map(function (x) { return x.trim() });
}
function soloMouse(css, dentro) {
  var out = "", i = 0;
  while (i < css.length) {
    var j = i;
    while (j < css.length && css[j] !== "{" && css[j] !== ";") { if (css.substr(j, 2) === "/*") j = css.indexOf("*/", j) + 2; else j++ }
    if (j >= css.length) return out + css.slice(i);
    if (css[j] === ";") { out += css.slice(i, j + 1); i = j + 1; continue }
    var k = j + 1, n = 1;
    while (n) { if (css.substr(k, 2) === "/*") { k = css.indexOf("*/", k) + 2; continue } if (css[k] === "{") n++; if (css[k] === "}") n--; k++ }
    var cab = css.slice(i, j), sel = cab.replace(/\/\*[\s\S]*?\*\//g, "").trim(), cuerpo = css.slice(j + 1, k - 1);
    if (/^@(media|supports)/.test(sel)) out += cab + "{" + soloMouse(cuerpo, dentro || /hover/.test(sel)) + "}";
    else if (sel[0] === "@" || dentro || sel.indexOf(":hover") < 0 || /:not\([^)]*:hover/.test(sel)) out += css.slice(i, k);
    else {
      var p = partir(sel), m = p.filter(function (x) { return x.indexOf(":hover") >= 0 }), o = p.filter(function (x) { return x.indexOf(":hover") < 0 });
      out += "\n" + (o.length ? o.join(",") + "{" + cuerpo + "}\n" : "") + "@media (hover:hover) and (pointer:fine){" + m.join(",") + "{" + cuerpo + "}}";
    }
    i = k;
  }
  return out;
}
var js = juntar(JS), css = soloMouse(juntar(CSS));
fs.writeFileSync("ix.js", js);
fs.writeFileSync("ix.css", css);
console.log("ix.js", js.length, "bytes · ix.css", css.length, "bytes");
