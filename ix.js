/* ===== comun.js ===== */
;(function(){
// 16/12/2026: ayuda para las tareas que antes se repetían para siempre (setInterval cada 400–1500 ms).
// ixVigilar(fn): corre fn al empezar y unos segundos seguidos (por si la página termina de cargar tarde);
// después solo cuando algo cambia en la página (MutationObserver) o el cliente toca algo.
// Tope: como mucho 20 corridas cada 10 segundos, y nada mientras la pestaña está escondida.
// 21/12/2026: lo que toca el cliente (elegir medida, color…) corre siempre, aunque se haya llegado al tope: antes ese cambio se perdía
// y quedaba a la vista el precio de la medida anterior. Si el tope frena un cambio de la página, se hace apenas se libera.
if(window.ixVigilar)return;
// 22/12/2026 (tienda más liviana): ixCerca(el, fn, px) corre fn una sola vez, cuando la persona está por llegar a ese lugar de la página
// (px antes de que se vea). Si el lugar no existe, está escondido o el navegador es viejo, corre enseguida.
window.ixCerca=function(el,fn,px){
 if(!el||!("IntersectionObserver"in window)||!el.getClientRects().length)return fn();
 var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();fn()}},{rootMargin:(px||800)+"px 0px"});io.observe(el)};
window.ixVigilar=function(fn,o){o=o||{};
 var cada=o.cada||500,seg=o.seg||8,t0=Date.now(),pend=0,luego=0,t1,t2,n=0,ven=Date.now();
 function correr(){pend=0;if(document.hidden)return;var a=Date.now();if(a-ven>10000){ven=a;n=0}
  if(++n>20){if(!luego){luego=1;setTimeout(function(){luego=0;correr()},Math.max(200,ven+10050-a))}return}
  try{fn()}catch(e){}}
 function toco(){if(!document.hidden)try{fn()}catch(e){}}
 function pronto(){if(!pend){pend=1;setTimeout(correr,150)}}
 correr();
 var iv=setInterval(function(){correr();if(Date.now()-t0>seg*1000)clearInterval(iv)},cada);
 function obs(){var r=(typeof o.raiz==="string"?document.querySelector(o.raiz):o.raiz)||document.body;if(r&&"MutationObserver"in window)new MutationObserver(pronto).observe(r,{childList:true,subtree:true,characterData:true})}
 if(document.body)obs();else document.addEventListener("DOMContentLoaded",obs);
 ["click","change","input"].forEach(function(ev){document.addEventListener(ev,function(){clearTimeout(t1);clearTimeout(t2);t1=setTimeout(toco,300);t2=setTimeout(toco,1200)},true)});
 document.addEventListener("visibilitychange",pronto);
};
})();

/* ===== sello-viejo.js ===== */
// Código que estaba pegado en Tiendanube → "Código de sello personalizado" (copiado al repo el 16/12/2026).
// Sin: banners viejos con GIF, mapa de slides "toluca", autoplay de banners ni Black Friday.

// 1) Botón de WhatsApp, precios "efectivo", videos del inicio, "A medida", números (.ks), ficha (medidas, barra Comprar .sb)
(function () {
  var a = function (t, e) {
      return (e || document).querySelector(t);
    },
    f = function (t, e) {
      return [].slice.call((e || document).querySelectorAll(t));
    },
    De = "5491124684500",
    W = function (t) {
      return "https://wa.me/" + De + "?text=" + encodeURIComponent(t);
    },
    Z =
      '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3 29l7.3-1.9c1.8 1 3.8 1.5 5.8 1.5 7 0 12.7-5.7 12.7-12.6C28.8 8.6 23 3 16 3zm0 23.2c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4.3 1.1 1.2-4.2-.3-.4c-1-1.6-1.5-3.5-1.5-5.4C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26.2 16 26.2zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.9-1.7-2.2s0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.7 1.2 3.1 1.4 3.3c.2.2 2.3 3.5 5.6 4.9 2.8 1.1 3.3.9 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>',
    h = a('[data-store^="product-name-"]');
  h = h ? h.textContent.trim() : "";
  var N = function (t) {
    return t.replace(/(\d[\d.]*),(\d+)/, function (e, n, i) {
      var r = Math.round(parseFloat(n.replace(/\./g, "") + "." + i));
      return r.toLocaleString("es-AR");
    });
  };
  a(".wa-fl") ||
    document.body.insertAdjacentHTML(
      "beforeend",
      '<a class="wa-fl" target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp" href="' +
        W(h ? '¡Hola! Tengo una consulta sobre "' + h + '".' : "¡Hola! Tengo una consulta.") +
        '">' +
        Z +
        "</a>",
    );
  var ne = function () {
      f(".js-item-product .js-payment-discount-price-product-container:not([data-ef])").forEach(function (t) {
        var e = a(".js-payment-discount-price-product", t),
          n = a(".js-payment-discount-name-product", t);
        !e ||
          !n ||
          (t.setAttribute("data-ef", "1"),
          (e.textContent = N(e.textContent.trim()) + " "),
          (n.textContent = "efectivo"),
          [].slice.call(t.children).forEach(function (i) {
            i.tagName === "SPAN" && i.textContent.trim() === "con" && i.classList.add("ef-con");
          }));
      });
    },
    Le = function () {
      f(".js-shipping-calculator-response ul").forEach(function (t) {
        var e = [].slice.call(t.children),
          n = function (c) {
            return /retiro/i.test(c.textContent);
          },
          i = e.findIndex(n),
          r = -1;
        (e.forEach(function (c, A) {
          n(c) || (r = A);
        }),
          i > -1 &&
            i < r &&
            e.filter(n).forEach(function (c) {
              t.appendChild(c);
            }));
      });
    },
    ie = function () {
      f(".price-container .js-payment-discount-price-product-container").forEach(function (t) {
        var e = a(".js-payment-discount-price-product", t),
          n = a(".js-payment-discount-name-product", t);
        !e ||
          !n ||
          (/,\d/.test(e.textContent) && (e.textContent = N(e.textContent.trim()) + " "),
          n.textContent !== "en efectivo" && (n.textContent = "en efectivo"),
          [].slice.call(t.children).forEach(function (i) {
            i.tagName === "SPAN" && i.textContent.trim() === "con" && !i.classList.contains("ef-con") && i.classList.add("ef-con");
          }));
      });
    };
  (ne(),
    ie(),
    new MutationObserver(function (t) {
      t.some(function (e) {
        return e.addedNodes.length;
      }) && (Le(), ne(), ie());
    }).observe(document.body, { childList: !0, subtree: !0 }));
  var C = a(".js-home-sections-container"),
    oe = a('[data-store="home-institutional-message"]');
  if (oe && !a(".ivr")) {
    var Se = [
      "7b2de4a0ed401f2cdee460771b58f5cb",
      "004acbd39311ddd1a3ab98e337ecc844",
      "aabb0c15ea7bc842dd04d91d2186ef7b",
      "c70cc69089fabcf984a733079c4a5de5",
    ];
    (oe.insertAdjacentHTML(
      "afterend",
      '<div class="ivr">' +
        Se.map(function (t) {
          return (
            '<p><iframe data-src="https://iframe.videodelivery.net/' +
            t +
            '?muted&autoplay&loop&controls=false" loading="lazy" allow="autoplay;fullscreen" title="Video de Inefable Muebles"></iframe><a role="button" aria-label="Activar sonido"></a><a role="button" aria-label="Pantalla completa"></a></p>'
          );
        }).join("") +
        "</div>",
    ),
      a(".ivr").addEventListener("click", function (t) {
        var e = t.target;
        if (e.tagName === "A") {
          var n = e.parentNode.querySelector("iframe");
          e.nextElementSibling
            ? (e.classList.toggle("on"),
              (n.src = n.src.replace(/\?(muted&)?/, function (i, r) {
                return r ? "?" : "?muted&";
              })))
            : n.requestFullscreen
              ? n.requestFullscreen()
              : n.webkitRequestFullscreen && n.webkitRequestFullscreen();
        }
      }));
    // (el carrusel continuo de reseñas lo arma mejoras-1512.js)
  }
  // (17/12/2026: se sacó la sección "Hecho a medida" del inicio, pedido de Astor)
  var ce = a('[data-store="home-banner-featured"]');
  if (C && !a(".ks")) {
    var Ae =
      '<section class="ks"><div class="ks-in"><div><b data-cu="5000" data-pre="+">+5.000</b><span>muebles entregados</span></div><div><b data-cu="25" data-suf="% OFF">25% OFF</b><span>pagando en efectivo</span></div><div><b><span style="display:inline;margin:0;font:inherit;color:inherit" data-cu="5">5</span> a <span style="display:inline;margin:0;font:inherit;color:inherit" data-cu="10">10</span> días</b><span>y te lo entregamos armado</span></div><div><b><span style="display:inline;margin:0;font:inherit;color:inherit" data-cu="4.9" data-d="1">4,9</span> ★</b><span>+<span style="display:inline;margin:0" data-cu="150">150</span> reseñas en Google</span></div></div></section>';
    if (ce) {
      for (var U = ce; U.parentNode !== C && U.parentNode;) U = U.parentNode;
      U.insertAdjacentHTML("afterend", Ae);
    } else C.insertAdjacentHTML("afterbegin", Ae);
  }
  var x = a(".js-banners-news-title");
  x &&
    /4,9/.test(x.textContent) &&
    !a("[data-cu]", x) &&
    (x.innerHTML = x.innerHTML
      .replace("4,9", '<span data-cu="4.9" data-d="1">4,9</span>')
      .replace(/(\d+)(\s*reseñas)/, '<span data-cu="$1">$1</span>$2'));
  var de = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches,
    le = function (t, e) {
      return e ? t.toLocaleString("es-AR", { minimumFractionDigits: e, maximumFractionDigits: e }) : Math.round(t).toLocaleString("es-AR");
    },
    Ge = function (t) {
      if (!t.dataset.cuDone) {
        t.dataset.cuDone = 1;
        var e = parseFloat(t.dataset.cu),
          n = +(t.dataset.d || 0),
          i = t.dataset.pre || "",
          r = t.dataset.suf || "",
          c = null,
          A = 1600,
          Q = function (m) {
            c || (c = m);
            var o = Math.min(1, (m - c) / A),
              s = 1 - Math.pow(1 - o, 3);
            ((t.textContent = i + le(e * s, n) + r), o < 1 && requestAnimationFrame(Q));
          };
        requestAnimationFrame(Q);
      }
    };
  if ("IntersectionObserver" in window && !de) {
    var ue = new IntersectionObserver(
      function (t) {
        t.forEach(function (e) {
          e.isIntersecting && (ue.unobserve(e.target), Ge(e.target));
        });
      },
      { threshold: 0.4 },
    );
    f("[data-cu]").forEach(function (t) {
      var e = +(t.dataset.d || 0);
      ((t.textContent = (t.dataset.pre || "") + le(0, e) + (t.dataset.suf || "")), ue.observe(t));
    });
  }
  if (C) {
    var Oe = [
      '[data-store="home-banner-featured"]',
      ".ks",
      '[data-store="home-categories-featured"]',
      '[data-store="home-products-featured"]',
      ".tm",
      '[data-store="home-products-sale"]',
      '[data-store="home-banner-news"]',
      '[data-store="home-institutional-message"]',
      ".ivr",
      '[data-store="home-banner-categories"]',
      '[data-store="home-video"]',
    ];
    Oe.forEach(function (t) {
      var e = a(t, C);
      if (e) {
        for (; e.parentNode !== C && e.parentNode;) e = e.parentNode;
        e.parentNode === C && C.appendChild(e);
      }
    });
  }
  var E = a('[data-store^="product-form-"]');
  if (E) {
    var pe = f(".breadcrumbs a.crumb").map(function (t) {
        return t.getAttribute("href");
      }),
      fe = (pe[pe.length - 1] || "").replace(/^https?:\/\/[^/]+/, "");
    if (!a(".pm")) {
      var me = a('[data-store^="product-description-"]'),
        H = me ? me.innerText : "",
        j = H.match(/Medidas[^:\n]*:\s*([^\n]+)/i),
        I = j ? j[1] : "";
      if (j)
        for (
          var ve = H.slice(j.index + j[0].length).split(`
`),
            V = 0;
          V < ve.length;
          V++
        ) {
          var M = ve[V].trim();
          if (M)
            if (/\d\s*cm/i.test(M) && !/plazo|entrega|apto/i.test(M)) I += " " + M;
            else break;
        }
      for (
        var Qe = I.replace(/\.$/, "").trim(),
          Y = function (e) {
            return e.split(",");
          },
          Ne = function () {
            return /camas-box/.test(fe)
              ? Y("Largo,Alto,Ancho")
              : /Mesa (King|Brooklyn)/i.test(h)
                ? Y("Alto,Largo,Ancho")
                : /Mesa Modelo|Barra |Placard sin Puertas/i.test(h)
                  ? Y("Alto,Ancho,Profundidad")
                  : Y("Ancho,Alto,Profundidad");
          },
          ge = /(\d+(?:[.,]\d+)?)\s*cm\s*x\s*(\d+(?:[.,]\d+)?)\s*cm\s*x\s*(\d+(?:[.,]\d+)?)\s*cm/gi,
          y,
          D = [],
          J = 0;
        (y = ge.exec(I));
      ) {
        var He = I.slice(J, y.index).replace(/[.:]/g, " ").replace(/\s+/g, " ").trim();
        (D.push({ c: He, n: [y[1], y[2], y[3]] }), (J = ge.lastIndex));
      }
      var z = I.match(/(\d+(?:[.,]\d+)?)\s*cm de di[aá]metro/i),
        X = function (e, n) {
          return '<div class="pm-d"><strong>' + e + "<small>cm</small></strong><span>" + n + "</span></div>";
        },
        R = "",
        w = [],
        b = null,
        Me = /^[•·\-\s]*(Ancho|Alto|Profundidad|Largo|Di[aá]metro)\s*:\s*(\d+(?:[.,]\d+)?)\s*cm/i;
      if (
        (H.split(
          `
`,
        ).forEach(function (e) {
          e = e.trim();
          var n = e.match(Me);
          n
            ? (b || ((b = { c: "", t: [] }), w.push(b)), b.t.push([n[2], n[1].charAt(0).toUpperCase() + n[1].slice(1).toLowerCase()]))
            : e.length < 60 && !/\d\s*cm/.test(e) && (/m[oó]dulo/i.test(e) || /:$/.test(e)) && !/^(colores|plazo|medidas|caracter)/i.test(e)
              ? ((b = { c: e.replace(/[:.]$/, ""), t: [] }), w.push(b))
              : b && b.t.length && e && (b = null);
        }),
        (w = w.filter(function (e) {
          return e.t.length >= 2 || (e.t.length === 1 && /^Di/.test(e.t[0][1]));
        })),
        w.length)
      )
        ((D = [1]),
          (R = w
            .map(function (e) {
              return (
                (e.c ? '<div class="pm-cap">' + e.c + "</div>" : "") +
                '<div class="pm-dims">' +
                e.t
                  .map(function (n) {
                    return X(n[0], n[1]);
                  })
                  .join("") +
                "</div>"
              );
            })
            .join("")));
      else if (D.length) {
        var Ye = Ne(),
          Te = /cada m[oó]dulo/i.test(H) ? "Cada módulo" : "";
        R = D.map(function (e) {
          var n = e.c || Te;
          return (
            (n ? '<div class="pm-cap">' + n + "</div>" : "") +
            '<div class="pm-dims">' +
            e.n
              .map(function (i, r) {
                return X(i, Ye[r]);
              })
              .join("") +
            "</div>"
          );
        }).join("");
        var L = I.slice(J)
          .replace(/^[\s.y]+/, "")
          .trim();
        /\d\s*cm/i.test(L) &&
          ((L = L.replace(/(cm)([A-ZÁÉÍÓÚ]).*$/, "$1")),
          (R +=
            '<div class="pm-raw">' +
            L.charAt(0).toUpperCase() +
            L.slice(1)
              .replace(/</g, "&lt;")
              .replace(/(\d)cm/g, "$1 cm")
              .replace(/\s*x\s*/g, " × ") +
            "</div>"));
      } else
        z
          ? (R = '<div class="pm-dims">' + X(z[1], "Diámetro") + "</div>")
          : Qe && (R = '<div class="pm-raw">' + Qe.replace(/</g, "&lt;") + "</div>");
      var he = !!(E && /Kendall|Macadam/.test(E.textContent)),
        $ =
          '<div class="pm">' +
          (R ? '<div class="pm-hd"><b>Medidas</b>' + (D.length || z ? "<span>en centímetros</span>" : "") + "</div>" + R : "") +
          '<div class="pm-ft"><p><b>' +
          (he ? "¿Necesitás otra medida?" : "¿Otra medida o color?") +
          '</b>Lo fabricamos a pedido.</p><a class="wa-btn" target="_blank" rel="noopener" href="' +
          W('¡Hola! Vi "' + h + '" en la tienda y lo quiero en otra medida' + (he ? "" : " o color") + ". ¿Me pasan un presupuesto?") +
          '">' +
          Z +
          "Pedilo a medida</a></div></div>",
        ke = a(".js-shipping-calculator-container", E),
        _ = ke ? ke.closest("form > *") : null,
        k = a('[data-store="product-buy-button"]');
      _ && _.parentNode === E
        ? _.insertAdjacentHTML("beforebegin", $)
        : k
          ? (k.closest(".row") || k).insertAdjacentHTML("afterend", $)
          : E.insertAdjacentHTML("beforeend", $);
    }
    var Ee = {
        Blanco:
          "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCABIAEgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD6jooopAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAf/2Q==",
        Negro:
          "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCABIAEgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5vooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//2Q==",
        Riviera:
          "data:image/jpeg;base64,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",
        Kendall:
          "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCABIAEgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDtASGyccsPyqGRgevbP86l5DAHsahfcC3HGTXiM9dDl2k8jOMH9abIyiQ8gZP60E4Y/SmSqGlA/GgZPIflP1/pTyMY45qN8Bhk/wAQp+4tng8dKCRqqVcj1pZDgEf7X9aeFIdc0yfGSOPvf1FACfeiA9qKVANvpjP40UDDOdhPU4pknLMPf+lKvbPYj+dEg/eE+4oBEbDDA+1PCh33e1Nm4ZcelOi6n6UhizDgnPcU5SACPoKbNgsB9KcnzBj7imJj85kX2qKVlMuDx83+FTLgkcVDcxAvvIGR3oEhYhkA/wCetFLCNqKvOBxRQAgXI3cjFDj5ue+KIv8AV4PoaWTG8fSgY2VcutN+782fUfrT5Cdy0wpxg5zmkA1ATNkk4Jz9OKkQ53jPcUiDBTHcmnhQFY/SgGPztkA6c0ybkN/n1p5cFgRgnGTTJeRj1ApiQiN0opq5KADr2ooHYlRfvj0zUUnUD2z/ACqdOGfjsagYnOf9n/CgQ9vcYx3qFZAH2Hg571K4LoRnFQIN0pDYNA0TkYVW9GoU/LjI60EYj49aij3GQr1HXPpSAmIAPHX+lNkyGHPYU4coD36GmyKDg4z8tMQxDt2HPeimk7UX2NFK5RbRT8/vVNmkQtxkcCiimJFoglSF6+9VvuzMcUUUMESA7lJGeKkhXBUelFFIBvQsB60kmdqY/u0UUwGuMR5PrRRRSGf/2Q==",
        Wengue:
          "data:image/jpeg;base64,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",
        Macadam:
          "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCABIAEgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwAooopCCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//Z",
        Larice:
          "data:image/jpeg;base64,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",
      },
      ee = { Macadam: "Gris" },
      be = ["Blanco", "Negro", "Riviera", "Larice", "Kendall", "Wengue", "Macadam"],
      te = function (t) {
        return ee[t] || t;
      };
    f(".js-product-variants-group", E).forEach(function (t) {
      var e = a("label", t),
        n = a("select", t);
      if (!(!e || !n || !/color/i.test(e.textContent) || a(".sw-wrap", t))) {
        var i = f("option", n);
        if (
          (i.forEach(function (o) {
            ee[o.value] && (o.textContent = ee[o.value]);
          }),
          !!i.every(function (o) {
            return Ee[o.value];
          }))
        ) {
          var r = i
              .map(function (o) {
                return o.value;
              })
              .sort(function (o, s) {
                return be.indexOf(o) - be.indexOf(s);
              }),
            c = e.textContent.trim();
          (e.classList.add("sw-hide"), n.classList.add("sw-hide"));
          var A = a(".form-select-icon", t);
          A && A.classList.add("sw-hide");
          var Q = document.createElement("div");
          ((Q.innerHTML =
            '<div class="sw-lab">' +
            c +
            ': <b></b></div><div class="sw-wrap" role="radiogroup" aria-label="' +
            c +
            '">' +
            r
              .map(function (o) {
                return (
                  '<button type="button" role="radio" title="' +
                  te(o) +
                  '" aria-label="' +
                  te(o) +
                  '" data-v="' +
                  o +
                  '" style="background-image:url(' +
                  Ee[o] +
                  ')"></button>'
                );
              })
              .join("") +
            "</div>"),
            t.appendChild(Q));
          var m = function () {
            ((a(".sw-lab b", Q).textContent = te(n.value)),
              f("button", Q).forEach(function (o) {
                var s = o.dataset.v === n.value;
                (o.classList.toggle("on", s), o.setAttribute("aria-checked", s));
              }));
          };
          (Q.addEventListener("click", function (o) {
            var s = o.target.closest("button");
            s && ((n.value = s.dataset.v), n.dispatchEvent(new Event("change", { bubbles: !0 })), m());
          }),
            n.addEventListener("change", m),
            m());
        }
      }
    });
    var K = "/linea-living/",
      p = "/linea-habitacion/",
      v = "/linea-cocina-comedor/",
      S = "/linea-estudio/",
      G = "/linea-comercial/",
      l = {};
    ((l[K + "racks/"] = [K + "mesas-ratonas/"]),
      (l[K + "paneles/"] = [K + "mesas-ratonas/"]),
      (l[K + "mesas-ratonas/"] = [K + "racks/", K + "paneles/"]),
      (l[p + "comodas/"] = [p + "mesas-de-luz/"]),
      (l[p + "chifonier/"] = [p + "mesas-de-luz/"]),
      (l[p + "mesas-de-luz/"] = [p + "comodas/", p + "chifonier/"]),
      (l[p + "camas-box/"] = [p + "respaldos-de-cama/"]),
      (l[p + "respaldos-de-cama/"] = [p + "camas-box/"]),
      (l[p + "botineros/"] = [p + "placard/"]),
      (l[p + "placard/"] = [p + "botineros/"]),
      (l[v + "vajilleros/"] = [v + "mesas/comedor/", v + "barra-desayunadora/", v + "mesas/recibidoras/"]),
      (l[v + "mesas/comedor/"] = [v + "vajilleros/"]),
      (l[v + "mesas/"] = [v + "vajilleros/"]),
      (l[v + "mesas/recibidoras/"] = [v + "vajilleros/"]),
      (l[v + "barra-desayunadora/"] = [v + "vajilleros/"]),
      (l[S + "escritorios/"] = [S + "bibliotecas/", G + "oficina/"]),
      (l[S + "bibliotecas/"] = [S + "escritorios/"]),
      (l[G + "mostradores/"] = [G + "oficina/"]),
      (l[G + "oficina/"] = [G + "mostradores/", S + "escritorios/"]));
    var Ce = l[fe],
      qe = a('section[data-store="related-products"]'),
      Be = a('[data-store^="product-description-"]');
    Ce &&
      !a(".cb") &&
      (qe || Be) &&
      // Se piden recién cuando la persona está por llegar a esa parte de la página (22/12/2026)
      ixCerca((innerWidth >= 768 && E && E.closest('.col,[class*="col-md-5"]')) ? E : Be || qe, function () {
      Promise.all(
        Ce.map(function (t) {
          return fetch(t)
            .then(function (e) {
              return e.text();
            })
            .catch(function () {
              return "";
            });
        }),
      ).then(function (t) {
        for (
          var e = t.map(function (s) {
              var B = new DOMParser().parseFromString(s, "text/html");
              return f(".js-item-product", B)
                .map(function (g) {
                  var u = a("a[title]", g),
                    d = a("img", g),
                    F = a(".js-payment-discount-price-product", g) || a(".js-price-display", g),
                    q = (d && (d.getAttribute("data-srcset") || d.getAttribute("srcset") || d.getAttribute("src"))) || "",
                    P = q.match(/\/\/[^\s,]+-480-0\.\w+/) || q.match(/\/\/[^\s,]+/);
                  return u
                    ? {
                        u: u.href.split("?")[0],
                        n: u.title,
                        i: P ? "https:" + P[0] : "",
                        p: F ? N(F.textContent.trim()) : "",
                        e: !!a(".js-payment-discount-price-product", g),
                      }
                    : null;
                })
                .filter(function (g) {
                  return g && g.n !== h;
                });
            }),
            n = [],
            i = 0;
          n.length < 4 &&
          e.some(function (s) {
            return s.length;
          });
        ) {
          var r = e[i % e.length];
          (r.length && n.push(r.shift()), i++);
        }
        if (n.length) {
          var c =
              '<section class="cb container"><div class="cb-hd"><h3>Combinalo con</h3></div><div class="cb-row">' +
              n
                .map(function (s) {
                  return (
                    '<a class="cb-it" href="' +
                    s.u +
                    '"><img src="' +
                    s.i +
                    '" alt="' +
                    s.n +
                    '" loading="lazy"><div><p>' +
                    s.n +
                    "</p><strong>" +
                    s.p +
                    "</strong>" +
                    (s.e ? "<span>efectivo</span>" : "") +
                    "</div></a>"
                  );
                })
                .join("") +
              "</div></section>",
            A = E.closest('.col,[class*="col-md-5"]'),
            Q = a(".fq");
          if (innerWidth >= 768 && A && A.contains(E)) {
            A.insertAdjacentHTML("beforeend", c);
            var m = A.lastElementChild;
            m.classList.add("cb-side");
            var o = function () {
              var s = a(".fq");
              if (s) {
                m.style.marginTop = "0px";
                var B = s.getBoundingClientRect().top - m.getBoundingClientRect().top;
                B > 0 && (m.style.marginTop = B + "px");
              }
            };
            ([300, 1200, 3e3, 6e3].forEach(function (s) {
              setTimeout(o, s);
            }),
              addEventListener("resize", o),
              addEventListener("load", o));
          } else (Q || Be).insertAdjacentHTML("afterend", c);
          document.dispatchEvent(new Event("ixcb"));
        }
      });
      }, 500);
  }
  if ("IntersectionObserver" in window && !de) {
    document.documentElement.classList.add("rv-on");
    var Je = new IntersectionObserver(
        function (t) {
          t.forEach(function (e) {
            e.isIntersecting && (Je.unobserve(e.target), e.target.classList.add("rv-in"));
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      ),
      Pe =
        '.js-home-sections-container>*:not(:first-child),.tm-ph,.tm-tx,.ivr>p,.cb,.pm,.product-description,[data-store="product-description"]',
      ae = function () {
        var t = innerHeight;
        f(Pe).forEach(function (e, n) {
          if (!e.dataset.rv) {
            e.dataset.rv = 1;
            var i = e.getBoundingClientRect();
            if (!(i.top < t * 0.92 || e.offsetParent === null)) {
              if (e.classList.contains("js-item-product")) {
                var r = [].slice.call(e.parentNode.children).filter(function (c) {
                  return c.classList.contains("js-item-product");
                });
                e.style.transitionDelay = (r.indexOf(e) % 5) * 70 + "ms";
              }
              ((e.classList.contains("ivr") || e.parentNode.classList.contains("ivr")) &&
                (e.style.transitionDelay = [].indexOf.call(e.parentNode.children, e) * 90 + "ms"),
                e.classList.add("rv"),
                Je.observe(e));
            }
          }
        });
      };
    (ae(),
      setTimeout(ae, 1500),
      new MutationObserver(function (t) {
        t.some(function (e) {
          return e.addedNodes.length;
        }) && ae();
      }).observe(a(".js-product-table") || a(".js-products-container") || document.body, { childList: !0, subtree: !0 }));
  }
  var We = function () {
    var t = a(".ac");
    if (!t) {
      (document.body.insertAdjacentHTML(
        "beforeend",
        '<div class="ac" role="dialog" aria-label="Producto agregado al carrito"><p class="ac-h"><i>✓</i>¡Agregado al carrito!<button type="button" class="ac-x" aria-label="Cerrar">×</button></p><div class="ac-p"><img alt=""><div><b></b><span></span></div></div><a class="ac-go" href="/comprar/">Iniciar compra</a><button type="button" class="ac-k">Seguir comprando</button></div>',
      ),
        (t = a(".ac")));
      var e = function () {
        (t.classList.remove("on"), document.body.classList.remove("ac-show"));
      };
      (a(".ac-x", t).addEventListener("click", e),
        a(".ac-k", t).addEventListener("click", e),
        a(".ac-go", t).addEventListener("click", function () {
          try {
            sessionStorage.setItem("acGo", "1");
          } catch (n) {}
        }));
    }
    setTimeout(function () {
      var n = a(".js-cart-notification-item-img"),
        i = a(".js-cart-notification-item-name"),
        r = a(".js-cart-notification-item-variant"),
        c = n && (n.getAttribute("src") || ""),
        A = a(".ac-p img", t);
      (c ? ((A.src = c), (A.style.display = "")) : (A.style.display = "none"),
        (a(".ac-p b", t).textContent = (i && i.textContent.trim()) || h || ""),
        (a(".ac-p span", t).textContent = (r && r.textContent.trim()) || ""),
        t.classList.add("on"),
        document.body.classList.add("ac-show"));
    }, 350);
  };
  if (/^\/comprar\/?$/.test(location.pathname)) {
    var Re = !1;
    try {
      ((Re = sessionStorage.getItem("acGo") === "1"), sessionStorage.removeItem("acGo"));
    } catch (t) {}
    Re &&
      setTimeout(function () {
        var t = f("button,input[type=submit]").filter(function (e) {
          return /iniciar compra/i.test(e.textContent || e.value || "") && e.offsetParent;
        })[0];
        t && (t.scrollIntoView({ block: "center", behavior: "smooth" }), t.classList.add("pulse-buy"));
      }, 900);
  }
  var O = a(".js-cart-widget-amount");
  if (O) {
    var J = O.textContent.trim();
    new MutationObserver(function () {
      var e = O.textContent.trim();
      if (e !== J && parseInt(e || 0) > parseInt(J || 0)) {
        var n = O.parentNode;
        (n.classList.remove("bump"), n.offsetWidth, n.classList.add("bump"), We());
      }
      J = e;
    }).observe(O, { childList: !0, characterData: !0, subtree: !0 });
  }
  var k = a('[data-store="product-buy-button"]');
  if (k && !a(".sb") && "IntersectionObserver" in window) {
    document.body.insertAdjacentHTML(
      "beforeend",
      '<div class="sb" aria-hidden="true"><div class="sb-p"><b></b><span>en efectivo · 25% OFF</span></div><button type="button">Comprar</button></div>',
    );
    var T = a(".sb"),
      Ke = a(".sb-p b", T),
      Fe = function () {
        var t = a(".price-container .js-payment-discount-price-product") || a(".price-container .js-price-display");
        if (t) {
          var e = N(t.textContent.trim()).trim();
          Ke.textContent !== e && (Ke.textContent = e);
        }
      };
    ixVigilar(Fe);
    var Ie = a("footer"),
      we = !0,
      Ue = !1,
      xe = function () {
        var t = !we && !Ue && innerWidth < 768;
        (T.classList.toggle("on", t), document.body.classList.toggle("sb-show", t), T.setAttribute("aria-hidden", t ? "false" : "true"));
      };
    (new IntersectionObserver(function (t) {
      ((we = t[0].isIntersecting), xe());
    }).observe(k),
      Ie &&
        new IntersectionObserver(function (t) {
          ((Ue = t[0].isIntersecting), xe());
        }).observe(Ie),
      a("button", T).addEventListener("click", function () {
        var t = a('[data-store^="product-form-"]') || k,
          e = t.getBoundingClientRect().top + scrollY - 140;
        (scrollTo({ top: e, behavior: "smooth" }), k.classList.remove("pulse-buy"), k.offsetWidth, k.classList.add("pulse-buy"));
      }));
  }
  (function () {
      var t = a('[data-store^="product-description-"]'),
        e = a(".js-swiper-product");
      if (!(!t || !e || innerWidth < 768)) {
        var n = e.closest(".col-md-7");
        if (!(!n || n.contains(t))) {
          var i = document.createElement("div");
          ((i.className = "pd-left"), n.appendChild(i), i.appendChild(t));
          var r = 0,
            c = setInterval(function () {
              var A = e.swiper;
              A
                ? (clearInterval(c),
                  (A.params.autoHeight = !0),
                  A.updateAutoHeight(0),
                  setTimeout(function () {
                    A.updateAutoHeight(0);
                  }, 1500))
                : ++r > 40 && clearInterval(c);
            }, 250);
        }
      }
  })();
})();


// 2) Reseñas, Instagram (.ig2), preguntas frecuentes de la ficha, "Más vendido" en el inicio
(function () {
  var e = function (t, n) {
      return (n || document).querySelector(t);
    },
    c = function (t, n) {
      return [].slice.call((n || document).querySelectorAll(t));
    },
    L = "https://www.google.com/maps?cid=7523373010398504385",
    w = "https://instagram.com/inefable.muebles",
    se = "https://wa.me/5491124684500",
    T = function (t) {
      return String(t).replace(/[&<>"]/g, function (n) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[n];
      });
    },
    m = e('[data-store^="product-form-"]');
  var S = function () {
    c('[data-store="home-products-featured"] .js-item-product').forEach(function (t, n) {
      if (!(n > 9)) {
        var a = e(".js-item-image-padding", t) || e(".item-image", t);
        a &&
          !e(".rk", a) &&
          ((a.style.position = "relative"),
          a.insertAdjacentHTML("beforeend", '<span class="rk"><b>#' + (n + 1) + "</b> MÁS VENDIDO</span>"));
      }
    });
  };
  e('[data-store="home-products-featured"]') && (S(), setTimeout(S, 1500), setTimeout(S, 4e3));
  var P = e('[data-store="home-banner-categories"]');
  if (P && !e(".ig2")) {
    for (
      var z = (e(".logo-img") || {}).src || "",
        de =
          '<svg viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>',
        F =
          '<section class="ig2"><div class="ig2-in"><div class="ig2-tx"><p class="ig2-k">INSTAGRAM</p><h2>@inefable.muebles</h2><p>Más de <b>52 mil personas</b> siguen nuestras entregas, los antes y después y las novedades de la fábrica.</p><a class="ig2-bt" href="' +
          w +
          '" target="_blank" rel="noopener">Seguinos en Instagram →</a><a class="ig2-g" href="' +
          L +
          '" target="_blank" rel="noopener">' +
          de +
          '<span><b>★★★★★</b> 4,9 en Google · +150 reseñas</span></a></div><div class="ig2-ph"><div class="ig2-sc"><div class="igh"><div class="igh-t">inefable.muebles</div><div class="igh-r"><a class="igh-av" href="' +
          w +
          '" target="_blank" rel="noopener"><span>' +
          (z ? '<img src="' + z + '" alt="">' : "") +
          '</span></a><div class="igh-s"><div><b>342</b>publicaciones</div><div><b>52,7 mil</b>seguidores</div><div><b>287</b>seguidos</div></div></div><p class="igh-b"><b>Inefable Muebles</b><br>Muebles de melamina 🪵 Fábrica en Buenos Aires<br>Te los entregamos armados 🚚 · Hechos a tu medida</p><div class="igh-bt"><a href="' +
          w +
          '" target="_blank" rel="noopener">Seguir</a><a href="' +
          w +
          '" target="_blank" rel="noopener">Mensaje</a></div></div><div class="ig2-cut"><iframe src="https://www.instagram.com/inefable.muebles/embed/" scrolling="no" loading="lazy" title="Instagram de Inefable Muebles"></iframe></div><div class="ig2-r3"><a href="https://www.instagram.com/p/DfA8Gv4HwVM/" target="_blank" rel="noopener"><img src="https://dcdn-us.mitiendanube.com/stores/005/222/383/products/ig-dfa8gv4hwvm-f4a79b1916e0e02d4e17947736155747-480-0.webp" alt="" loading="lazy"></a><a href="https://www.instagram.com/p/De75KFlOVgO/" target="_blank" rel="noopener"><img src="https://dcdn-us.mitiendanube.com/stores/005/222/383/products/ig-de75kflovgo-509d0a64108d7c353c17947736155450-480-0.webp" alt="" loading="lazy"></a><a href="https://www.instagram.com/p/De2q3Hmjqp7/" target="_blank" rel="noopener"><img src="https://dcdn-us.mitiendanube.com/stores/005/222/383/products/ig-de2q3hmjqp7-a4c68a9c7674b5417717947736155515-480-0.webp" alt="" loading="lazy"></a></div><a class="ig2-cta" href="' +
          w +
          '" target="_blank" rel="noopener">Ver las 342 publicaciones</a><div class="ig2-nav"><i>⌂</i><i>⌕</i><i>▶</i><i>♡</i><i>◉</i></div></div></div></div></section>',
        f = P;
      f.parentNode && f.parentNode.children.length < 3;
    )
      f = f.parentNode;
    f.insertAdjacentHTML("afterend", F);
  }
  var K = function () {
    var t = e("#product-shipping-container"),
      n = e(".pm");
    if (!(!t || !n || t.dataset.mv)) {
      for (var a = t; a.parentNode && a.parentNode !== n.parentNode;) a = a.parentNode;
      a.parentNode === n.parentNode && (n.parentNode.insertBefore(a, n), (t.dataset.mv = 1));
    }
  };
  m && (K(), setTimeout(K, 1200));
  var W = e("#go-to-checkout");
  if (W && !e(".ckx")) {
    var I = [
        {
          id: "381282471",
          v: "1639824252",
          t: "Instalación a domicilio",
          k: "Instalación",
          d: "Lo instalamos cuando te entregamos el mueble.",
          p: 4e4,
        },
        {
          id: "381282528",
          v: "1639824493",
          t: 'Soporte fijo para TV hasta 65"',
          k: "Soporte para TV",
          d: "Se entrega junto con tu mueble.",
          p: 2e4,
        },
      ],
      d = function (n) {
        return "$" + Math.round(n).toLocaleString("es-AR");
      },
      Y = function (n) {
        return ((e(".cart-item-name", n) || {}).textContent || "").trim();
      },
      N = function (n) {
        var a = Y(n);
        return I.filter(function (r) {
          return a.indexOf(r.t.slice(0, 14)) === 0;
        })[0];
      },
      Q = c(".js-cart-item"),
      J = function (n) {
        var a = Q.filter(function (r) {
          return N(r) === n;
        })[0];
        return a ? a.getAttribute("data-item-id") : "";
      };
    if (/rack|panel|m[oó]dulo|estante/i.test(Q.map(Y).join(" ")) || I.some(J)) {
      var F =
          '<div class="ckx"><p class="ckx-h">Adicionales</p>' +
          I.map(function (r) {
            var i = J(r);
            return (
              '<label class="ckx-o"><input type="checkbox" data-x="' +
              r.id +
              '" data-v="' +
              r.v +
              '" data-i="' +
              i +
              '"' +
              (i ? " checked" : "") +
              "><span><b>" +
              r.t +
              "</b><small>" +
              r.d +
              "</small></span><em>+" +
              d(r.p) +
              "<i>en efectivo al recibir</i></em></label>"
            );
          }).join("") +
          "</div>",
        f = e(".js-visible-on-cart-filled.js-shipping-calculator-container") || W.parentNode;
      (f.insertAdjacentHTML("afterend", F),
        c(".ckx input").forEach(function (r) {
          r.addEventListener("change", function () {
            if (
              (c(".ckx input").forEach(function (s) {
                s.disabled = !0;
              }),
              e(".ckx").classList.add("ld"),
              r.checked)
            ) {
              var i = new FormData();
              (i.append("add_to_cart", r.dataset.x),
                i.append("quantity", "1"),
                i.append("variant_id", r.dataset.v),
                fetch("/comprar/", { method: "POST", body: i, credentials: "same-origin" }).then(
                  function () {
                    location.reload();
                  },
                  function () {
                    location.reload();
                  },
                ));
            } else {
              try {
                window.LS && LS.removeItem && LS.removeItem(+r.dataset.i);
              } catch (s) {}
              setTimeout(function () {
                location.reload();
              }, 1800);
            }
          });
        }));
    }
    var U = function () {
      var n = e(".js-cart-total-container");
      if (n) {
        c(".js-cart-item").forEach(function (o) {
          var M = N(o);
          M &&
            (o.classList.add("cx-it"),
            c("span,div,strong", o).forEach(function (q) {
              !q.children.length && /^\$\s?[01](,00)?$/.test(q.textContent.trim()) && (q.textContent = d(M.p) + " al recibir");
            }));
        });
        var a = e(".js-payment-discount-price-cart"),
          r = a ? parseFloat(a.textContent.replace(/[^\d,]/g, "").replace(",", ".")) : 0,
          i = c(".cx-it").map(N);
        r = Math.max(0, r);
        var s = e(".js-cart-total"),
          l = s ? s.textContent.trim().replace(/,00$/, "") : "",
          p = 0,
          g = c("#cart-shipping-container input[type=radio]").filter(function (o) {
            return o.checked;
          })[0];
        if (g) {
          var me = g.closest(".js-shipping-radio") || g.parentElement,
            ne = (me.innerText || "").match(/\$\s?([\d.]+)\s*en efectivo/);
          ne && (p = +ne[1].replace(/\./g, ""));
        }
        var V = e("#shipping-cost");
        V && p && V.textContent.indexOf("al recibir") < 0 && (V.textContent = d(p) + " al recibir");
        var b = [];
        (p && b.push(["Envío", p]),
          i.forEach(function (o) {
            b.push([o.k, o.p]);
          }));
        var re = b.reduce(function (o, M) {
            return o + M[1];
          }, 0),
          ie =
            '<div class="ef-k">Pagando en efectivo <b>' +
            "25% OFF" +
            '</b></div><div class="ef-p">' +
            d(r) +
            "</div>" +
            (b.length
              ? '<div class="ef-r">' +
                b
                  .map(function (o) {
                    return "<span>" + o[0] + " <i>(al recibir)</i><b>" + d(o[1]) + "</b></span>";
                  })
                  .join("") +
                '<span class="ef-t">Total en efectivo<b>' +
                d(r + re) +
                "</b></span></div>"
              : "") +
            '<div class="ef-c">Con tarjeta o Mercado Pago: <b>' +
            l +
            "</b> en hasta 3 cuotas sin interés" +
            (b.length ? " + " + d(re) + " en efectivo al recibir" : "") +
            ".</div>";
        c("span,div,h4,h5", n).forEach(function (o) {
          !o.children.length && /^Total:?$/.test(o.textContent.trim()) && (o.textContent = "Total con tarjeta:");
        });
        var j = e(".ef");
        (j || (n.insertAdjacentHTML("afterend", '<div class="ef"></div>'), (j = e(".ef"))), j.innerHTML !== ie && (j.innerHTML = ie));
      }
    };
    ixVigilar(U);
  }
  var X = function () {
    var t = e(".js-product-variants");
    if (t)
      for (var n = document.createTreeWalker(t, NodeFilter.SHOW_TEXT), a; (a = n.nextNode());)
        /^\s*Extras\s*:?\s*$/.test(a.nodeValue) &&
          ((a.nodeValue = a.nodeValue.replace("Extras", "Elegí cómo lo querés")), a.parentNode.classList.add("xl-l"));
  };
  m && (X(), setTimeout(X, 1500));
  var E = e('[data-store^="product-description-"]');
  if (m && E && !e(".fq")) {
    var Z = m.textContent,
      h = E.innerText || E.textContent,
      k = /Riviera/.test(Z),
      pe = /Kendall|Macadam/.test(Z),
      ue = (h.match(/(\d+\s*a\s*\d+\s*d[ií]as(?:\s*h[aá]biles)?)/i) || [])[1] || "8 a 10 días hábiles",
      H = ((h.match(/Colores:\s*([^\n]+)/i) || [])[1] || "").trim(),
      fe = "25% OFF",
      v = [
        ["¿El mueble llega armado?", "Sí. Todos nuestros muebles se entregan totalmente armados, listos para usar."],
        ["¿Cuánto tarda?", "Está listo en " + ue + " desde que confirmás el pedido. Después coordinamos la entrega por WhatsApp."],
        [
          "¿Cómo puedo pagar?",
          "Con tarjeta o Mercado Pago, hasta 3 cuotas sin interés. O en efectivo con " +
            fe +
            ": dejás una seña de $" +
            (k ? "50.000" : "30.000") +
            " por transferencia o en la fábrica y el resto lo pagás en efectivo cuando lo recibís.",
        ],
        [
          "¿Cuánto sale el envío?",
          "Lo calculás con tu código postal en esta misma página y se paga en efectivo al recibir. También podés retirarlo sin cargo por nuestra fábrica en " +
            (k ? "Quilmes" : "Rafael Calzada") +
            ". Si hay que subirlo por escalera o ascensor, tiene un costo adicional.",
        ],
      ],
      ee = (e('[data-store^="product-name-"]') || {}).textContent || "",
      ve = k && (/flotante/i.test(h) || /panel/i.test(ee)),
      te = k && /rack|panel|m[oó]dulo|estante/i.test(ee);
    (/flotante/i.test(h) &&
      /patas de acero/i.test(h) &&
      v.push([
        "¿Se puede colgar en la pared?",
        "Sí. Lo podés colocar flotante (colgado en la pared), apoyado sobre el piso o con patas de acero (+$40.000 en efectivo).",
      ]),
      ve &&
        v.push([
          "¿Hacen la instalación?",
          'Sí, lo instalamos cuando te entregamos el mueble, por $40.000 que se abonan en efectivo al recibir. Lo sumás en el carrito, en "Adicionales".',
        ]),
      te &&
        v.push([
          "¿Incluye el soporte de la TV?",
          'No viene incluido, pero tenemos soporte fijo para TV de hasta 65" por $20.000, que se abonan en efectivo al recibir. Lo sumás en el carrito, en "Adicionales".',
        ]),
      /soporte de la TV no est/i.test(h) && !te && v.push(["¿Incluye el soporte de la TV?", "No, el soporte de la TV no está incluido."]),
      H && v.push(["¿Qué colores hay?", H.charAt(0).toUpperCase() + H.slice(1)]),
      v.push([
        "¿Lo pueden hacer en otra medida" + (pe ? "" : " o color") + "?",
        'Sí, somos fábrica y lo hacemos a tu medida. <a href="' +
          se +
          "?text=" +
          encodeURIComponent(
            "Hola! Quiero consultar por el " + ((e('[data-store^="product-name-"]') || {}).textContent || "mueble").trim() + " a medida",
          ) +
          '" target="_blank" rel="noopener">Escribinos por WhatsApp</a> con las medidas y te pasamos el presupuesto.',
      ]),
      E.insertAdjacentHTML(
        "afterend",
        '<div class="fq"><h3>Preguntas frecuentes</h3>' +
          v
            .map(function (t) {
              return "<details><summary>" + t[0] + "</summary><p>" + t[1] + "</p></details>";
            })
            .join("") +
          "</div>",
      ));
  }
  if (m && !e(".rw")) {
    var ae = function (t) {
        if (!(!t || !t.length || e(".rw"))) {
          var n = function (l) {
              return (
                '<a class="rw-c" href="' +
                T(l.u || L) +
                '"><img loading="lazy" src="' +
                T(l.i) +
                '" alt="Mueble de ' +
                T(l.n) +
                '"><div><span class="st">★★★★★</span><p>“' +
                T(l.t) +
                "”</p><b>" +
                T(l.n) +
                "</b><small>✓ RESEÑA EN GOOGLE</small></div></a>"
              );
            },
            a = t.map(n).join(""),
            r =
              '<section class="rw"><div class="rw-hd"><h3>Lo que dicen nuestros clientes</h3><p><span class="st">★★★★★</span> 4,9 en Google · +150 reseñas</p></div><div class="rw-tr">' +
              a +
              a +
              '</div><div class="rw-ft"><a href="' +
              L +
              '" target="_blank" rel="noopener">Ver todas las reseñas en Google</a></div></section>',
            i = e('section[data-store="related-products"]');
          if (i) i.insertAdjacentHTML("afterend", r);
          else {
            var s = e("footer");
            s && s.insertAdjacentHTML("beforebegin", r);
          }
        }
      },
      O = null;
    try {
      O = JSON.parse(sessionStorage.getItem("rw1") || "null");
    } catch (t) {}
    // 22/12/2026: esta franja queda siempre tapada por "Opiniones de clientes" (.prv) y para armarla se bajaba el inicio entero.
    // Ahora se deja solo su lugar (ix-base.js ubica ahí las opiniones) y se arma únicamente si a los 9 segundos las opiniones no aparecieron.
    var lug = document.createElement("section"),
      rp = e('section[data-store="related-products"]'),
      ft = e("footer");
    lug.className = "rw";
    lug.style.display = "none";
    rp ? rp.insertAdjacentElement("afterend", lug) : ft && ft.insertAdjacentElement("beforebegin", lug);
    setTimeout(function () {
    if (e(".prv")) return;
    lug.remove();
    O
      ? ae(O)
      : fetch("/")
          .then(function (t) {
            return t.text();
          })
          .then(function (t) {
            var n = new DOMParser().parseFromString(t, "text/html"),
              a = e('[data-store="home-banner-news"]', n);
            if (a) {
              var r = c(".swiper-slide", a)
                .map(function (i) {
                  var s = e("img", i),
                    l = (s && s.getAttribute("data-srcset")) || "",
                    p = l.match(/\/\/[^\s,]+-640-0\.\w+[^\s,]*/) || l.match(/\/\/[^\s,]+/),
                    g = e("a", i);
                  return {
                    i: p ? "https:" + p[0] : "",
                    n: ((e(".js-banner-title", i) || {}).textContent || "").trim(),
                    t: ((e(".textbanner-paragraph", i) || {}).textContent || "").trim(),
                    u: g ? g.getAttribute("href") : "",
                  };
                })
                .filter(function (i) {
                  return i.i && i.t;
                });
              try {
                sessionStorage.setItem("rw1", JSON.stringify(r));
              } catch (i) {}
              ae(r);
            }
          })
          .catch(function () {});
    }, 9000);
  }
})();


// 3) Etiqueta "#N Más vendido" en la ficha y página del ranking
(function () {
  var e = function (t, a) {
      return (a || document).querySelector(t);
    },
    T = function (t, a) {
      return [].slice.call((a || document).querySelectorAll(t));
    },
    i = [
      "modulo-moderno-2-40",
      "comoda-9-cajones-grande",
      "rack-34",
      "vajillero-ares",
      "comoda-6-cajones-chico",
      "mesa-de-luz-3-cajones",
      "panel-111",
      "barra-mn",
      "vajillero-frank-xl",
      "modelo-oxford",
    ],
    l = "/los-mas-vendidos/",
    p = (location.pathname.match(/\/productos\/([^\/]+)/) || [])[1],
    f = p ? i.indexOf(p) : -1,
    h = e('[data-store^="product-name-"]');
  f >= 0 &&
    h &&
    !e(".mvb") &&
    h.insertAdjacentHTML(
      "beforebegin",
      '<a class="mvb" href="' + l + '"><b>#' + (f + 1) + "</b> MÁS VENDIDO <span>Ver ranking ›</span></a>",
    );
  var g = e('[data-store="home-products-featured"]');
  if (g && !e(".mvl")) {
    var b = e("h2,h3,.section-title", g);
    b && b.insertAdjacentHTML("afterend", '<a class="mvl" href="' + l + '">Ver el ranking completo ›</a>');
  }
  if (location.pathname.replace(/\/?$/, "/") === l) {
    var d = e("section.user-content .col-md-8");
    if (!(!d || e(".mvx"))) {
      ((d.className = "col-12"),
        d.insertAdjacentHTML(
          "beforeend",
          '<div class="mvx">' +
            i
              .map(function (t, a) {
                return '<div class="mv-it mv-ld" data-s="' + t + '"><div class="mv-n">#' + (a + 1) + "</div></div>";
              })
              .join("") +
            "</div>",
        ));
      var n = function (t) {
        return String(t).replace(/[&<>"]/g, function (a) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[a];
        });
      };
      i.forEach(function (t, a) {
        fetch("/productos/" + t + "/")
          .then(function (m) {
            return m.text();
          })
          .then(function (m) {
            var o = new DOMParser().parseFromString(m, "text/html"),
              u = ((e('[data-store^="product-name-"]', o) || {}).textContent || "").trim(),
              j = e(".js-payment-discount-price-product", o),
              x = e(".js-price-display", o),
              D = e('.js-product-slide img[data-srcset*="/products/"]', o) || e('img[data-srcset*="/products/"]', o),
              A = (D && D.getAttribute("data-srcset")) || "",
              L = A.match(/\/\/[^\s,]+-640-0\.\w+/) || A.match(/\/\/[^\s,]+/),
              s = e('[data-store^="product-description-"]', o),
              M = s
                ? T("li", s).map(function (r) {
                    return r.textContent.trim();
                  })
                : [],
              F = M.filter(function (r) {
                return /^(Ancho|Alto|Profundidad|Largo|Di[aá]metro)\s*:/i.test(r);
              }).slice(0, 3),
              S = M.filter(function (r) {
                return !/^(Ancho|Alto|Profundidad|Largo|Di[aá]metro)\s*:/i.test(r) && !/melamina|se entrega/i.test(r);
              }).slice(0, 3),
              C = s ? s.textContent : "",
              O = (C.match(/(\d+\s*a\s*\d+\s*d[ií]as(?:\s*h[aá]biles)?)/i) || [])[1] || "8 a 10 días hábiles",
              c = x ? x.textContent.trim() : "",
              q = c
                ? "3 cuotas sin interés de $" +
                  Math.round(parseFloat(c.replace(/[^\d,]/g, "").replace(",", ".")) / 3).toLocaleString("es-AR")
                : "",
              v = e('.mv-it[data-s="' + t + '"]');
            !v ||
              !u ||
              (v.classList.remove("mv-ld"),
              (v.innerHTML =
                '<a class="mv-im" href="/productos/' +
                t +
                '/"><span class="mv-n">#' +
                (a + 1) +
                '</span><img src="' +
                (L ? "https:" + L[0] : "") +
                '" alt="' +
                n(u) +
                '" loading="lazy"></a><div class="mv-tx"><p class="mv-k">#' +
                (a + 1) +
                ' MÁS VENDIDO</p><a class="mv-t" href="/productos/' +
                t +
                '/">' +
                n(u) +
                "</a>" +
                (j
                  ? '<div class="mv-p"><b>' +
                    n(j.textContent.trim().replace(/,\d\d$/, "")) +
                    "</b> <span>en efectivo</span> <em>" +
                    "25% OFF" +
                    "</em></div>"
                  : "") +
                (c ? '<p class="mv-l">' + n(c) + " con tarjeta · " + q + "</p>" : "") +
                (S.length
                  ? '<ul class="mv-f">' +
                    S.map(function (r) {
                      return "<li>" + n(r.replace(/\.$/, "")) + "</li>";
                    }).join("") +
                    "</ul>"
                  : "") +
                (F.length
                  ? '<p class="mv-m">' +
                    F.map(function (r) {
                      return n(r.replace(/\s*:\s*/, ": "));
                    }).join(" · ") +
                    "</p>"
                  : "") +
                '<p class="mv-e">✓ Se entrega armado · Listo en ' +
                n(O) +
                ' · Color a elección</p><a class="mv-b" href="/productos/' +
                t +
                '/">Ver producto</a></div>'));
          })
          .catch(function () {});
      });
    }
  }
})();


// 4) Videos del inicio: se cargan recién cuando se acercan a la pantalla
(function () {
  var n = 0,
    k = setInterval(function () {
      var f = document.querySelectorAll(".ivr iframe[data-src]");
      if (f.length || ++n > 40) {
        clearInterval(k);
        if (!("IntersectionObserver" in window))
          return f.forEach(function (i) {
            i.src = i.dataset.src;
          });
        var o = new IntersectionObserver(
          function (e) {
            e.forEach(function (x) {
              if (x.isIntersecting) {
                x.target.src = x.target.dataset.src;
                o.unobserve(x.target);
              }
            });
          },
          { rootMargin: "400px" },
        );
        f.forEach(function (i) {
          o.observe(i);
        });
      }
    }, 250);
})();

/* ===== ix-base.js ===== */
(function () {
  if (window.__ix) return;
  window.__ix = 1;
  var u = function (e, t) {
      return (t || document).querySelector(e);
    },
    y = function (e, t) {
      return [].slice.call((t || document).querySelectorAll(e));
    },
    _ = function (e) {
      return String(e || "").replace(/[&<>"]/g, function (t) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[t];
      });
    },
    ke = function (e) {
      return (
        "$" +
        Math.round(e)
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
      );
    },
    Ha = "https://dcdn-us.mitiendanube.com/stores/005/222/383/products/",
    Pt = {};
  function ixSlim(t) {
    var Q = function (s) {
        return t.querySelector(s);
      },
      A = function (s) {
        return [].slice.call(t.querySelectorAll(s));
      },
      h = [],
      x = function (v) {
        return String(v == null ? "" : v)
          .replace(/&/g, "&amp;")
          .replace(/"/g, "&quot;")
          .replace(/</g, "&lt;");
      },
      at = function (e, n) {
        var v = e && e.getAttribute(n);
        return v == null ? "" : " " + n + '="' + x(v) + '"';
      };
    var h1 = Q("h1");
    h1 && h.push("<h1>" + x(h1.textContent) + "</h1>");
    var dv = Q("[data-variants]");
    dv && h.push("<div" + at(dv, "data-variants") + "></div>");
    var im = Q(".js-product-slide img");
    im && h.push('<div class="js-product-slide"><img' + at(im, "data-srcset") + at(im, "srcset") + at(im, "src") + "></div>");
    A("select[name^='variation']").forEach(function (e) {
      var g = e.closest(".form-group"),
        l = g && g.querySelector("label");
      h.push(
        '<div class="form-group">' + (l ? "<label>" + x(l.textContent) + "</label>" : "") + "<select" + at(e, "name") + "></select></div>",
      );
    });
    var uc = Q(".user-content");
    uc && h.push(uc.outerHTML);
    A(".js-item-product").forEach(function (e) {
      var a = e.querySelector("a[title]") || e.querySelector("a[href*='/productos/']"),
        i = e.querySelector("img"),
        p = e.querySelector(".js-payment-discount-price-product"),
        d = e.querySelector(".js-price-display"),
        n = e.querySelector(".js-item-name");
      h.push(
        '<div class="js-item-product"><a' +
          at(a, "href") +
          at(a, "title") +
          "></a><img" +
          at(i, "data-srcset") +
          at(i, "srcset") +
          at(i, "src") +
          ">" +
          (n ? '<span class="js-item-name">' + x(n.textContent) + "</span>" : "") +
          (p ? '<span class="js-payment-discount-price-product">' + x(p.textContent) + "</span>" : "") +
          (d ? '<span class="js-price-display"' + at(d, "data-product-price") + ">" + x(d.textContent) + "</span>" : "") +
          "</div>",
      );
    });
    return h.join("");
  }
  function ixGuardar(k, v) {
    try {
      var L = [],
        T = v.length;
      for (var i = 0; i < localStorage.length; i++) {
        var c = localStorage.key(i);
        if (c && c.indexOf("ixd:") === 0 && c !== k) {
          var z = localStorage.getItem(c) || "",
            t = +z.slice(0, 13) || 0;
          L.push([c, t, z.length]);
          T += z.length;
        }
      }
      L.sort(function (a, b) {
        return a[1] - b[1];
      });
      while (T > 25e5 && L.length) {
        var o = L.shift();
        localStorage.removeItem(o[0]);
        T -= o[2];
      }
      localStorage.setItem(k, Date.now() + v);
    } catch (e) {}
  }
  function ha(e) {
    if (Pt[e]) return Pt[e];
    var k = "ixd:" + e,
      c = null;
    try {
      c = localStorage.getItem(k);
    } catch (x) {}
    if (c && Date.now() - +c.slice(0, 13) < 18e5)
      return (Pt[e] = Promise.resolve(new DOMParser().parseFromString("<!doctype html><body>" + c.slice(13), "text/html")));
    return (Pt[e] = fetch(e, { credentials: "same-origin" })
      .then(function (t) {
        return t.text();
      })
      .then(function (t) {
        var d = new DOMParser().parseFromString(t, "text/html");
        try {
          var v = ixSlim(d);
          v.length < 4e5 && ixGuardar(k, v);
        } catch (x) {}
        return d;
      }));
  }
  function wa(e, t) {
    var a = u("[data-variants]", e);
    if (!a) return null;
    var o;
    try {
      o = JSON.parse(a.getAttribute("data-variants"));
    } catch (f) {
      return null;
    }
    var n = [];
    y("select[name^='variation']", e).forEach(function (f) {
      var v = f.name.match(/\d+/),
        s = f.closest(".form-group"),
        r = s && u("label", s);
      n[v ? +v[0] : n.length] = r ? r.textContent.replace(/:.*$/, "").trim() : f.name;
    });
    var i = u("h1", e),
      d = u(".js-product-slide img", e),
      l = (d && (d.getAttribute("data-srcset") || d.getAttribute("srcset") || d.getAttribute("src"))) || "",
      c = l.match(/\/\/[^\s,]+/);
    return {
      id: o[0] && o[0].product_id,
      name: i ? i.textContent.trim() : "",
      url: t,
      img: c ? "https:" + c[0].replace(/-\d+-\d+\.(webp|jpg|png)/, "-480-0.$1") : "",
      variants: o,
      labels: n,
    };
  }
  function ct() {
    var e = {};
    return (
      y(".js-product-variants select, select[name^='variation']").forEach(function (t) {
        var a = t.closest(".form-group"),
          o = a && u("label", a),
          n = o ? o.textContent.replace(/:.*$/, "").trim() : t.name;
        n && (e[n] = t.value);
      }),
      e
    );
  }
  function ga(e) {
    return String(e || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "");
  }
  function dn(e, t) {
    var a = Object.keys(t),
      o = a.filter(function (l) {
        return /color/i.test(l);
      }),
      n = e.labels.map(function (l, c) {
        if (l == null) return null;
        var f = a.find(function (s) {
          return ga(s) === ga(l);
        });
        if (f) return t[f];
        if (/color/i.test(l)) {
          var v = e.labels.slice(0, c).filter(function (s) {
            return s && /color/i.test(s);
          }).length;
          return o[v] != null ? t[o[v]] : null;
        }
        return null;
      }),
      i = null,
      d = -1;
    return (
      e.variants.forEach(function (l) {
        if (l.available !== !1) {
          var c = 0;
          (n.forEach(function (f, v) {
            var s = l["option" + v];
            s != null && (f != null && ga(f) === ga(s) ? (c += 2) : /zocalo|metalic|sin |1,60/i.test(ga(s)) && (c += 0.1));
          }),
            c > d && ((d = c), (i = l)));
        }
      }),
      i || e.variants[0]
    );
  }
  var un = [
    "mesa-de-luz-3-cajones",
    "respaldo-de-cama-horizontal",
    "comoda-9-cajones-mediano",
    "comoda-6-cajones-chico",
    "mesa-ratona-clasica",
    "vajillero-ares",
    "mesa-king-mediana",
    "biblioteca-6-cubos",
    "escritorio-simple",
  ];
  function fn(e) {
    return e.slice().sort(function (t, a) {
      var o = un.findIndex(function (i) {
          return t.u.indexOf("/" + i + "/") >= 0;
        }),
        n = un.findIndex(function (i) {
          return a.u.indexOf("/" + i + "/") >= 0;
        });
      return (o < 0 ? 99 : o) - (n < 0 ? 99 : n);
    });
  }
  function Aa(e) {
    var t = String(e.price_with_payment_discount_short || "")
        .replace(/[^\d,]/g, "")
        .replace(",", "."),
      a = parseFloat(t);
    return isNaN(a) ? e.price_number * 0.75 : a;
  }
  function st(e, t, a) {
    var o = new FormData();
    return (
      o.append("add_to_cart", e),
      o.append("variant_id", t),
      o.append("quantity", a || 1),
      fetch("/comprar/", { method: "POST", body: o, credentials: "same-origin" })
    );
  }
  function _a(e) {
    return ha(e)
      .then(function (t) {
        return y(".js-item-product", t)
          .map(function (a) {
            var o = u("a[title]", a),
              n = u("img", a),
              i = u(".js-payment-discount-price-product", a) || u(".js-price-display", a),
              d = u(".js-price-display", a),
              l = (n && (n.getAttribute("data-srcset") || n.getAttribute("srcset") || n.getAttribute("src"))) || "",
              c = l.match(/\/\/[^\s,]+-480-0\.\w+/) || l.match(/\/\/[^\s,]+/);
            return o
              ? {
                  u: o
                    .getAttribute("href")
                    .replace(/^https?:\/\/[^/]+/, "")
                    .split("?")[0],
                  n: o.title,
                  i: c ? "https:" + c[0] : "",
                  p: i ? i.textContent.trim().replace(/,\d+$/, "") : "",
                  l: d ? parseFloat(d.textContent.replace(/[^\d,]/g, "").replace(",", ".")) : 0,
                }
              : null;
          })
          .filter(Boolean);
      })
      .catch(function () {
        return [];
      });
  }
  function ht(e) {
    var t = u(".ix-toast");
    (t || ((t = document.createElement("div")), (t.className = "ix-toast"), document.body.appendChild(t)),
      (t.innerHTML = e),
      t.classList.add("on"),
      clearTimeout(t._t),
      (t._t = setTimeout(function () {
        t.classList.remove("on");
      }, 4200)));
  }
  function Br() {
    if (!(u(".ab") || !u('[data-store="home-products-featured"]'))) {
      var e = {
          "/linea-living/": ["Living", "Racks, paneles y mesas ratonas"],
          "/linea-habitacion/": ["Habitación", "Cómodas, mesas de luz, placards y camas"],
          "/linea-cocina-comedor/": ["Comedor y cocina", "Vajilleros, mesas, barras y recibidoras"],
          "/linea-estudio/": ["Estudio", "Escritorios y bibliotecas"],
          "/linea-comercial/": ["Comercial", "Mostradores y oficina"],
        },
        t = hn.filter(function (g) {
          return e[g.c];
        });
      if (t.length) {
        var a =
            '<section class="ab"><div class="ab-in container"><div class="ab-hd"><div><span>AMBIENTES</span><h2>¿Qué ambiente querés renovar?</h2><p>' +
            (matchMedia("(hover:hover)").matches ? "Pasá el mouse por" : "Tocá") +
            ' los puntos para ver cada mueble.</p></div><div class="ab-nav"><button type="button" class="ab-pv" aria-label="Anterior">‹</button><button type="button" class="ab-nx" aria-label="Siguiente">›</button></div></div><div class="ab-row">' +
            t
              .map(function (g, V) {
                var A = e[g.c];
                return (
                  '<figure class="ab-c" style="--i:' +
                  V +
                  '"><div class="ab-ph"><img src="' +
                  g.i +
                  '" alt="' +
                  _(A[0]) +
                  '" loading="lazy">' +
                  g.p
                    .map(function (x, b) {
                      return (
                        '<button type="button" class="ab-dot" style="left:' +
                        x[0] +
                        "%;top:" +
                        x[1] +
                        '%" data-j="' +
                        b +
                        '" aria-label="Ver mueble"><i></i></button>'
                      );
                    })
                    .join("") +
                  '</div><figcaption class="ab-cap"><span><b>' +
                  A[0] +
                  "</b><small>" +
                  A[1] +
                  '</small></span><a class="ab-cta" href="' +
                  g.c +
                  '">Ver toda la línea <i>→</i></a></figcaption></figure>'
                );
              })
              .join("") +
            "</div></div></section>",
          o = u(".ks"),
          n = u('[data-store="home-products-featured"]');
        (o || n).insertAdjacentHTML(o ? "afterend" : "beforebegin", a);
        var i = u(".ab"),
          d = u(".ab-row", i),
          l = null,
          c = null,
          f = null,
          v = {},
          s = function (g) {
            var V = "/productos/" + g + "/";
            return (
              v[g] ||
                (v[g] = ha(V)
                  .then(function (A) {
                    var x = wa(A, V);
                    return x ? { u: V, n: x.name, i: x.img, e: Math.min.apply(null, x.variants.map(Aa)) } : null;
                  })
                  .catch(function () {
                    return null;
                  })),
              v[g]
            );
          },
          r = function (g) {
            return "$" + Math.round(g).toLocaleString("es-AR");
          },
          m = function () {
            if ((clearTimeout(f), l)) {
              var g = l;
              (g.classList.remove("in"),
                setTimeout(function () {
                  g.remove();
                }, 180),
                (l = null));
            }
            c && (c.classList.remove("on"), (c = null));
          },
          p = function (g) {
            if (c !== g) {
              m();
              var V = g.closest(".ab-c"),
                A = [].indexOf.call(d.children, V),
                x = t[A].p[+g.dataset.j],
                b = u(".ab-ph", V),
                k = b.offsetWidth,
                w = Math.min(220, k - 16);
              (g.classList.add("on"),
                (c = g),
                (l = document.createElement("a")),
                (l.className = "ab-pop" + (x[1] > 55 ? " up" : "")),
                (l.href = "/productos/" + x[2] + "/"),
                (l.style.width = w + "px"),
                (l.style.left = Math.max(8, Math.min(k - w - 8, (k * x[0]) / 100 - w / 2)) + "px"),
                (l.style.top = x[1] + "%"),
                (l.innerHTML = '<span class="ab-ld">Cargando…</span>'),
                b.appendChild(l));
              var U = l;
              (requestAnimationFrame(function () {
                U.classList.add("in");
              }),
                U.addEventListener("pointerenter", function () {
                  clearTimeout(f);
                }),
                U.addEventListener("pointerleave", function (B) {
                  B.pointerType === "mouse" && (f = setTimeout(m, 250));
                }),
                s(x[2]).then(function (B) {
                  U === l &&
                    (U.innerHTML = B
                      ? '<img src="' +
                        B.i +
                        '" alt=""><div><b>' +
                        _(B.n) +
                        "</b><strong>" +
                        r(B.e) +
                        " <small>efectivo</small></strong><em>Ver mueble ›</em></div>"
                      : "<div><b>Ver mueble ›</b></div>");
                }));
            }
          };
        (y(".ab-dot", i).forEach(function (g) {
          (g.addEventListener("pointerenter", function (V) {
            V.pointerType === "mouse" && (clearTimeout(f), p(g));
          }),
            g.addEventListener("pointerleave", function (V) {
              V.pointerType === "mouse" && (f = setTimeout(m, 250));
            }),
            g.addEventListener("click", function (V) {
              (V.preventDefault(), c === g && V.pointerType !== "mouse" ? m() : p(g));
            }));
        }),
          document.addEventListener("click", function (g) {
            l && !g.target.closest(".ab-dot,.ab-pop") && m();
          }),
          d.addEventListener(
            "scroll",
            function () {
              l && m();
            },
            { passive: !0 },
          ));
        var h = function (g) {
          var V = d.children[0];
          d.scrollBy({ left: g * (V.offsetWidth + 16), behavior: "smooth" });
        };
        if (
          (u(".ab-pv", i).addEventListener("click", function () {
            h(-1);
          }),
          u(".ab-nx", i).addEventListener("click", function () {
            d.scrollLeft + d.clientWidth >= d.scrollWidth - 4 ? d.scrollTo({ left: 0, behavior: "smooth" }) : h(1);
          }),
          "IntersectionObserver" in window)
        ) {
          var E = new IntersectionObserver(
            function (g) {
              g.forEach(function (V) {
                V.isIntersecting && (i.classList.add("ab-vis"), E.disconnect());
              });
            },
            { threshold: 0.15 },
          );
          E.observe(i);
        } else i.classList.add("ab-vis");
      }
    }
  }
  function lt(e) {
    ((e = e || u(".js-swiper-categories")),
      e &&
        y("img[data-src]", e).forEach(function (t) {
          var a = t.getAttribute("src") || "";
          (!a || /data:|placeholder/.test(a)) && ((t.src = t.dataset.src), t.classList.add("lazyloaded", "swiper-lazy-loaded"));
        }));
  }
  function kr() {
    try {
      (lt(), setTimeout(lt, 400), setTimeout(lt, 1500));
    } catch (i) {}
    var e = u(".js-swiper-categories");
    if (e && e.swiper && !e.__ixl && !e.swiper.params.loop) {
      e.__ixl = 1;
      var t = e.swiper,
        a = t.params.navigation || {},
        o = {
          slidesPerView: 3,
          spaceBetween: t.params.spaceBetween,
          loop: !0,
          loopedSlides: t.slides.length,
          watchOverflow: !1,
          breakpoints: { 768: { slidesPerView: "auto" } },
        };
      (a.nextEl && (o.navigation = { nextEl: a.nextEl, prevEl: a.prevEl }),
        y("[data-srcset]", e).forEach(function (i) {
          i.getAttribute("srcset") || i.setAttribute("srcset", i.dataset.srcset);
        }),
        lt(e));
      var n = t.constructor;
      (t.destroy(!0, !0),
        new n(e, o),
        setTimeout(function () {
          (lt(e),
            y(".swiper-slide-duplicate img", e).forEach(function (i) {
              (i.dataset.srcset && !i.getAttribute("srcset") && i.setAttribute("srcset", i.dataset.srcset), i.classList.add("lazyloaded"));
            }));
        }, 100));
    }
  }
  function wr(e, t) {
    if (!u(".dzh")) {
      var a = "https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@2ef35a4/dz/",
        o =
          '<video class="dzh-v" muted loop playsinline preload="none" poster="' +
          a +
          'poster5.jpg" src="' +
          a +
          'dz5.mp4" aria-label="Video del diseñador: medidas, colores y puertas que se abren"></video>',
        n =
          '<section class="dzh"><div class="dzh-in"><div class="dzh-tx"><p class="dzh-eb">DISEÑÁ TU MUEBLE</p><h2>Elegí la medida y el color.<br><span>Miralo en 3D antes de pedirlo.</span></h2><p>Cambiás las medidas y los colores, y ves el precio al instante.</p><a class="dzh-bt" href="/disena-tu-mueble/">Diseñar mi mueble <i>→</i></a><div class="ixt"><button type="button" class="ixt-b" data-t="amb"><b>Armá tu ambiente en 3D</b><span>Juntá varios muebles y miralos en un living, dormitorio o cocina</span></button></div></div><a class="dzh-ph" href="/disena-tu-mueble/" aria-label="Ir a Diseñá tu mueble">' +
          o +
          "</a></div></section>";
      (t.insertAdjacentHTML("afterend", n),
        y(".ixt-b").forEach(function (l) {
          l.addEventListener("click", function () {
            l.dataset.t === "amb" ? window.ixAmb3d && ixAmb3d() : window.ixQuiz && ixQuiz();
          });
        }));
      var i = u(".dzh-v");
      if (i) {
        var d = function () {
          var l = i.play();
          l && l.catch && l.catch(function () {});
        };
        "IntersectionObserver" in window
          ? new IntersectionObserver(
              function (l) {
                l.forEach(function (c) {
                  c.isIntersecting ? d() : i.pause();
                });
              },
              { rootMargin: "200px" },
            ).observe(i)
          : d();
      }
    }
  }
  function ixPag(o) {
    var k = "ixpg:" + o,
      c = null;
    try {
      c = JSON.parse(localStorage.getItem(k) || "null");
    } catch (e) {}
    if (c && c.h && Date.now() - c.t < 18e5) return Promise.resolve(c.h);
    return fetch(o, { credentials: "same-origin" })
      .then(function (r) {
        return r.text();
      })
      .then(function (n) {
        var i = new DOMParser().parseFromString(n, "text/html"),
          h = [].slice
            .call(i.querySelectorAll(".js-item-product"))
            .map(function (v) {
              var s = v.querySelector('a[href*="/productos/"]'),
                r = v.querySelector("img"),
                m = v.querySelector(".js-price-display"),
                nm = v.querySelector(".js-item-name");
              if (!s || !m) return "";
              var p =
                (r && ((r.getAttribute("data-srcset") || r.getAttribute("srcset") || "").split(" ")[0] || r.getAttribute("src"))) || "";
              return (
                '<div class="js-item-product"><a href="' +
                _(s.getAttribute("href")) +
                '"></a><img src="' +
                _(p) +
                '"><span class="js-item-name">' +
                _(nm ? nm.textContent.trim() : "") +
                '</span><span class="js-price-display" data-product-price="' +
                _(m.getAttribute("data-product-price") || "0") +
                '"></span></div>'
              );
            })
            .join("");
        if (h)
          try {
            localStorage.setItem(k, JSON.stringify({ t: Date.now(), h: h }));
          } catch (e) {}
        return h || n;
      });
  }
  function Ur(e, t) {
    if (!(u(".cbh") || window.__cbhL)) {
      window.__cbhL = 1;
      var a = y("a").filter(function (n) {
          return /^combos$/i.test(n.textContent.trim()) && !/linea-/.test(n.getAttribute("href") || "");
        })[0],
        o = a ? a.getAttribute("href") : "/combos-ltm0n/";
      // Los combos se piden cuando la persona está por llegar (22/12/2026)
      // ("Más vendidos" está unas dos pantallas antes de los combos: alcanza para que ya estén cuando llega)
      ixCerca(t, function () {
      ixPag(o)
        .then(function (n) {
          var i = new DOMParser().parseFromString(n, "text/html"),
            d = [].slice
              .call(i.querySelectorAll(".js-item-product"))
              .map(function (v) {
                var s = v.querySelector('a[href*="/productos/"]'),
                  r = v.querySelector("img"),
                  m = v.querySelector(".js-price-display");
                if (!s || !m) return null;
                var p =
                  (r && ((r.getAttribute("data-srcset") || r.getAttribute("srcset") || "").split(" ")[0] || r.getAttribute("src"))) || "";
                p = p.replace(/-\d+-0\.(webp|jpg|png)/, "-640-0.$1");
                var h = s.getAttribute("href").replace(/\?.*$/, ""),
                  E = (v.querySelector(".js-item-name") || {}).textContent || "";
                E = E.trim().replace(/^Combo (Dormitorio|Living):\s*/i, "");
                var g = +(m.getAttribute("data-product-price") || 0) / 100,
                  V = /par-de-mesas/.test(h) ? 15e3 : 3e4,
                  A = /combo-dormitorio-comoda/.test(h) ? 0 : /cama/.test(h) ? 1 : /living/.test(h) ? 2 : 3;
                return { h, n: E, i: p, l: g, c: g * 0.75 - V, A: V, o: A };
              })
              .filter(Boolean);
          if (d.length) {
            var l = [
                "comoda-9-cajones-1-80-mesas-de-luz-3",
                "comoda-6-cajones-1-20-mesas-de-luz-3",
                "comoda-9-cajones-1-60-mesas-de-luz-3",
                "living-rack-34",
                "comoda-8-cajones-1-20",
                "cama-box",
                "comoda-6-cajones-1-40",
                "par-de-mesas",
                "comoda-9-cajones-1-60-mesas-de-luz-desayunador",
                "comoda-8-cajones-1-60",
                "comoda-6-cajones-1-60",
                "comoda-8-cajones-1-40",
              ],
              c = function (v) {
                for (var s = 0; s < l.length; s++) if (v.indexOf(l[s]) >= 0) return s;
                return 99;
              };
            d.sort(function (v, s) {
              return c(v.h) - c(s.h);
            });
            var f = document.createElement("section");
            ((f.className = "cbh"),
              (f.innerHTML =
                '<div class="cbh-in"><div class="cbh-hd"><div><p class="cbh-eb">COMBOS</p><h2>Armá tu combo y <span>ahorrá $30.000</span></h2><p>Cómoda o cama + mesas de luz en los mismos colores, elegís los modelos. El ahorro es por comprar el combo pagando en efectivo.</p></div><a class="cbh-all" href="' +
                _(o) +
                '">Ver todos los combos <i>→</i></a></div><div class="cbh-row">' +
                d
                  .map(function (v) {
                    return (
                      '<a class="cbh-c" href="' +
                      _(v.h) +
                      '"><span class="cbh-im"><img loading="lazy" src="' +
                      _(v.i) +
                      '" alt=""><em>Ahorrás ' +
                      ke(v.A) +
                      "</em></span><b>" +
                      _(v.n) +
                      '</b><span class="cbh-p">' +
                      ke(v.c) +
                      ' <small>en efectivo</small></span><small class="cbh-l">Con tarjeta ' +
                      ke(v.l) +
                      "</small></a>"
                    );
                  })
                  .join("") +
                "</div></div>"),
              t && t.parentNode ? t.parentNode.insertBefore(f, t.nextSibling) : e.appendChild(f));
            try {
              Ot();
            } catch (v) {}
          }
        })
        .catch(function () {
          window.__cbhL = 0;
        });
      }, 60);
    }
  }
  function Ot() {
    var e = u('[data-store="home-banner-promotional"]');
    if (!(!e || !u('[data-store="home-products-featured"]'))) {
      var t = e.parentNode,
        a = u(".ivr");
      a && !u(".ivh") && a.insertAdjacentHTML("beforebegin", '<h2 class="ivh">Mirá nuestros muebles</h2>');
      var o = u(".ab");
      if (o && o.parentNode === t)
        try {
          wr(t, o);
        } catch (r) {}
      var n = u('[data-store="home-products-featured"]');
      if (n && n.parentNode === t && $t)
        try {
          Ur(t, n);
        } catch (r) {}
      var i = u('[data-store="home-products-sale"]');
      i && (i.style.display = "none");
      var d = u(".lk");
      d && d.remove();
      var l = u(".amb");
      l && l.remove();
      var c = [
          e,
          u(".ks"),
          u('[data-store="home-categories-featured"]'),
          u('[data-store="home-products-featured"]'),
          u('[data-store="home-banner-news"]'),
          u('[data-store="home-institutional-message"]'),
          u(".dzh"),
          u(".cbh"),
          u(".ab"),
          u(".ivh"),
          u(".ixv-w") || u(".ivr"),
          u(".ig2"),
          u(".wrs-w"),
        ].filter(function (r) {
          return r && r.parentNode === t;
        }),
        f = [].slice.call(t.children).filter(function (r) {
          return c.indexOf(r) >= 0;
        }),
        v =
          f.length === c.length &&
          f.every(function (r, m) {
            return r === c[m];
          });
      if (!v) {
        var s = e;
        c.slice(1).forEach(function (r) {
          (s.nextElementSibling !== r && t.insertBefore(r, s.nextElementSibling), (s = r));
        });
      }
    }
  }
  var Ze = "/linea-living/",
    me = "/linea-habitacion/",
    Ne = "/linea-cocina-comedor/",
    Ua = "/linea-estudio/",
    Sa = "/linea-comercial/",
    Se = {};
  ((Se[Ze + "racks/"] = [Ze + "mesas-ratonas/", Ze + "paneles/"]),
    (Se[Ze + "paneles/"] = [Ze + "mesas-ratonas/", Ze + "racks/"]),
    (Se[Ze + "mesas-ratonas/"] = [Ze + "racks/", Ze + "paneles/"]),
    (Se[me + "comodas/"] = [me + "mesas-de-luz/", me + "respaldos-de-cama/"]),
    (Se[me + "chifonier/"] = [me + "mesas-de-luz/", me + "respaldos-de-cama/"]),
    (Se[me + "mesas-de-luz/"] = [me + "comodas/", me + "respaldos-de-cama/"]),
    (Se[me + "camas-box/"] = [me + "respaldos-de-cama/", me + "mesas-de-luz/"]),
    (Se[me + "respaldos-de-cama/"] = [me + "mesas-de-luz/", me + "comodas/"]),
    (Se[me + "botineros/"] = [me + "placard/", me + "comodas/"]),
    (Se[me + "placard/"] = [me + "botineros/", me + "comodas/"]),
    (Se[Ne + "vajilleros/"] = [Ne + "mesas/comedor/", Ne + "barra-desayunadora/"]),
    (Se[Ne + "mesas/comedor/"] = [Ne + "vajilleros/", Ne + "barra-desayunadora/"]),
    (Se[Ne + "mesas/"] = [Ne + "vajilleros/", Ne + "mesas/comedor/"]),
    (Se[Ne + "mesas/recibidoras/"] = [Ne + "vajilleros/", me + "botineros/"]),
    (Se[Ne + "barra-desayunadora/"] = [Ne + "vajilleros/", Ne + "mesas/comedor/"]),
    (Se[Ua + "escritorios/"] = [Ua + "bibliotecas/", Sa + "oficina/"]),
    (Se[Ua + "bibliotecas/"] = [Ua + "escritorios/", Sa + "oficina/"]),
    (Se[Sa + "mostradores/"] = [Sa + "oficina/", Ua + "bibliotecas/"]),
    (Se[Sa + "oficina/"] = [Sa + "mostradores/", Ua + "escritorios/"]));
  var ea = {};
  ((ea[me + "comodas/"] = [
    [me + "mesas-de-luz/", "Mesas de luz", 2],
    [me + "respaldos-de-cama/", "Respaldo de cama", 1],
  ]),
    (ea[me + "chifonier/"] = ea[me + "comodas/"]),
    (ea[me + "mesas-de-luz/"] = [
      [me + "comodas/", "Cómoda", 1],
      [me + "respaldos-de-cama/", "Respaldo de cama", 1],
    ]),
    (ea[me + "respaldos-de-cama/"] = [
      [me + "mesas-de-luz/", "Mesas de luz", 2],
      [me + "comodas/", "Cómoda", 1],
    ]),
    (ea[me + "camas-box/"] = [
      [me + "respaldos-de-cama/", "Respaldo de cama", 1],
      [me + "mesas-de-luz/", "Mesas de luz", 2],
    ]),
    (ea[Ze + "racks/"] = [[Ze + "mesas-ratonas/", "Mesa ratona", 1]]),
    (ea[Ze + "paneles/"] = ea[Ze + "racks/"]),
    (ea[Ne + "mesas/comedor/"] = [[Ne + "vajilleros/", "Vajillero", 1]]),
    (ea[Ne + "vajilleros/"] = [[Ne + "mesas/comedor/", "Mesa de comedor", 1]]),
    (ea[Ua + "escritorios/"] = [[Ua + "bibliotecas/", "Biblioteca", 1]]),
    (ea[Ua + "bibliotecas/"] = [[Ua + "escritorios/", "Escritorio", 1]]),
    (ea[Sa + "mostradores/"] = [[Sa + "oficina/", "Mueble de oficina", 1]]));
  function mn() {
    var e = y(".breadcrumbs a, .breadcrumb a")
      .map(function (t) {
        return (t.getAttribute("href") || "").replace(/^https?:\/\/[^/]+/, "");
      })
      .filter(function (t) {
        return /^\/linea-/.test(t);
      });
    return e.length ? e[e.length - 1] : "";
  }
  function It() {
    var e = ct();
    return Object.keys(e)
      .filter(function (t) {
        return /color/i.test(t);
      })
      .map(function (t) {
        return e[t];
      })
      .join(" / ");
  }
  var vn = [
    "2026-11-23",
    "2026-12-07",
    "2026-12-08",
    "2026-12-25",
    "2027-01-01",
    "2027-02-08",
    "2027-02-09",
    "2027-03-24",
    "2027-03-25",
    "2027-03-26",
    "2027-04-02",
    "2027-05-01",
    "2027-05-25",
    "2027-06-17",
    "2027-06-20",
    "2027-07-09",
  ];
  function pn(e) {
    return e.getFullYear() + "-" + ("0" + (e.getMonth() + 1)).slice(-2) + "-" + ("0" + e.getDate()).slice(-2);
  }
  function gt(e) {
    var t = new Date();
    for (t.setDate(t.getDate() + e); t.getDay() === 0 || vn.indexOf(pn(t)) >= 0;) t.setDate(t.getDate() + 1);
    return t;
  }
  function At(e) {
    for (var t = new Date(), a = 0; a < e;) {
      t.setDate(t.getDate() + 1);
      var o = t.getDay();
      o > 0 && o < 6 && vn.indexOf(pn(t)) < 0 && a++;
    }
    return t;
  }
  function za(e) {
    return ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"][e.getDay()] + " " + e.getDate() + "/" + (e.getMonth() + 1);
  }
  window.__ixD = { gt: gt, At: At, za: za };
  function Fr(e) {
    if (!u(".ix-eta")) {
      var t = e.indexOf(Ze) === 0,
        a = t ? gt(5) : At(8),
        o = t ? gt(7) : At(10),
        n = t ? "5 a 7 días" : "8 a 10 días hábiles",
        i = u(".js-product-form");
      if (i) {
        var d = u(".price-container");
        (d &&
          !u(".ix-res") &&
          d.insertAdjacentHTML(
            "afterend",
            '<div class="ix-res"><p><b>Reservalo hoy con $' +
              (t ? "50.000" : /\/productos\/(combo-|par-de-mesas)/.test(location.pathname) ? "60.000" : "30.000") +
              "</b> de seña y pagás el resto en efectivo cuando te llega.</p></div>",
          ),
          i.insertAdjacentHTML(
            "beforebegin",
            '<div class="ix-eta"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M3 6h11v9h1.5a2.5 2.5 0 0 1 5 0H21v-4l-2.6-3.5H15V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h.5a2.5 2.5 0 0 1 5 0H14V7H3zm13 2.5h1.9L20 11v.5h-4zM6 15.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zm12 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/></svg><span>Pedilo hoy y te lo entregamos <b>armado</b> ' +
              (za(a) === za(o) ? "el <b>" + za(a) + "</b>" : "entre el <b>" + za(a) + "</b> y el <b>" + za(o) + "</b>") +
              "<small>" +
              n +
              " · fecha estimada, la coordinamos por WhatsApp</small></span></div>",
          ));
        var l = u(".ix-eta"),
          c = u('.js-product-form [data-store="shipping-calculator"]');
        l && c && (c.parentNode.insertBefore(l, c), l.classList.add("ix-eta-sc"));
        var f = u(".pm", i) || u(".pm"),
          v = f || u(".js-product-form .row.mb-4"),
          s =
            '<div class="ix-steps"><b class="ix-st-t">Cómo es tu compra</b><ol><li><i>1</i><span><b>Elegís y pagás</b>Seña en efectivo o transferencia, o tarjeta en cuotas</span></li><li><i>2</i><span><b>Lo fabricamos</b>En ' +
            n +
            ", en los colores que elegiste</span></li><li><i>3</i><span><b>Coordinamos la entrega</b>Te escribimos por WhatsApp para el día y horario</span></li><li><i>4</i><span><b>Te llega armado</b>" +
            (t ? "Listo para usar. Si es flotante, la instalación en la pared es opcional" : "Listo para usar, sin armar nada") +
            "</span></li></ol></div>",
          r =
            '<button type="button" class="ix-share"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>Mandáselo a alguien por WhatsApp</button>';
        v && v.insertAdjacentHTML("afterend", r + s);
        var m = u(".ix-share");
        m &&
          m.addEventListener("click", function () {
            var p = ((u("h1") || {}).textContent || "").trim(),
              h = It().replace(/Macadam/g, "Gris"),
              E = (u(".price-container") || {}).innerText || "",
              g = E.match(/\$\s?[\d.]+(?=[^$]*efectivo)/),
              V = g ? g[0].replace(/\s/, "") : "",
              A =
                "Mirá este mueble de Inefable: " +
                p +
                (h ? " (" + h + ")" : "") +
                (V ? " – " + V + " en efectivo" : "") +
                ". Te lo entregan armado. " +
                location.href.split("?")[0];
            window.open("https://wa.me/?text=" + encodeURIComponent(A), "_blank");
          });
        try {
          bn();
        } catch (p) {}
        try {
          Tr();
        } catch (p) {}
        try {
          Sr();
        } catch (p) {}
        try {
          Dr();
        } catch (p) {}
        Nr();
      }
    }
  }
  var si = [
    [
      "comoda-3-cajones",
      "comoda-4-cajones",
      "comoda-6-cajones-chico",
      "comoda-6-cajones-mediano",
      "comoda-6-cajones-grande",
      "comoda-8-cajones-chico",
      "comoda-8-cajones-mediano",
      "comoda-8-cajones-grande",
      "comoda-9-cajones-mediano",
      "comoda-9-cajones-grande",
    ],
    [
      "vajillero-frank",
      "vajillero-frank-xl",
      "vajillero-noa-mediano",
      "vajillero-noa-grande",
      "vajillero-ares",
      "vajillero-ares-xl",
      "vajillero-hades",
      "vajillero-astuk",
      "vajillero-madrid-mediano",
      "vajillero-biblioteca",
    ],
  ];
  function Et() {
    return (
      window.__cmpAll ||
        (window.__cmpAll = Promise.all(
          [1, 2, 3, 4].map(function (e) {
            return _a("/productos/" + (e > 1 ? "page/" + e + "/" : ""));
          }),
        ).then(function (e) {
          var t = {},
            a = [];
          return (
            e.forEach(function (o) {
              o.forEach(function (n) {
                t[n.u] || ((t[n.u] = 1), a.push(n));
              });
            }),
            a
          );
        })),
      window.__cmpAll
    );
  }
  function Mr(e) {
    return ha(e)
      .then(function (t) {
        var a = wa(t, e);
        if (!a) return null;
        var o = u(".user-content", t),
          n = o ? o.innerText : "",
          i = function (m) {
            var p = n.match(new RegExp(m + ":\\s*([\\d.,]+\\s*(?:cm|m)?)", "i"));
            return p ? p[1].replace(/\s+/g, " ") : "";
          },
          d = [];
        if (o) {
          for (
            var l = y("p,strong,h3,h4", o).filter(function (m) {
                return /caracter/i.test(m.textContent);
              })[0],
              c = l ? (l.closest("p") || l).nextElementSibling : null;
            c && c.tagName !== "UL";
          )
            c = c.nextElementSibling;
          c &&
            (d = y("li", c).map(function (m) {
              return m.textContent.trim().replace(/\.$/, "");
            }));
        }
        var f = (n.match(/Plazo de entrega:\s*([^\n.]+)/) || [])[1] || "",
          v =
            y(".breadcrumbs a, .breadcrumb a", t)
              .map(function (m) {
                return m.textContent.trim();
              })
              .filter(function (m) {
                return /^l[ií]nea/i.test(m);
              })[0] || "",
          s = {};
        a.variants.forEach(function (m) {
          [m.option0, m.option1].forEach(function (p) {
            p && /^(Blanco|Negro|Wengue|Kendall|Macadam|Riviera|Larice)$/.test(p) && (s[p === "Macadam" ? "Gris" : p] = 1);
          });
        });
        var r = /living/i.test(v);
        return {
          u: e,
          n: a.name,
          i: a.img,
          e: Math.min.apply(null, a.variants.map(Aa)),
          w: i("Ancho") || i("Largo") || i("Di[aá]metro"),
          h: i("Alto"),
          dp: i("Profundidad") || (i("Largo") && i("Ancho") ? i("Ancho") : ""),
          f: d,
          c: Object.keys(s),
          pl: f,
          ln: v,
          liv: r,
        };
      })
      .catch(function () {
        return null;
      });
  }
  function Rr() {
    y(".swiper-slide-duplicate").forEach(function (e) {
      (y(".rv", e)
        .concat(e.classList.contains("rv") ? [e] : [])
        .forEach(function (t) {
          t.classList.add("rv-in");
        }),
        y("img[data-srcset]", e).forEach(function (t) {
          t.getAttribute("srcset") ||
            (t.setAttribute("sizes", (t.offsetWidth || 200) + "px"),
            t.setAttribute("srcset", t.getAttribute("data-srcset")),
            t.classList.add("lazyloaded"));
        }));
    });
  }
  function Qr() {
    var e = u(".js-swiper-product");
    if (!(!e || e.__ixg)) {
      ((e.__ixg = 1), e.classList.add("ixg"));
      var t = 0,
        a = setInterval(function () {
          var o = e.swiper;
          if (((o || ++t > 40) && clearInterval(a), !!o)) {
            o.params.autoHeight = !0;
            var n = function () {
              try {
                o.updateAutoHeight(0);
              } catch (i) {}
            };
            (n(),
              o.on("slideChangeTransitionStart", function () {
                o.updateAutoHeight(250);
              }),
              y("img", e).forEach(function (i) {
                i.addEventListener("load", n);
              }),
              addEventListener("resize", n),
              [600, 1500, 3500].forEach(function (i) {
                setTimeout(n, i);
              }));
          }
        }, 250);
    }
  }
  function Cr() {
    if (!(innerWidth < 768)) {
      var e = u(".js-swiper-product"),
        t = e && e.closest(".col-md-7"),
        a = t && t.nextElementSibling,
        o = u(".cb.cb-side"),
        n = u(".pd-left");
      if (!(!a || !o || !n || o.classList.contains("ix-cbl") || !a.contains(o))) {
        var i = function (c) {
            return c.getBoundingClientRect().bottom;
          },
          d = i(n),
          l = 0;
        ([].slice.call(a.children).forEach(function (c) {
          c !== o && c.offsetHeight && (l = Math.max(l, i(c)));
        }),
          l - d > 150 && (o.classList.add("ix-cbl"), n.appendChild(o)));
      }
    }
  }
  var Wt = {
    "modulo-moderno-2-40": [[85, "2,40 m"]],
    "rack-kenai": [[55, "1,30 m"]],
    "panel-113": [[65, "1,70 m"]],
    "estante-flotante": [
      [43, "1,20 m"],
      [55, "1,65 m"],
    ],
    "estante-flotante-con-puerta": [
      [43, "1,20 m"],
      [55, "1,65 m"],
    ],
    "panel-102": [
      [55, "1,70 m"],
      [65, "2,20 m"],
      [75, "2,40 m"],
    ],
    "panel-1043": [
      [55, "1,50 m"],
      [65, "1,80 m"],
      [75, "2 m"],
    ],
    "panel-105": [
      [42, "1,25 m"],
      [55, "1,50 m"],
      [65, "1,80 m"],
    ],
    "panel-lara": [
      [43, "1,40 m"],
      [55, "1,90 m"],
      [65, "2,10 m"],
    ],
    "panel-1x1-5": [
      [42, "1 m"],
      [55, "1,50 m"],
      [65, "1,80 m"],
    ],
    "panel-101": [
      [55, "1,50 m"],
      [65, "1,80 m"],
      [75, "2 m"],
    ],
    "panel-103": [
      [55, "1,50 m"],
      [65, "1,80 m"],
      [75, "2 m"],
    ],
    "panel-9090": [
      [32, "0,90 m"],
      [55, "1,50 m"],
      [65, "1,80 m"],
    ],
    "panel-mdq": [
      [55, "1,60 m"],
      [65, "1,80 m"],
      [75, "2 m"],
    ],
    "panel-111": [
      [55, "1,60 m"],
      [65, "1,80 m"],
      [75, "2 m"],
    ],
    "modulo-inferior-vigilante": [[85, "2,50 m"]],
    "modulo-inferior-venecia": [[65, "1,60 m"]],
    "rack-vigilante": [[85, "2,50 m"]],
    "rack-venecia": [[65, "1,60 m"]],
    "rack-nordico": [[65, "1,80 m"]],
    "rack-2": [[65, "1,80 m"]],
    "rack-mesa": [[65, "1,80 m"]],
    "rack-34": [[65, "1,80 m"]],
    "rack-moderno": [[85, "2,40 m"]],
    "modulo-moderno-chico": [[65, "1,80 m"]],
    "modulo-moderno-1-60": [[55, "1,60 m"]],
    "modulo-moderno-2-00": [[75, "2 m"]],
    "rack-34-1-60": [[55, "1,60 m"]],
    "rack-34-2-00": [[75, "2 m"]],
    "rack-34-2-20": [[85, "2,20 m"]],
  };
  function jr() {
    var e = location.pathname;
    if (!(!/^\/linea-living\/(racks\/|paneles\/)?(page\/\d+\/)?$/.test(e) || u(".tvg"))) {
      var t = u(".js-product-table"),
        a = t && t.closest(".container");
      if (a) {
        var o = [32, 43, 50, 55, 65, 75, 85],
          n =
            '<section class="tvg container"><div class="tvg-in"><div class="tvg-hd"><span>GUÍA RÁPIDA</span><h3>¿Qué mueble va con tu tele?</h3><p>Elegí de cuántas pulgadas es y te mostramos los que le quedan bien.</p></div><div class="tvg-ch">' +
            o
              .map(function (s) {
                return '<button type="button" data-in="' + s + '">' + s + '"</button>';
              })
              .join("") +
            '</div><div class="tvg-res" hidden></div></div></section>';
        a.insertAdjacentHTML("beforebegin", n);
        var i = u(".tvg"),
          d = u(".tvg-res", i),
          l = null,
          c = function () {
            return (
              l ||
                (l = Promise.all([Ze, Ze + "page/2/"].map(_a)).then(function (s) {
                  var r = {};
                  return (
                    s.forEach(function (m) {
                      (m || []).forEach(function (p) {
                        var h = (p.u.match(/\/productos\/([^/]+)/) || [])[1];
                        h && (r[h] = p);
                      });
                    }),
                    r
                  );
                })),
              l
            );
          },
          f = function (s) {
            (y(".tvg-ch button", i).forEach(function (r) {
              r.classList.toggle("on", +r.dataset.in === s);
            }),
              (d.hidden = !1),
              (d.innerHTML = '<p class="tvg-w">Cargando…</p>'),
              c().then(function (r) {
                var m = Math.round(s * 2.54 * 0.8716),
                  p = [];
                (Object.keys(Wt).forEach(function (E) {
                  var g = Wt[E].filter(function (V) {
                    return V[0] >= s;
                  })[0];
                  g && r[E] && p.push({ p: r[E], o: g, multi: Wt[E].length > 1, pan: /panel|estante/.test(E) });
                }),
                  p.sort(function (E, g) {
                    return E.o[0] - g.o[0] || E.pan - g.pan;
                  }));
                var h = p
                  .map(function (E) {
                    return (
                      '<a class="tvg-it" href="' +
                      E.p.u +
                      '"><img src="' +
                      E.p.i +
                      '" alt="' +
                      _(E.p.n) +
                      '" loading="lazy"><div><b>' +
                      _(E.p.n) +
                      "</b><em>" +
                      (E.multi ? "Pedilo en " + E.o[1] + " de ancho" : E.o[1] + " de ancho") +
                      "</em>" +
                      (E.p.p ? "<strong>" + E.p.p + " <small>efectivo</small></strong>" : "") +
                      "</div></a>"
                    );
                  })
                  .join("");
                d.innerHTML =
                  '<p class="tvg-w">Una tele de ' +
                  s +
                  '" mide unos <b>' +
                  (m / 100).toFixed(2).replace(".", ",") +
                  " m</b> de ancho. Estos le quedan bien (" +
                  p.length +
                  '):</p><div class="tvg-l">' +
                  h +
                  '</div><p class="tvg-ft">¿Tu espacio es distinto? <a href="https://wa.me/' +
                  Ya +
                  "?text=" +
                  encodeURIComponent("Hola! Tengo una tele de " + s + '" y quiero un mueble a medida') +
                  '" target="_blank" rel="noopener">Te lo hacemos a medida</a></p>';
              }));
          };
        i.addEventListener("click", function (s) {
          var r = s.target.closest(".tvg-ch button");
          r && f(+r.dataset.in);
        });
        var v = function () {
          c();
        };
        (i.addEventListener("pointerenter", v, { once: !0 }), i.addEventListener("touchstart", v, { once: !0, passive: !0 }));
      }
    }
  }
  function Tr() {
    y(".js-external-video-iframe-container").forEach(function (e) {
      var t = e.firstElementChild,
        a = t && parseFloat(t.style.paddingTop);
      a && e.style.setProperty("--vr", (100 / a).toFixed(4));
    });
  }
  function bn(e) {
    if (!/[?&]variant=/.test(location.search)) {
      var t = u("[data-variants]");
      if (t) {
        var a;
        try {
          a = JSON.parse(t.getAttribute("data-variants"));
        } catch (s) {
          return;
        }
        var o = y(".js-product-slide").filter(function (s) {
          return !s.classList.contains("swiper-slide-duplicate");
        })[0];
        if (o) {
          var n = String(o.dataset.image || ""),
            i = a.filter(function (s) {
              return String(s.image) === n;
            });
          if (i.length) {
            var d = /^(Blanco|Negro|Wengue|Kendall|Macadam|Riviera|Larice)$/,
              l = function (s) {
                return u("select[name='variation[" + s + "]']");
              },
              c = [0, 1, 2].map(function (s) {
                var r = l(s);
                return r ? r.value : null;
              }),
              f =
                i.filter(function (s) {
                  return [0, 1, 2].every(function (r) {
                    return !c[r] || d.test(s["option" + r] || "") || s["option" + r] === c[r];
                  });
                })[0] || i[0];
            if (/mesa-redonda-100\//.test(location.pathname))
              f =
                a.filter(function (s) {
                  return s.option0 === c[0] && s.option1 === "Blanco" && s.option2 === "Negro";
                })[0] || f;
            if (/vajillero-ares-xl\//.test(location.pathname)) {
              f =
                a.filter(function (s) {
                  return s.option0 === "Kendall" && s.option1 === "Kendall" && s.option2 === c[2];
                })[0] || f;
              n = String(f.image);
            }
            if (
              ![0, 1, 2].every(function (s) {
                return !c[s] || f["option" + s] == null || f["option" + s] === c[s];
              })
            ) {
              var v = [0, 1].some(function (s) {
                var r = l(s),
                  m = f["option" + s];
                if (!r || !m || !d.test(m)) return !1;
                var p = r.closest(".js-product-variants-group");
                return !(p && u('button[data-v="' + m + '"]', p));
              });
              if (v && (e || 0) < 8) {
                setTimeout(function () {
                  bn((e || 0) + 1);
                }, 250);
                return;
              }
              ([0, 1, 2].forEach(function (s) {
                var r = l(s),
                  m = f["option" + s];
                if (!(!r || m == null || r.value === m)) {
                  var p = r.closest(".js-product-variants-group"),
                    h = p && u('button[data-v="' + m + '"]', p);
                  h ? h.click() : ((r.value = m), r.dispatchEvent(new Event("change", { bubbles: !0 })));
                }
              }),
                setTimeout(function () {
                  var s = u(".js-swiper-product");
                  if (s && s.swiper) {
                    var r = y(".swiper-slide", s),
                      m = -1;
                    (r.forEach(function (p, h) {
                      m < 0 && !p.classList.contains("swiper-slide-duplicate") && String(p.dataset.image) === n && (m = h);
                    }),
                      m >= 0 && s.swiper.activeIndex !== m && s.swiper.slideTo(m, 0));
                  }
                }, 300));
            }
          }
        }
      }
    }
  }
  function Sr() {
    if (!u(".ixcol")) {
      var e = u("[data-variants]"),
        t = u(".js-product-variants");
      if (!(!e || !t)) {
        var a;
        try {
          a = JSON.parse(e.getAttribute("data-variants"));
        } catch (m) {
          return;
        }
        var o = {};
        a.forEach(function (m) {
          m.image && (o[m.image] = (o[m.image] || 0) + 1);
        });
        var n = {},
          i = [],
          d = /^(Blanco|Negro|Wengue|Kendall|Macadam|Riviera|Larice)$/;
        if (
          (a.forEach(function (m) {
            !m.image || o[m.image] > 3 || n[m.image] || !m.image_url || !d.test(m.option0 || "") || ((n[m.image] = 1), i.push(m));
          }),
          !(i.length < 3))
        ) {
          var l = function (m) {
              return m === "Macadam" ? "Gris" : m;
            },
            c = function (m) {
              var p = l(m.option0),
                h = d.test(m.option1 || "") ? l(m.option1) : "";
              return !h || p === h ? "Todo " + p : p + " / " + h;
            },
            f = function (m) {
              return (m.indexOf("//") === 0 ? "https:" : "") + m.replace(/-1024-1024\./, "-480-0.");
            };
          t.insertAdjacentHTML(
            "afterend",
            '<div class="ixcol"><div class="ixcol-hd"><b>Miralo en cada color</b><span>' +
              i.length +
              ' combinaciones · tocá una para elegirla</span></div><div class="ixcol-l">' +
              i
                .map(function (m, p) {
                  return (
                    '<button type="button" class="ixcol-it" data-i="' +
                    p +
                    '"><img src="' +
                    f(m.image_url) +
                    '" alt="' +
                    _(c(m)) +
                    '" loading="lazy"><span>' +
                    _(c(m)) +
                    "</span></button>"
                  );
                })
                .join("") +
              "</div></div>",
          );
          var v = u(".ixcol"),
            s = function (m) {
              return u("select[name='variation[" + m + "]']");
            },
            r = function () {
              var m = s(0),
                p = s(1);
              y(".ixcol-it", v).forEach(function (h) {
                var E = i[+h.dataset.i];
                h.classList.toggle("on", !!m && m.value === E.option0 && (!p || !d.test(E.option1 || "") || p.value === E.option1));
              });
            };
          (v.addEventListener("click", function (m) {
            var p = m.target.closest(".ixcol-it");
            if (p) {
              var h = i[+p.dataset.i];
              ([0, 1].forEach(function (g) {
                var V = s(g),
                  A = h["option" + g];
                if (V && A && d.test(A) && V.value !== A) {
                  var x = V.closest(".js-product-variants-group"),
                    b = x && u('button[data-v="' + A + '"]', x);
                  b ? b.click() : ((V.value = A), V.dispatchEvent(new Event("change", { bubbles: !0 })));
                }
              }),
                r());
              var E = u(".js-swiper-product");
              (setTimeout(function () {
                if (!(!E || !E.swiper)) {
                  var g = y(".swiper-slide", E),
                    V = -1;
                  (g.forEach(function (A, x) {
                    V < 0 && !A.classList.contains("swiper-slide-duplicate") && A.dataset.image == String(h.image) && (V = x);
                  }),
                    V >= 0 && E.swiper.activeIndex !== V && E.swiper.slideTo(V));
                }
              }, 250),
                E && innerWidth < 768 && E.scrollIntoView({ behavior: "smooth", block: "start" }));
            }
          }),
            document.addEventListener("change", function (m) {
              m.target.matches && m.target.matches("select[name^='variation']") && setTimeout(r, 50);
            }),
            r());
        }
      }
    }
  }
  var dt = "https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@fddbf29/amb/",
    hn = [
      {
        i: dt + "living.webp",
        t: "Living",
        s: "Panel para TV 9090 · Rack 34 · Mesa Ratona Clásica",
        c: "/linea-living/",
        p: [
          [50, 22, "panel-9090"],
          [55, 59, "rack-34"],
          [22, 77, "mesa-ratona-clasica"],
        ],
      },
      {
        i: dt + "habitacion.webp",
        t: "Habitación",
        s: "Cama, respaldo, mesa de luz, cómoda y placard",
        c: "/linea-habitacion/",
        p: [
          [39, 36, "respaldo-de-cama-vertical"],
          [62, 74, "cama-1-plaza-con-6-cajones1"],
          [18, 52, "mesa-de-luz-flotante"],
          [70, 42, "comoda-6-cajones-chico"],
          [87, 28, "placard-41"],
        ],
      },
      {
        i: dt + "comedor.webp",
        t: "Comedor y cocina",
        s: "Vajillero, mesa, barra y recibidora",
        c: "/linea-cocina-comedor/",
        p: [
          [11, 44, "vajillero-ares"],
          [50, 57, "mesa-king-mediana"],
          [56, 45, "barra-mn"],
          [85, 46, "mesa-modelo-2"],
        ],
      },
      {
        i: dt + "estudio.webp",
        t: "Estudio",
        s: "Escritorio, biblioteca y biblioteca baja",
        c: "/linea-estudio/",
        p: [
          [18, 56, "biblioteca-baja-con-cerradura-chico"],
          [46, 33, "biblioteca-6-cubos"],
          [80, 56, "escritorio-mv"],
        ],
      },
      {
        i: dt + "comercial.webp",
        t: "Comercial",
        s: "Mostrador y armario de oficina",
        c: "/linea-comercial/",
        p: [
          [47, 63, "mostrador-con-panel"],
          [29, 28, "armario"],
        ],
      },
    ];
  function li() {
    var e = window.__ixLooks || hn;
    if (!(!e.length || u(".lk"))) {
      var t = location.pathname,
        a = t === "/" || !!u('[data-store="home-products-featured"]'),
        o;
      if (a && ((o = e), !!o.length)) {
        var n =
            '<section class="lk container' +
            (o.length === 1 ? " lk-one" : "") +
            '"><div class="lk-hd"><span>INSPIRATE</span><h3>Comprá el ambiente</h3><p>Tocá los puntos para ver cada mueble.</p></div><div class="lk-l">' +
            o
              .map(function (p, h) {
                return (
                  '<figure class="lk-it" data-i="' +
                  h +
                  '"><div class="lk-im"><img src="' +
                  p.i +
                  '" alt="' +
                  _(p.t || "Ambiente") +
                  '" loading="lazy">' +
                  p.p
                    .map(function (E, g) {
                      return (
                        '<button type="button" class="lk-dot" style="left:' +
                        E[0] +
                        "%;top:" +
                        E[1] +
                        '%" data-j="' +
                        g +
                        '" aria-label="Ver mueble"><i></i></button>'
                      );
                    })
                    .join("") +
                  "</div>" +
                  (p.t ? "<figcaption><b>" + _(p.t) + "</b>" + (p.s ? "<span>" + _(p.s) + "</span>" : "") + "</figcaption>" : "") +
                  "</figure>"
                );
              })
              .join("") +
            "</div></section>",
          i = a ? u(".amb") : null,
          d = u(".js-product-table"),
          l = u(".tvg");
        if (i) i.insertAdjacentHTML("afterend", n);
        else if (a) {
          var c = u('[data-store="home-products-featured"]');
          if (!c) return;
          c.insertAdjacentHTML("beforebegin", n);
        } else if (l) l.insertAdjacentHTML("afterend", n);
        else {
          var f = d && d.closest(".container");
          if (!f) return;
          f.insertAdjacentHTML("beforebegin", n);
        }
        var v = u(".lk"),
          s = null,
          r = u(".lk-l", v);
        o.length > 1 &&
          (v.insertAdjacentHTML(
            "beforeend",
            '<div class="lk-nav"><button type="button" data-d="-1" aria-label="Anterior">‹</button><button type="button" data-d="1" aria-label="Siguiente">›</button></div>',
          ),
          y(".lk-nav button", v).forEach(function (p) {
            p.addEventListener("click", function () {
              r.scrollBy({ left: +p.dataset.d * (r.children[0].offsetWidth + 12), behavior: "smooth" });
            });
          }));
        var m = function () {
          (s && (s.remove(), (s = null)),
            y(".lk-dot.on", v).forEach(function (p) {
              p.classList.remove("on");
            }));
        };
        (v.addEventListener("click", function (p) {
          var h = p.target.closest(".lk-dot");
          if (!h) {
            p.target.closest(".lk-pop") || m();
            return;
          }
          p.preventDefault();
          var E = h.classList.contains("on");
          if ((m(), !E)) {
            h.classList.add("on");
            var g = h.closest(".lk-it"),
              V = o[+g.dataset.i],
              A = V.p[+h.dataset.j],
              x = "/productos/" + A[2] + "/";
            ((s = document.createElement("a")), (s.className = "lk-pop" + (A[1] > 60 ? " lk-u" : "")), (s.href = x));
            var b = u(".lk-im", g),
              k = b.offsetWidth,
              w = Math.min(230, k - 16);
            ((s.style.width = w + "px"),
              (s.style.left = Math.max(8, Math.min(k - w - 8, (k * A[0]) / 100 - w / 2)) + "px"),
              (s.style.top = A[1] + "%"),
              (s.innerHTML = '<span class="lk-ld">Cargando…</span>'),
              b.appendChild(s));
            var U = s;
            ha(x)
              .then(function (B) {
                var j = wa(B, x);
                if (!(!j || U !== s)) {
                  var W = Math.min.apply(null, j.variants.map(Aa));
                  U.innerHTML =
                    '<img src="' +
                    j.img +
                    '" alt=""><div><b>' +
                    _(j.name) +
                    "</b><strong>$" +
                    Math.round(W).toLocaleString("es-AR") +
                    " <small>efectivo</small></strong><em>Ver mueble ›</em></div>";
                }
              })
              .catch(function () {
                U === s && (U.innerHTML = "<div><b>Ver mueble ›</b></div>");
              });
          }
        }),
          document.addEventListener("click", function (p) {
            s && !p.target.closest(".lk") && m();
          }));
      }
    }
  }
  var gn = "https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@92b5e5d/bn/",
    Vt = [
      {
        t: ["Armá tu combo", "y ahorrá."],
        b: "Ver combos",
        u: "/combos-ltm0n/",
        img: Ha + "combo-portada-384269390-n-b773e824505420608d17959066670891-1024-1024.webp",
        pos: "50% 58%",
        sub: "Cómoda + 2 mesas de luz en el mismo color · <b>$30.000 menos</b> en efectivo",
      },
      { t: ["Tu casa puede", "ser INEFABLE"], b: "Visualizá tu próximo mueble", u: "/disena-tu-mueble/" },
      {
        t: ["Nuestro mueble", "más vendido."],
        b: "Ver el rack",
        u: "/productos/modulo-moderno-2-40/",
        img: Ha + "modulo-moderno-r0-c6230e847f36aedb1617950128319235-1024-1024.webp",
        pos: "50% 62%",
        prod: "modulo-moderno-2-40",
      },
      {
        t: ["25% OFF", "en efectivo."],
        b: "Ver cómodas",
        u: "/linea-habitacion/comodas/",
        img: "https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@f510925/bn/comoda9-kendall.webp",
        pos: "50% 38%",
        from: ["/linea-habitacion/comodas/", "Cómodas desde "],
        off: 1,
      },
    ];
  function yr() {
    var e = u('[data-store="home-banner-promotional"]');
    if (e) {
      if (!u(".hb", e)) {
        var l =
          '<div class="hb' +
          '"><div class="hb-in container"><div class="hb-st" role="region" aria-roledescription="carrusel" aria-label="Promociones">' +
          Vt.map(function (b, k) {
            var w = 0;
            return (
              '<a class="hb-s' +
              (k === 0 ? " on" : "") +
              '" href="' +
              b.u +
              '" aria-label="' +
              _(b.t.join(" ") + " – " + b.b) +
              '"><div class="hb-ph">' +
              (b.img
                ? '<img src="' + b.img + '" alt="" style="object-position:' + (b.pos || "50% 50%") + '" loading="lazy">'
                : '<picture><source media="(max-width:767px)" srcset="' +
                  gn +
                  "m" +
                  (k + 1) +
                  '.webp"><img src="' +
                  gn +
                  "d" +
                  (k + 1) +
                  '.webp" alt="" ' +
                  (k ? 'loading="lazy"' : 'fetchpriority="high"') +
                  "></picture>") +
              '</div><div class="hb-tx">' +
              "<h2>" +
              b.t
                .map(function (U) {
                  return (
                    '<span class="hb-l">' +
                    U.split(" ")
                      .map(function (B) {
                        return (w++, '<span class="hb-w" style="--d:' + w + '"><span>' + _(B) + "</span></span>");
                      })
                      .join(" ") +
                    "</span>"
                  );
                })
                .join("") +
              "</h2>" +
              (b.sub ? '<p class="hb-sub">' + b.sub + "</p>" : b.from || b.prod ? '<p class="hb-sub" data-i="' + k + '">&nbsp;</p>' : "") +
              '<span class="hb-bt">' +
              _(b.b) +
              " <i>→</i></span></div></a>"
            );
          }).join("") +
          '</div><button type="button" class="hb-ar hb-p" aria-label="Anterior">‹</button><button type="button" class="hb-ar hb-n" aria-label="Siguiente">›</button><div class="hb-dt">' +
          Vt.map(function (b, k) {
            return '<button type="button" aria-label="Banner ' + (k + 1) + '"' + (k === 0 ? ' class="on"' : "") + "></button>";
          }).join("") +
          "</div></div></div>";
        (e.insertAdjacentHTML("afterbegin", l), e.classList.add("hb-on"));
        var c = function (b) {
          return "$" + Math.round(b).toLocaleString("es-AR");
        };
        // Este cartel hoy está oculto (lo reemplaza la portada .hx): sus precios se piden solo si llega a verse (22/12/2026)
        setTimeout(function () {
        var hv = u(".hb", e);
        if (!hv || !hv.getClientRects().length) return;
        Vt.forEach(function (b, k) {
          var w = u('.hb-sub[data-i="' + k + '"]', e);
          if (
            w &&
            (b.from &&
              (function () {
                var X = "ixhb:" + b.from[0],
                  Z;
                try {
                  Z = JSON.parse(localStorage.getItem(X));
                } catch (T) {}
                if (Z && Date.now() - Z.t < 216e5) {
                  w.innerHTML = b.from[1] + "<b>" + c(Z.q) + "</b> en efectivo";
                  return;
                }
                _a(b.from[0]).then(function (T) {
                  var S = Math.min.apply(
                    null,
                    (T || []).map(function (z) {
                      var R = parseFloat(
                        String(z.p)
                          .replace(/[^\d,]/g, "")
                          .replace(",", "."),
                      );
                      return isNaN(R) ? 1 / 0 : R;
                    }),
                  );
                  if (isFinite(S)) {
                    w.innerHTML = b.from[1] + "<b>" + c(S) + "</b> en efectivo";
                    try {
                      localStorage.setItem(X, JSON.stringify({ q: S, t: Date.now() }));
                    } catch (z) {}
                  }
                });
              })(),
            b.prod)
          ) {
            var U = "/productos/" + b.prod + "/",
              B = y(".js-item-product").filter(function (X) {
                return u('a[href*="' + U + '"]', X);
              })[0],
              j = B && u(".js-payment-discount-price-product", B),
              W = B && u("a[title]", B),
              N = j ? parseFloat(j.textContent.replace(/[^\d,]/g, "").replace(",", ".")) : NaN;
            if (W && !isNaN(N)) {
              w.innerHTML = _(W.title) + " · <b>" + c(N) + "</b> en efectivo";
              return;
            }
            ha(U).then(function (X) {
              var Z = wa(X, U);
              Z && (w.innerHTML = _(Z.name) + " · <b>" + c(Math.min.apply(null, Z.variants.map(Aa))) + "</b> en efectivo");
            });
          }
        });
        }, 2500);
        var f = u(".hb", e),
          v = y(".hb-s", f),
          s = y(".hb-dt button", f),
          r = 0,
          m = null,
          p = v.length;
        y("img", f).forEach(function (b, k) {
          if (k > 0) {
            var w = new Image();
            w.src = b.currentSrc || b.src;
          }
        });
        var h = function (b) {
            if (((b = (b + p) % p), b !== r)) {
              (v[r].classList.remove("on"), v[r].classList.add("off"));
              var k = v[r];
              (setTimeout(function () {
                k.classList.remove("off");
              }, 700),
                (r = b),
                v[r].offsetWidth,
                v[r].classList.add("on"),
                s.forEach(function (w, U) {
                  w.classList.toggle("on", U === r);
                }),
                E());
            }
          },
          E = function () {
            (clearTimeout(m),
              (m = setTimeout(function () {
                if (document.hidden) {
                  E();
                  return;
                }
                h(r + 1);
              }, 6e3)));
          };
        (u(".hb-p", f).addEventListener("click", function () {
          h(r - 1);
        }),
          u(".hb-n", f).addEventListener("click", function () {
            h(r + 1);
          }),
          s.forEach(function (b, k) {
            b.addEventListener("click", function () {
              h(k);
            });
          }));
        var g = null,
          V = 0,
          A = !1,
          x = u(".hb-st", f);
        (x.addEventListener(
          "touchstart",
          function (b) {
            ((g = b.touches[0].clientX), (V = b.touches[0].clientY), (A = !1));
          },
          { passive: !0 },
        ),
          x.addEventListener(
            "touchmove",
            function (b) {
              g !== null && Math.abs(b.touches[0].clientX - g) > 12 && (A = !0);
            },
            { passive: !0 },
          ),
          x.addEventListener("touchend", function (b) {
            if (g !== null) {
              var k = b.changedTouches[0].clientX - g,
                w = b.changedTouches[0].clientY - V;
              ((g = null), Math.abs(k) > 40 && Math.abs(k) > Math.abs(w) && h(r + (k < 0 ? 1 : -1)));
            }
          }),
          x.addEventListener(
            "click",
            function (b) {
              A && (b.preventDefault(), (A = !1));
            },
            !0,
          ),
          f.addEventListener("mouseenter", function () {
            clearTimeout(m);
          }),
          f.addEventListener("mouseleave", E),
          E());
      }
    }
  }
  function Lr() {
    var e = location.pathname;
    if (!(!/^\/linea-[a-z-]+\//.test(e) || u(".dz"))) {
      var t = u(".js-product-table"),
        a = t && t.closest(".container");
      if (a) {
        a.insertAdjacentHTML(
          "afterend",
          '<section class="dz container"><div class="dz-in"><div class="dz-tx"><span>HECHO A TU MEDIDA</span><h3>¿No encontraste lo que buscabas?</h3><p>Elegí un modelo, cambiá el ancho, el alto y la profundidad, y mirá el precio en efectivo al instante.</p></div><a class="dz-bt" href="/disena-tu-mueble/">Diseñá tu mueble <i>→</i></a></div></section>',
        );
        var o = u(".page-header h1");
        if (o && !u(".dz-pill")) {
          var n = location.pathname,
            i = /linea-living/.test(n)
              ? "liv"
              : /linea-habitacion/.test(n)
                ? "hab"
                : /linea-cocina/.test(n)
                  ? "come"
                  : /linea-estudio/.test(n)
                    ? "est"
                    : /linea-comercial/.test(n)
                      ? "com"
                      : "",
            d = /linea-living/.test(n)
              ? "living"
              : /linea-habitacion/.test(n)
                ? "dorm"
                : /linea-cocina/.test(n)
                  ? "come"
                  : /linea-estudio/.test(n)
                    ? "estu"
                    : /linea-comercial/.test(n)
                      ? "loca"
                      : "";
          o.insertAdjacentHTML(
            "afterend",
            '<div class="dz-pills"><a class="dz-pill" href="/disena-tu-mueble/">¿Otra medida? Diseñá el tuyo <i>→</i></a><button type="button" class="dz-pill dz-p2" data-a="' +
              i +
              '">Armá tu ambiente en 3D <i>→</i></button><button type="button" class="dz-pill dz-p3" data-q="' +
              d +
              '">¿No sabés cuál elegir? <i>→</i></button></div>',
          );
          var l = u(".dz-p2"),
            c = u(".dz-p3");
          (l &&
            l.addEventListener("click", function () {
              window.ixAmb3d && ixAmb3d(l.dataset.a || null);
            }),
            c &&
              c.addEventListener("click", function () {
                window.ixQuiz && ixQuiz(c.dataset.q || null);
              }));
        }
      }
    }
  }
  function Dr() {
    if (!(innerWidth < 768 || u(".dsb"))) {
      var e = u(".js-product-form .js-addtocart:not(.js-addtocart-placeholder)");
      if (e) {
        var t = (u(".page-header h1") || u("h1") || {}).textContent || "",
          a = u(".js-swiper-product img");
        document.body.insertAdjacentHTML(
          "beforeend",
          '<div class="dsb" aria-hidden="true"><div class="dsb-in"><img class="dsb-im" alt=""><div class="dsb-tx"><b>' +
            _(t.trim()) +
            '</b><small class="dsb-v"></small></div><div class="dsb-p"><b></b><small>en efectivo</small></div><button type="button" class="dsb-bt">Agregar al carrito</button></div></div>',
        );
        var o = u(".dsb"),
          n = function () {
            var l = u(".js-payment-discount-price-product");
            u(".dsb-p b", o).textContent = l ? l.textContent.trim() : "";
            var c = y("select[name^='variation']")
              .map(function (v) {
                return v.value === "Macadam" ? "Gris" : v.value;
              })
              .join(" / ");
            u(".dsb-v", o).textContent = c;
            var f = u(".js-swiper-product .swiper-slide-active img") || a;
            f && (u(".dsb-im", o).src = f.currentSrc || f.src);
          };
        (u(".dsb-bt", o).addEventListener("click", function () {
          e.click();
        }),
          document.addEventListener("change", function (l) {
            l.target.matches && l.target.matches("select[name^='variation']") && setTimeout(n, 300);
          }));
        var i = function (l) {
            if (!l) return !1;
            var c = l.getBoundingClientRect();
            return c.bottom > 0 && c.top < innerHeight;
          },
          d = function () {
            var l = u("footer"),
              c = !i(e) && !i(l) && !u(".js-modal.modal-show,.cx-ov.on");
            (c && !o.classList.contains("on") && n(), o.classList.toggle("on", !!c), document.body.classList.toggle("dsb-on", !!c));
          };
        (addEventListener("scroll", d, { passive: !0 }), addEventListener("resize", d), setTimeout(d, 600), n());
      }
    }
  }
  function Xr() {
    y("input.js-search-input").forEach(function (e) {
      if (!e.__ix) {
        e.__ix = 1;
        var t = e.closest("form");
        if (t) {
          t.classList.add("ixs-f");
          var a = document.createElement("div");
          ((a.className = "ixs"), (a.hidden = !0), t.appendChild(a));
          var o = null,
            n,
            i = function () {
              o ||
                Et().then(function (l) {
                  ((o = l), d());
                });
            },
            d = function () {
              var l = ga(e.value).trim();
              if (l.length < 2) {
                a.hidden = !0;
                return;
              }
              if (!o) {
                ((a.innerHTML = '<p class="ixs-l">Buscando…</p>'), (a.hidden = !1));
                return;
              }
              var c = l.split(/\s+/).map(function (v) {
                  return v.replace(/s$/, "");
                }),
                f = o.filter(function (v) {
                  var s = ga(v.n);
                  return c.every(function (r) {
                    return s.indexOf(r) >= 0;
                  });
                });
              ((a.innerHTML = f.length
                ? f
                    .slice(0, 6)
                    .map(function (v) {
                      return (
                        '<a href="' +
                        v.u +
                        '"><img src="' +
                        v.i +
                        '" alt="" loading="lazy"><span>' +
                        _(v.n) +
                        "</span><b>" +
                        _(v.p) +
                        "<small>efectivo</small></b></a>"
                      );
                    })
                    .join("") +
                  '<a class="ixs-all" href="/search/?q=' +
                  encodeURIComponent(e.value.trim()) +
                  '">Ver ' +
                  (f.length > 6 ? "los " + f.length + " resultados" : "todos los resultados") +
                  " →</a>"
                : '<p class="ixs-l">No encontramos "' +
                  _(e.value.trim()) +
                  '". <a href="https://wa.me/' +
                  Ya +
                  "?text=" +
                  encodeURIComponent("Hola! Busco: " + e.value.trim()) +
                  '" target="_blank" rel="noopener">Preguntanos por WhatsApp</a>: lo fabricamos a medida.</p>'),
                (a.hidden = !1));
            };
          (e.addEventListener("focus", i),
            e.addEventListener("input", function () {
              (i(), clearTimeout(n), (n = setTimeout(d, 120)));
            }),
            document.addEventListener("click", function (l) {
              t.contains(l.target) || (a.hidden = !0);
            }),
            e.addEventListener("keydown", function (l) {
              l.key === "Escape" && (a.hidden = !0);
            }));
        }
      }
    });
  }
  function Nr() {
    var e = location.pathname.replace(/\?.*$/, "");
    if (!(!/\/productos\/[^/]+\/?$/.test(e) || u(".ix-cmp"))) {
      e = e.replace(/\/?$/, "/");
      var t = u(".ix-steps") || u(".pm");
      t &&
        (t.insertAdjacentHTML(
          "afterend",
          '<div class="ix-cmp"><button type="button" class="ix-cmp-b"><span><b>Comparar con otros muebles</b><small>Elegí hasta 4 y miralos en un cuadro: medidas, precio, características y más</small></span><i>⇄</i></button></div>',
        ),
        u(".ix-cmp-b").addEventListener("click", function () {
          Hr(e);
        }));
    }
  }
  function Hr(e) {
    var t = [];
    try {
      t = JSON.parse(localStorage.getItem("ix_cmp") || "[]");
    } catch (V) {}
    ((t = t.filter(function (V) {
      return V !== e;
    })),
      t.unshift(e),
      (t = t.slice(0, 4)));
    var a = function () {
      try {
        localStorage.setItem("ix_cmp", JSON.stringify(t));
      } catch (V) {}
    };
    a();
    var o = document.createElement("div");
    ((o.className = "cx-ov"),
      (o.innerHTML =
        '<div class="cx" role="dialog" aria-label="Comparar muebles"><div class="cx-hd"><b>Comparar muebles</b><button type="button" class="cx-x" aria-label="Cerrar">×</button></div><button type="button" class="cx-tog"><span>Elegí los muebles</span><b class="cx-cnt"></b><i>▾</i></button><div class="cx-pw"><div class="cx-tool"><div class="cx-srch"><input type="search" placeholder="Filtrá por nombre (ej: cómoda, rack, vajillero)" autocomplete="off"></div></div><div class="cx-pick"><p class="cx-load">Cargando muebles…</p></div></div><div class="cx-tool cx-tool2"><b class="cx-sub">Comparación</b><label class="cx-dif"><input type="checkbox"> Mostrar solo diferencias</label></div><div class="cx-tb"></div></div>'),
      document.body.appendChild(o),
      (document.documentElement.style.overflow = "hidden"));
    var n = function () {
      (o.remove(), (document.documentElement.style.overflow = ""));
    };
    (u(".cx-x", o).addEventListener("click", n),
      o.addEventListener("click", function (V) {
        V.target === o && n();
      }));
    var i = u(".cx-pw", o),
      d = u(".cx-tog", o);
    (d.addEventListener("click", function () {
      o.classList.toggle("cx-closed");
    }),
      t.length > 1 && o.classList.add("cx-closed"));
    var l = u(".cx-srch input", o),
      c = u(".cx-pick", o),
      f = u(".cx-cnt", o),
      v = u(".cx-dif input", o),
      s = u(".cx-tb", o),
      r = {},
      m = function (V) {
        var A = t.indexOf(V);
        if (A >= 0) {
          V !== e && (t.splice(A, 1), a(), g());
          return;
        }
        if (t.length >= 4) {
          ((f.textContent = "Ya elegiste 4: sacá uno para sumar otro"), f.classList.add("cx-warn"));
          return;
        }
        (t.push(V), a(), g());
      },
      p = [],
      h = [];
    Et().then(function (V) {
      p = V;
      var A = mn();
      (A ? _a(A) : Promise.resolve([])).then(function (x) {
        var b = x.map(function (k) {
          return k.u;
        });
        ((h = p
          .filter(function (k) {
            return k.u === e;
          })
          .concat(
            p.filter(function (k) {
              return k.u !== e && b.indexOf(k.u) >= 0;
            }),
            p.filter(function (k) {
              return k.u !== e && b.indexOf(k.u) < 0;
            }),
          )),
          E());
      });
    });
    function E() {
      if (h.length) {
        var V = ga(l.value).trim(),
          A = V ? V.split(/\s+/) : [],
          x = h.filter(function (b) {
            var k = ga(b.n);
            return A.every(function (w) {
              return k.indexOf(w) >= 0;
            });
          });
        (f.classList.remove("cx-warn"),
          (f.textContent = t.length + " de 4 elegidos"),
          (c.innerHTML = x.length
            ? x
                .slice(0, 60)
                .map(function (b) {
                  var k = t.indexOf(b.u) >= 0;
                  return (
                    '<button type="button" class="cx-pc' +
                    (k ? " on" : "") +
                    '" data-u="' +
                    b.u +
                    '"><img src="' +
                    b.i +
                    '" alt="" loading="lazy"><span>' +
                    _(b.n) +
                    "</span><b>" +
                    _(b.p) +
                    "</b><i>" +
                    (b.u === e ? "Estás viendo" : k ? "✓ Elegido" : "+ Comparar") +
                    "</i></button>"
                  );
                })
                .join("")
            : '<p class="cx-load">No encontramos ese mueble.</p>'),
          y(".cx-pc", c).forEach(function (b) {
            b.addEventListener("click", function () {
              m(b.dataset.u);
            });
          }));
      }
    }
    (l.addEventListener("input", E),
      v.addEventListener("change", function () {
        g();
      }));
    function g() {
      (E(),
        (s.innerHTML = '<p class="cx-load">Cargando…</p>'),
        Promise.all(
          t.map(function (V) {
            return r[V]
              ? Promise.resolve(r[V])
              : Mr(V).then(function (A) {
                  return ((r[V] = A), A);
                });
          }),
        ).then(function (V) {
          V = V.filter(Boolean);
          var A = function (U) {
              var B = U.liv ? gt(5) : At(8),
                j = U.liv ? gt(7) : At(10);
              return za(B) + " al " + za(j);
            },
            x = [
              [
                "Precio en efectivo",
                function (U) {
                  return '<b class="cx-pr">$' + Math.round(U.e).toLocaleString("es-AR") + "</b>";
                },
              ],
              [
                "Ancho / largo",
                function (U) {
                  return U.w || "–";
                },
              ],
              [
                "Alto",
                function (U) {
                  return U.h || "–";
                },
              ],
              [
                "Profundidad",
                function (U) {
                  return U.dp || "–";
                },
              ],
              [
                "Características",
                function (U) {
                  return U.f.length
                    ? "<ul>" +
                        U.f
                          .map(function (B) {
                            return "<li>" + _(B) + "</li>";
                          })
                          .join("") +
                        "</ul>"
                    : "–";
                },
              ],
              [
                "Colores",
                function (U) {
                  return U.c.join(", ") || "–";
                },
              ],
              [
                "Entrega estimada",
                function (U) {
                  return A(U) + "<small>" + (U.liv ? "5 a 7 días" : "8 a 10 días hábiles") + "</small>";
                },
              ],
              [
                "Línea",
                function (U) {
                  return _(U.ln.replace(/^l[ií]nea\s*/i, "")) || "–";
                },
              ],
              [
                "Se entrega",
                function () {
                  return "Armado";
                },
              ],
              [
                "A medida",
                function () {
                  return "Sí, lo calculás en la ficha";
                },
              ],
            ],
            b = function (U) {
              var B = document.createElement("div");
              return ((B.innerHTML = U), B.textContent.trim());
            },
            k =
              '<div class="cx-sc"><table><thead><tr><th></th>' +
              V.map(function (U) {
                return (
                  '<th><div class="cx-hc">' +
                  (V.length > 1 && U.u !== e
                    ? '<button type="button" class="cx-rm" data-u="' + U.u + '" aria-label="Quitar">×</button>'
                    : "") +
                  '<a href="' +
                  U.u +
                  '"><img src="' +
                  U.i +
                  '" alt=""><span>' +
                  _(U.n) +
                  "</span></a>" +
                  (U.u === e ? "<em>Estás viendo</em>" : "") +
                  "</div></th>"
                );
              }).join("") +
              (V.length < 4 ? '<th class="cx-emp"><div>Sumá otro mueble<br><small>tocá una tarjeta de arriba</small></div></th>' : "") +
              "</tr></thead><tbody>";
          (x.forEach(function (U) {
            var B = V.map(U[1]),
              j =
                V.length > 1 &&
                B.every(function (W) {
                  return b(W) === b(B[0]);
                });
            (v.checked && j && U[0] !== "Precio en efectivo") ||
              (k +=
                '<tr class="cx-lbr"><td colspan="' +
                (V.length + (V.length < 4 ? 1 : 0)) +
                '">' +
                U[0] +
                "</td></tr><tr" +
                (j ? ' class="cx-eq"' : "") +
                "><th>" +
                U[0] +
                "</th>" +
                B.map(function (W) {
                  return "<td>" + W + "</td>";
                }).join("") +
                (V.length < 4 ? '<td class="cx-emp"></td>' : "") +
                "</tr>");
          }),
            (k +=
              "<tr><th></th>" +
              V.map(function (U) {
                return '<td><a class="cx-go" href="' + U.u + '">Ver producto</a></td>';
              }).join("") +
              (V.length < 4 ? '<td class="cx-emp"></td>' : "") +
              "</tr></tbody></table></div>"));
          var w = Math.min.apply(
            null,
            V.map(function (U) {
              return U.e;
            }),
          );
          ((s.innerHTML = k),
            V.length > 1 &&
              y(".cx-pr", s).forEach(function (U, B) {
                V[B].e === w && U.insertAdjacentHTML("afterend", '<small class="cx-best">El más económico</small>');
              }),
            y(".cx-rm", s).forEach(function (U) {
              U.addEventListener("click", function () {
                ((t = t.filter(function (B) {
                  return B !== U.dataset.u;
                })),
                  a(),
                  g());
              });
            }));
        }));
    }
    (g(),
      setTimeout(function () {
        l.focus();
      }, 100));
  }
  function di(e, t) {
    var a = Se[e];
    if (!a) return;
    Promise.all(a.map(_a)).then(function (n) {
      n = n.map(function (v) {
        return fn(
          v.filter(function (s) {
            return s.n !== t;
          }),
        );
      });
      for (
        var i = [], d = 0;
        i.length < 4 &&
        n.some(function (v) {
          return v.length;
        });
      ) {
        var l = n[d % n.length];
        (l.length && i.push(l.shift()), d++);
      }
      if (i.length) {
        var c =
            '<div class="ca-hd"><h3>Completá el ambiente</h3><p>Se agregan en el mismo color que elegiste</p></div><div class="ca-row">' +
            i
              .map(function (v) {
                return (
                  '<div class="ca-it"><a href="' +
                  v.u +
                  '"><img src="' +
                  v.i +
                  '" alt="' +
                  _(v.n) +
                  '" loading="lazy"></a><div><a href="' +
                  v.u +
                  '" class="ca-n">' +
                  _(v.n) +
                  "</a><strong>" +
                  _(v.p) +
                  '</strong><span>efectivo</span><button type="button" class="ca-add" data-u="' +
                  v.u +
                  '">+ Agregar</button></div></div>'
                );
              })
              .join("") +
            "</div>",
          f = function (v) {
            var s = u(".cb");
            if (s) (s.classList.add("ca"), (s.innerHTML = c), o(s));
            else if (v < 20)
              setTimeout(function () {
                f(v + 1);
              }, 400);
            else {
              var r = u('[data-store^="product-description-"]') || u(".fq");
              r && (r.insertAdjacentHTML("afterend", '<section class="cb ca container">' + c + "</section>"), o(u(".ca")));
            }
          };
        f(0);
      }
    });
    function o(n) {
      n.addEventListener("click", function (i) {
        var d = i.target.closest(".ca-add");
        !d ||
          d.disabled ||
          ((d.disabled = !0),
          (d.textContent = "Agregando…"),
          ha(d.dataset.u)
            .then(function (l) {
              var c = wa(l, d.dataset.u);
              if (!c) throw 0;
              var f = dn(c, ct());
              return st(c.id, f.id, 1).then(function () {
                ((d.textContent = "✓ Agregado"),
                  d.classList.add("ok"),
                  ht("<b>" + _(c.name) + "</b> se agregó al carrito · <a href='/comprar/'>Ver carrito</a>"));
              });
            })
            .catch(function () {
              ((d.disabled = !1), (d.textContent = "+ Agregar"), (location.href = d.dataset.u));
            }));
      });
    }
  }
  function ui(e) {
    var t = ea[e],
      a = u(".js-product-form") || u("form[action*='comprar']");
    if (!(!t || !a || u(".jg"))) {
      var o = u("[data-variants]");
      if (o) {
        var n;
        try {
          n = JSON.parse(o.getAttribute("data-variants"));
        } catch (l) {
          return;
        }
        var i = n[0].product_id,
          d = (u("h1") || {}).textContent || "";
        Promise.all(
          t.map(function (l) {
            return _a(l[0]);
          }),
        ).then(function (l) {
          if (
            ((l = l.map(function (g) {
              return fn(
                g.filter(function (V) {
                  return V.n.trim() !== d.trim();
                }),
              );
            })),
            !!l.some(function (g) {
              return g.length;
            }))
          ) {
            var c =
                '<section class="jg"><div class="jg-hd"><b>Armá tu juego</b><span>Sumá muebles que combinan, en el mismo color.</span></div><div class="jg-l jg-me"><span class="jg-ck on"></span><div class="jg-tx"><small>Este mueble</small><b>' +
                _(d) +
                '</b></div><em class="jg-p" data-me="1"></em></div>' +
                t
                  .map(function (g, V) {
                    var A = l[V];
                    return A.length
                      ? '<div class="jg-l" data-i="' +
                          V +
                          '"><button type="button" class="jg-ck" aria-label="Sumar ' +
                          _(g[1]) +
                          '"></button><div class="jg-tx"><small>' +
                          _(g[1]) +
                          "</small><select>" +
                          A.map(function (x) {
                            return '<option value="' + x.u + '">' + _(x.n) + "</option>";
                          }).join("") +
                          '</select></div><div class="jg-q"><button type="button" data-d="-1">−</button><span>' +
                          g[2] +
                          '</span><button type="button" data-d="1">+</button></div><em class="jg-p"></em></div>'
                      : "";
                  })
                  .join("") +
                '<div class="jg-ft"><div><small>Total del juego en efectivo</small><b class="jg-t">—</b><small class="jg-c"></small></div><button type="button" class="jg-go" disabled>Agregar el juego al carrito</button></div><p class="jg-n">Colores: <span class="jg-col"></span>. Si querés combinar otros colores, agregá cada mueble por separado.</p></section>',
              f = u("[data-store='product-buy-button']"),
              v = (f && f.closest(".js-product-form, form")) || a;
            (u(".pm") || v).insertAdjacentHTML("afterend", c);
            var s = u(".jg");
            if (s) {
              var r = y(".jg-l[data-i]", s),
                m = function () {
                  return r.map(function (g) {
                    return {
                      on: u(".jg-ck", g).classList.contains("on"),
                      u: u("select", g).value,
                      n: +u(".jg-q span", g).textContent,
                      r: g,
                    };
                  });
                },
                p = function () {
                  var g = ct(),
                    V = Object.keys(g),
                    A = y(".js-product-variants select, select[name^='variation']").map(function (x) {
                      var b = x.closest(".form-group"),
                        k = b && u("label", b);
                      return k ? k.textContent.replace(/:.*$/, "").trim() : x.name;
                    });
                  return (
                    n.find(function (x) {
                      return A.every(function (b, k) {
                        return x["option" + k] == null || ga(x["option" + k]) === ga(g[b]);
                      });
                    }) || n[0]
                  );
                },
                h = function () {
                  var g = ct();
                  u(".jg-col", s).textContent = It() || "los que elegiste";
                  var V = p();
                  u("[data-me]", s).textContent = ke(Aa(V));
                  var A = m(),
                    x = Aa(V),
                    b = V.price_number,
                    k = !0;
                  Promise.all(
                    A.map(function (w) {
                      return w.on
                        ? ha(w.u).then(function (U) {
                            var B = wa(U, w.u);
                            if (!B) return null;
                            var j = dn(B, g);
                            return ((u(".jg-p", w.r).textContent = ke(Aa(j) * w.n)), { p: B, v: j, n: w.n });
                          })
                        : null;
                    }),
                  ).then(function (w) {
                    (w.forEach(function (j) {
                      j && ((x += Aa(j.v) * j.n), (b += j.v.price_number * j.n));
                    }),
                      A.forEach(function (j) {
                        j.on || (u(".jg-p", j.r).textContent = "");
                      }));
                    var U =
                      1 +
                      w.filter(Boolean).reduce(function (j, W) {
                        return j + W.n;
                      }, 0);
                    ((u(".jg-t", s).textContent = ke(x)), (u(".jg-c", s).textContent = U + " muebles · precio en efectivo"));
                    var B = u(".jg-go", s);
                    ((B.disabled = U < 2),
                      (B.textContent = U < 2 ? "Elegí qué sumar" : "Agregar el juego al carrito (" + U + ")"),
                      (s._res = w),
                      (s._mv = V));
                  });
                };
              (s.addEventListener("click", function (g) {
                var V = g.target.closest("button");
                if (V) {
                  var A = V.closest(".jg-l");
                  if (V.classList.contains("jg-ck") && A && A.dataset.i != null)
                    (V.classList.toggle("on"), A.classList.toggle("on", V.classList.contains("on")), h());
                  else if (V.dataset.d) {
                    var x = u("span", V.parentNode),
                      b = Math.max(1, Math.min(4, +x.textContent + +V.dataset.d));
                    ((x.textContent = b),
                      u(".jg-ck", A).classList.contains("on") || (u(".jg-ck", A).classList.add("on"), A.classList.add("on")),
                      h());
                  } else if (V.classList.contains("jg-go") && !V.disabled) {
                    ((V.disabled = !0), (V.textContent = "Agregando…"));
                    var k = s._mv || p(),
                      w = [[i, k.id, 1]].concat(
                        (s._res || []).filter(Boolean).map(function (U) {
                          return [U.p.id, U.v.id, U.n];
                        }),
                      );
                    w.reduce(function (U, B) {
                      return U.then(function () {
                        return st(B[0], B[1], B[2]);
                      });
                    }, Promise.resolve())
                      .then(function () {
                        location.href = "/comprar/";
                      })
                      .catch(function () {
                        ((V.disabled = !1), (V.textContent = "Probá de nuevo"));
                      });
                  }
                }
              }),
                y("select", s).forEach(function (g) {
                  g.addEventListener("change", function () {
                    var V = g.closest(".jg-l");
                    (u(".jg-ck", V).classList.add("on"), V.classList.add("on"), h());
                  });
                }),
                y(".js-product-variants select, select[name^='variation']").forEach(function (g) {
                  g.addEventListener("change", function () {
                    setTimeout(h, 50);
                  });
                }));
              var E = r[0];
              (E && (u(".jg-ck", E).classList.add("on"), E.classList.add("on")), h());
            }
          }
        });
      }
    }
  }
  var zr =
      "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",
    An = "inefable-26",
    Ya = "5491124684500";
  /* Paneles de catálogo más anchos que el estándar: [ancho, alto, efectivo, lista]. A medida se cobra la medida que sigue
     (decisión de Astor, 18/12/2026; misma regla que precioPanel del cotizador). Si cambia un precio de panel, cambiarlo acá. */
  var PNL = {
    "panel-101": [[180, 140, 315500, 420700], [200, 150, 335000, 446600]],
    "panel-103": [[180, 140, 315500, 420700], [200, 150, 335000, 446600]],
    "panel-111": [[180, 150, 405400, 540500], [200, 150, 474500, 632600]],
    "panel-mdq": [[180, 150, 405400, 540500], [200, 150, 474500, 632600]],
    "panel-1043": [[180, 140, 364100, 485500], [200, 150, 393300, 524400]],
    "panel-102": [[220, 150, 497500, 663300], [240, 180, 520500, 694000]],
    "panel-lara": [[190, 120, 323100, 430800], [210, 140, 339300, 452400]],
    "panel-9090": [[150, 110, 242600, 323500], [180, 120, 260400, 347200]],
    "panel-105": [[150, 120, 269600, 359500], [180, 150, 301700, 402300]],
    "panel-1x1-5": [[150, 150, 314400, 419200], [180, 150, 362000, 482600]],
  };
  function panelCat(e, t, r) {
    if (!e.cv || r.over || !(t[0] > e.b[0])) return r;
    var h = Math.max(t[1] || 0, e.b[1]),
      v = e.cv.filter(function (x) { return x[0] >= t[0] && x[1] + 10 >= h; })[0];
    if (v) return { e: v[2], li: v[3], over: !1, same: !1 };
    var p = e.cv.filter(function (x) { return x[0] >= t[0]; })[0] || e.cv[e.cv.length - 1];
    return r.e >= p[2] ? r : { e: p[2], li: p[3], over: !1, same: !1 };
  }
  function Ka() {
    try {
      for (var e = atob(zr), t = new Uint8Array(e.length), a = 0; a < e.length; a++) t[a] = e.charCodeAt(a) ^ An.charCodeAt(a % An.length);
      var o = JSON.parse(new TextDecoder().decode(t));
      /* Moderno 1,60 m (oferta especial, Astor 22/12/2026): mismos adicionales que el de 1,80 */
      var mch = o["modulo-moderno-chico"];
      if (mch) o["modulo-moderno-1-60"] = Object.assign({}, mch, { e: 253900, li: 338500, b: [160, 40, 30] });
      /* 2 m: mismo precio y adicionales que el de 2,40 */
      var m24 = o["modulo-moderno-2-40"];
      if (m24) o["modulo-moderno-2-00"] = Object.assign({}, m24, { b: [200, 40, 30], o: m24.o.filter(function (x) { return x[0] !== 0; }) });
      /* Rack 34 en otras medidas (Astor, 30/12/2026): precio = el de 1,80 m + el adicional por ancho; el de 1,60 vale lo mismo que el de 1,80 */
      var r34 = o["rack-34"];
      if (r34)
        [160, 200, 220].forEach(function (w) {
          var ad = w > r34.b[0] ? (r34.o.filter(function (x) { return x[0] === 0 && x[1] === w; })[0] || [0, 0, 0, 0])[3] : 0,
            ef = Math.ceil((r34.e + ad) / 100) * 100;
          o["rack-34-" + (w / 100).toFixed(2).replace(".", "-")] = Object.assign({}, r34, {
            e: ef,
            li: ad ? Math.floor(ef / 75) * 100 : r34.li,
            b: [w, r34.b[1], r34.b[2]],
            o: r34.o
              .filter(function (x) { return x[0] !== 0 || x[1] > w; })
              .map(function (x) { return x[0] === 0 ? [x[0], x[1], x[2], x[3] - ad] : x; }),
          });
        });
      return (o["mesa-king-mediana"] && o["mesa-king-grande"] && (o["mesa-king-mediana"].k2 = o["mesa-king-grande"]),
        Object.keys(PNL).forEach(function (k) { o[k] && (o[k].cv = PNL[k]); }), o);
    } catch (n) {
      return {};
    }
  }
  var xt = function (e) {
    return Math.ceil(e / 100) * 100;
  };
  function Pr() {
    var e = (location.pathname.match(/\/productos\/([^/]+)/) || [])[1];
    if (!(!e || u(".md"))) {
      var t = Ka(),
        a = t[e];
      if (a) {
        var o = function () {
            if (a.t !== "v") return a;
            var g = ct(),
              V = Object.keys(g)
                .map(function (x) {
                  return g[x];
                })
                .join(" "),
              A = a.o.find(function (x) {
                return V.indexOf(x[0]) >= 0;
              });
            return (A || a.o[0])[1];
          },
          n = function () {
            var g = o();
            if (g.t === "j")
              return g.d.map(function (A) {
                return [A[0], A[1]];
              });
            var V = ["Ancho", "Alto", "Profundidad"];
            return g.b
              .map(function (A, x) {
                return [V[x], A];
              })
              .filter(function (A, x) {
                return A[1] > 0 && !(g.p && x == 2);
              });
          },
          i = u(".pm"),
          d =
            '<div class="md-in"></div><button type="button" class="md-go">Calcular precio</button><div class="md-r" hidden></div><p class="md-n">Medidas en centímetros. Es un precio estimado: te lo confirmamos por WhatsApp antes de fabricarlo. ' +
            (aa[e] ? '<a class="md-dz" href="/disena-tu-mueble/?m=' + e + '">Verlo dibujado en el diseñador →</a>' : "") +
            "</p>";
        if (i) {
          var l = u(".pm-ft", i),
            c = l && u(".wa-btn", l);
          (c && (c.outerHTML = '<button type="button" class="md-tg">Calcular a medida</button>'),
            i.insertAdjacentHTML("beforeend", '<div class="md md-pm" hidden><div class="md-b">' + d + "</div></div>"));
          var f = u(".md-tg", i),
            v = u(".md-pm", i);
          f &&
            f.addEventListener("click", function () {
              if (((v.hidden = !v.hidden), (f.textContent = v.hidden ? "Calcular a medida" : "Cerrar"), !v.hidden)) {
                var g = u("input", v);
                g && g.focus();
              }
            });
        } else {
          var s = u(".js-product-form");
          if (!s) return;
          s.insertAdjacentHTML(
            "afterend",
            '<details class="md"><summary><span><b>¿Lo necesitás a otra medida?</b><small>Calculá el precio al instante y pedilo por WhatsApp.</small></span><i>+</i></summary><div class="md-b">' +
              d +
              "</div></details>",
          );
        }
        var r = u(".md"),
          m = u(".md-in", r),
          p = u(".md-r", r),
          h = function () {
            var g = kt(o(), e);
            return n().map(function (V, A) {
              var x = g[A];
              return x && x.v === V[1] ? x : { min: 10, max: 400 };
            });
          },
          E = function () {
            var g = h();
            ((m.innerHTML = n()
              .map(function (V, A) {
                return (
                  "<label><span>" +
                  _(V[0]) +
                  '</span><input type="number" inputmode="numeric" min="' +
                  g[A].min +
                  '" max="' +
                  g[A].max +
                  '" data-i="' +
                  A +
                  '" placeholder="' +
                  V[1] +
                  '" value="' +
                  V[1] +
                  '"><em>cm</em><small class="md-lm">De ' +
                  g[A].min +
                  " a " +
                  g[A].max +
                  " cm</small></label>"
                );
              })
              .join("")),
              (p.hidden = !0));
          };
        (E(),
          y(".js-product-variants select, select[name^='variation']").forEach(function (g) {
            g.addEventListener("change", function () {
              a.t === "v" && E();
            });
          }),
          u(".md-go", r).addEventListener("click", function () {
            var g = o(),
              V = n(),
              A = h(),
              x = !1,
              b = 0,
              k = 0,
              w = y("input", m).map(function (C, L) {
                var P = Math.round(+C.value);
                P = P > 0 ? P : V[L][1];
                var he = Math.max(A[L].min, Math.min(A[L].max, P));
                return (he !== P && ((x = !0), L === 0 && P > he && ((b = he), (k = P)), (C.value = he)), he);
              }),
              U = b ? wn(e, k) : null,
              B = Gt(g, w),
              j = B.e,
              W = B.li,
              N = B.over,
              X = B.same,
              Z = ((u("h1") || {}).textContent || "").trim(),
              T = V.map(function (C, L) {
                return C[0] + " " + w[L] + " cm";
              }).join(" x "),
              S = It(),
              z =
                "Hola! Quiero pedir a medida: " +
                Z +
                ". Medidas: " +
                T +
                (S ? ". Colores: " + S.replace(/Macadam/g, "Gris") : "") +
                (N ? ". ¿Me pasan el precio?" : ". En la web me figura " + ke(j) + " en efectivo.");
            p.hidden = !1;
            var R = N ? null : Vn(e, w, j, t);
            p.innerHTML =
              (U ? Un(U, b) : R ? xn(R) : "") +
              (x && !U
                ? '<p class="md-x">Ajustamos la medida al máximo o mínimo que fabricamos. Si necesitás otra, consultanos.</p>'
                : "") +
              (N
                ? '<p class="md-x">Esa medida la cotizamos a mano. Escribinos y te pasamos el precio en el día.</p><a class="md-wa" target="_blank" rel="noopener" href="https://wa.me/' +
                  Ya +
                  "?text=" +
                  encodeURIComponent(z) +
                  '">Consultar por WhatsApp</a>'
                : '<div class="md-p"><small>' +
                  (X ? "Precio en efectivo · igual que la medida estándar" : "Precio a medida en efectivo") +
                  "</small><b>" +
                  ke(j) +
                  ' <em>en efectivo</em></b></div><a class="md-wa" target="_blank" rel="noopener" href="https://wa.me/' +
                  Ya +
                  "?text=" +
                  encodeURIComponent(z) +
                  '">Pedirlo por WhatsApp</a>');
          }));
      }
    }
  }
  function Gt(e, t) {
    e.k2 && t[0] > e.d[0][1] && t[0] <= e.k2.d[0][1] && (e = e.k2);
    var a,
      o,
      n = !1,
      i = !1,
      d = !1;
    if (e.t === "j") {
      var l = 1;
      (e.d.forEach(function (m, p) {
        (t[p] > m[1] && (d = !0), (l *= Math.max(t[p], m[1]) / m[1]));
      }),
        /ancho|largo/i.test(e.d[0][0]) && t[0] > 195 && (n = !0),
        d ? ((a = xt(e.f * l + (e.g || 11e4))), (o = xt(a / 0.75))) : ((i = !0), (a = e.e), (o = e.li)));
    } else {
      var c = 0,
        f = t[0],
        v = t[1];
      if (e.p && (f > e.b[0] || v > e.b[1])) {
        var s = e.o.some(function (m) {
          return m[0] === 3;
        });
        if (!s)
          [0, 1].forEach(function (m) {
            var p = t[m];
            if (p > e.b[m]) {
              var h = e.o
                .filter(function (E) {
                  return E[0] === m && E[1] >= p;
                })
                .sort(function (E, g) {
                  return E[1] - g[1];
                })[0];
              h ? (c += h[3]) : (n = !0);
            }
          });
        else {
          var r = e.o
            .filter(function (m) {
              return m[0] === 3;
            })
            .map(function (m) {
              return { a: m[1] || e.b[0], b: m[2] || e.b[1], c: m[3] };
            })
            .filter(function (m) {
              return m.a >= f && m.b >= v;
            })
            .sort(function (m, p) {
              return m.c - p.c;
            });
          r.length ? (c += r[0].c) : (n = !0);
        }
      }
      (e.p ||
        [0, 1, 2].forEach(function (m) {
          var p = t[m];
          if (p > e.b[m] && e.b[m] > 0) {
            var h = e.o
              .filter(function (E) {
                return E[0] === m && E[1] >= p;
              })
              .sort(function (E, g) {
                return E[1] - g[1] || E[3] - g[3];
              })[0];
            h ? (c += h[3]) : (n = !0);
          }
        }),
        !c && !n ? ((i = !0), (a = e.e), (o = e.li)) : ((a = xt(e.e + c)), (o = e.li + (c ? xt(c / 0.75) : 0))));
    }
    return panelCat(e, t, { e: a, li: o, over: n, same: i });
  }
  var Jt = [
    ["comoda-6-cajones-chico", "comoda-6-cajones-mediano", "comoda-6-cajones-grande"],
    ["comoda-8-cajones-chico", "comoda-8-cajones-mediano", "comoda-8-cajones-grande"],
    ["comoda-9-cajones-mediano", "comoda-9-cajones-grande"],
    ["vajillero-frank", "vajillero-frank-xl"],
    ["vajillero-noa-mediano", "vajillero-noa-grande"],
    ["vajillero-ares", "vajillero-ares-xl"],
    ["modulo-moderno-1-60", "modulo-moderno-chico", "modulo-moderno-2-00", "modulo-moderno-2-40"],
    ["rack-34-1-60", "rack-34", "rack-34-2-00", "rack-34-2-20"],
  ];
  function En(e, t) {
    /* El Rack 34 se hace a medida hasta 2,70 m desde cualquiera de sus medidas: sin tope */
    if (/^rack-34/.test(e)) return 0;
    t = t || kn();
    var a = Jt.filter(function (i) {
      return i.indexOf(e) >= 0;
    })[0];
    if (!a || !t[e]) return 0;
    var o = Bt(t[e]),
      n = 0;
    return (
      a.forEach(function (i) {
        t[i] && aa[i] && (n = Math.max(n, Bt(t[i])));
      }),
      n > o ? n - 10 : 0
    );
  }
  function Vn(e, t, a, o) {
    var n = Jt.filter(function (d) {
      return d.indexOf(e) >= 0;
    })[0];
    if (!n || !o || !o[e]) return null;
    var i = null;
    return (
      n.forEach(function (d) {
        if (!(d === e || !o[d] || !aa[d])) {
          var l = En(d, o);
          if (!(l && t[0] > l)) {
            var c = Gt(o[d], t);
            c.over || c.e > a - 1e3 || ((!i || c.e < i.e) && (i = { s: d, n: aa[d][0], e: c.e, same: c.same, ah: a - c.e }));
          }
        }
      }),
      i
    );
  }
  function xn(e, t) {
    return (
      '<div class="alt-s"><b>💡 Te conviene: ' +
      _(e.n) +
      "</b><span>" +
      (e.same ? "Ya mide eso de estándar" : "En esa medida") +
      ": <strong>" +
      ke(e.e) +
      " en efectivo</strong> · ahorrás " +
      ke(e.ah) +
      "</span>" +
      (t
        ? '<button type="button" class="alt-go" data-s="' + e.s + '">Verlo en esa medida →</button>'
        : '<a href="/productos/' + e.s + '/">Ver ' + _(e.n) + " →</a>") +
      "</div>"
    );
  }
  var Bn = null;
  function kn() {
    return Bn || (Bn = Ka());
  }
  var Bt = function (e) {
    return e.t === "j" ? e.d[0][1] : e.b[0];
  };
  function wn(e, t) {
    var a = Jt.filter(function (l) {
        return l.indexOf(e) >= 0;
      })[0],
      o = kn();
    if (!a || !o[e]) return null;
    var n = Bt(o[e]),
      i = null,
      d = null;
    return (
      a.forEach(function (l) {
        if (!(!o[l] || !aa[l])) {
          var c = Bt(o[l]);
          if (!(c <= n)) {
            var f = { s: l, n: aa[l][0], w: c };
            ((!d || c > d.w) && (d = f), c >= (t || 0) && (!i || c < i.w) && (i = f));
          }
        }
      }),
      i || d
    );
  }
  function Un(e, t, a) {
    return (
      '<div class="alt-s"><b>¿Más de ' +
      (t / 100).toFixed(2).replace(".", ",") +
      " m?</b><span>Para esa medida te conviene el modelo más grande: <strong>" +
      _(e.n) +
      "</strong>.</span>" +
      (a
        ? '<button type="button" class="alt-go" data-s="' + e.s + '">Pasar al ' + _(e.n) + " →</button>"
        : '<a href="/productos/' + e.s + '/">Ver ' + _(e.n) + " →</a>") +
      "</div>"
    );
  }
  var aa = {
      "comoda-6-cajones-chico": ["Cómoda 6 Cajones 1.20m", "e357fb6e-e952-450f-9526-6461c160c6a1-0ffb29037e0bf8c8d017359469161118"],
      "comoda-8-cajones-grande": ["Cómoda 8 Cajones 1.60m", "27ba0b4c-6487-4de3-8608-1cd5d0a6ea77-6aff9ef9c356deb01917359466180290"],
      "comoda-8-cajones-chico": ["Cómoda 8 Cajones 1.20m", "27ba0b4c-6487-4de3-8608-1cd5d0a6ea77-37d5de18ad8fe082fd17359466898204"],
      "comoda-8-cajones-mediano": ["Cómoda 8 Cajones 1.40m", "27ba0b4c-6487-4de3-8608-1cd5d0a6ea77-9293ef2b6e19d55c3017359466517255"],
      "comoda-6-cajones-mediano": ["Cómoda 6 Cajones 1.40m", "1fcf0cd1-98f3-498c-9a2d-becc789e73e1-4d81dd2d695cfacd5b17359468602466"],
      "comoda-6-cajones-grande": ["Cómoda 6 Cajones 1.60m", "e357fb6e-e952-450f-9526-6461c160c6a1-57f542ff96619cb97717359468913616"],
      "comoda-9-cajones-mediano": ["Cómoda 9 Cajones 1.60m", "e8d5bedb-fcf4-4faf-8bc4-81eed2b33cda-8d051fdf1bc86e0ea217359465198045"],
      "comoda-9-cajones-grande": ["Cómoda 9 Cajones 1.80m", "75d7ec54-777e-4af8-aa92-850a06c5a9dd-9cf8c819e583f6337e17359464829425"],
      "comoda-4-cajones": ["Cómoda 4 Cajones", "82de052c-9f89-410e-8024-c19d8432202c-0461553aa2609f221017359463022061"],
      "comoda-botinero": ["Cómoda Botinero", "comoda-botinero-15dfbbb7be367b28a917347470818684"],
      "comoda-h": ["Cómoda H", "comoda-h-mn-new-d0e1bb79ac3eba069d17347500845638"],
      "comoda-hueco": ["Cómoda Hueco", "comoda-hueco-foto-2cc76f23b26557033f17939178478253"],
      "comoda-3-cajones": ["Cómoda 3 Cajones", "b3e6cd2b-8648-4083-903e-97e1e1ff1c73-65521927604313c05317359447850661"],
      "comoda-nova-funcional": ["Cómoda Nova Funcional", "comoda-nova-977e71bbf68628c6d817315237502164"],
      "comoda-z": ["Cómoda Z", "comoda-z-3e3191f83b5d4361b817315244012674"],
      "comoda-city": ["Cómoda City", "comoda-city-c0d6508bfa7246d6f617347494725410"],
      "comoda-all-in-one": ["Cómoda All in One", "comoda-all-in-one-9fc26695ea9e262e7917347506488318"],
      "chifonier-4-cajones": ["Chifonier 4 Cajones", "a53814c8-afb7-45e4-bd70-7c94bfc606e5-634c1d2b8029b64f8717359474665714"],
      "chifonier-5-cajones": ["Chifonier 5 Cajones", "143fd657-3ee9-469c-a6ab-7e54e8c0c8f3-1d4980fa8be4c2047717359473927553"],
      "botinero-12-pares": ["Botinero 12 Pares", "botinero-12-pares-foto-1-0cec543f8db8d60df717948612575982"],
      "botinero-24-pares": ["Botinero 24 Pares", "botinero-24-pares-blanco-blanco-503f3e2cc2587df24017947595132825"],
      "botinero-suiza": ["Botinero Suiza", "botinero-suiza-fe0b4784a8e9295d4517347523156875"],
      "botinero-18-pares": ["Botinero 18 Pares", "botinero-18-pares-blanco-blanco-f53b1a72c785af957817947594882817"],
      "botinero-irlanda": ["Botinero Irlanda", "botinero-irlanda-829bf39ef2b5f7ad2d17347526183009"],
      "botinero-francia": ["Botinero Francia", "botinero-francia-9a5695d14c5ad1015317347525002363"],
      "mesa-de-luz-flotante": ["Mesa de Luz Flotante", "mesa-de-luz-flotante-blanco-blanco-b60de43446bb542b5617947606771388"],
      "botinero-south": ["Botinero South", "botinero-south-1f617355fc567f20a117347530907041"],
      "mesa-de-luz-botinero": ["Mesa de Luz Botinero", "mesa-de-luz-botinero-blanco-blanco-378e7c177258a2168017947596304225"],
      "mesa-de-luz-desayunador": ["Mesa de Luz Desayunador", "mesa-de-luz-desayunador-2-7c5f5a35e6dfdcea9017942540757530"],
      "mesa-de-luz-2-cajones": ["Mesa de Luz 2 Cajones", "mesa-de-luz-2-cajones-3-543fa752ec0f17c23917942541760022"],
      "mesa-de-luz-3-cajones": ["Mesa de Luz 3 Cajones", "mesa-de-luz-3-cajoness-023f55847e3bee254817347751299662"],
      "mesa-de-luz-puerta": ["Mesa de Luz con Puerta", "mesa-de-luz-puerta-2-ad68eb0158fdfc32a317942540127192"],
      "placard-1": ["Placard 1", "modulo-placard-1-1-42f3d454bb5ea77a5b17347101734759"],
      "placard-2": ["Placard 2", "placard-2-1-7e48e2a354b19e604717944374029879"],
      "placard-41": ["Placard 3", "modulo-placard-3-bf6a4e6ed56da952ac17347096567276"],
      "placard-4": ["Placard 4", "modulo-placard-4-1-bc259c57380ae8dc0817347095859822"],
      "placard-5": ["Placard 5", "modulo-placard-2-86f068edbfa253548f17424093842267"],
      "placard-tres-modulos": ["Placard sin Puertas", "3-modulos-placard-545667671d6799efe517347133651390"],
      "modelo-atenas": ["Placard Atenas", "placard-atenas-d4871bc3d0a77126db17314495146177"],
      "vajillero-frank": ["Vajillero Frank 1.40m", "vajillero-frankfurt-1-c361a4c3c393bb131217314412796283"],
      "modelo-oxford": ["Placard Oxford", "placard-oxford-2b5bee54ccab02ab3417314488798766"],
      "vajillero-frank-xl": ["Vajillero Frank 1.80m", "vajillero-frankfurt-xl-1-cc60cc0c4c835a6c9917314410243499"],
      "vajillero-noa-mediano": ["Vajillero Noa 1.40m", "vajillero-noa-140-1-7d5890d8147269980217314419760325"],
      "vajillero-noa-grande": ["Vajillero Noa 1.80m", "vajillero-noa-1-80m-blanco-blanco-41482b55d28290fb0417947592707630"],
      "vajillero-ares": ["Vajillero Ares 1.40m", "vajillero-ares-1-40m-blanco-blanco-996b00e6c5a10bc4d217947599549989"],
      "vajillero-hades": ["Vajillero Hades", "vajillero-hades-blanco-blanco-0c2e0d4ba9a486a4c817947598881456"],
      "vajillero-ares-xl": ["Vajillero Ares 1.80m", "vajillero-ares-xl-029867468261e5277917942534336278"],
      "vajillero-astuk": ["Vajillero Astuk", "vajillero-astuk-blanco-blanco-6e881ea375c888d2b717947599773753"],
      "vajillero-madrid-mediano": ["Vajillero Madrid 1.60m", "vajillero-madrid-blanco-da47ca5c5bfb90d51b17947581299883"],
      "barra-mn": ["Barra Desayunadora MN", "barra-mn-blanco-blanco-6860afba3ac3ee09b617947602037895"],
      "barra-prince": ["Barra Desayunadora Price", "barra-price-blanco-kendall-ece8d42f15783f4b5117947601838184"],
      "mesa-brooklyn": ["Mesa de Comedor Brooklyn", "mesa-brooklyn-1d8dfedd862fd7a42817314138075741"],
      "mesa-king-mediana": ["Mesa de Comedor King", "mesa-king-jr-8288a93edb3a8298c117314137396361"],
      "escritorio-simple": ["Escritorio Simple", "escritorio-chifo-edc5d4a67d71bbedcb17310748189952"],
      "escritorio-simple-con-repisas": ["Escritorio Simple con Repisas", "escritorio-chifo-repisa-294bde216422bb845917310747441551"],
      "escritorio-simple-con-repisas-y-esquinero": [
        "Escritorio Simple con Repisas y Esquinero",
        "escritorio-chifo-repisa-esquinero-6f2910eb81265375d217310746734654",
      ],
      "escritorio-mv": ["Escritorio MV", "escritorio-mv-4-42cc81536936bb7a4217939126986907"],
      "biblioteca-4-cubos": ["Biblioteca 4 Cubos", "image-2-9ef778023d1e1bdd8b17918087124680"],
      "escritorio-baires": ["Escritorio Baires", "escritorio-baires-7ce59784ee2d6a7f6b17310746306855"],
      "biblioteca-8-cubos": ["Biblioteca 8 Cubos", "2a485a62-b0cb-45b9-a27e-85f4a19a0579-aec76a31db437e4c7c17918087907609"],
      "vajillero-biblioteca": ["Vajillero Biblioteca", "vajillero-biblioteca-5-b11d731b8c2832ed8f17939124902743"],
      "biblioteca-6-cubos": ["Biblioteca 6 Cubos", "6-png-217b2d0c265d8ce6b117918087718680"],
      armario: ["Armario de Oficina", "armario-phoenix-fc009a4a568f75c5d617918084132732"],
      "biblioteca-baja-con-cerradura-mediano": ["Biblioteca Baja con Cerradura 1.40m", "baja-png-b5e6be247b7482950917918088698272"],
      "biblioteca-baja-con-cerradura-chico": ["Biblioteca Baja con Cerradura 1.20m", "baja-png-a344e5636e6f6ba78817918088411511"],
      "rack-nordico": ["Rack Nórdico", "rack-nordico-rack-3-60f052a232e1c411da17407527175756"],
      "rack-mesa": ["Rack Mesa", "rack-mesa-rack-1-1-5839cfaa5ba1a1a4c317407534882321"],
      "rack-2": ["Rack 2", "rack-2-04328a90335364cd0117407529370591"],
      "rack-34": ["Rack 34", "img_7565-9eec50984d4788bac517946005314655"],
      "rack-34-1-60": ["Rack 34 1.60m", "img_7565-9eec50984d4788bac517946005314655"],
      "rack-34-2-00": ["Rack 34 2.00m", "img_7565-9eec50984d4788bac517946005314655"],
      "rack-34-2-20": ["Rack 34 2.20m", "img_7565-9eec50984d4788bac517946005314655"],
      "rack-venecia": ["Rack Venecia", "rack-venecia-76dd01819af618172917407525256154"],
      "rack-kenai": ["Rack Kenai", "whatsapp-image-2026-11-13-at-17-29-47-a3224d6d3d28d8468817946020322061"],
      "modulo-moderno-2-00": ["Módulo para TV Moderno 2.00m", "1000434059-8958bfa1d4dadc9aee17979683475361"],
      "modulo-moderno-2-40": ["Módulo para TV Moderno 2.40m", "img-20250823-wa0048-92d3b8dd610458c94417945992343407"],
      "modulo-inferior-vigilante": [
        "Módulo Inferior para TV Vigilante",
        "screenshot_20261022_120126_instagram-cdce5db60e8ec5679f17946032283441",
      ],
      "modulo-moderno-1-60": ["Módulo para TV Moderno 1.60m", "modulo-moderno-chico-r0-e731136659850f7de717979682789519"],
      "modulo-moderno-chico": ["Módulo para TV Moderno 1.80m", "62d66a0a-9621-4eb6-8273-bf7e733dd70b-90d4562dffcedbd66017300253885963"],
      "panel-101": ["Panel para TV 101", "panel-101-f391c7ba011ed4c62917407489002541"],
      "panel-102": ["Panel para TV 102", "panel-102-foto-1-ed59c040763b1497e217947620646035"],
      "modulo-inferior-venecia": ["Módulo Inferior para TV Venecia", "img-20220704-wa0003-61e6c7b0c55005873217946038382659"],
      "panel-103": ["Panel para TV 103", "panel-103-e61b0d07450865917317407492881425"],
      "panel-105": ["Panel para TV 105", "img_20220611_204129_217-12de58e69a7ee9ac1617946027840909"],
      "panel-111": ["Panel para TV 111", "panel-111-80f53847e22d6e3b8017407497307862"],
      "panel-1043": ["Panel para TV 1043", "panel-1043-edd5ce1f5eb70e657517407484519734"],
      "panel-1x1-5": ["Panel para TV 1 x 1.5", "panel-1-x-1-5-9e291bcf6c13c7be9f17407487304853"],
      "panel-lara": ["Panel para TV Lara", "panel-lara-871ed39075203b8c3e17407484128265"],
      "panel-9090": ["Panel para TV 9090", "panel-9090-59c408493ae2b8a0e017407494506293"],
      "panel-mdq": ["Panel para TV MDQ", "panel-mdq-285859e7b1968eba6817407495456741"],
    },
    Or = [
      ["rack", "Racks y módulos"],
      ["panel", "Paneles para TV"],
      ["comoda", "Cómodas y chifoniers"],
      ["luz", "Mesas de luz"],
      ["boti", "Botineros"],
      ["plac", "Placards y armarios"],
      ["vaji", "Vajilleros"],
      ["mesa", "Mesas de comedor"],
      ["barra", "Barras desayunadoras"],
      ["escr", "Escritorios"],
      ["bibl", "Bibliotecas"],
      ["most", "Mostradores"],
    ];
  function Le(e) {
    return /^(rack|modulo)/.test(e)
      ? "rack"
      : /^panel/.test(e)
        ? "panel"
        : /^(comoda|chifonier)/.test(e)
          ? "comoda"
          : /^mesa-de-luz/.test(e)
            ? "luz"
            : /^botinero/.test(e)
              ? "boti"
              : /^(placard|modelo-|armario)/.test(e)
                ? "plac"
                : /^vajillero-biblioteca/.test(e)
                  ? "bibl"
                  : /^vajillero/.test(e)
                    ? "vaji"
                    : /^mesa-/.test(e)
                      ? "mesa"
                      : /^barra/.test(e)
                        ? "barra"
                        : /^escritorio/.test(e)
                          ? "escr"
                          : /^biblioteca/.test(e)
                            ? "bibl"
                            : /^mostrador/.test(e)
                              ? "most"
                              : "";
  }
  var ut = {
    Blanco: "#f3f1ec",
    Negro: "#2b2b2b",
    Wengue: "#4b382c",
    Riviera: "#bb9670",
    Larice: "#968979",
    Kendall: "#d2bd9d",
    Macadam: "#858783",
  };
  function Fa(e, t) {
    var a = parseInt(e.slice(1), 16),
      o = a >> 16,
      n = (a >> 8) & 255,
      i = a & 255,
      d = function (l) {
        return Math.max(0, Math.min(255, Math.round(t < 0 ? l * (1 + t) : l + (255 - l) * t)));
      };
    return "#" + ((1 << 24) + (d(o) << 16) + (d(n) << 8) + d(i)).toString(16).slice(1);
  }
  var Ir = [
    "placard-1",
    "placard-2",
    "placard-41",
    "placard-4",
    "placard-5",
    "modelo-atenas",
    "modelo-oxford",
    "armario",
    "vajillero-astuk",
    "vajillero-biblioteca",
    "biblioteca-8-cubos",
    "biblioteca-venecia",
    "biblioteca-singapur",
    "botinero-12-pares",
    "botinero-18-pares",
    "botinero-24-pares",
    "botinero-south",
    "biblioteca-6-cubos",
  ];
  function kt(e, t) {
    var a = [];
    if (e.t === "j")
      e.d.forEach(function (l, c) {
        var f = l[0],
          v = /^alto/i.test(f) ? "H" : /^prof/i.test(f) ? "D" : "W";
        v === "W" &&
          a.some(function (r) {
            return r.k === "W";
          }) &&
          (v = "D");
        var s =
          v === "W"
            ? /ancho|largo/i.test(f)
              ? 195
              : Math.round(l[1] * 1.6)
            : v === "H"
              ? Math.min(195, Math.round(l[1] * 1.5))
              : Math.min(90, l[1] + 25);
        (s < l[1] && (s = l[1]), a.push({ k: v, l: f, v: l[1], min: Math.max(20, Math.round(l[1] * 0.5)), max: s, i: c }));
      });
    else {
      var o = ["Ancho", "Alto", "Profundidad"],
        n = ["W", "H", "D"];
      e.b.forEach(function (l, c) {
        if (!(!(l > 0) || (e.p && c === 2))) {
          var f = l;
          (e.o.forEach(function (v) {
            if ((v[0] === c && v[1] > f && (f = v[1]), e.p && v[0] === 3)) {
              var s = c === 0 ? v[1] : v[2];
              s > f && (f = s);
            }
          }),
            a.push({ k: n[c], l: o[c], v: l, min: Math.max(20, Math.round(l * 0.5)), max: f, i: c }));
        }
      });
    }
    var i = t ? Le(t) : "";
    a.forEach(function (l) {
      (i === "rack" && (l.k === "D" && (l.min = 20), l.k === "H" && (l.min = 25)),
        e.t === "j" && /^comoda/.test(t || "") && (l.k === "D" && ((l.min = 28), (l.max = 60)), l.k === "H" && (l.max = 100)),
        e.t === "j" && /^vajillero/.test(t || "") && l.k === "H" && l.v <= 100 && (l.max = 100),
        l.k === "W" && Ir.indexOf(t) >= 0 && (l.max = 90),
        l.min > l.v && (l.min = l.v),
        l.max < l.v && (l.max = l.v));
    });
    var d = t ? En(t) : 0;
    return (
      d &&
        a.forEach(function (l) {
          l.k === "W" && l.max > d && (l.max = Math.max(l.v, d));
        }),
      a
    );
  }
  function Wr(e, t, a, o, n, i, d) {
    var l = t === "panel",
      c = l ? 50 : 0,
      f = a,
      v = o;
    (e === "placard-tres-modulos" && (f = a * 3), t === "panel" && (v = o));
    var s = Math.max(175, c + v + 0) + 28,
      r = 48,
      m = 30,
      p = 820,
      h = 440,
      E = 24,
      g = Math.min((p - E * 2 - 110) / (r + m + f + 20), (h - E * 2) / s),
      V = h - E,
      A = E + (p - E * 2 - 110 - (r + m + f) * g) / 2;
    A < E && (A = E);
    var x = A + (r + m) * g,
      b = function (ie) {
        return ie * g;
      },
      k = function (ie) {
        return V - ie * g;
      },
      w = [],
      U = Fa(i, -0.28),
      B = Fa(i, -0.12),
      j = Fa(d, -0.3),
      W = d === "#2b2b2b" || /2b2b2b|4b382c/.test(d) ? "#9a9a9a" : "#6d6258",
      N = function (ie, ce, se, re, ze, ne, Ma) {
        w.push(
          '<rect x="' +
            ie.toFixed(1) +
            '" y="' +
            ce.toFixed(1) +
            '" width="' +
            Math.max(0, se).toFixed(1) +
            '" height="' +
            Math.max(0, re).toFixed(1) +
            '" fill="' +
            ze +
            '" stroke="' +
            (ne || U) +
            '" stroke-width="1"' +
            (Ma ? ' rx="' + Ma + '"' : "") +
            "/>",
        );
      },
      X = function (ie, ce, se) {
        w.push(
          '<rect x="' +
            (ie - se / 2).toFixed(1) +
            '" y="' +
            (ce - 1.5).toFixed(1) +
            '" width="' +
            se.toFixed(1) +
            '" height="3" rx="1.5" fill="' +
            W +
            '"/>',
        );
      },
      Z = function (ie, ce, se) {
        w.push(
          '<rect x="' +
            (ie - 1.5).toFixed(1) +
            '" y="' +
            (ce - se / 2).toFixed(1) +
            '" width="3" height="' +
            se.toFixed(1) +
            '" rx="1.5" fill="' +
            W +
            '"/>',
        );
      },
      T = b(1.8);
    T < 2 && (T = 2);
    var S = 170,
      z = A + b(r / 2);
    (w.push(
      '<g fill="#d8d0c5"><circle cx="' +
        z +
        '" cy="' +
        k(S - 11) +
        '" r="' +
        b(11) +
        '"/><rect x="' +
        (z - b(20)) +
        '" y="' +
        k(S - 24) +
        '" width="' +
        b(40) +
        '" height="' +
        b(66) +
        '" rx="' +
        b(12) +
        '"/><rect x="' +
        (z - b(17)) +
        '" y="' +
        k(S - 82) +
        '" width="' +
        b(15) +
        '" height="' +
        b(82) +
        '" rx="' +
        b(6) +
        '"/><rect x="' +
        (z + b(2)) +
        '" y="' +
        k(S - 82) +
        '" width="' +
        b(15) +
        '" height="' +
        b(82) +
        '" rx="' +
        b(6) +
        '"/></g>',
    ),
      w.push('<line x1="' + E + '" y1="' + V + '" x2="' + (p - E) + '" y2="' + V + '" stroke="#cdbfa9" stroke-width="2"/>'));
    var R = x,
      C = b(f),
      L = k(c + v),
      P = b(v),
      he = function (ie, ce, se, re, ze, ne, Ma) {
        for (var be = ze / ie, Oa = ne / ce, Ca = 0; Ca < ce; Ca++)
          for (var ca = 0; ca < ie; ca++) Ma(se + ca * be, re + Ca * Oa, be, Oa, Ca, ca);
      },
      xe = function (ie, ce, se, re) {
        (N(ie + 1, ce + 1, se - 2, re - 2, d, j), X(ie + se / 2, ce + Math.min(re * 0.28, b(6)), Math.min(se * 0.35, b(22))));
      },
      Fe = function (ie, ce, se, re, ze) {
        (N(ie + 1, ce + 1, se - 2, re - 2, d, j), Z(ze ? ie + se - b(4) : ie + b(4), ce + re / 2, Math.min(re * 0.25, b(18))));
      },
      oe = function (ie, ce, se, re) {
        N(ie + T, ce + T, se - 2 * T, re - 2 * T, B, B);
      };
    if (t === "rack") {
      var G = b(Math.min(10, v * 0.15)),
        F = P - G;
      N(R, L, C, F, i);
      var M = Math.max(2, Math.round(f / 55));
      (he(M, 1, R + T, L + T, C - 2 * T, F - 2 * T, function (ie, ce, se, re, ze, ne) {
        ne === 0 || ne === M - 1 || (M > 3 && ne % 2 === 0)
          ? xe(ie, ce, se, re)
          : (oe(ie, ce, se, re), N(ie + T, ce + re / 2, se - 2 * T, T, i, i));
      }),
        N(R + b(4), L + F, b(3), G, Fa(i, -0.35), "none"),
        N(R + C - b(7), L + F, b(3), G, Fa(i, -0.35), "none"));
    } else if (t === "panel") {
      N(R, L, C, P, d, j);
      var H = Math.min(C * 0.78, b(f * 0.78)),
        I = (H * 9) / 16;
      (I > P * 0.62 && ((I = P * 0.62), (H = (I * 16) / 9)),
        w.push(
          '<rect x="' + (R + (C - H) / 2) + '" y="' + (L + P * 0.18) + '" width="' + H + '" height="' + I + '" rx="3" fill="#1d1d1d"/>',
        ),
        N(R + C * 0.08, L + P - b(12), C * 0.84, b(3), i),
        N(R + C * 0.1, k(45), C * 0.8, b(40), Fa(i, 0), U),
        N(R + C * 0.1, V - b(5), b(3), b(5), U, "none"));
    } else if (t === "comoda") {
      var q = e.match(/(\d)-cajones/),
        te = q ? +q[1] : 6,
        O = e.indexOf("chifonier") === 0 ? 1 : te === 9 ? 3 : te <= 4 ? 1 : 2,
        Ve = e.indexOf("chifonier") === 0 ? te : te === 9 ? 3 : te <= 4 ? te : Math.ceil(te / 2);
      !q && e.indexOf("chifonier") < 0 && ((O = f >= 150 ? 3 : 2), (Ve = v > 85 ? 4 : 3));
      var $ = b(6);
      (N(R, L, C, P - $, i),
        N(R + b(3), L + P - $, C - b(6), $, Fa(i, -0.2), "none"),
        he(O, Ve, R + T, L + T, C - 2 * T, P - $ - 2 * T, function (ie, ce, se, re) {
          xe(ie, ce, se, re);
        }));
    } else if (t === "luz") {
      var ve = /flotante/.test(e);
      if ((ve && (L = k(55 + v)), N(R, L, C, P, i), /puerta/.test(e))) Fe(R + T, L + T, C - 2 * T, P - 2 * T, !0);
      else if (/desayunador|botinero/.test(e)) (oe(R, L, C, P * 0.4), xe(R + T, L + P * 0.4, C - 2 * T, P * 0.6 - T));
      else {
        var we = /3-cajones/.test(e) ? 3 : ve ? 1 : 2;
        he(1, we, R + T, L + T, C - 2 * T, P - 2 * T, function (ie, ce, se, re) {
          xe(ie, ce, se, re);
        });
      }
    } else if (t === "boti") {
      N(R, L, C, P, i);
      var Me = e.match(/(\d+)-pares/),
        Ie = Me ? Math.round(+Me[1] / 6) : 2,
        Re = f >= 100 ? 2 : 1;
      (Me || (Ie = v > 100 ? 3 : 2),
        he(Re, Ie, R + T, L + T, C - 2 * T, P - 2 * T, function (ie, ce, se, re) {
          (N(ie + 1, ce + 1, se - 2, re - 2, d, j), X(ie + se / 2, ce + b(4), Math.min(se * 0.4, b(22))));
        }));
    } else if (t === "plac")
      if (e === "placard-tres-modulos")
        for (var le = C / 3, Ce = 0; Ce < 3; Ce++) {
          (N(R + Ce * le, L, le, P, i), oe(R + Ce * le, L, le, P));
          for (var De = 1; De < 5; De++) N(R + Ce * le + T, L + (P * De) / 5, le - 2 * T, T, i, i);
          Ce === 1 && N(R + Ce * le + le * 0.1, L + b(12), le * 0.8, b(2), "#9a9a9a", "none");
        }
      else {
        N(R, L, C, P, i);
        for (var Xe = f <= 70 ? 1 : f <= 120 ? 2 : 3, Be = (C - 2 * T) / Xe, _e = 0; _e < Xe; _e++)
          Fe(R + T + _e * Be, L + T, Be, P - 2 * T - b((v > 150, 0)), _e % 2 === 0 && Xe > 1);
      }
    else if (t === "vaji")
      if ((N(R, L, C, P, i), v > f)) {
        var oa = P * 0.55;
        oe(R, L, C, oa);
        for (var Ye = 1; Ye < 3; Ye++) N(R + T, L + (oa * Ye) / 3, C - 2 * T, T, i, i);
        (Fe(R + T, L + oa, (C - 2 * T) / 2, P - oa - T, !0), Fe(R + C / 2, L + oa, (C - 2 * T) / 2, P - oa - T, !1));
      } else {
        var ge = Math.max(3, Math.round(f / 45));
        (he(ge, 1, R + T, L + T, C - 2 * T, P - 2 * T - b(5), function (ie, ce, se, re, ze, ne) {
          ne === Math.floor(ge / 2) ? (oe(ie, ce, se, re), N(ie + T, ce + re / 2, se - 2 * T, T, i, i)) : Fe(ie, ce, se, re, ne < ge / 2);
        }),
          N(R + b(3), L + P - b(5), C - b(6), b(5), Fa(i, -0.2), "none"));
      }
    else if (t === "mesa") {
      var da = b(3.5);
      N(R - b(2), L, C + b(4), da, d, j);
      var ua = Math.max(b(6), 3);
      (N(R + b(4), L + da, ua, P - da, i),
        N(R + C - b(4) - ua, L + da, ua, P - da, i),
        e.indexOf("king") >= 0 && N(R + b(4), L + da, C - b(8), b(8), Fa(i, -0.1)));
    } else if (t === "escr") {
      var ye = b(2.5);
      (/repisas/.test(e) && (N(R + C * 0.1, k(v + 45), C * 0.6, T, i), N(R + C * 0.1, k(v + 80), C * 0.6, T, i)),
        N(R, L, C, ye, i),
        N(R, L + ye, T, P - ye, i));
      var Ea = Math.min(b(42), C * 0.35);
      (N(R + C - Ea, L + ye, Ea, P - ye, i),
        he(1, 3, R + C - Ea + T, L + ye + T, Ea - 2 * T, P - ye - 2 * T, function (ie, ce, se, re) {
          xe(ie, ce, se, re);
        }));
    } else if (t === "bibl") {
      N(R, L, C, P, i);
      var Va = Math.max(1, Math.round(f / 40)),
        xa = Math.max(1, Math.round(v / 45)),
        We = /baja/.test(e),
        Ba = /vajillero/.test(e);
      he(Va, xa, R + T, L + T, C - 2 * T, P - 2 * T, function (ie, ce, se, re, ze, ne) {
        (We && ze === xa - 1) || (Ba && ze >= xa - 2) ? Fe(ie, ce, se, re, ne % 2 === 0) : oe(ie, ce, se, re);
      });
    } else
      t === "most"
        ? (N(R, L + b(3), C, P - b(3), i),
          N(R - b(3), L, C + b(6), b(3), d, j),
          N(R + T, L + b(3) + T, C - 2 * T, P - b(3) - 2 * T, d, j),
          /panel/.test(e) && N(R + C * 0.08, L + P * 0.3, C * 0.84, P * 0.4, Fa(d, -0.12), j))
        : N(R, L, C, P, i);
    var Qe = L - b(10) - 6,
      fa = "#9d7e62";
    (w.push(
      '<g stroke="' +
        fa +
        '" stroke-width="1.4"><line x1="' +
        R +
        '" y1="' +
        Qe +
        '" x2="' +
        (R + C) +
        '" y2="' +
        Qe +
        '"/><line x1="' +
        R +
        '" y1="' +
        (Qe - 5) +
        '" x2="' +
        R +
        '" y2="' +
        (Qe + 5) +
        '"/><line x1="' +
        (R + C) +
        '" y1="' +
        (Qe - 5) +
        '" x2="' +
        (R + C) +
        '" y2="' +
        (Qe + 5) +
        '"/></g>',
    ),
      w.push(
        '<text x="' +
          (R + C / 2) +
          '" y="' +
          (Qe - 7) +
          '" text-anchor="middle" class="cf-q">' +
          (e === "placard-tres-modulos" ? "3 × " + a : a) +
          " cm</text>",
      ));
    var ia = R + C + b(8) + 8;
    return (
      w.push(
        '<g stroke="' +
          fa +
          '" stroke-width="1.4"><line x1="' +
          ia +
          '" y1="' +
          L +
          '" x2="' +
          ia +
          '" y2="' +
          (L + P) +
          '"/><line x1="' +
          (ia - 5) +
          '" y1="' +
          L +
          '" x2="' +
          (ia + 5) +
          '" y2="' +
          L +
          '"/><line x1="' +
          (ia - 5) +
          '" y1="' +
          (L + P) +
          '" x2="' +
          (ia + 5) +
          '" y2="' +
          (L + P) +
          '"/></g>',
      ),
      w.push('<text x="' + (ia + 8) + '" y="' + (L + P / 2 + 5) + '" class="cf-q">' + o + " cm</text>"),
      n &&
        w.push(
          '<text x="' +
            (R + C / 2) +
            '" y="' +
            (V - 6 > L + P + 16 ? V - 6 : L + P + 16) +
            '" text-anchor="middle" class="cf-q cf-qd">Prof. ' +
            n +
            " cm</text>",
        ),
      '<svg viewBox="0 0 ' + p + " " + h + '" role="img" aria-label="Dibujo del mueble con sus medidas">' + w.join("") + "</svg>"
    );
  }
  var Fn = {
      "rack-nordico": "Blanco,Riviera",
      "rack-mesa": "Blanco,Blanco",
      "rack-2": "Wengue,Wengue",
      "rack-34": "Negro,,Riviera",
      "rack-34-1-60": "Negro,,Riviera",
      "rack-34-2-00": "Negro,,Riviera",
      "rack-34-2-20": "Negro,,Riviera",
      "rack-venecia": "Wengue,Wengue",
      "rack-kenai": "Blanco,Blanco",
      "modulo-moderno-2-40": "Riviera,Riviera",
      "modulo-moderno-2-00": "Riviera,Riviera",
      "modulo-moderno-chico": "Blanco,Blanco",
      "modulo-moderno-1-60": "Blanco,Blanco",
      "modulo-inferior-vigilante": "Riviera,Riviera",
      "modulo-inferior-venecia": "Wengue,Wengue",
      "panel-101": "Wengue,Blanco",
      "panel-102": "Negro,Blanco",
      "panel-103": "Negro,Negro",
      "panel-105": "Blanco,Blanco",
      "panel-111": "Blanco,Riviera",
      "panel-1043": "Negro,Blanco",
      "panel-1x1-5": "Blanco,Blanco",
      "panel-9090": "Blanco,Blanco",
      "panel-lara": "Blanco,Blanco",
      "panel-mdq": "Riviera,Riviera",
      "comoda-6-cajones-chico": "Kendall,Blanco",
      "comoda-6-cajones-mediano": "Kendall,Blanco",
      "comoda-6-cajones-grande": "Kendall,Blanco",
      "comoda-8-cajones-chico": "Blanco,Negro",
      "comoda-8-cajones-mediano": "Blanco,Negro",
      "comoda-8-cajones-grande": "Blanco,Negro",
      "comoda-9-cajones-mediano": "Blanco,Negro",
      "comoda-9-cajones-grande": "Blanco,Negro",
      "comoda-botinero": "Blanco,Negro",
      "comoda-h": "Negro,Negro",
      "comoda-z": "Blanco,Negro",
      "mesa-de-luz-desayunador": "Kendall,Blanco",
      "mesa-de-luz-2-cajones": "Blanco,Negro",
      "mesa-de-luz-3-cajones": "Blanco,Negro",
      "mesa-de-luz-puerta": "Macadam,Macadam",
      "botinero-suiza": "Kendall,Blanco",
      "botinero-irlanda": "Blanco,Negro",
      "placard-2": "Blanco,Negro",
      "placard-4": "Negro,Negro",
      "placard-tres-modulos": "Kendall,Blanco",
      "modelo-atenas": "Blanco,Negro",
      armario: "Kendall,Blanco",
      "vajillero-frank": "Blanco,Blanco",
      "vajillero-frank-xl": "Kendall,Blanco",
      "vajillero-noa-mediano": "Kendall,Blanco",
      "vajillero-noa-grande": "Blanco,Blanco",
      "vajillero-madrid-mediano": "Blanco,Negro",
      "vajillero-ares-xl": "Kendall,Blanco",
      "vajillero-biblioteca": "Macadam,Macadam",
      "barra-mn": "Blanco,Kendall",
      "barra-prince": "Blanco,Blanco",
      "mesa-brooklyn": "Blanco,,,Kendall",
      "mesa-king-mediana": "Blanco,,,Negro",
      "mesa-king-grande": "Blanco,,,Negro",
      "escritorio-simple": "Kendall,Blanco",
      "escritorio-simple-con-repisas-y-esquinero": "Kendall,Blanco",
      "escritorio-mv": "Negro,Kendall",
      "escritorio-baires": "Macadam,Macadam",
      "biblioteca-6-cubos": "Blanco,Negro",
      "biblioteca-8-cubos": "Kendall,Blanco",
      "biblioteca-venecia": "Kendall,Blanco",
      "biblioteca-singapur": "Kendall,Blanco",
      "biblioteca-baja-con-cerradura-chico": "Blanco,Negro",
      "biblioteca-baja-con-cerradura-mediano": "Blanco,Negro",
      "mostrador-eco": "Blanco,Negro",
      "mostrador-troya": "Negro,Blanco",
      "mostrador-con-panel": "Blanco,Negro",
    },
    Oe = {
      "rack-nordico": { t: "c(f,2:r(.8:n2,1.2:fd),f)", b: "l", hd: "p" },
      "rack-mesa": { t: "c(f,r(n,n),f)", b: "z" },
      "rack-2": { t: "c(pl,2:r(n2,n2),pr)", b: "z", ht: 1, h: 55, d: 40, x: "wall2" },
      "rack-34": { t: "c(f,2:r(.8:n,1.2:fd),f)", b: "z", hb: 1 },
      "rack-34-1-60": { t: "c(f,2:r(.8:n,1.2:fd),f)", b: "z", hb: 1 },
      "rack-34-2-00": { t: "c(f,2:r(.8:n,1.2:fd),f)", b: "z", hb: 1 },
      "rack-34-2-20": { t: "c(f,2:r(.8:n,1.2:fd),f)", b: "z", hb: 1 },
      "rack-venecia": { t: "c(d,d)", b: "n", zp: 3, h: 45, d: 40, x: "wallv" },
      "rack-kenai": { t: "c(pl,r(n,n),pr)", b: "n", zp: 3, ds: 1 },
      "modulo-moderno-2-40": { t: "c(f,f,f,f)", b: "n" },
      "modulo-moderno-2-00": { t: "c(f,f,f,f)", b: "n" },
      "modulo-moderno-chico": { t: "c(f,f,f)", b: "f", fy: 40, hd: "p" },
      "modulo-moderno-1-60": { t: "c(f,f,f)", b: "f", fy: 40, hd: "p" },
      "modulo-inferior-vigilante": { t: "c(f,2:r(n2,n2),f)", b: "n" },
      "modulo-inferior-venecia": { t: "c(d,d)", b: "f", fy: 30 },
      "comoda-6-cajones-chico": { t: "c(r(d,d,d),r(d,d,d))" },
      "comoda-6-cajones-mediano": { t: "c(r(d,d,d),r(d,d,d))" },
      "comoda-6-cajones-grande": { t: "c(r(d,d,d),r(d,d,d))" },
      "comoda-8-cajones-chico": { t: "c(r(d,d,d,d),r(d,d,d,d))" },
      "comoda-8-cajones-mediano": { t: "c(r(d,d,d,d),r(d,d,d,d))" },
      "comoda-8-cajones-grande": { t: "c(r(d,d,d,d),r(d,d,d,d))" },
      "comoda-9-cajones-mediano": { t: "c(r(d,d,d),r(d,d,d),r(d,d,d))" },
      "comoda-9-cajones-grande": { t: "c(r(d,d,d),r(d,d,d),r(d,d,d))" },
      "comoda-3-cajones": { t: "r(d,d,d)" },
      "comoda-4-cajones": { t: "r(d,d,d,d)" },
      "comoda-botinero": { t: "c(1:r(b,b),1:r(d,d,d),.72:pr)" },
      "comoda-h": { t: "c(r(d,d,d),r(n,n,n),pr)", hd: "p" },
      "comoda-hueco": { t: "r(dd,.55:n2,dd,dd)" },
      "comoda-z": { t: "c(r(d,d,d),r(d,d,d))", x: "ztop" },
      "comoda-nova-funcional": { t: "c(pr1,pl1,pr1)" },
      "comoda-city": { k: "city" },
      "comoda-all-in-one": { t: "c(r(d,d,d),r(d,d,d))", x: "desk" },
      "chifonier-4-cajones": { t: "r(d,d,d,d)" },
      "chifonier-5-cajones": { t: "r(d,d,d,d,d)" },
      "mesa-de-luz-flotante": { t: "r(d,n)", b: "f", fy: 45 },
      "mesa-de-luz-desayunador": { t: "r(.3:t,.75:n,1:d,1:d)" },
      "mesa-de-luz-botinero": { t: "r(.6:d,b)" },
      "mesa-de-luz-2-cajones": { t: "r(d,d,.8:n)", hd: "h" },
      "mesa-de-luz-3-cajones": { t: "r(d,d,d)" },
      "mesa-de-luz-puerta": { t: "r(.5:d,1:pr)" },
      "botinero-12-pares": { t: "r(b,b)" },
      "botinero-18-pares": { t: "r(b,b,b)" },
      "botinero-24-pares": { t: "r(b,b,b,b)" },
      "botinero-suiza": { t: "c(.8:pl,2:r(.6:d,n,b))", hd: "h" },
      "botinero-irlanda": { t: "r(.4:dd,c(pl2,pr2))" },
      "botinero-francia": { t: "r(.6:d,.6:n,b)", hd: "h" },
      "botinero-south": { t: "c(pl5,pr5)" },
      "placard-1": { t: "r(2.4:ppb,.5:d,.5:d,.8:b)" },
      "placard-2": { t: "c(r(4.2:pl1b,1:b),r(4.2:r(n,n,n,n),1:r(d,d)))" },
      "placard-41": { t: "r(pp2,pp2)" },
      "placard-4": { t: "r(2.2:pp2,.5:d,.5:d,.5:d,.5:d)" },
      "placard-5": { t: "r(3:ppb,1:b)" },
      "placard-tres-modulos": { k: "tres", hd: "h" },
      "modelo-atenas": { k: "atenas" },
      "modelo-oxford": { t: "c(.56:pl3,1:r(3:ppb,1:r(d,d)))" },
      armario: { t: "pp3" },
      "vajillero-frank": { t: "c(pl2,pl1,pr2)" },
      "vajillero-frank-xl": { t: "c(pl1,pr2,pl1,pr2)" },
      "vajillero-noa-mediano": { t: "r(1:c(3:r(1.2:d,1:n),1:n),1.65:c(r(n,n),pl1,pl1,pr1))" },
      "vajillero-noa-grande": { t: "r(1:c(1:n,3:r(1.4:d,1:n),1:r(n,n)),1.1:c(pl1,pr1,r(n,n),pl1,pr1))" },
      "vajillero-ares": { t: "r(.3:c(d,d,d),c(pl2,pl1,pr2))" },
      "vajillero-ares-xl": { t: "r(.3:c(d,d,d,d),c(pl1,pr2,pl1,pr2))" },
      "vajillero-hades": { t: "c(r(d,d,d),pl2,pr3)" },
      "vajillero-astuk": { t: "r(2.4:pp2,1:n,2:pp2)" },
      "vajillero-madrid-mediano": { t: "c(r(n,n,n),2:r(.1:n,1:pp1),r(n,n,n))", x: "frame" },
      "vajillero-biblioteca": { t: "r(2.2:c(r(n,n,n),pr),.8:n,2:c(pl,r(n,n,n)))", hd: "h" },
      "biblioteca-4-cubos": { t: "c(r(pl,n),r(n,pr))", hd: "p" },
      "biblioteca-6-cubos": { t: "c(r(n,pl,n),r(pr,n,pr))", hd: "p" },
      "biblioteca-8-cubos": { t: "c(r(pl,n,pl,n),r(n,pr,n,pr))", hd: "p" },
      "biblioteca-venecia": { k: "bib", bx: "r(pl,pl)", rs: [0.42, 0.6, 0.8] },
      "biblioteca-singapur": { k: "bib", bx: "r(.22:pl,.14:n,.18:n,.27:pl)", rs: [0.4, 0.6, 0.77] },
      "biblioteca-baja-con-cerradura-chico": { t: "ss1", hd: "h" },
      "biblioteca-baja-con-cerradura-mediano": { t: "ss1", hd: "h" },
      "mostrador-eco": { k: "most", st: "eco" },
      "mostrador-troya": { k: "most", st: "troya" },
      "mostrador-con-panel": { k: "most", st: "panel" },
      "barra-mn": { k: "barra", st: "mn" },
      "barra-prince": { k: "barra", st: "price" },
      "mesa-brooklyn": { k: "table", st: "brook" },
      "mesa-king-mediana": { k: "table", st: "king" },
      "mesa-king-grande": { k: "table", st: "king" },
      "escritorio-simple": { k: "desk", st: "simple" },
      "escritorio-simple-con-repisas": { k: "desk", st: "simple", rep: 1 },
      "escritorio-simple-con-repisas-y-esquinero": { k: "desk", st: "simple", rep: 1, esq: 1 },
      "escritorio-mv": { k: "desk", st: "mv" },
      "escritorio-baires": { k: "desk", st: "baires" },
      "panel-101": {
        k: "pan",
        p: {
          tvy: 0.68,
          tvw: 0.55,
          sh: [
            [0.7, 0, 0.24, 24, "D"],
            [0.45, 0, 0.37, 24, "D"],
          ],
          vd: [
            [-0.12, 0.24, 15, 24, "D"],
            [0.12, 0.24, 15, 24, "D"],
          ],
        },
      },
      "panel-102": { k: "pan", p: { in: [0.76, 0.54, 0, 0.6], tvy: 0.6, tvw: 0.5, m: [["c(n,1.2:f,n)", 1, 0, 20, 30, "P", "D", 0]] } },
      "panel-103": {
        k: "pan",
        p: {
          tvy: 0.61,
          tvw: 0.68,
          sh: [
            [0.76, 0, 0.94, 20, "P"],
            [0.37, -0.35, 0.32, 25, "P"],
            [0.37, -0.35, 0.16, 25, "P"],
            [0.37, 0.35, 0.32, 25, "P"],
            [0.37, 0.35, 0.16, 25, "P"],
            [0.33, 0, 0.21, 22, "P"],
          ],
          vd: [
            [-0.18, 0.16, 0.16, 25, "P"],
            [0.18, 0.16, 0.16, 25, "P"],
          ],
        },
      },
      "panel-105": { k: "pan", p: { tvy: 0.64, tvw: 0.7, m: [["c(n,n)", 0.62, 0, 15, 28, "P", "D", 0]] } },
      "panel-111": {
        k: "pan",
        p: {
          tvy: 0.6,
          sh: [
            [1, 0, 0.9, 18, "P"],
            [1, 0, 0.157, 34, "P"],
          ],
          m: [["c(f,f)", 0.92, -0.1, 22, 32, "D", "D", 0]],
          vd: [
            [-0.2, 0.069, 10, 32, "D"],
            [0.2, 0.069, 10, 32, "D"],
          ],
        },
      },
      "panel-1043": {
        k: "pan",
        p: {
          tvy: 0.68,
          tvw: 0.6,
          m: [
            ["c(n,1.4:n,n)", 0.96, 0.12, 13, 26, "P", "P", 0],
            ["f", 0.46, 0.02, 12, 24, "D", "D", 0],
          ],
        },
      },
      "panel-1x1-5": { k: "pan", p: { tvy: 0.6, tvw: 0.8, sh: [[0.9, 0, 0.86, 20, "P"]], m: [["c(n,n)", 0.9, 0.1, 14, 26, "P", "D", 0]] } },
      "panel-9090": { k: "pan", p: { tvy: 0.46, tvw: 0.66, sh: [[1, 0, 0.88, 18, "P"]] } },
      "panel-lara": {
        k: "pan",
        p: {
          tvx: -0.15,
          tvy: 0.58,
          tvw: 0.55,
          sh: [
            [0.6, 0.18, 0.08, 24, "P"],
            [0.22, 0.36, 0.3, 20, "P"],
            [0.22, 0.36, 0.52, 20, "P"],
            [0.22, 0.36, 0.74, 20, "P"],
          ],
          vd: [[0.47, 0.08, 0.72, 28, "P"]],
        },
      },
      "panel-mdq": {
        k: "pan",
        p: {
          tvy: 0.61,
          sh: [
            [1, 0, 0.965, 22, "P"],
            [1, 0, 0.245, 32, "P"],
          ],
          m: [["c(1.4:r(.12:n,1:f),1:r(n,n),1.4:r(.12:n,1:f))", 1, 0, 30, 30, "P", "P", 0]],
        },
      },
    };
  function ta(e) {
    var t = 0;
    function a() {
      var o = 1,
        n = e.slice(t).match(/^([\d.]+):/);
      n && ((o = +n[1]), (t += n[0].length));
      var i = e.slice(t).match(/^[a-zA-Z0-9]+/)[0];
      t += i.length;
      var d;
      if (e[t] === "(") {
        t++;
        for (var l = []; e[t] !== ")";) (l.push(a()), e[t] === "," && t++);
        (t++, (d = { k: i, ch: l }));
      } else
        d =
          i === "n2"
            ? {
                k: "c",
                ch: [
                  { k: "n", w: 1 },
                  { k: "n", w: 1 },
                ],
              }
            : i === "dd"
              ? {
                  k: "c",
                  ch: [
                    { k: "d", w: 1 },
                    { k: "d", w: 1 },
                  ],
                }
              : i === "pp"
                ? {
                    k: "c",
                    ch: [
                      { k: "pl", w: 1 },
                      { k: "pr", w: 1 },
                    ],
                  }
                : { k: i };
      return ((d.w = o), d);
    }
    return a();
  }
  var Gr = "https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@d183f7a/amb/kendall-veta2.jpg",
    Mn = { Riviera: 1, Kendall: 1, Wengue: 1, Larice: 1 },
    wt = {},
    Ut = null;
  function Zt() {
    return window.THREE
      ? Promise.resolve(window.THREE)
      : Ut ||
          ((Ut = new Promise(function (e, t) {
            var a = document.createElement("script");
            ((a.src = "https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js"),
              (a.onload = function () {
                window.THREE ? e(window.THREE) : t();
              }),
              (a.onerror = t),
              document.head.appendChild(a));
          })),
          Ut);
  }
  function _t(e, t) {
    if (wt[t]) return wt[t];
    if (t === "Kendall" || t === "Larice") {
      var a = new e.TextureLoader();
      a.setCrossOrigin("anonymous");
      var o = a.load(
        t === "Larice" ? "https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@6b4ce0c/amb/larice-veta.jpg" : Gr,
        function () {
          if (((o.needsUpdate = !0), window.__c3redraw))
            try {
              window.__c3redraw();
            } catch (m) {}
        },
      );
      return (
        (o.wrapS = o.wrapT = e.MirroredRepeatWrapping),
        (o.encoding = e.sRGBEncoding),
        (o.anisotropy = 8),
        (o.__keep = 1),
        (wt[t] = o),
        o
      );
    }
    var n = document.createElement("canvas");
    n.width = n.height = 256;
    var i = n.getContext("2d");
    if (((i.fillStyle = ut[t]), i.fillRect(0, 0, 256, 256), Mn[t]))
      for (var d = 0; d < 90; d++) {
        var l = Math.random() * 256,
          c = Math.random() * 0.1 + 0.02,
          f = Math.random() < 0.6;
        ((i.strokeStyle = f ? "rgba(0,0,0," + c + ")" : "rgba(255,255,255," + c * 0.8 + ")"),
          (i.lineWidth = Math.random() * 2.2 + 0.4),
          i.beginPath(),
          i.moveTo(0, l));
        for (var v = 0; v <= 256; v += 16) i.lineTo(v, l + Math.sin(v / 40 + d) * 1.6 + Math.random() * 0.8);
        i.stroke();
      }
    else
      for (var s = 0; s < 1400; s++)
        ((i.fillStyle = "rgba(" + (Math.random() < 0.5 ? "0,0,0" : "255,255,255") + ",.025)"),
          i.fillRect(Math.random() * 256, Math.random() * 256, 2, 2));
    var r = new e.CanvasTexture(n);
    return ((r.wrapS = r.wrapT = e.RepeatWrapping), (r.encoding = e.sRGBEncoding), (r.anisotropy = 4), (r.__keep = 1), (wt[t] = r), r);
  }
  function Jr(e, t) {
    var a = document.createElement("canvas");
    ((a.width = 256), (a.height = 72));
    var o = a.getContext("2d");
    o.fillStyle = "rgba(255,255,255,.92)";
    var n = 30;
    (o.beginPath(),
      o.moveTo(n, 6),
      o.arcTo(250, 6, 250, 66, n),
      o.arcTo(250, 66, 6, 66, n),
      o.arcTo(6, 66, 6, 6, n),
      o.arcTo(6, 6, 250, 6, n),
      o.fill(),
      (o.fillStyle = "#6b5440"),
      (o.font = "800 38px Manrope, Arial, sans-serif"),
      (o.textAlign = "center"),
      (o.textBaseline = "middle"),
      o.fillText(t, 128, 38));
    var i = new e.CanvasTexture(a);
    i.encoding = e.sRGBEncoding;
    var d = new e.Sprite(new e.SpriteMaterial({ map: i, depthTest: !1, transparent: !0 }));
    return ((d.renderOrder = 10), d);
  }
  function Zr(e) {
    var t = document.createElement("canvas");
    ((t.width = 160), (t.height = 512));
    var a = t.getContext("2d");
    ((a.fillStyle = "#cbbfae"), a.beginPath(), a.arc(80, 40, 30, 0, 7), a.fill());
    var o = function (i, d, l, c, f) {
      (a.beginPath(),
        a.moveTo(i + f, d),
        a.arcTo(i + l, d, i + l, d + c, f),
        a.arcTo(i + l, d + c, i, d + c, f),
        a.arcTo(i, d + c, i, d, f),
        a.arcTo(i, d, i + l, d, f),
        a.fill());
    };
    (o(30, 78, 100, 196, 22), o(38, 230, 40, 282, 16), o(82, 230, 40, 282, 16), o(6, 84, 20, 184, 10), o(134, 84, 20, 184, 10));
    var n = new e.CanvasTexture(t);
    return (
      (n.encoding = e.sRGBEncoding),
      new e.Mesh(new e.PlaneGeometry(0.53, 1.7), new e.MeshBasicMaterial({ map: n, transparent: !0, opacity: 0.92, depthWrite: !1 }))
    );
  }
  function Rn(e) {
    var t = new e.Group(),
      a = document.createElement("canvas");
    a.width = a.height = 512;
    var o = a.getContext("2d");
    ((o.fillStyle = "#e3cfb2"), o.fillRect(0, 0, 512, 512));
    for (var n = 0; n < 8; n++) {
      for (var i = n * 64, d = (n % 2) * 170, l = -1; l < 4; l++) {
        var c = l * 256 + d;
        ((o.fillStyle = "hsl(33," + (32 + Math.random() * 10) + "%," + (72 + Math.random() * 7) + "%)"), o.fillRect(c + 1, i + 1, 254, 62));
        for (var f = 0; f < 14; f++) {
          ((o.strokeStyle = "rgba(120,85,50," + (Math.random() * 0.08 + 0.02) + ")"), (o.lineWidth = Math.random() * 1.5 + 0.3));
          var v = i + 4 + Math.random() * 56;
          (o.beginPath(),
            o.moveTo(c, v),
            o.bezierCurveTo(c + 80, v + Math.random() * 4 - 2, c + 170, v + Math.random() * 4 - 2, c + 256, v),
            o.stroke());
        }
      }
      ((o.fillStyle = "rgba(110,80,50,.25)"), o.fillRect(0, i, 512, 1.5));
    }
    var s = new e.CanvasTexture(a);
    ((s.encoding = e.sRGBEncoding), (s.wrapS = s.wrapT = e.RepeatWrapping), s.repeat.set(7, 7), (s.anisotropy = 8));
    var r = new e.Mesh(new e.PlaneGeometry(14, 14), new e.MeshStandardMaterial({ map: s, color: 13220004, roughness: 0.85 }));
    ((r.rotation.x = -Math.PI / 2), (r.receiveShadow = !0), t.add(r));
    var m = new e.Mesh(new e.PlaneGeometry(14, 6), new e.MeshStandardMaterial({ color: 12891294, roughness: 0.95 }));
    ((m.position.y = 3), (m.receiveShadow = !0), t.add(m));
    var p = new e.Mesh(new e.BoxGeometry(14, 0.07, 0.015), new e.MeshStandardMaterial({ color: 16513267, roughness: 0.6 }));
    (p.position.set(0, 0.035, 0.008), (p.receiveShadow = !0), m.add(p), (p.position.y = -3 + 0.035));
    var h = document.createElement("canvas");
    ((h.width = 256), (h.height = 320));
    var E = h.getContext("2d");
    ((E.filter = "blur(6px)"), (E.fillStyle = "rgba(255,226,170,1)"));
    for (var g = 0; g < 2; g++) for (var V = 0; V < 3; V++) E.fillRect(28 + g * 104, 26 + V * 94, 92, 82);
    var A = new e.CanvasTexture(h),
      x = new e.Mesh(
        new e.PlaneGeometry(1.1, 1.4),
        new e.MeshBasicMaterial({ map: A, transparent: !0, opacity: 0.28, blending: e.AdditiveBlending, depthWrite: !1 }),
      );
    (x.position.set(0.55, -1.5, 0.004), m.add(x));
    var b = new e.Mesh(
      new e.PlaneGeometry(1.1, 1.7),
      new e.MeshBasicMaterial({ map: A, transparent: !0, opacity: 0.16, blending: e.AdditiveBlending, depthWrite: !1 }),
    );
    ((b.rotation.x = -Math.PI / 2), (b.rotation.z = 0.35), b.position.set(1.1, 0.003, 0.9), t.add(b));
    for (var k = 70, w = new Float32Array(k * 3), U = [], B = 0; B < k; B++)
      ((w[B * 3] = 0.4 + Math.random() * 1.8),
        (w[B * 3 + 1] = 0.2 + Math.random() * 1.8),
        (w[B * 3 + 2] = Math.random() * 1.4),
        U.push(Math.random() * 6.28));
    var j = new e.BufferGeometry();
    j.setAttribute("position", new e.BufferAttribute(w, 3));
    var W = new e.Points(j, new e.PointsMaterial({ color: 16774368, size: 0.012, transparent: !0, opacity: 0.7, depthWrite: !1 }));
    return (
      t.add(W),
      (t.userData = {
        wall: m,
        tick: function (N) {
          var X = Math.sin(N * 12e-5);
          ((x.position.x = 0.55 + X * 0.45),
            (x.material.opacity = 0.5 + Math.sin(N * 4e-4) * 0.12),
            (b.position.x = 1.1 + X * 0.55),
            (b.material.opacity = 0.22 + Math.sin(N * 4e-4) * 0.06));
          for (var Z = j.attributes.position.array, T = 0; T < k; T++)
            ((Z[T * 3 + 1] += 6e-4 + Math.sin(N * 7e-4 + U[T]) * 4e-4),
              (Z[T * 3] += Math.cos(N * 5e-4 + U[T]) * 5e-4),
              Z[T * 3 + 1] > 2.1 && (Z[T * 3 + 1] = 0.2));
          j.attributes.position.needsUpdate = !0;
        },
      }),
      t
    );
  }
  function Yt(e) {
    var t = Le(e),
      a = ["Blanco", "Negro", "Riviera", "Larice", "Wengue"],
      o = ["Blanco", "Negro", "Wengue", "Kendall", "Macadam"],
      n = { cols: [], bases: [] };
    return t === "panel"
      ? ((n.cols = [
          { k: "cf", l: "Color principal", o: a },
          { k: "cb", l: "Color de los detalles", o: a },
        ]),
        n)
      : t === "rack"
        ? (/^rack-34/.test(e)
            ? ((n.cols = [
                { k: "cb", l: "Color del cuerpo", o: a },
                { k: "ct", l: "Color de las bases", o: a },
              ]),
              (n.bases = [
                ["Base zócalo", "z"],
                ["Flotante", "f"],
                ["Con patas de acero", "l"],
              ]))
            : ((n.cols = [
                { k: "cb", l: "Color del cuerpo", o: e === "rack-nordico" ? ["Blanco"] : a },
                { k: "cf", l: "Color de las puertas", o: a },
              ]),
              e !== "rack-nordico" &&
                (n.bases = /venecia/.test(e)
                  ? [
                      ["Sobre el piso sin patas", "n"],
                      ["Con patas de acero", "l"],
                    ]
                  : [
                      ["Flotante", "f"],
                      ["Sobre el piso sin patas", "n"],
                      ["Con patas de acero", "l"],
                    ])),
          n)
        : t === "mesa"
          ? ((n.cols = [
              { k: "cb", l: "Color del cuerpo", o },
              { k: "ce", l: "Color de los bordes", o },
            ]),
            n)
          : ((n.cols = [
              { k: "cb", l: "Color del cuerpo", o },
              { k: "cf", l: "Color del frente", o },
            ]),
            n);
  }
  function Kt(e, t, a, o, n, i) {
    var d = i.cb || "Blanco",
      l = i.cf || d,
      c = Oe[t] || { t: "r(d,d)" },
      f = Le(t),
      v = new e.Group(),
      s = 0.01,
      r = f === "rack" || f === "panel" ? 1.8 : 1.5,
      m = [],
      p = function (D, ee) {
        var Y = new e.MeshStandardMaterial({
          color: ee ? 14540253 : 16777215,
          map: _t(e, D),
          roughness: D === "Blanco" ? 0.55 : D === "Kendall" || D === "Larice" ? 1 : 0.68,
          metalness: 0,
        });
        return (
          (D === "Kendall" || D === "Larice") &&
            ((Y.envMapIntensity = 0), (Y.emissive = new e.Color(4868682)), (Y.emissiveMap = Y.map), ee || Y.color.setHex(12434877)),
          (Y.userData.wood = Mn[D] ? (D === "Kendall" ? [64, 20] : D === "Larice" ? [20, 94] : [50, 22]) : 0),
          Y
        );
      },
      h = p(d),
      E = /^rack-34/.test(t) || t === "comoda-z" ? h : p(l),
      g = p(l),
      V = i.ct ? p(i.ct) : h,
      A = i.ce ? p(i.ce) : h,
      x = p(d, 1),
      b =
        /^(rack|modulo|panel|estante|mesa-ratona|cama)/.test(t) && (d === "Negro" || d === "Wengue")
          ? new e.MeshStandardMaterial({ color: 1842206, roughness: 0.6 })
          : new e.MeshStandardMaterial({ color: 15658734, map: _t(e, "Blanco"), roughness: 0.6 }),
      k = new e.MeshStandardMaterial({ color: 10132122, metalness: 0.7, roughness: 0.35 }),
      w = new e.MeshStandardMaterial({ color: 1381653, roughness: 0.35 }),
      U = new e.LineBasicMaterial({ color: 0, transparent: !0, opacity: 0.16 }),
      B = function (D, ee, Y, K, J, ae, Ee, fe) {
        if (!(D <= 0 || ee <= 0 || Y <= 0)) {
          var de = new e.BoxGeometry(D * s, ee * s, Y * s);
          if (Ee && Ee.userData && Ee.userData.wood) {
            for (
              var qe = de.attributes.uv,
                sa = [
                  [Y, ee],
                  [Y, ee],
                  [D, Y],
                  [D, Y],
                  [D, ee],
                  [D, ee],
                ],
                je = 0;
              je < 6;
              je++
            )
              for (var $e = 0; $e < 4; $e++) {
                var ba = je * 4 + $e;
                qe.setXY(ba, (qe.getX(ba) * sa[je][0]) / Ee.userData.wood[0], (qe.getY(ba) * sa[je][1]) / Ee.userData.wood[1]);
              }
            qe.needsUpdate = !0;
          }
          var ra = new e.Mesh(de, Ee);
          return (
            ra.position.set(K * s, J * s, ae * s),
            (ra.castShadow = ra.receiveShadow = !0),
            D > 0.7 && ee > 0.7 && Y > 0.7 && Ee !== k && ra.add(new e.LineSegments(new e.EdgesGeometry(de), U)),
            (fe || v).add(ra),
            ra
          );
        }
      },
      j = function (D, ee, Y, K, J, ae, Ee, fe) {
        var de = new e.Mesh(new e.CylinderGeometry(D * s, (Ee || D) * s, ee * s, 20), ae);
        return (de.position.set(Y * s, K * s, J * s), (de.castShadow = !0), (fe || v).add(de), de);
      },
      W = function (D, ee) {
        var Y = v.children.length;
        ee();
        for (var K = Y; K < v.children.length; K++) v.children[K].position.z += D * s;
      },
      N = function (D, ee, Y) {
        var K = h,
          J = E;
        ((h = D), (E = ee), Y(), (h = K), (E = J));
      },
      X = { "rack-2": 1, "rack-venecia": 1, "modulo-inferior-venecia": 1, "rack-mesa": 1 }[t] ? "h" : "p",
      Z = 0,
      T = function (D, ee, Y, K, J, ae) {
        if (i.sd && ae === "f") {
          ae = D + Y / 2 < -1 ? "pl" : D + Y / 2 > 1 ? "pr" : Z++ % 2 ? "pr" : "pl";
        }
        ae === "fd" && (ae = "f");
        var Ee = 0.25,
          fe = Y - 2 * Ee,
          de = K - 2 * Ee,
          qe = D + Y / 2,
          sa = ee + K / 2,
          je = qe,
          $e = sa,
          ba = 0,
          ra = 0;
        ae === "pl"
          ? ((je = D + Ee), (ba = fe / 2))
          : ae === "pr"
            ? ((je = D + Y - Ee), (ba = -fe / 2))
            : ae === "f" || ae === "b"
              ? (($e = ee + Ee), (ra = de / 2))
              : (ae === "F" || ae === "G") && (($e = ee + K - Ee), (ra = -de / 2));
        var Ra = new e.Group();
        (Ra.position.set(je * s, $e * s, J * s), v.add(Ra));
        var Te = function (ai, ti, ni, ri, oi, ii, ci) {
          return B(ai, ti, ni, ri - je, oi - $e, ii - J, ci, Ra);
        };
        if (ae === "sl" || ae === "sr") {
          var ot = J + (ae === "sl" ? r * 1.6 + 0.3 : r / 2);
          (Te(fe, de, r, je, $e, ot, E),
            X === "h" && Te(1.2, Math.min(14, de * 0.3), 1.2, ae === "sl" ? je + fe / 2 - 4 : je - fe / 2 + 4, $e, ot + r / 2 + 0.8, k),
            m.push({ o: Ra, k: "s", x: je * s, dx: (ae === "sl" ? 1 : -1) * fe * 0.5 * s }));
          return;
        }
        if (ae === "t") {
          var Za = Math.max(10, 2 * J - 4);
          (Te(fe - 1, r, Za, je, $e - de / 2 + r, J - Za / 2 + r, h), m.push({ o: Ra, k: "d", z: J * s, d: Za * 0.55 * s }));
          return;
        }
        Te(fe, de, r, je + ba, $e + ra, J + r / 2, E);
        var Qa = J + r + 1.4,
          Pe = je + ba,
          la = $e + ra;
        if (X === "h" && ae !== "G" && ae !== "P") {
          var xr = Math.min(16, fe * 0.4);
          ae === "pl" || ae === "pr"
            ? c.ht
              ? Te(Math.min(14, fe * 0.35), 1.2, 1.2, Pe, la + de / 2 - 4, Qa, k)
              : Te(1.2, Math.min(16, de * 0.3), 1.2, ae === "pl" ? Pe + fe / 2 - 5 : Pe - fe / 2 + 5, la, Qa, k)
            : ae === "F"
              ? Te(xr, 1.2, 1.2, Pe, la - de / 2 + 4, Qa, k)
              : Te(xr, 1.2, 1.2, Pe, la + de / 2 - Math.min(5, de * 0.25), Qa, k);
        }
        if ((c.ds && (ae === "pl" || ae === "pr") && de > 30 && B(Y - r * 1.2, r, 2 * J - 3, qe, sa, -0.5, h), ae === "d")) {
          var zt = f === "rack" || f === "panel" ? x : b,
            Na = Math.max(10, 2 * J - 5);
          (Te(fe - 5, de * 0.72, r * 0.8, Pe, la - de * 0.1, J - Na + r * 0.4, zt),
            Te(r * 0.8, de * 0.72, Na, Pe - fe / 2 + 3, la - de * 0.1, J - Na / 2, zt),
            Te(r * 0.8, de * 0.72, Na, Pe + fe / 2 - 3, la - de * 0.1, J - Na / 2, zt),
            Te(fe - 5, r * 0.6, Na, Pe, la - de * 0.46, J - Na / 2, zt),
            m.push({ o: Ra, k: "d", z: J * s, d: Na * 0.62 * s }));
        } else ae !== "P" && m.push({ o: Ra, k: ae });
        if (ae === "b") {
          var Ta = Math.min(18, 2 * J - 6),
            it = la - de / 2;
          (Te(fe - 4, r, Ta, Pe, it + r, J - Ta / 2, b),
            Te(fe - 4, de * 0.7, r * 0.8, Pe, it + de * 0.35, J - Ta, b),
            Te(r * 0.8, de * 0.7, Ta, Pe - fe / 2 + 2.5, it + de * 0.35, J - Ta / 2, b),
            Te(r * 0.8, de * 0.7, Ta, Pe + fe / 2 - 2.5, it + de * 0.35, J - Ta / 2, b),
            Te(fe - 6, 1.2, 1.2, Pe, it + de * 0.5, J - Ta * 0.55, k),
            Te(fe - 6, 1.2, 1.2, Pe, it + de * 0.22, J - Ta * 0.25, k));
        }
      },
      S = function (D, ee, Y, K, J, ae, Ee) {
        var fe = ee - K / 2,
          de = Ee || h;
        (B(r, J - r, ae, fe + r / 2, Y + (J - r) / 2, 0, h),
          B(r, J - r, ae, fe + K - r / 2, Y + (J - r) / 2, 0, h),
          B(K, r, ae, ee, Y + J - r / 2, 0, de),
          B(K - 2 * r, r, ae, ee, Y + r / 2, 0, de),
          B(K - 2 * r, J - 2 * r, 0.4, ee, Y + J / 2, -ae / 2 + 0.2, b),
          z(D, fe + r, Y + r, K - 2 * r, J - 2 * r, ae));
      },
      z = function (D, ee, Y, K, J, ae) {
        var Ee = ae / 2;
        if (D.k === "c" || D.k === "r") {
          var fe = 0;
          D.ch.forEach(function (Qa) {
            fe += Qa.w;
          });
          var de = (D.k === "c" ? K : J) - r * (D.ch.length - 1),
            qe = D.k === "c" ? ee : Y + J;
          D.ch.forEach(function (Qa, Pe) {
            var la = (de * Qa.w) / fe;
            D.k === "c"
              ? (z(Qa, qe, Y, la, J, ae), (qe += la), Pe < D.ch.length - 1 && (B(r, J, ae - 0.4, qe + r / 2, Y + J / 2, 0.2, h), (qe += r)))
              : ((qe -= la),
                z(Qa, ee, qe, K, la, ae),
                Pe < D.ch.length - 1 && ((qe -= r), B(K, r, ae - 0.4, ee + K / 2, qe + r / 2, 0.2, c.hb ? V : h)));
          });
          return;
        }
        var sa = /^(pl|pr|pp)(\d*)(b?)$/.exec(D.k);
        if (sa && (sa[1] === "pp" || sa[2] || sa[3])) {
          var je = +sa[2] || 0,
            $e = sa[3] === "b";
          if ($e && je === 1)
            (B(K, r, ae - 3, ee + K / 2, Y + J * 0.84, -0.5, h),
              (j(1.2, K - 1, ee + K / 2, Y + J * 0.84 - 7, 0, k).rotation.z = Math.PI / 2));
          else {
            for (var ba = 1; ba <= je; ba++) B(K, r, ae - 3, ee + K / 2, Y + (J * ba) / (je + 1), -0.5, h);
            $e && (j(1.2, K - 1, ee + K / 2, Y + J - 7, 0, k).rotation.z = Math.PI / 2);
          }
          if (sa[1] === "pp") {
            var ra = (K + r) / 2;
            (T(ee - r / 2, Y - r / 2, ra, J + r, Ee, "pl"), T(ee - r / 2 + ra, Y - r / 2, ra, J + r, Ee, "pr"));
            return;
          }
          D = { k: sa[1] };
        }
        var Ra = /^ss(\d*)$/.exec(D.k);
        if (Ra) {
          for (var Te = +Ra[1] || 0, ot = 1; ot <= Te; ot++) B(K, r, ae - 5, ee + K / 2, Y + (J * ot) / (Te + 1), -1.5, h);
          var Za = (K + r) / 2 + 2;
          (T(ee - r / 2, Y - r / 2, Za, J + r, Ee, "sl"), T(ee - r / 2 + (K + r) - Za, Y - r / 2, Za, J + r, Ee, "sr"));
          return;
        }
        if (D.k !== "n") {
          if (D.k === "nb") {
            j(1.2, K - 1, ee + K / 2, Y + J - 7, 0, k).rotation.z = Math.PI / 2;
            return;
          }
          T(ee - r / 2, Y - r / 2, K + r, J + r, Ee, D.k);
        }
      },
      R = 0,
      C = 0,
      L = o,
      P = !0;
    if (!c.k || c.k === "box") {
      var he = ta(c.t),
        xe = i.base || c.b || "z",
        Fe = !!i.base,
        oe = 0,
        G = 0,
        F = o,
        M = 0;
      /^rack-34/.test(t)
        ? ((F = o - 7), xe === "z" ? ((oe = 7), (G = 7), (M = 1)) : xe === "f" ? (G = c.fy || 40) : ((oe = 10), (G = 10)))
        : xe === "z"
          ? ((oe = f === "rack" ? 7 : 3), (G = oe), (F = o - oe), (M = 1))
          : xe === "n"
            ? ((oe = c.zp || 0), (G = oe), (F = o - oe), (M = oe > 0))
            : xe === "f"
              ? (G = c.fy || 40)
              : ((oe = 10), (G = 10), (F = Fe ? o : o - 10));
      var H = c.x === "desk" ? Math.round(a * 0.6) : a,
        I = c.x === "desk" ? -a / 2 + H / 2 : 0;
      if (
        (S(he, I, G, H, F, n, i.ct ? V : 0),
        M && B(H - (oe < 5 ? 3 : 6), oe, n - (oe < 5 ? 4 : 6), I, oe / 2, -1, i.ct ? V : t === "comoda-z" ? g : x),
        xe === "l" &&
          [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1],
          ].forEach(function (D) {
            j(1.4, oe, D[0] * (a / 2 - 6), oe / 2, D[1] * (n / 2 - 6), k);
          }),
        (R = G + F),
        (C = xe === "f" ? G : 0),
        (L = R - C),
        c.x === "lfr" && (B(a, 6, 0.6, 0, R - 3, n / 2 + 0.3, E), B(6, R - G - 6, 0.6, a / 2 - 3, G + (R - G - 6) / 2, n / 2 + 0.3, E)),
        c.x === "frame")
      ) {
        var q = n / 2 + r * 1.2;
        (B(a - 4, 6, r, 0, R - 5, q, E),
          B(6, R - G - 10, r, -a / 2 + 5, G + (R - G - 10) / 2 + 2, q, E),
          B(6, R - G - 10, r, a / 2 - 5, G + (R - G - 10) / 2 + 2, q, E));
      }
      if (
        (c.x === "ztop" &&
          (B(a / 2, 3, n, a / 4, R + 1.5, 0, g),
          B(3, 13, n, 1.5, R + 6.5, 0, g),
          B(a / 2 + 4, 3, n, -a / 4 - 2 + 3, R + 11.5, 0, g),
          (R += 13)),
        c.x === "desk")
      ) {
        var te = -a / 2 + H - 25;
        (B(a / 2 - te, 2.5, n, (te + a / 2) / 2, o + 1.25, 0, h), B(r, o, n, a / 2 - r / 2, o / 2, 0, h));
      }
      if (c.x === "wall2") {
        var O = a * 0.51;
        (W(-n / 2 + 15, function () {
          S(ta("F"), -a / 2 + O / 2, 146, O, 31, 30);
        }),
          B(a * 0.95 - O, r, 24, -a / 2 + O + (a * 0.95 - O) / 2, 146 + r / 2, -n / 2 + 12, h));
      }
      if (c.x === "wallv") {
        var Ve = -n / 2,
          $ = a / 2,
          ve = Math.round($ / 4 + 2 * r),
          we = 30,
          Me = 170 - ve;
        (W(Ve + 12.5, function () {
          S(ta("c(n,n,n,n)"), -$ / 2, Me, $, ve, 25);
        }),
          B($, we, r, -$ / 2, Me + ve + we / 2, Ve + r / 2, h),
          B($, ve, r, $ / 2, Me + ve / 2, Ve + r / 2, h),
          B($, r, 25, $ / 2, Me + 5 + r / 2, Ve + 12.5, h),
          W(Ve + 15, function () {
            S(ta("F"), $ / 2, Me + ve, $, we, 30);
          }));
      }
    } else if (c.k === "city") {
      var Ie = 3,
        Re = o - Ie;
      (S(ta("n"), 0, Ie, a, Re, n), B(a - 3, Ie, n - 4, 0, Ie / 2, -1, x));
      var le = -a / 2 + r,
        Ce = a - 2 * r,
        De = Ie + r,
        Xe = Re - 2 * r,
        Be = Ce * 0.17,
        _e = le + Be,
        oa = le + Ce - Be,
        Ye = Xe * 0.78;
      (B(r, Ye, n - 0.4, _e + r / 2, De + Ye / 2, 0.2, h),
        B(r, Ye, n - 0.4, oa - r / 2, De + Ye / 2, 0.2, h),
        B(oa - _e, r, n - 0.4, (_e + oa) / 2, De + Ye + r / 2, 0.2, h),
        z(ta("r(dd,dd,dd)"), _e + r, De, oa - _e - 2 * r, Ye, n),
        [0.24, 0.57].forEach(function (D) {
          (B(Be, r, n - 0.4, le + Be / 2, De + Xe * D, 0.2, h), B(Be, r, n - 0.4, oa + Be / 2, De + Xe * D, 0.2, h));
        }),
        [0.325, 0.714].forEach(function (D) {
          var ee = -a / 2 + a * D;
          B(r, Xe - Ye - r, n - 0.4, ee, De + Ye + r + (Xe - Ye - r) / 2, 0.2, h);
        }),
        (R = o));
    } else if (c.k === "atenas") {
      var ge = a * 0.6;
      (B(r, o, n, -a / 2 + r / 2, o / 2, 0, h),
        B(a, r * 1.4, n, 0, o - r * 0.7, 0, E),
        B(a, r * 1.4, n, 0, 4 + r * 0.7, 0, E),
        B(r, o - 6, n - 6, -a / 2 + ge, o / 2 + 2, 0, h),
        B(2.2, o * 0.9, r, -a / 2 + ge, o * 0.5, n / 2 - 1, h),
        B(ge - r, r, n - 4, -a / 2 + ge / 2, o - 30, 0, E),
        (j(1.2, ge - 4, -a / 2 + ge / 2, o - 40, 0, k).rotation.z = Math.PI / 2),
        B(a - ge - r / 2, o - 8, r * 0.6, -a / 2 + ge + (a - ge) / 2, o / 2, -n / 2 + r * 0.3, b));
      for (var da = 1; da < 6; da++) B(a - ge - 1, r, n - 4, -a / 2 + ge + (a - ge) / 2, 4 + ((o - 8) * da) / 6, 0, E);
      (B(a - ge - r / 2, o - 4 - r * 2.8, r, -a / 2 + ge + (a - ge) / 2 + r / 4, o / 2 + 0.6, n / 2 - r / 2, h), (R = o));
    } else if (c.k === "tres") {
      var ua = a;
      ([-1, 0, 1].forEach(function (D) {
        (S(ta(D ? "r(1.3:n,n2,n2,n2,.5:d,.5:d,.6:n)" : "r(3:nb,.6:n,.6:n)"), D * ua, 7, ua, o - 7, n),
          B(ua - 6, 7, n - 6, D * ua, 3.5, -1, x));
      }),
        (a = ua * 3),
        (R = o));
    } else if (c.k === "most") {
      (S(ta("n"), 0, 6, a, o - 9, n), B(a - 6, 6, n - 6, 0, 3, -1, c.st === "troya" ? w : x), B(a + 4, 3, n + 4, 0, o - 1.5, 0, E));
      var ye = n / 2;
      if (c.st === "eco")
        (B(a * 0.8, (o - 9) * 0.75, r, 0, 6 + (o - 9) / 2, ye + r / 2, w),
          B(a * 0.7, (o - 9) * 0.62, r, 0, 6 + (o - 9) / 2, ye + r / 2 + 0.3, E));
      else if (c.st === "troya") for (var Ea = 0; Ea < 3; Ea++) B(a, (o - 9) / 3 - 3, r, 0, 6 + ((o - 9) * (Ea + 0.5)) / 3, ye + r / 2, E);
      else B(a * 0.82, (o - 9) * 0.85, r, 0, 6 + (o - 9) * 0.5, ye + r / 2, w);
      R = o;
    } else if (c.k === "bib") {
      var Va = 6,
        xa = 6,
        We = 3,
        Ba = 8,
        le = -a / 2 + r,
        Qe = a / 2 - Va,
        fa = o - xa - We,
        ge = (Qe - le) * 0.62,
        ia = le + ge,
        ie = fa * 0.18,
        ce = fa - ie;
      (B(r, o, n, -a / 2 + r / 2, o / 2, 0, h),
        B(Va, o, n, a / 2 - Va / 2, o / 2, 0, h),
        B(Va, o, 0.5, a / 2 - Va / 2, o / 2, n / 2 + 0.25, E),
        B(a, xa, n, 0, o - xa / 2, 0, h),
        B(a - Va, xa, 0.5, -Va / 2, o - xa / 2, n / 2 + 0.25, E),
        B(Qe - le, We, n - 2, (le + Qe) / 2, We / 2, -1, h),
        B(Qe - le, r, n, (le + Qe) / 2, We + r / 2, 0, h),
        B(Qe - le, fa, 0.4, (le + Qe) / 2, We + fa / 2, -n / 2 + 0.2, b),
        B(r, fa, n, ia + r / 2, We + fa / 2, 0, h));
      var se = le + ge * 0.55;
      (B(r, ie, n, se, We + ce + ie / 2, 0, h),
        W(Ba / 2, function () {
          S(ta(c.bx), le + ge / 2, We, ge, ce, n + Ba);
        }),
        c.rs.forEach(function (Y) {
          B(Qe - ia - r, r, n - 1, (ia + r + Qe) / 2, We + fa * (1 - Y), 0, h);
        }),
        (R = o));
    } else if (c.k === "barra") {
      var Ba = c.st === "price",
        re = Ba ? 3 : 4.5,
        ge = r * 2.4,
        ze = 38,
        O = Ba ? 30 : 32,
        ne,
        Ma = function (J, ae, Ee, fe, de) {
          (B(ae - J, re, fe - Ee, (J + ae) / 2, de - re / 2, (Ee + fe) / 2, E),
            B(ae - J - 0.3, 0.4, fe - Ee - 0.3, (J + ae) / 2, de - 0.15, (Ee + fe) / 2, h));
        };
      if (Ba) {
        ne = o - re;
        var be = -a / 2 + O / 2,
          Oa = -n / 2,
          Ca = n / 2,
          ca = (Oa + Ca) / 2,
          Da = Ca - Oa;
        (B(r, ne, Da, be - O / 2 + r / 2, ne / 2, ca, h),
          B(r, ne, Da, be + O / 2 - r / 2, ne / 2, ca, h),
          B(O, r, Da, be, ne - r / 2, ca, h),
          B(O - 2 * r, r, Da, be, 3 + r / 2, ca, h),
          B(O - 2 * r, 3, Da - 2, be, 1.5, ca - 1, h));
        var Xe = ne - 3 - 2 * r;
        ([1, 2].forEach(function (ae) {
          B(O - 2 * r, r, Da - 1, be, 3 + r + (Xe * ae) / 3, ca, E);
        }),
          Ma(-a / 2 + O * 0.5, a / 2, -n / 2, n / 2, o));
      } else {
        var na = 4;
        ne = o - re - na;
        var be = -a / 2 + O / 2 + 2;
        (B(O, ne, r, be, ne / 2, -n / 2 + r / 2, h),
          B(O, ne, r, be, ne / 2, n / 2 - r / 2, h),
          B(O, r, n - 2 * r, be, ne - r / 2, 0, h),
          B(O, r, n - 2 * r, be, 3 + r / 2, 0, h),
          B(O - 2, 3, n - 2 * r, be + 1, 1.5, 0, h),
          B(0.6, ne - 3 - 2 * r, n - 2 * r, be + O / 2 - 0.3, 3 + r + (ne - 3 - 2 * r) / 2, 0, b));
        var Xe = ne - 3 - 2 * r,
          Ia = 3 + r + Xe / 3,
          tt = 3 + r + (Xe * 2) / 3,
          jt = n - 2 * r;
        (B(O - 0.6, r, jt, be - 0.3, Ia, 0, E),
          B(O - 0.6, r, jt, be - 0.3, tt, 0, E),
          B(O - 0.6, Ia - r / 2 - (3 + r), r, be - 0.3, (3 + r + Ia - r / 2) / 2, 0, E),
          B(O - 0.6, ne - r - (tt + r / 2), r, be - 0.3, (tt + r / 2 + ne - r) / 2, 0, E),
          B(O / 2 - 3, na, n - 10, be + O / 4, ne + na / 2, 0, h),
          Ma(be, a / 2, -n / 2, n / 2, o));
      }
      B(ge, o - re, n - 6, a / 2 - ge / 2 - 3, (o - re) / 2, 0, h);
      var te = -a / 2 + O + (Ba ? 0 : 2),
        Q = a / 2 - ge - 3;
      (B(Q - te, o - re - ze, r, (te + Q) / 2, ze + (o - re - ze) / 2, 0, h), (R = o));
    } else if (c.k === "table") {
      if ((B(a, 3.8, n, 0, o - 2.1, 0, A), B(a - 0.6, 0.4, n - 0.6, 0, o - 0.2, 0, h), c.st === "brook")) {
        var ue = Math.min(a, n) * 0.4;
        B(ue, o - 4, ue, 0, (o - 4) / 2, 0, h);
      } else (B(a * 0.58, o - 4, n * 0.6, 0, (o - 4) / 2, 0, h), B(a * 0.58 + 0.4, 4, n * 0.6 + 0.4, 0, 2, 0, A));
      R = o;
    } else if (c.k === "desk") {
      var Ue = c.st === "baires" ? a - Math.min(46, a * 0.34) * 0.45 : a;
      B(Ue, 2.5, n, -a / 2 + Ue / 2, o - 1.25, 0, c.st === "mv" ? E : h);
      var ne = o - 2.5;
      if (c.st === "mv")
        (B(r * 1.6, ne, n, -a / 2 + r * 0.8, ne / 2, 0, h),
          B(r * 1.6, ne, n, a / 2 - r * 0.8, ne / 2, 0, h),
          B(a - 4, ne * 0.5, r, 0, ne * 0.7, -n / 2 + 8, h),
          S(ta("r(d,d)"), a / 2 - r * 1.6 - 23, ne - 28, 46, 28, n - 6));
      else if (c.st === "baires") {
        var pe = Math.min(46, a * 0.34),
          na = 7,
          Ae = o - 2.5 - na,
          Ge = a / 2 - pe / 2;
        (B(r, ne, n, -a / 2 + r / 2, ne / 2, 0, h),
          S(ta("r(.55:n,.8:d,1.5:pr)"), Ge, 0, pe, Ae, n),
          B(pe * 0.5, na, n - 12, Ge, Ae + na / 2, 0, h),
          B(a - pe - r, ne * 0.42, r, (-a / 2 + r + a / 2 - pe) / 2, ne - ne * 0.21, -n / 2 + 6, h));
      } else {
        B(r, ne, n, -a / 2 + r / 2, ne / 2, 0, h);
        var pa = Math.min(42, a * 0.35);
        S(ta("r(d,d,d,d)"), a / 2 - pa / 2, 0, pa, ne, n - 2);
      }
      if (
        (c.rep &&
          W(-n / 2 + 11, function () {
            (S(ta("n"), -a * 0.12, o + 48, a * 0.55, 28, 22), S(ta("r(n,n,n)"), a * 0.3, o + 38, 24, 66, 22));
          }),
        c.esq)
      ) {
        var ma = a / 2 + 26,
          ka = 40,
          va = 30,
          nt = 150;
        (B(r, nt, va, ma + ka / 2 - r / 2, nt / 2, -n / 2 + va / 2, h), B(ka, nt, r, ma, nt / 2, -n / 2 + r / 2, h));
        for (var pt = 0; pt < 5; pt++) {
          var Zo = pt === 0 ? 3 + r / 2 : pt === 4 ? nt - r / 2 : 3 + ((nt - 3) * pt) / 4;
          B(ka - r, r, va - r, ma - r / 2, Zo, -n / 2 + va / 2 + r / 2, h);
        }
        B(ka - r, 3, va - r - 2, ma - r / 2, 1.5, -n / 2 + va / 2 + r / 2 - 1, h);
      }
      R = o;
    } else if (c.k === "pan") {
      var rr = E,
        or = h,
        ja = Math.max(38, 112 - o / 2),
        ir = -6,
        Xa = ir + r / 2,
        Ke = c.p || {},
        rt = function (D) {
          return D === "D" ? or : rr;
        };
      (B(a, o, r, 0, ja + o / 2, ir, rr), Ke.in && B(a * Ke.in[0], o * Ke.in[1], 0.8, a * Ke.in[2], ja + o * Ke.in[3], Xa + 0.4, or));
      var Tt = Math.min(a * (Ke.tvw || 0.62), 150),
        bt = (Tt * 9) / 16,
        cr = o * (Ke.in ? Ke.in[1] * 0.85 : 0.55);
      bt > cr && ((bt = cr), (Tt = (bt * 16) / 9));
      var sr = a * (Ke.tvx || 0),
        lr = ja + o * (Ke.tvy || 0.6);
      (B(Tt, bt, 2.5, sr, lr, Xa + (Ke.in ? 0.8 : 0) + 2.5, w),
        B(
          Tt - 2,
          bt - 2,
          0.2,
          sr,
          lr,
          Xa + (Ke.in ? 0.8 : 0) + 3.8,
          new e.MeshStandardMaterial({ color: 2237995, roughness: 0.15, metalness: 0.4 }),
        ),
        (Ke.sh || []).forEach(function (D) {
          B(a * D[0], 2.5, D[3] || 24, a * D[1], ja + o * D[2], Xa + (D[3] || 24) / 2, rt(D[4]));
        }),
        (Ke.vd || []).forEach(function (D) {
          var ee = D[2] <= 1.5 ? D[2] * o : D[2];
          B(r, ee, D[3] || 24, a * D[0], ja + o * D[1] + ee / 2, Xa + (D[3] || 24) / 2, rt(D[4]));
        }),
        (Ke.bx || []).forEach(function (D) {
          B(a * D[0], D[3], D[4], a * D[1], ja + o * D[2] + D[3] / 2, Xa + D[4] / 2, rt(D[5]));
        }),
        (Ke.m || []).forEach(function (D) {
          var ee = a * D[1],
            Y = D[3],
            K = D[4] || 30,
            J = ja + o * D[2];
          (N(rt(D[5] || "P"), rt(D[6] || "D"), function () {
            W(Xa + K / 2, function () {
              S(ta(D[0]), a * (D[7] || 0), J, ee, Y, K);
            });
          }),
            D[8] && B(a * D[8], 3, K + 4, a * (D[7] || 0), J + Y + 1.5, Xa + (K + 4) / 2, rt(D[9] || "P")));
        }),
        (R = ja + o),
        (C = ja),
        (L = o));
    }
    var Je = new e.Group();
    if ((v.add(Je), (Je.userData.deco = 1), f === "rack")) {
      var St = Math.min(a * 0.68, 132),
        Wa = (St * 9) / 16,
        rn = R + (c.x === "wallv" ? 20 : 30);
      if (c.x === "wall2" || c.x === "wallv") {
        var dr = (c.x === "wall2" ? 146 : 135) - rn;
        Wa > dr && ((Wa = Math.max(40, dr)), (St = (Wa * 16) / 9));
      }
      var ur = -n / 2 + 3;
      (B(St, Wa, 3, 0, rn + Wa / 2, ur, w, Je),
        B(
          St - 2,
          Wa - 2,
          0.2,
          0,
          rn + Wa / 2,
          ur + 1.6,
          new e.MeshStandardMaterial({ color: 2435632, roughness: 0.12, metalness: 0.5 }),
          Je,
        ));
    }
    var yt = f === "mesa" || f === "barra";
    if (P && yt) {
      var Lt = new e.MeshStandardMaterial({ color: f === "barra" ? 1907997 : 16052974, roughness: 0.45 }),
        _o = new e.MeshStandardMaterial({ color: 13148268, roughness: 0.6 }),
        on = new e.MeshStandardMaterial({ color: 1710618, roughness: 0.4, metalness: 0.5 }),
        Dt = function (D, ee, Y) {
          var K = new e.Group();
          ([
            [-18, -17],
            [18, -17],
            [-18, 17],
            [18, 17],
          ].forEach(function (ae) {
            j(1.1, 45, ae[0], 22.5, ae[1], _o, 0.8, K);
          }),
            B(44, 3, 42, 0, 46.5, 0, Lt, K));
          var J = B(44, 34, 2.5, 0, 67, -20, Lt, K);
          (J && (J.rotation.x = -0.12), K.position.set(D * s, 0, ee * s), (K.rotation.y = Y), Je.add(K));
        },
        fr = function (D, ee, Y) {
          var K = new e.Group();
          ([
            [-12, -12],
            [12, -12],
            [-12, 12],
            [12, 12],
          ].forEach(function (J) {
            j(0.7, 70, J[0], 35, J[1], on, 0.7, K);
          }),
            B(26, 1, 1, 0, 26, 12, on, K),
            B(26, 1, 1, 0, 26, -12, on, K),
            j(18, 4, 0, 72, 0, Lt, 16, K),
            B(30, 14, 2.5, 0, 82, -15, Lt, K),
            K.position.set(D * s, 0, ee * s),
            (K.rotation.y = Y),
            Je.add(K));
        };
      if (f === "mesa") {
        for (var mr = 1, vr = n / 2 + 14, Ga = 0; Ga < mr; Ga++) {
          var pr = -a / 2 + (a * (Ga + 0.5)) / mr;
          (Dt(pr, vr, Math.PI), Dt(pr, -vr, 0));
        }
        var br = 1;
        for (Ga = 0; Ga < br; Ga++) {
          var hr = -n / 2 + (n * (Ga + 0.5)) / br;
          (Dt(a / 2 + 14, hr, -Math.PI / 2), Dt(-a / 2 - 14, hr, Math.PI / 2));
        }
      } else
        for (var gr = -a / 2 + (c.st === "price" ? 32 : 46) + 4, Yo = a / 2 - 8, Ar = 2, cn = 0; cn < Ar; cn++) {
          var Er = gr + ((Yo - gr) * (cn + 0.5)) / Ar;
          (fr(Er, n / 2 + 12, Math.PI), fr(Er, -n / 2 - 12, 0));
        }
    }
    if (P) {
      var sn = yt
          ? a / 2 + (n >= 100 && f === "mesa" ? 110 : 85)
          : (c.k === "tres" ? a * 1.5 : c.x === "desk" ? a / 2 : c.esq ? a / 2 + 38 : a / 2) + 42,
        We = yt ? -n / 2 - 45 : -n / 2 + 22,
        Ko = new e.MeshStandardMaterial({ color: 14208964, roughness: 0.8 }),
        qo = [4153139, 5141312, 3493929];
      (j(15, 34, sn, 17, We, Ko, 12, Je), j(13.5, 2, sn, 34, We, new e.MeshStandardMaterial({ color: 4864556 }), 13.5, Je));
      for (var Ja = 0; Ja < 16; Ja++) {
        var $o = (Ja / 16) * Math.PI * 2 + (Ja % 2) * 0.2,
          Vr = 46 + ((Ja * 7) % 5) * 9,
          ei = 0.25 + (Ja % 3) * 0.17,
          Xt = new e.Mesh(
            new e.SphereGeometry(1, 10, 8),
            new e.MeshStandardMaterial({ color: qo[Ja % 3], roughness: 0.75, side: e.DoubleSide }),
          );
        Xt.scale.set(0.035, Vr * s * 0.5, 0.075);
        var na = new e.Group();
        (na.position.set(sn * s, 34 * s, We * s), (na.rotation.y = $o));
        var ln = new e.Group();
        ((ln.rotation.z = ei), na.add(ln), (Xt.position.y = Vr * 0.5 * s), ln.add(Xt), (Xt.castShadow = !0), Je.add(na));
      }
      if (R < 115 && a >= 70 && f !== "mesa" && f !== "escr" && f !== "barra") {
        var Nt = -n * 0.15,
          Ht = a / 2 - 14;
        (j(4, 20, Ht, R + 10, Nt, new e.MeshStandardMaterial({ color: 15986406, roughness: 0.4 }), 5, Je),
          j(0.4, 22, Ht, R + 30, Nt, new e.MeshStandardMaterial({ color: 7032631 }), 0.4, Je),
          B(20, 3, 14, Ht - 20, R + 1.5, Nt, new e.MeshStandardMaterial({ color: 9137490, roughness: 0.8 }), Je),
          B(18, 2.6, 13, Ht - 20, R + 4.3, Nt, new e.MeshStandardMaterial({ color: 14273460, roughness: 0.8 }), Je));
      }
      (f === "barra" &&
        (j(10, 6, a / 4, o + 3, 0, new e.MeshStandardMaterial({ color: 15986406, roughness: 0.4 }), 6, Je),
        [
          [-3, 2],
          [3, 1],
          [0, -3],
        ].forEach(function (ee) {
          var Y = new e.Mesh(new e.SphereGeometry(3.2 * s, 12, 10), new e.MeshStandardMaterial({ color: 14254635, roughness: 0.6 }));
          (Y.position.set((a / 4 + ee[0]) * s, (o + 8) * s, ee[1] * s), Je.add(Y));
        })),
        f === "mesa" && j(5, 22, 0, o + 11, 0, new e.MeshStandardMaterial({ color: 15986406, roughness: 0.4 }), 6, Je));
    }
    return {
      bar: f === "barra",
      free: yt,
      g: v,
      dg: Je,
      top: R,
      W: a,
      D: n,
      base: C,
      htot: L,
      movers: m,
      patas: i.base === "l" && !!i.base,
    };
  }
  // para cajones.js (sección "Mirá cómo abren sus cajones" del inicio): el mismo armador 3D del diseñador
  ((window.__ixKt = Kt), (window.__ixThree = Zt));
  function Qn(e) {
    var t = { az: 0.42, el: 0.2, dist: 3, tgt: null, rq: 0, base: 0.42, last: 0, vis: !0 },
      a,
      o,
      n,
      i,
      d = null,
      l = [],
      c,
      f,
      v = !1,
      s = null,
      r;
    function m(A) {
      d &&
        d.movers.forEach(function (x) {
          var b = x.o;
          x.k === "s"
            ? (b.position.x = x.x + A * x.dx)
            : x.k === "d"
              ? (b.position.z = x.z + A * x.d)
              : x.k === "pl"
                ? (b.rotation.y = -A * 1.65)
                : x.k === "pr"
                  ? (b.rotation.y = A * 1.65)
                  : x.k === "f"
                    ? (b.rotation.x = A * 1.3)
                    : x.k === "b"
                      ? (b.rotation.x = A * 0.6)
                      : (x.k === "F" || x.k === "G") && (b.rotation.x = -A * 1.15);
        });
    }
    function p() {
      if (v) {
        var A = Math.cos(t.el);
        (i.position.set(t.tgt.x + Math.sin(t.az) * A * t.dist, t.tgt.y + Math.sin(t.el) * t.dist, t.tgt.z + Math.cos(t.az) * A * t.dist),
          i.lookAt(t.tgt),
          t.free && r && (r.rotation.y = Math.atan2(i.position.x - r.position.x, i.position.z - r.position.z)),
          o.render(n, i));
      }
    }
    function h() {
      t.rq ||
        (t.rq = requestAnimationFrame(function () {
          ((t.rq = 0), p());
        }));
    }
    function E() {
      var A = e.clientWidth || 600,
        x = Math.round(A * (innerWidth < 768 ? 0.82 : 0.66));
      (o.setSize(A, x), (i.aspect = A / x), i.updateProjectionMatrix(), h());
    }
    function g(A) {
      A.traverse(function (x) {
        (x.geometry && x.geometry.dispose(),
          x.material && x.material.map && !x.material.map.__keep && x.material.map.dispose(),
          x.material && x.material.dispose && x.material.dispose());
      });
    }
    function V(A, x, b, k, w) {
      if (!v) {
        s = [A, x, b, k, w];
        return;
      }
      (d && (n.remove(d.g), g(d.g)),
        l.forEach(function (we) {
          (n.remove(we), g(we));
        }),
        (l = []),
        (d = Kt(a, A, x, b, k, w)),
        n.add(d.g));
      var U = 0.01,
        B = d.W,
        j = d.D,
        W = d.top;
      ((t.free = d.free),
        d.bar && t.lastS !== A && ((t.az = t.base = -0.55), (t.last = performance.now())),
        (t.lastS = A),
        (r.rotation.y = 0),
        r.position.set((-B / 2 - 50) * U, 0.85, (-j / 2 + (Oe[A] && Oe[A].k === "pan" ? -2 : 10)) * U),
        (c.position.z = t.free ? 0 : (-j / 2 - (Oe[A] && Oe[A].k === "pan" ? 7 : 2.4)) * U),
        (c.userData.wall.position.z = 0),
        (c.userData.wall.visible = !t.free));
      var N = new a.LineBasicMaterial({ color: 10321506 }),
        X = function () {},
        Z = function (we, Me, Ie) {
          return new a.Vector3(we * U, Me * U, Ie * U);
        },
        T = function (we, Me, Ie) {
          var Re = Jr(a, we);
          (Re.position.copy(Me), Re.scale.set(0.34 * Ie, 0.095 * Ie, 1), n.add(Re), l.push(Re));
        },
        S = Math.max(0.75, Math.min(2.2, Math.max(B, W - d.base * 0.5) / 110)),
        z = W + 8,
        R = j / 2 + 2;
      (X(Z(-B / 2, z, R), Z(B / 2, z, R)),
        X(Z(-B / 2, z - 3, R), Z(-B / 2, z + 3, R)),
        X(Z(B / 2, z - 3, R), Z(B / 2, z + 3, R)),
        T((A === "placard-tres-modulos" ? "3 × " + x : x) + " cm", Z(0, z + 7 * S, R), S));
      var C = B / 2 + 10,
        L = d.base,
        P = L + d.htot;
      (X(Z(C, L, R), Z(C, P, R)),
        X(Z(C - 3, P, R), Z(C + 3, P, R)),
        X(Z(C - 3, L, R), Z(C + 3, L, R)),
        T(d.htot + " cm", Z(C + 20 * S, (L + P) / 2, R), S),
        d.patas && T("con patas", Z(C + 20 * S, (L + P) / 2 - 9 * S, R), S * 0.75),
        m(t.ot || 0),
        k &&
          Oe[A] &&
          Oe[A].k !== "pan" &&
          (X(Z(C, L, -j / 2), Z(C, L, j / 2)), T("Prof. " + k + " cm", Z(C + 12 * S, L + 2, j / 2 + 30 * S), S * 0.9)),
        d.g.remove(d.dg));
      var he = new a.Box3().setFromObject(d.g);
      d.g.add(d.dg);
      var xe = new a.Box3().setFromObject(d.g),
        Fe = he.min.x * 100,
        oe = xe.max.x * 100,
        G = xe.max.y * 100;
      ((r.visible = !t.free), (n.fog.near = 0), (r.position.x = (Fe - 44) * U));
      var F = -6,
        M = Math.max(G + 24, 184),
        H = M - F,
        I = ((F + M) / 2) * U,
        q = Fe - 44 - 32,
        te = Math.max(oe, C + 38) + 8,
        O = te - q;
      ((t.tgt = new a.Vector3(((q + te) / 2) * U, I, 0)),
        t.free &&
          ((r.position.x = xe.min.x - 0.35),
          (r.position.z = (-j / 2 - 40) * U),
          (t.tgt.x = 0),
          (t.tgt.z = 0),
          (O = 2 * Math.max(-he.min.x, he.max.x, -he.min.z, he.max.z) * 100 + 70)));
      var Ve = i.aspect || 1.5,
        $ = Math.tan((i.fov * Math.PI) / 360),
        ve = Math.max((O * U) / (2 * $ * Ve), (H * U) / (2 * $));
      ((t.dist = ve * 1.06 + j * U * 0.5), (n.fog.near = t.dist + 2.2), (n.fog.far = t.dist + 8), h());
    }
    return (
      Zt()
        .then(function (A) {
          ((a = A),
            (o = new a.WebGLRenderer({ antialias: !0, alpha: !0 })),
            o.setPixelRatio(Math.min(2, devicePixelRatio || 1)),
            (o.outputEncoding = a.sRGBEncoding),
            (o.shadowMap.enabled = !0),
            (o.shadowMap.type = a.PCFSoftShadowMap),
            (e.innerHTML = ""),
            e.appendChild(o.domElement),
            (n = new a.Scene()),
            (i = new a.PerspectiveCamera(32, 1.5, 0.05, 50)),
            n.add(new a.HemisphereLight(16777215, 12101262, 0.62)));
          var x = new a.DirectionalLight(16777215, 0.95);
          (x.position.set(2.2, 4, 3.2), (x.castShadow = !0), x.shadow.mapSize.set(2048, 2048));
          var b = x.shadow.camera;
          ((b.left = -3),
            (b.right = 3),
            (b.top = 3),
            (b.bottom = -1),
            (b.near = 0.5),
            (b.far = 12),
            (x.shadow.bias = -4e-4),
            (x.shadow.radius = 4),
            n.add(x));
          var k = new a.DirectionalLight(16774118, 0.3);
          (k.position.set(-3, 2, 2),
            n.add(k),
            (n.background = new a.Color(16183270)),
            (n.fog = new a.Fog(16183270, 5, 12)),
            (c = Rn(a)),
            n.add(c),
            (r = Zr(a)),
            n.add(r),
            (v = !0),
            E(),
            s && V.apply(null, s));
          var w = null;
          ((o.domElement.style.touchAction = "pan-y"),
            (o.domElement.style.cursor = "grab"),
            o.domElement.addEventListener("pointerdown", function (W) {
              ((w = { x: W.clientX, y: W.clientY, az: t.az, el: t.el, t: W.pointerType }), (o.domElement.style.cursor = "grabbing"));
            }),
            addEventListener("pointermove", function (W) {
              if (w) {
                var N = W.clientX - w.x,
                  X = W.clientY - w.y;
                (w.t === "touch" && Math.abs(X) > Math.abs(N) * 1.2 && Math.abs(N) < 8) ||
                  ((t.az = t.free ? w.az - N * 0.008 : Math.max(-1.25, Math.min(1.25, w.az - N * 0.008))),
                  (t.el = Math.max(0.02, Math.min(0.75, w.el + X * 0.005))),
                  h());
              }
            }),
            addEventListener("pointerup", function () {
              (w && ((t.base = t.az), (t.last = performance.now())), (w = null), (o.domElement.style.cursor = "grab"));
            }),
            window.ResizeObserver ? ((f = new ResizeObserver(E)), f.observe(e)) : addEventListener("resize", E));
          var U = performance.now(),
            B = !0;
          ((function W(N) {
            var X = Math.min(1, (N - U) / 1400);
            ((t.az = -0.25 + 0.67 * (1 - Math.pow(1 - X, 3))),
              p(),
              X < 1 ? requestAnimationFrame(W) : ((B = !1), (t.base = t.az), (t.last = N)));
          })(U),
            window.IntersectionObserver &&
              new IntersectionObserver(function (W) {
                t.vis = W[0].isIntersecting;
              }).observe(e));
          var j = 0;
          (function W(N) {
            if ((requestAnimationFrame(W), !(!t.vis || document.hidden || N - j < 33))) {
              if (((j = N), c.userData.tick(N), !w && !B && !t.anim)) {
                var X = Math.min(1, Math.max(0, (N - t.last - 2500) / 2500));
                t.az = t.base + Math.sin((N - t.last) * 35e-5) * 0.07 * X;
              }
              p();
            }
          })(0);
        })
        .catch(function () {
          ((e.dataset.fail = 1), s && e.__fb && e.__fb.apply(null, s));
        }),
      {
        movers: function () {
          return d ? d.movers.length : 0;
        },
        open: function (A) {
          var x = t.ot || 0,
            b = A ? 1 : 0,
            k = performance.now();
          (function w(U) {
            var B = Math.min(1, (U - k) / 850),
              j = B < 0.5 ? 2 * B * B : 1 - Math.pow(-2 * B + 2, 2) / 2;
            ((t.ot = x + (b - x) * j), m(t.ot), p(), B < 1 && requestAnimationFrame(w));
          })(k);
        },
        set: V,
        view: function (A, x) {
          var b = t.az,
            k = t.el,
            w = performance.now();
          ((t.anim = 1),
            (function U(B) {
              var j = Math.min(1, (B - w) / 500),
                W = 1 - Math.pow(1 - j, 3);
              ((t.az = b + (A - b) * W),
                (t.el = k + (x - k) * W),
                p(),
                j < 1 ? requestAnimationFrame(U) : ((t.anim = 0), (t.base = A), (t.last = performance.now())));
            })(w));
        },
      }
    );
  }
  function _r() {
    if (!/^\/disena-tu-mueble/.test(location.pathname)) return;
    var e = u("section.user-content .container") || u("section.user-content") || u("main");
    if (!e || u(".cf")) return;
    var t = u(".page-header");
    t && (t.style.display = "none");
    var a = Ka(),
      o = Object.keys(aa).filter(function (k) {
        return a[k] && a[k].t !== "v" && Le(k);
      }),
      n = { f: "rack", s: null, v: {}, col: {} },
      i = (location.search.match(/[?&]m=([\w-]+)/) || [])[1];
    (i && o.indexOf(i) >= 0 && ((n.f = Le(i)), (n.s = i)),
      (e.innerHTML =
        '<div class="cf"><div class="cf-hd"><h1>Diseñá tu mueble a medida</h1><p>Elegí un modelo, mové las medidas y mirá el precio al instante. Lo fabricamos y te lo llevamos armado.</p></div><div class="cf-cats">' +
        Or.filter(function (k) {
          return o.some(function (w) {
            return Le(w) === k[0];
          });
        })
          .map(function (k) {
            return '<button type="button" data-f="' + k[0] + '">' + k[1] + "</button>";
          })
          .join("") +
        '</div><div class="cf-mods"></div><div class="cf-main"><div class="cf-stage"><div class="cf-svg"></div><div class="cf-vw"><button type="button" data-v="f">Frente</button><button type="button" data-v="3" class="on">3D</button></div><button type="button" class="cf-op">Abrir puertas/cajones</button><p class="cf-dis">Arrastrá el mueble para girarlo. Es una vista orientativa: detalles como manijas o terminaciones pueden variar.</p></div><div class="cf-side"></div></div></div>'));
    var d = u(".cf", e),
      l = u(".cf-mods", d),
      c = u(".cf-side", d),
      f = u(".cf-svg", d),
      v = function (k, w, U, B, j) {
        f.innerHTML = Wr(k, Le(k), w, U, B, ut[j.cb || "Blanco"], ut[j.cf || j.ct || j.cb || "Blanco"]);
      };
    f.__fb = v;
    var s = null;
    try {
      s = Qn(f);
    } catch (k) {
      f.dataset.fail = 1;
    }
    var r = u(".cf-op", d),
      m = !1;
    (r.addEventListener("click", function () {
      ((m = !m), (r.textContent = m ? "Cerrar puertas/cajones" : "Abrir puertas/cajones"), r.classList.toggle("on", m), s && s.open(m));
    }),
      y(".cf-vw button", d).forEach(function (k) {
        k.addEventListener("click", function () {
          (y(".cf-vw button", d).forEach(function (w) {
            w.classList.toggle("on", w === k);
          }),
            s && (k.dataset.v === "f" ? s.view(0, 0.06) : s.view(0.42, 0.2)));
        });
      }));
    function p(k) {
      var w = Le(k);
      return w === "rack" || w === "panel";
    }
    function h(k) {
      return p(k) && /[(,:]f[,)]/.test(JSON.stringify(Oe[k] || {}));
    }
    function E() {
      return Le(n.s) === "rack" && (n.v.H || 0) >= 70;
    }
    function g() {
      return p(n.s) ? ["Riviera", "Larice", "Blanco", "Negro", "Wengue"] : ["Blanco", "Negro", "Wengue", "Kendall", "Macadam"];
    }
    function V() {
      y(".cf-cats button", d).forEach(function (k) {
        k.classList.toggle("on", k.dataset.f === n.f);
      });
    }
    function A() {
      var k = o.filter(function (U) {
        return Le(U) === n.f;
      });
      ((!n.s || Le(n.s) !== n.f) && (n.s = k[0]),
        (l.innerHTML = k
          .map(function (U) {
            var B = a[U];
            return (
              '<button type="button" class="cf-m' +
              (U === n.s ? " on" : "") +
              '" data-s="' +
              U +
              '"><img loading="lazy" src="' +
              Ha +
              aa[U][1] +
              '-240-0.webp" alt=""><b>' +
              _(aa[U][0]) +
              "</b><small>desde " +
              ke(B.e) +
              "</small></button>"
            );
          })
          .join("")));
      var w = u(".cf-m.on", l);
      w && w.scrollIntoView && l.scrollWidth > l.clientWidth && (l.scrollLeft = w.offsetLeft - l.offsetLeft - 12);
    }
    function x() {
      var k = a[n.s];
      ((n.dims = kt(k, n.s)),
        (n.v = {}),
        n.dims.forEach(function (X) {
          n.v[X.k] = X.v;
        }));
      var w = Yt(n.s),
        U = n.col,
        B = n.lastS === n.s;
      ((n.lastS = n.s), (n.at = w), (n.col = {}));
      var j = (Fn[n.s] || "Blanco,Blanco").split(","),
        W = { cb: j[0], cf: j[1] || j[0], ct: j[2], ce: j[3] };
      if (
        (w.cols.forEach(function (X) {
          var Z = W[X.k] || "Blanco";
          (X.o.indexOf(Z) < 0 && (Z = X.o[0]), (n.col[X.k] = B && X.o.indexOf(U[X.k]) >= 0 ? U[X.k] : Z));
        }),
        w.bases.length)
      ) {
        var N = (Oe[n.s] || {}).b || "z";
        (N === "z" &&
          !w.bases.some(function (X) {
            return X[1] === "z";
          }) &&
          (N = "n"),
          (n.col.base = w.bases.some(function (X) {
            return X[1] === N;
          })
            ? N
            : w.bases[0][1]));
      }
      ((c.innerHTML =
        '<div class="cf-ttl"><b>' +
        _(aa[n.s][0]) +
        '</b><a href="/productos/' +
        n.s +
        '/">Ver modelo estándar</a></div>' +
        n.dims
          .map(function (X) {
            return (
              '<div class="cf-row" data-k="' +
              X.k +
              '"><span>' +
              _(X.l) +
              '</span><div class="cf-ctl"><button type="button" class="cf-mn" aria-label="Menos">−</button><input type="range" min="' +
              X.min +
              '" max="' +
              X.max +
              '" step="1" value="' +
              X.v +
              '"><button type="button" class="cf-pl" aria-label="Más">+</button><label><input type="number" inputmode="numeric" min="' +
              X.min +
              '" max="' +
              X.max +
              '" value="' +
              X.v +
              '"><em>cm</em></label></div><small>Estándar ' +
              X.v +
              " cm · hasta " +
              X.max +
              " cm</small></div>"
            );
          })
          .join("") +
        w.cols
          .map(function (X) {
            return (
              '<div class="cf-row"><span>' +
              X.l +
              '</span><div class="cf-sw" data-t="' +
              X.k +
              '">' +
              X.o
                .map(function (Z) {
                  return (
                    '<button type="button" title="' +
                    (Z === "Macadam" ? "Gris" : Z) +
                    '" data-c="' +
                    Z +
                    '" style="background:' +
                    ut[Z] +
                    '"></button>'
                  );
                })
                .join("") +
              '</div><small class="cf-cn" data-t="' +
              X.k +
              '"></small></div>'
            );
          })
          .join("") +
        (w.bases.length
          ? '<div class="cf-row"><span>Base</span><div class="cf-bs">' +
            w.bases
              .map(function (X) {
                return '<button type="button" data-b="' + X[1] + '">' + X[0].replace(" (+$40.000 en efectivo)", "") + "</button>";
              })
              .join("") +
            '</div><small class="cf-bn"></small></div>'
          : "") +
        (h(n.s)
          ? '<div class="cf-row"><span>Apertura de las puertas</span><div class="cf-ds"><button type="button" data-d="0">Hacia abajo</button><button type="button" data-d="1">Al costado</button></div><small class="cf-dn"></small></div>'
          : "") +
        '<div class="cf-pr"></div><button type="button" class="cf-rs">Volver a la medida estándar</button><p class="cf-n">Medidas en centímetros. Es un precio estimado: te lo confirmamos por WhatsApp antes de fabricarlo. Envío aparte.</p>'),
        y(".cf-row[data-k]", c).forEach(function (X) {
          var Z = X.dataset.k,
            T = n.dims.filter(function (C) {
              return C.k === Z;
            })[0],
            S = u("input[type=range]", X),
            z = u("input[type=number]", X),
            R = function (C, L) {
              if (((C = Math.round(+C)), C > 0)) {
                var P = Math.max(T.min, Math.min(T.max, C));
                ((n.v[Z] = P), (S.value = P), L || (z.value = P), b());
              }
            };
          (S.addEventListener("input", function () {
            R(S.value);
          }),
            z.addEventListener("input", function () {
              z.value >= T.min && R(z.value, !0);
            }),
            z.addEventListener("change", function () {
              R(z.value);
            }),
            u(".cf-mn", X).addEventListener("click", function () {
              R(n.v[Z] - 1);
            }),
            u(".cf-pl", X).addEventListener("click", function () {
              R(n.v[Z] + 1);
            }));
        }),
        y(".cf-sw", c).forEach(function (X) {
          y("button", X).forEach(function (Z) {
            Z.addEventListener("click", function () {
              ((n.col[X.dataset.t] = Z.dataset.c), b());
            });
          });
        }),
        y(".cf-bs button", c).forEach(function (X) {
          X.addEventListener("click", function () {
            ((n.col.base = X.dataset.b), b());
          });
        }),
        y(".cf-ds button", c).forEach(function (X) {
          X.addEventListener("click", function () {
            X.disabled || ((n.sdU = X.dataset.d === "1"), b());
          });
        }),
        (n.sdU = !1),
        u(".cf-rs", c).addEventListener("click", function () {
          x();
        }),
        b());
    }
    function b() {
      var k = a[n.s],
        w = [];
      k.t === "j"
        ? (w = k.d.map(function (G, F) {
            var M = n.dims.filter(function (H) {
              return H.i === F;
            })[0];
            return M ? n.v[M.k] : G[1];
          }))
        : (w = k.b.map(function (G, F) {
            var M = n.dims.filter(function (H) {
              return H.i === F;
            })[0];
            return M ? n.v[M.k] : G;
          }));
      var U = Gt(k, w),
        B = Oe[n.s] || {},
        j = n.v.W || (k.b ? k.b[0] : 0),
        W = n.v.H || B.h || 45,
        N = n.v.D || B.d || (Le(n.s) === "panel" ? 0 : 35),
        X = h(n.s),
        Z = X && E(),
        T = X && (Z || n.sdU),
        S = {};
      for (var z in n.col) S[z] = n.col[z];
      (T && (S.sd = 1),
        s && !f.dataset.fail ? s.set(n.s, j, W, N, S) : v(n.s, j, W, N, S),
        y(".cf-sw", c).forEach(function (G) {
          y("button", G).forEach(function (F) {
            F.classList.toggle("on", F.dataset.c === n.col[G.dataset.t]);
          });
        }),
        y(".cf-cn", c).forEach(function (G) {
          G.textContent = String(n.col[G.dataset.t] || "").replace("Macadam", "Gris");
        }));
      var R =
        (n.at.bases.filter(function (G) {
          return G[1] === n.col.base;
        })[0] || [])[0] || "";
      y(".cf-bs button", c).forEach(function (G) {
        G.classList.toggle("on", G.dataset.b === n.col.base);
      });
      var C = W;
      (n.at.bases.length &&
        (/^rack-34/.test(n.s) ? (C = n.col.base === "f" ? W - 7 : n.col.base === "l" ? W + 3 : W) : n.col.base === "l" && (C = W + 10)),
        y(".cf-ds button", c).forEach(function (G) {
          var F = G.dataset.d === "1" ? T : !T;
          (G.classList.toggle("on", F), (G.disabled = Z && G.dataset.d === "0"));
        }));
      var L = u(".cf-dn", c);
      L &&
        (L.textContent = Z
          ? "Con 70 cm de alto o más, las puertas abren al costado."
          : T
            ? "Las puertas abren al costado, sin costo adicional."
            : "También se pueden pedir con apertura al costado, sin costo adicional.");
      var P = u(".cf-bn", c);
      (P &&
        (P.textContent =
          n.col.base === "l"
            ? "Alto total con patas incluidas: " +
              C +
              " cm" +
              (/^rack-34/.test(n.s) ? " (sin zócalo)" : "") +
              ". Patas de acero: +$40.000 en efectivo al recibir."
            : /^rack-34/.test(n.s) && n.col.base === "f"
              ? "Flotante: alto " + C + " cm (sin zócalo)."
              : ""),
        setTimeout(function () {
          var G = s && s.movers();
          ((r.hidden = !G), !G && m && ((m = !1), (r.textContent = "Abrir puertas/cajones"), r.classList.remove("on")));
        }, 60));
      var he = n.dims
          .map(function (G) {
            return G.l + " " + n.v[G.k] + " cm";
          })
          .join(" x "),
        xe =
          "Hola! Diseñé un mueble a medida en la web: " +
          aa[n.s][0] +
          ". Medidas: " +
          he +
          ". " +
          n.at.cols
            .map(function (G) {
              return G.l + ": " + String(n.col[G.k] || "").replace("Macadam", "Gris");
            })
            .join(", ") +
          (R ? ". " + R.replace(" (+$40.000 en efectivo)", "") : "") +
          (C !== W ? ". Alto total: " + C + " cm" : "") +
          (X ? ". Puertas: " + (T ? "abren al costado" : "abren hacia abajo") : "") +
          (U.over ? ". ¿Me pasan el precio?" : ". Me figura " + ke(U.e) + " en efectivo."),
        Fe = "https://wa.me/" + Ya + "?text=" + encodeURIComponent(xe);
      u(".cf-pr", c).innerHTML = U.over
        ? '<div class="cf-p"><small>Esta medida la cotizamos a mano</small><b class="cf-sm">Te pasamos el precio en el día</b></div><a class="cf-wa" target="_blank" rel="noopener" href="' +
          Fe +
          '">Consultar por WhatsApp</a>'
        : '<div class="cf-p"><small>' +
          (U.same ? "Precio en efectivo · igual que la medida estándar" : "Precio a medida en efectivo") +
          "</small><b>" +
          ke(U.e) +
          ' <em>en efectivo</em></b></div><a class="cf-wa" target="_blank" rel="noopener" href="' +
          Fe +
          '">Pedirlo a medida por WhatsApp</a>' +
          (function () {
            var G = U.over ? null : Vn(n.s, w, U.e, a);
            if (G) return xn(G, 1);
            var F = wn(n.s, 9999),
              M = n.dims.filter(function (H) {
                return H.k === "W";
              })[0];
            return F && M && n.v.W >= M.max ? Un(F, M.max, 1) : "";
          })();
      var oe = u(".alt-go", c);
      oe &&
        oe.addEventListener("click", function () {
          var G = {};
          for (var F in n.v) G[F] = n.v[F];
          ((n.s = oe.dataset.s),
            A(),
            x(),
            y(".cf-row[data-k]", c).forEach(function (M) {
              var H = M.dataset.k,
                I = n.dims.filter(function (Ve) {
                  return Ve.k === H;
                })[0];
              if (!(!I || G[H] == null)) {
                var q = Math.max(I.min, Math.min(I.max, G[H]));
                n.v[H] = q;
                var te = u("input[type=range]", M),
                  O = u("input[type=number]", M);
                (te && (te.value = q), O && (O.value = q));
              }
            }),
            b());
        });
    }
    (y(".cf-cats button", d).forEach(function (k) {
      k.addEventListener("click", function () {
        ((n.f = k.dataset.f), (n.s = null), V(), A(), x());
      });
    }),
      l.addEventListener("click", function (k) {
        var w = k.target.closest(".cf-m");
        if (
          w &&
          ((n.s = w.dataset.s),
          y(".cf-m", l).forEach(function (B) {
            B.classList.toggle("on", B === w);
          }),
          x(),
          innerWidth < 768)
        ) {
          var U = u(".cf-main", d);
          U && U.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }),
      V(),
      A(),
      x());
  }
  function to() {
    if (!(!u(".js-swiper-product") || window.__pip)) {
      window.__pip = 1;
      var e = null,
        t = 0,
        a = function () {
          var i = u(".js-head-main");
          return i ? Math.max(0, i.getBoundingClientRect().bottom) : 0;
        },
        o = 0;
      document.addEventListener(
        "click",
        function (i) {
          i.target.closest && i.target.closest(".ixcol-it") && (o = Date.now());
        },
        !0,
      );
      var n = function () {
        if (!(innerWidth >= 768 || Date.now() - o < 2e3)) {
          var i = u(".js-swiper-product");
          if (i) {
            var d = i.getBoundingClientRect(),
              l = a();
            if (!(d.bottom > l + d.height * 0.45)) {
              var c = u(".swiper-slide-active img", i) || u("img", i);
              if (c) {
                var f = c.getAttribute("srcset") || c.getAttribute("data-srcset") || "",
                  v = f.match(/(\S+)\s+640w/) || f.match(/(\S+)\s+\d+w/),
                  s = v ? v[1] : c.currentSrc || c.src;
                if (!(!s || /^data:/.test(s))) {
                  var r = y(".js-product-variants .js-variation-option")
                    .slice(0, 2)
                    .map(function (m) {
                      return (m.value || "").replace("Macadam", "Gris");
                    })
                    .filter(Boolean)
                    .join(" / ");
                  (e ||
                    ((e = document.createElement("a")),
                    (e.className = "cpip"),
                    (e.href = "#"),
                    (e.innerHTML = '<img alt=""><span></span>'),
                    document.body.appendChild(e),
                    e.addEventListener("click", function (m) {
                      (m.preventDefault(), e.classList.remove("on"));
                      var p = u(".js-swiper-product");
                      p && scrollTo({ top: p.getBoundingClientRect().top + scrollY - a() - 8, behavior: "smooth" });
                      try {
                        ixEv && ixEv("pip_ver_foto");
                      } catch (h) {}
                    })),
                    (e.style.top = l + 10 + "px"),
                    (u("img", e).src = s),
                    (u("span", e).textContent = r ? r + " · ver foto ↑" : "Ver foto ↑"),
                    e.classList.add("on"),
                    clearTimeout(t),
                    (t = setTimeout(function () {
                      e.classList.remove("on");
                    }, 3200)));
                }
              }
            }
          }
        }
      };
      document.addEventListener(
        "change",
        function (i) {
          i.target && i.target.classList && i.target.classList.contains("js-variation-option") && setTimeout(n, 450);
        },
        !0,
      );
    }
  }
  function Sn() {
    var e = function (t) {
      var a = String(t || "")
        .replace(/\./g, "")
        .replace(",", ".")
        .match(/[\d.]+/);
      return a ? parseFloat(a[0]) : 0;
    };
    y(".item-price-container, .js-price-container").forEach(function (t) {
      if (!(t.closest(".is-cmb") || /\/productos\/(combo-|par-de-mesas)/.test(location.pathname))) {
        var a = u(".js-price-display", t),
          o = u(".js-payment-discount-price-product", t);
        if (!(!a || !o)) {
          var n = (+a.getAttribute("data-product-price") || 0) / 100 || e(a.textContent),
            i = e(o.textContent),
            d = n - i,
            l = u(".ahr", t);
          if (!(d > 1e3 && i > 0)) {
            l && l.remove();
            return;
          }
          var c = "Ahorrás " + ke(d) + (t.classList.contains("js-price-container") ? " pagando en efectivo" : "");
          if (!l) {
            ((l = document.createElement("div")), (l.className = "ahr"));
            var f = u(".js-payment-discount-price-product-container", t) || o;
            f.parentNode.insertBefore(l, f.nextSibling);
          }
          l.textContent !== c && (l.textContent = c);
        }
      }
    });
  }
  function yn() {
    if (!(!/\/productos\//.test(location.pathname) || /\/productos\/(combo-|par-de-mesas)/.test(location.pathname))) {
      var e = u(".js-swiper-product");
      e &&
        !u(".ix-stars") &&
        (e.insertAdjacentHTML(
          "beforeend",
          '<a class="ix-stars" href="#opiniones"><span class="ix-stars-s">★</span><b>4,9</b><span>· 153 reseñas</span></a>',
        ),
        u(".ix-stars").addEventListener("click", function (n) {
          var i = u(".prv") || u("section.rw");
          if (i) {
            (n.preventDefault(), i.scrollIntoView({ behavior: "smooth", block: "start" }));
            try {
              He("estrellas_titulo_click", {});
            } catch (d) {}
          }
        }));
      var t = u(".js-product-form");
      if (t && !u(".ent5")) {
        var a = u(".js-addtocart:not(.js-addtocart-placeholder)", t),
          o = a && (a.closest(".row,.col,div") || a);
        o &&
          o.insertAdjacentHTML(
            "afterend",
            '<div class="ent5"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg><span><b>+5.000 muebles entregados</b> en CABA y GBA</span></div>',
          );
      }
    }
  }
  var Dn = [
    [
      "modulo-moderno-2-40",
      "rack-34",
      "modulo-inferior-vigilante",
      "mesa-ratona-elevable",
      "panel-111",
      "rack-vigilante",
      "panel-9090",
      "mesa-ratona-cubo",
      "panel-103",
      "panel-102",
      "rack-2",
      "panel-mdq",
      "modulo-moderno-chico",
      "modulo-moderno-1-60",
      "modulo-moderno-2-00",
      "rack-34-2-00",
      "rack-34-1-60",
      "rack-34-2-20",
      "rack-moderno",
      "rack-venecia",
      "rack-kenai",
      "panel-101",
      "rack-nordico",
      "estante-flotante-con-puerta",
      "estante-flotante",
      "mesa-ratona-clasica",
      "rack-mesa",
      "modulo-inferior-venecia",
      "panel-113",
      "panel-1043",
      "panel-105",
      "panel-lara",
      "panel-1x1-5",
    ],
    [
      "comoda-9-cajones-grande",
      "comoda-9-cajones-mediano",
      "comoda-6-cajones-mediano",
      "comoda-6-cajones-chico",
      "comoda-8-cajones-chico",
      "comoda-8-cajones-grande",
      "comoda-6-cajones-grande",
      "comoda-8-cajones-mediano",
      "mesa-de-luz-desayunador",
      "mesa-de-luz-3-cajones",
      "comoda-4-cajones",
      "mesa-de-luz-2-cajones",
      "comoda-all-in-one",
      "comoda-z",
      "chifonier-5-cajones",
      "comoda-3-cajones",
      "comoda-botinero",
      "chifonier-4-cajones",
      "mesa-de-luz-flotante",
      "mesa-de-luz-puerta",
      "placard-4",
      "botinero-francia",
      "comoda-nova-funcional",
      "mesa-de-luz-botinero",
      "botinero-irlanda",
      "modelo-oxford",
      "comoda-hueco",
      "botinero-12-pares",
      "respaldo-de-cama-horizontal",
      "placard-41",
      "botinero-24-pares",
      "botinero-suiza",
      "comoda-city",
      "comoda-h",
      "cama-2-plazas-3-cajones-por-lado",
      "cama-1-plaza-con-6-cajones1",
      "botinero-18-pares",
      "baulera",
      "placard-tres-modulos",
      "placard-2",
      "placard-5",
      "respaldo-de-cama-vertical",
      "cama-1-plaza-3-cajones",
      "cama-2-plazas-con-6-cajones-por-lado",
      "cama-2-plazas-8-cajones-2-botineros",
      "cama-1-plaza-4-cajones-botinero",
      "botinero-south",
      "placard-1",
      "modelo-atenas",
    ],
    [
      "vajillero-ares",
      "barra-mn",
      "vajillero-frank-xl",
      "vajillero-frank",
      "vajillero-ares-xl",
      "vajillero-hades",
      "mesa-modelo-2",
      "vajillero-noa-mediano",
      "vajillero-noa-grande",
      "mesa-king-mediana",
      "barra-prince",
      "vajillero-astuk",
      "vajillero-madrid-mediano",
      "mesa-modelo-1",
      "mesa-redonda-100",
      "mesa-brooklyn",
    ],
    [
      "escritorio-simple",
      "escritorio-simple-con-repisas",
      "escritorio-simple-con-repisas-y-esquinero",
      "biblioteca-8-cubos",
      "vajillero-biblioteca",
      "biblioteca-venecia",
      "escritorio-baires",
      "biblioteca-6-cubos",
      "escritorio-mv",
      "biblioteca-singapur",
      "biblioteca-4-cubos",
    ],
    ["armario", "mesa-de-reunion", "mostrador-eco", "mostrador-con-panel", "mostrador-troya", "biblioteca-baja-con-cerradura-chico"],
  ];
  function no() {
    var e = {};
    return (
      Dn.forEach(function (t) {
        t.forEach(function (a, o) {
          e[a] = (o + 0.5) / t.length;
        });
      }),
      e
    );
  }
  var qt = [
      ["Combos", /^Combo/i],
      ["Racks y módulos", /^(Rack|Módulo)/i],
      ["Paneles para TV", /^Panel/i],
      ["Mesas ratonas", /Ratona/i],
      ["Estantes", /^Estante/i],
      ["Cómodas", /^Cómoda/i],
      ["Chifoniers", /Chifonier/i],
      ["Mesas de luz", /Mesa de Luz/i],
      ["Botineros", /Botinero/i],
      ["Placards", /Placard/i],
      ["Camas y respaldos", /Cama|Respaldo|Baulera/i],
      ["Vajilleros", /Vajillero/i],
      ["Barras", /Barra/i],
      ["Oficina y comercio", /Armario|Mostrador|Reuni/i],
      ["Mesas de comedor", /Mesa/i],
      ["Escritorios", /Escritorio/i],
      ["Bibliotecas", /Biblioteca/i],
    ],
    oo = ["Living", "Habitación", "Cocina y comedor", "Estudio", "Comercial"];
  function io(e) {
    for (var t = 0; t < qt.length; t++) if (qt[t][1].test(e)) return t;
    return -1;
  }
  var qa = {
      "combo-dormitorio-comoda-8-cajones-1-20-mesas-de-luz-3-cajones": [
        ["comoda-8-cajones-chico", 1],
        ["mesa-de-luz-3-cajones", 2],
      ],
      "combo-dormitorio-comoda-6-cajones-1-40-mesas-de-luz-3-cajones": [
        ["comoda-6-cajones-mediano", 1],
        ["mesa-de-luz-3-cajones", 2],
      ],
      "combo-dormitorio-comoda-8-cajones-1-40-mesas-de-luz-desayunador": [
        ["comoda-8-cajones-mediano", 1],
        ["mesa-de-luz-desayunador", 2],
      ],
      "combo-dormitorio-comoda-8-cajones-1-60-mesas-de-luz-3-cajones": [
        ["comoda-8-cajones-grande", 1],
        ["mesa-de-luz-3-cajones", 2],
      ],
      "combo-dormitorio-comoda-6-cajones-1-20-mesas-de-luz-3-cajones": [
        ["comoda-6-cajones-chico", 1],
        ["mesa-de-luz-3-cajones", 2],
      ],
      "combo-dormitorio-comoda-9-cajones-1-60-mesas-de-luz-3-cajones": [
        ["comoda-9-cajones-mediano", 1],
        ["mesa-de-luz-3-cajones", 2],
      ],
      "combo-dormitorio-comoda-9-cajones-1-80-mesas-de-luz-3-cajones": [
        ["comoda-9-cajones-grande", 1],
        ["mesa-de-luz-3-cajones", 2],
      ],
      "combo-dormitorio-cama-box-2-plazas-mesas-de-luz-3-cajones": [
        ["cama-2-plazas-3-cajones-por-lado", 1],
        ["mesa-de-luz-3-cajones", 2],
      ],
      "combo-living-rack-34-mesa-ratona-elevable": [
        ["rack-34", 1, "o2"],
        ["mesa-ratona-elevable", 1],
      ],
      "combo-living-modulo-moderno-2-40-mesa-ratona-clasica": [
        ["modulo-moderno-2-40", 1, "o2"],
        ["mesa-ratona-clasica", 1],
      ],
      "combo-living-panel-9090-para-tv-65-modulo-moderno-1-80m": [
        ["panel-9090", 1, '=TV 65"'],
        ["modulo-moderno-chico", 1, "o2"],
      ],
      "combo-dormitorio-comoda-6-cajones-1-60-mesas-de-luz-desayunador": [
        ["comoda-6-cajones-grande", 1],
        ["mesa-de-luz-desayunador", 2],
      ],
      "combo-dormitorio-comoda-9-cajones-1-60-mesas-de-luz-desayunador": [
        ["comoda-9-cajones-mediano", 1],
        ["mesa-de-luz-desayunador", 2],
      ],
      "par-de-mesas-de-luz": [["mesa-de-luz-3-cajones", 2]],
    },
    $t = !0,
    Pn = [
      ["comoda-3-cajones", "3 cajones", "", "comoda-3-cajones-blanca-r0-e8cb9880118318dd3c17950121725861"],
      ["comoda-4-cajones", "4 cajones", "", "comoda-4-cajones-blanca-frente-negro-r4-3b0e3f79699608b08417950121509612"],
      ["comoda-6-cajones-chico", "6 cajones", "1,20 m", "comoda-6-cajones-kendall-r7-4844df6271b52b5f5717950120961667"],
      [
        "comoda-6-cajones-mediano",
        "6 cajones",
        "1,40 m",
        "camoda-6-cajones-1-40m-cuerpo-blanco-frente-kendall-bc2cc4b4d50eb597c717951339223521",
      ],
      ["comoda-6-cajones-grande", "6 cajones", "1,60 m", "comoda-6-cajones-blanca-r0-cf64cff69a9111f25017950121284215"],
      ["comoda-8-cajones-chico", "8 cajones", "1,20 m", "comoda-8-cajones-kendall-r6-20e828a5f5120cb50317950120510041"],
      [
        "comoda-8-cajones-mediano",
        "8 cajones",
        "1,40 m",
        "camoda-8-cajones-1-40m-cuerpo-blanco-frente-kendall-355336fe29456e022617951339767030",
      ],
      ["comoda-8-cajones-grande", "8 cajones", "1,60 m", "comoda-8-cajones-blanca-r0-f741821389c36137b817950120775708"],
      ["comoda-9-cajones-mediano", "9 cajones", "1,60 m", "camoda-9-cajones-1-60m-blanco-frente-negro-9da5738549f346905c17951340318470"],
      ["comoda-9-cajones-grande", "9 cajones", "1,80 m", "camoda-9-cajones-1-80m-kendall-frente-blanco-c90150f14ab3e11e7d17951340574126"],
    ],
    On = [
      ["cama-1-plaza-3-cajones", "1 plaza", "3 cajones", "cama-box-1-plaza-con-3-cajones-blanco-9acf62a71022036d9b17951345849397"],
      ["cama-1-plaza-con-6-cajones1", "1 plaza", "6 cajones", "cama-box-1-plaza-con-6-cajones-blanco-d3bf8dd97b8f94957317951357730461"],
      [
        "cama-1-plaza-4-cajones-botinero",
        "1 plaza",
        "4 cajones y botinero",
        "cama-box-1-plaza-con-4-cajones-y-botinero-blanco-0338fd764daa77eafb17951398148476",
      ],
      [
        "cama-2-plazas-3-cajones-por-lado",
        "2 plazas",
        "6 cajones",
        "cama-box-2-plazas-con-3-cajones-por-lado-blanco-97b34342563a07910217951346219164",
      ],
      [
        "cama-2-plazas-con-6-cajones-por-lado",
        "2 plazas",
        "12 cajones",
        "cama-box-2-plazas-con-6-cajones-por-lado-blanco-bcb19cc35248d92ac917951346567554",
      ],
      [
        "cama-2-plazas-8-cajones-2-botineros",
        "2 plazas",
        "8 cajones y 2 botineros",
        "cama-box-2-plazas-con-8-cajones-y-2-botineros-cuerpo-negro-frente-blanco-48b6ad845b73eb1c2817951398471236",
      ],
    ],
    ft = [
      ["mesa-de-luz-3-cajones", "3 cajones", "", "mesa-de-luz-3-cajones-blanco-6f6fe75d692abcdbc117951348300308"],
      ["mesa-de-luz-2-cajones", "2 cajones", "", "mesa-de-luz-2-cajones-cuerpo-blanco-frente-kendall-1674956243858ad5df17951347967807"],
      ["mesa-de-luz-desayunador", "Desayunador", "", "mesa-de-luz-desayunador-kendall-blanco-6b9f0e4cd95ba23edb17947596031800"],
      ["mesa-de-luz-puerta", "Con puerta", "", "mesa-de-luz-con-puerta-blanco-negro-5f734ab90fc1e9715a17947597002725"],
      ["mesa-de-luz-botinero", "Botinero", "", "mesa-de-luz-botinero-macadam-macadam-59a020eccb8e6d7a2b17947596303569"],
      ["mesa-de-luz-flotante", "Flotante", "", "mesa-de-luz-flotante-cuerpo-blanco-frente-kendall-0ec88a6166792690a117951346868883"],
    ];
  // Modelos a elegir en los combos de living (28/12/2026)
  var MOD = [
      ["modulo-moderno-1-60", "1,60 m", "", "modulo-moderno-chico-r0-e731136659850f7de717979682789519-240-0.jpg"],
      ["modulo-moderno-chico", "1,80 m", "", "modulo-moderno-chico-r0-cab8beebc2050fc60817950128564750-240-0.webp"],
      ["modulo-moderno-2-00", "2 m", "", "1000434059-8958bfa1d4dadc9aee17979683475361-240-0.png"],
      ["modulo-moderno-2-40", "2,40 m", "", "1000434059-243e6a755b54910f5c17950596957156-240-0.webp"],
    ],
    RAT = [
      ["mesa-ratona-clasica", "Clásica", "", "mesa-ratona-clasica-negro-tapa-riviera-f55d0c3302d4f177b617951337703062"],
      ["mesa-ratona-elevable", "Elevable", "La tapa se levanta", "mesa-ratona-elevable-blanco-tapa-riviera-f8c7083c752ad9481917951337891093"],
      ["mesa-ratona-cubo", "Cubo", "", "mesa-ratona-cubo-blanco-3e06de8bbd47f15d1f17953040911034"],
    ];
  function so() {
    if ($t) return !0;
    try {
      return (
        /[?&]cmb=1/.test(location.search) && (localStorage.ixcmb = "1"),
        /[?&]cmb=0/.test(location.search) && localStorage.removeItem("ixcmb"),
        localStorage.ixcmb === "1"
      );
    } catch (e) {
      return /[?&]cmb=1/.test(location.search);
    }
  }
  function In(e) {
    var t = String(e || "")
      .replace(/^Mesa de Luz\s*/i, "")
      .toLowerCase();
    return "mesas de luz " + (/^\d/.test(t) ? "de " : "") + t;
  }
  function Pa() {
    return (location.pathname.match(/^\/productos\/([^/]+)/) || [])[1] || "";
  }
  function Wn(e) {
    var t = Object.keys(qa).find(function (a) {
      return qa[a][0][0] === e && /^combo-dormitorio/.test(a);
    });
    return t ? { combo: t, ml: qa[t][1][0] } : { combo: null, ml: "mesa-de-luz-3-cajones" };
  }
  function La(e, t, a, o, n) {
    (typeof t != "object" || !t) && (t = { cu: t, fr: a, tele: o });
    var i = e.variants.filter(function (r) {
        return r.option0 === t.cu && r.option1 === t.fr;
      }),
      d = i.length > 0;
    d || (i = e.variants.slice());
    var l = n && n.charAt(0) === "=" ? n.slice(1) : n === "o2" ? t.o2 : null,
      c = null;
    if (l) {
      var f = i.filter(function (r) {
        return r.option2 === l;
      });
      f.length && (c = f[0]);
    }
    if (!c) {
      var v = i.filter(function (r) {
          return /telesc/i.test([r.option0, r.option1, r.option2].join(" "));
        }),
        s = i.filter(function (r) {
          return !/telesc/i.test([r.option0, r.option1, r.option2].join(" "));
        });
      c = t.tele && v.length ? v[0] : s[0] || i[0];
    }
    return (c && (c.__ok = d), c);
  }
  function Mt() {
    var e = { cu: null, fr: null, o2: null, tele: !1 };
    return (
      y("select[name^='variation']").forEach(function (t) {
        var a = t.name.match(/\d+/),
          o = a ? +a[0] : 0;
        (/telesc/i.test(t.value) && (e.tele = !0), o === 0 ? (e.cu = t.value) : o === 1 ? (e.fr = t.value) : o === 2 && (e.o2 = t.value));
      }),
      e
    );
  }
  function en(e) {
    var t = "/productos/" + e + "/";
    return ha(t).then(function (a) {
      return wa(a, t);
    });
  }
  function an(e) {
    var t = 0,
      a = function () {
        if (t >= e.length) return Promise.resolve();
        var o = e[t++];
        return st(o[0], o[1], o[2]).then(a);
      };
    return a();
  }
  function $a(e, t) {
    e &&
      (e.tagName === "INPUT"
        ? ((e.__v = e.__v || e.value), (e.value = t || e.__v))
        : ((e.__v = e.__v || e.innerHTML), (e.innerHTML = t || e.__v)),
      (e.disabled = !!t));
  }
  var lo = {
    "rack-34": {
      Negro: "rack-34-4417ba1cb7ca9f094d17958871401880-240-0.jpg",
      Blanco: "aah57a-lkdotg_dnmyiuuq-aah57a-lungvitkdf6zyaq-34a19cec4b5f413e6e17958871411110-240-0.png",
    },
    "mesa-ratona-elevable": {
      Negro: "mesa-ratona-elevable-negro-tapa-riviera-49a36f0c3a04bb4b8117958922952047-240-0.webp",
      Blanco: "mesa-ratona-elevable-blanco-tapa-riviera-ce9e9e6b4d2658860817958922952334-240-0.webp",
    },
  };
  function uo() {
    var e = Pa();
    if (/^(comoda|cama)-/.test(e) && !/-en-stock/.test(e)) {
      var t = /^cama/.test(e) ? "cama" : "cómoda";
      y(".cb .cb-it").forEach(function (a) {
        if (!u(".cb-ah", a)) {
          var o = a.getAttribute("href") || "",
            n = /par-de-mesas/.test(o);
          if (!(!n && !/mesa-de-luz/.test(o))) {
            a.insertAdjacentHTML("afterbegin", '<em class="cb-ah">Ahorrás $30.000</em>');
            var i = u("div", a);
            i &&
              i.insertAdjacentHTML(
                "beforeend",
                '<small class="cb-ahs">' + (n ? "Con esta " + t + " · Modelo a elección" : "Llevando 2 con esta " + t) + "</small>",
              );
          }
        }
      });
    }
  }
  function fo() {
    var e = function (i) {
      if (!(!i || i.__sh || !i.classList || !i.classList.contains("js-item-image"))) {
        var d = i.currentSrc || i.getAttribute("src") || "",
          l = d.match(/-(50|100|240|320|480)-0\.(webp|jpg|jpeg|png)(\?.*)?$/);
        if (!(!l || !i.clientWidth)) {
          var c = i.getBoundingClientRect();
          if (!(c.top > innerHeight + 400 || c.bottom < -400 || c.left > innerWidth + 200 || c.right < -200)) {
            i.__sh = 1;
            var f = d.replace(/-(50|100|240|320|480)-0\.(webp|jpg|jpeg|png)/, "-640-0.$2"),
              v = new Image();
            ((v.onload = function () {
              (i.removeAttribute("data-srcset"), i.removeAttribute("srcset"), i.removeAttribute("data-sizes"), i.setAttribute("src", f));
            }),
              (v.src = f));
          }
        }
      }
    };
    (document.addEventListener("lazyloaded", function (i) {
      e(i.target);
    }),
      document.addEventListener(
        "load",
        function (i) {
          if (i.target && i.target.tagName === "IMG") {
            e(i.target);
            var d = i.target.closest(".js-item-product:not(.is-cmb)"),
              l = d && u('a[href*="/productos/"]', d);
            l && /\/productos\/(combo-|par-de-mesas)/.test(l.getAttribute("href")) && d.classList.add("is-cmb");
          }
        },
        !0,
      ));
    var t = function () {
      (y("img.js-item-image").forEach(e),
        y(".js-item-product:not(.is-cmb)").forEach(function (i) {
          var d = u('a[href*="/productos/"]', i);
          d && /\/productos\/(combo-|par-de-mesas)/.test(d.getAttribute("href")) && i.classList.add("is-cmb");
        }));
    };
    t();
    var a = 0,
      o = setInterval(function () {
        (t(), ++a > 20 && clearInterval(o));
      }, 1500),
      n = 0;
    (addEventListener(
      "scroll",
      function () {
        (clearTimeout(n), (n = setTimeout(t, 250)));
      },
      { passive: !0 },
    ),
      document.addEventListener(
        "touchend",
        function () {
          (clearTimeout(n), (n = setTimeout(t, 400)));
        },
        { passive: !0 },
      ));
  }
  function mo() {
    return !0;
    var e;
  }
  var mt = ["Blanco", "Negro", "Kendall", "Wengue", "Macadam"],
    vo = ["Blanco", "Negro", "Riviera", "Larice", "Wengue"],
    et = [
      ["hab", "Habitación", ["mesa-de-luz-3-cajones", "mesa-de-luz-3-cajones", "comoda-6-cajones-chico"], ["Kendall", "Blanco"], mt],
      ["liv", "Living", ["panel-9090", "rack-34", "mesa-ratona-clasica"], ["Riviera", "Negro"], vo],
      ["come", "Comedor", ["vajillero-ares", "mesa-king-mediana"], ["Blanco", "Kendall"], mt],
      ["coc", "Cocina", ["vajillero-astuk", "barra-mn"], ["Blanco", "Negro"], mt],
      ["est", "Estudio", ["biblioteca-6-cubos", "escritorio-mv", "biblioteca-6-cubos"], ["Kendall", "Blanco"], mt],
      ["com", "Comercial", ["armario", "biblioteca-8-cubos", "mostrador-eco"], ["Blanco", "Negro"], mt],
    ],
    vt = [
      ["Racks y módulos", /^(rack|modulo)/, "liv"],
      ["Paneles para TV", /^panel/, "liv"],
      ["Mesas ratonas", /^mesa-ratona/, "liv"],
      ["Cómodas y chifoniers", /^(comoda|chifonier)/],
      ["Mesas de luz", /^mesa-de-luz/],
      ["Botineros", /^botinero/],
      ["Placards", /^(placard|modelo-)/],
      ["Vajilleros", /^vajillero-(?!biblioteca)/],
      ["Mesas de comedor", /^mesa-(brooklyn|king)/],
      ["Barras", /^barra/],
      ["Bibliotecas", /^(biblioteca|vajillero-biblioteca)/],
      ["Escritorios", /^escritorio/],
      ["Comercial", /^(mostrador|armario)/],
    ],
    Rt = {
      "mesa-ratona-clasica": ["Mesa Ratona Clásica", [90, 44, 60]],
      "mesa-ratona-elevable": ["Mesa Ratona Elevable", [90, 44, 60]],
      "mesa-ratona-cubo": ["Mesa Ratona Cubo", [90, 40, 45]],
    };
  function po(e) {
    var t = function (c) {
        return ((c.castShadow = !0), (c.receiveShadow = !0), c);
      },
      a = function (c, f, v) {
        var s = new e.MeshStandardMaterial(Object.assign({ color: c, roughness: f == null ? 0.8 : f }, v || {}));
        return s;
      },
      o = function (c, f, v, s, r, m, p, h) {
        var E = t(new e.Mesh(new e.BoxGeometry(c, f, v), p));
        return (E.position.set(s, r, m), h && h.add(E), E);
      },
      n = function (c, f, v, s, r, m, p, h, E) {
        var g = t(new e.Mesh(new e.CylinderGeometry(c, f, v, E || 20), p));
        return (g.position.set(s, r, m), h && h.add(g), g);
      },
      i = function (c, f, v, s, r, m, p, h, E) {
        var g = t(new e.Mesh(new e.SphereGeometry(c, 16, 12), r));
        return (g.position.set(f, v, s), g.scale.set(p || 1, h || 1, E || 1), m && m.add(g), g);
      },
      d = function (c, f, v, s, r, m, p, h) {
        var E = o(c, f, v, s, r, m, p, h),
          g = i(Math.min(c, v) / 2, s, r + f / 2, m, p, h, c / Math.min(c, v), 0.25, v / Math.min(c, v));
        return E;
      },
      l = { B: o, Cy: n, Sp: i, M: a };
    return (
      (l.plant = function (c, f, v, s) {
        var r = new e.Group();
        (n(0.15, 0.12, 0.32, 0, 0.16, 0, a(14208964, 0.7), r), n(0.135, 0.135, 0.02, 0, 0.32, 0, a(4864556), r));
        for (var m = [4153139, 5141312, 3493929], p = 0; p < 18; p++) {
          var h = (p / 18) * 6.28,
            E = i(1, 0, 0, 0, a(m[p % 3], 0.75, { side: e.DoubleSide }));
          E.scale.set(0.03, (v || 0.9) * 0.28 + (p % 4) * 0.04, 0.07);
          var g = new e.Group();
          ((g.position.y = 0.32), (g.rotation.y = h));
          var V = new e.Group();
          ((V.rotation.z = 0.25 + (p % 3) * 0.18), g.add(V), (E.position.y = E.scale.y), V.add(E), r.add(g));
        }
        return (r.position.set(c, 0, f), s.add(r), r);
      }),
      (l.rug = function (c, f, v, s, r, m, p) {
        var h = document.createElement("canvas");
        ((h.width = 256), (h.height = Math.round((256 * f) / c)));
        var E = h.getContext("2d");
        ((E.fillStyle = r),
          E.fillRect(0, 0, h.width, h.height),
          (E.strokeStyle = m),
          (E.lineWidth = 5),
          E.strokeRect(12, 12, h.width - 24, h.height - 24),
          (E.globalAlpha = 0.08));
        for (var g = 0; g < 1200; g++)
          ((E.fillStyle = Math.random() < 0.5 ? "#000" : "#fff"), E.fillRect(Math.random() * h.width, Math.random() * h.height, 2, 2));
        var V = new e.CanvasTexture(h);
        V.encoding = e.sRGBEncoding;
        var A = new e.Mesh(new e.BoxGeometry(c, 0.012, f), a(16777215, 1, { map: V }));
        return ((A.receiveShadow = !0), A.position.set(v, 0.006, s), p.add(A), A);
      }),
      (l.sofa = function (c, f, v, s, r) {
        var m = new e.Group(),
          p = a(14142653, 0.95),
          h = a(13352878, 0.95),
          E = a(2827296, 0.5),
          g = 0.92;
        (o(c, 0.22, g, 0, 0.2, 0, h, m),
          [-1, 1].forEach(function (w) {
            o(0.2, 0.62, g, w * (c / 2 - 0.1), 0.31, 0, p, m);
          }),
          o(c - 0.4, 0.5, 0.22, 0, 0.55, -g / 2 + 0.11, p, m));
        for (var V = c > 1.8 ? 3 : 2, A = (c - 0.4) / V, x = 0; x < V; x++) {
          o(A - 0.02, 0.16, g - 0.26, -c / 2 + 0.2 + A / 2 + x * A, 0.39, 0.1, p, m);
          var b = o(A - 0.06, 0.4, 0.16, -c / 2 + 0.2 + A / 2 + x * A, 0.66, -g / 2 + 0.3, p, m);
          b.rotation.x = -0.15;
        }
        ([
          [-c / 2 + 0.45, 12560778],
          [c / 2 - 0.45, 15327958],
          [-c / 2 + 0.75, 9083524],
        ].forEach(function (w, U) {
          var B = o(0.42, 0.36, 0.12, w[0], 0.68, -g / 2 + 0.42, a(w[1], 0.95), m);
          ((B.rotation.x = -0.25), (B.rotation.z = (U - 1) * 0.12));
        }),
          [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1],
          ].forEach(function (w) {
            n(0.025, 0.02, 0.09, w[0] * (c / 2 - 0.08), 0.045, w[1] * (g / 2 - 0.08), E, m);
          }));
        var k = o(0.5, 0.03, 0.7, c / 2 - 0.35, 0.5, 0.1, a(15854560, 1), m);
        return ((k.rotation.z = 0.05), m.position.set(f, 0, v), (m.rotation.y = s), r.add(m), m);
      }),
      (l.armchair = function (c, f, v, s) {
        var r = new e.Group(),
          m = a(10128504, 0.95);
        return (
          o(0.8, 0.2, 0.8, 0, 0.28, 0, m, r),
          o(0.8, 0.5, 0.16, 0, 0.6, -0.32, m, r),
          [-1, 1].forEach(function (p) {
            o(0.12, 0.3, 0.8, p * 0.34, 0.45, 0, m, r);
          }),
          o(0.56, 0.14, 0.6, 0, 0.45, 0.06, a(10851970, 0.95), r),
          [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1],
          ].forEach(function (p) {
            n(0.02, 0.015, 0.18, p[0] * 0.33, 0.09, p[1] * 0.33, a(13148268, 0.6), r);
          }),
          r.position.set(c, 0, f),
          (r.rotation.y = v),
          s.add(r),
          r
        );
      }),
      (l.floorLamp = function (c, f, v) {
        var s = new e.Group();
        return (
          n(0.14, 0.16, 0.03, 0, 0.015, 0, a(1973790, 0.4, { metalness: 0.5 }), s),
          n(0.012, 0.012, 1.45, 0, 0.74, 0, a(1973790, 0.4, { metalness: 0.5 }), s),
          n(0.16, 0.22, 0.28, 0, 1.5, 0, a(15985369, 0.9, { emissive: new e.Color(3813408) }), s),
          s.position.set(c, 0, f),
          v.add(s),
          s
        );
      }),
      (l.tableLamp = function (c, f, v, s) {
        var r = new e.Group();
        return (
          n(0.07, 0.09, 0.16, 0, 0.08, 0, a(15327700, 0.5), r),
          n(0.1, 0.14, 0.16, 0, 0.24, 0, a(16183266, 0.9, { emissive: new e.Color(2761752) }), r),
          r.position.set(c, f, v),
          s.add(r),
          r
        );
      }),
      (l.tv = function (c, f, v, s, r) {
        var m = c * 0.575,
          p = new e.Group();
        return (
          o(c, m, 0.035, 0, 0, 0, a(1118481, 0.4), p),
          o(c - 0.02, m - 0.02, 0.004, 0, 0, 0.019, a(1844011, 0.12, { metalness: 0.5 }), p),
          p.position.set(f, v, s),
          r.add(p),
          p
        );
      }),
      (l.frame = function (c, f, v, s, r, m, p, h, E) {
        var g = document.createElement("canvas");
        ((g.width = 64), (g.height = Math.round((64 * f) / c)));
        var V = g.getContext("2d"),
          A = V.createLinearGradient(0, 0, 0, g.height);
        (A.addColorStop(0, m),
          A.addColorStop(1, p),
          (V.fillStyle = A),
          V.fillRect(0, 0, 64, g.height),
          (V.fillStyle = "rgba(0,0,0,.12)"),
          V.beginPath(),
          V.arc(40, g.height * 0.6, 14, 0, 6.3),
          V.fill());
        var x = new e.CanvasTexture(g);
        x.encoding = e.sRGBEncoding;
        var b = new e.Group();
        o(c, f, 0.025, 0, 0, 0, a(2827296, 0.5), b);
        var k = new e.Mesh(new e.PlaneGeometry(c - 0.05, f - 0.05), a(16777215, 0.9, { map: x }));
        return ((k.position.z = 0.014), b.add(k), b.position.set(v, s, r), E && (b.rotation.y = E), h.add(b), b);
      }),
      (l.bed = function (c, f, v) {
        var s = new e.Group(),
          r = 1.45,
          m = 2,
          p = a(13616050, 0.95),
          h = a(16250094, 0.95),
          E = a(14273979, 0.95);
        (o(r + 0.06, 1.05, 0.08, 0, 0.525, 0.04, a(12562072, 0.95), s),
          o(r, 0.28, m, 0, 0.2, m / 2 + 0.08, p, s),
          o(r - 0.04, 0.2, m - 0.06, 0, 0.43, m / 2 + 0.08, h, s),
          o(r + 0.02, 0.06, m * 0.62, 0, 0.55, m / 2 + 0.08 + m * 0.19, E, s),
          o(r + 0.03, 0.36, 0.05, 0, 0.38, m + 0.06, E, s),
          [-1, 1].forEach(function (V) {
            var A = o(0.6, 0.16, 0.38, V * 0.34, 0.62, 0.35, h, s);
            A.rotation.x = -0.35;
          }));
        var g = o(0.4, 0.3, 0.12, 0, 0.66, 0.55, a(11122079, 0.95), s);
        return (
          (g.rotation.x = -0.3),
          o(r + 0.02, 0.05, 0.42, 0, 0.6, m * 0.62, a(11901818, 0.95), s),
          s.position.set(c, 0, f),
          v.add(s),
          s
        );
      }),
      (l.pendant = function (c, f, v, s) {
        var r = new e.Group();
        n(0.004, 0.004, 2.6 - v, 0, (2.6 + v) / 2, 0, a(2236962), r);
        var m = new e.Mesh(new e.SphereGeometry(0.22, 24, 12, 0, 6.3, 0, 1.6), a(1973790, 0.5, { side: e.DoubleSide }));
        return (
          (m.position.y = v),
          r.add(m),
          i(0.06, 0, v - 0.06, 0, a(16774102, 0.3, { emissive: new e.Color(16771248) }), r),
          r.position.set(c, 0, f),
          s.add(r),
          r
        );
      }),
      (l.officeChair = function (c, f, v, s) {
        for (var r = new e.Group(), m = a(2236962, 0.5), p = 0; p < 5; p++) {
          var h = (p / 5) * 6.28,
            E = o(0.3, 0.03, 0.04, Math.cos(h) * 0.15, 0.06, Math.sin(h) * 0.15, m, r);
          E.rotation.y = -h;
        }
        (n(0.025, 0.025, 0.38, 0, 0.25, 0, m, r), o(0.48, 0.08, 0.46, 0, 0.46, 0, a(3815994, 0.8), r));
        var g = o(0.46, 0.52, 0.06, 0, 0.78, -0.22, a(3815994, 0.8), r);
        return ((g.rotation.x = -0.1), r.position.set(c, 0, f), (r.rotation.y = v), s.add(r), r);
      }),
      (l.books = function (c, f, v, s, r) {
        for (var m = [9067076, 14207924, 4609643, 12160858, 7044970], p = 0; p < s; p++)
          o(0.03, 0.2 + (p % 3) * 0.03, 0.15, c + p * 0.033, f + 0.1 + (p % 3) * 0.015, v, a(m[p % 5], 0.8), r);
      }),
      (l.vase = function (c, f, v, s) {
        (n(0.05, 0.07, 0.18, c, f + 0.09, v, a(15722716, 0.4), s), n(0.004, 0.004, 0.3, c, f + 0.33, v, a(7032631), s));
      }),
      (l.kitchen = function (c, f, v) {
        var s = new e.Group(),
          r = a(12106944, 0.3, { metalness: 0.6 }),
          m = a(1776411, 0.25),
          p = a(987669, 0.1, { metalness: 0.4 });
        (o(0.7, 1.85, 0.66, -0.45, 0.925, 0.33, r, s),
          o(0.68, 0.004, 0.01, -0.45, 1.2, 0.665, a(9080724, 0.3), s),
          o(0.02, 0.5, 0.03, -0.15, 1.5, 0.68, a(9080724, 0.3, { metalness: 0.7 }), s),
          o(0.02, 0.4, 0.03, -0.15, 0.75, 0.68, a(9080724, 0.3, { metalness: 0.7 }), s));
        var h = 0.4;
        (o(0.6, 0.86, 0.6, h, 0.43, 0.3, r, s),
          o(0.6, 0.03, 0.6, h, 0.875, 0.3, m, s),
          [
            [-0.14, -0.12],
            [0.14, -0.12],
            [-0.14, 0.14],
            [0.14, 0.14],
          ].forEach(function (g) {
            (n(0.065, 0.07, 0.025, h + g[0], 0.9, 0.3 + g[1], a(2763306, 0.4), s),
              n(0.03, 0.03, 0.03, h + g[0], 0.91, 0.3 + g[1], a(1118481, 0.3), s));
          }),
          o(0.6, 0.12, 0.03, h, 0.8, 0.605, m, s));
        for (var E = 0; E < 5; E++)
          n(0.016, 0.016, 0.02, h - 0.2 + E * 0.1, 0.8, 0.625, a(13225425, 0.3, { metalness: 0.7 }), s).rotation.x = Math.PI / 2;
        return (
          o(0.5, 0.4, 0.01, h, 0.48, 0.603, p, s),
          o(0.46, 0.02, 0.03, h, 0.71, 0.62, a(13225425, 0.3, { metalness: 0.7 }), s),
          o(0.56, 0.06, 0.02, h, 0.1, 0.603, m, s),
          o(0.6, 0.1, 0.5, h, 1.62, 0.25, r, s),
          o(0.26, 0.6, 0.24, h, 1.97, 0.12, r, s),
          n(0.11, 0.1, 0.12, h - 0.14, 0.97, 0.18, a(10133670, 0.3, { metalness: 0.6 }), s),
          n(0.1, 0.1, 0.03, h + 0.14, 0.925, 0.44, a(2236962, 0.4), s),
          s.position.set(f, 0, 0),
          v.add(s),
          s
        );
      }),
      (l.stoolsign = function (c, f, v, s, r) {
        var m = document.createElement("canvas");
        ((m.width = 512), (m.height = 128));
        var p = m.getContext("2d");
        ((p.fillStyle = "#1e1e1e"),
          p.fillRect(0, 0, 512, 128),
          (p.fillStyle = "#fff"),
          (p.font = "700 60px Montserrat,Arial"),
          (p.textAlign = "center"),
          p.fillText(c, 256, 84));
        var h = new e.CanvasTexture(m);
        h.encoding = e.sRGBEncoding;
        var E = new e.Mesh(new e.BoxGeometry(1, 0.25, 0.03), [
          a(1973790),
          a(1973790),
          a(1973790),
          a(1973790),
          a(16777215, 0.6, { map: h }),
          a(1973790),
        ]);
        return (E.position.set(f, v, s), r.add(E), E);
      }),
      (l.spots = function (c, f, v, s) {
        o(f - c, 0.04, 0.04, (c + f) / 2, 2.55, v, a(1973790, 0.4), s);
        for (var r = c + 0.3; r < f; r += 0.6) {
          var m = n(0.04, 0.05, 0.14, r, 2.45, v, a(1973790, 0.4), s);
          m.rotation.x = 0.4;
        }
      }),
      (l.boxes = function (c, f, v, s) {
        [
          [13215352, 0.22, 0.16],
          [15327700, 0.18, 0.22],
          [4609643, 0.2, 0.12],
        ].forEach(function (r, m) {
          o(r[1], r[2], 0.18, c + m * 0.24, f + r[2] / 2, v, a(r[0], 0.8), s);
        });
      }),
      l
    );
  }
  function Gn(e, t, a, o, n, i, d, l) {
    var c = new e.Group(),
      f = 0.01,
      v = l(i),
      s = l(d),
      r = function (B, j, W, N, X, Z, T) {
        var S = new e.Mesh(new e.BoxGeometry(B * f, j * f, W * f), T);
        return (S.position.set(N * f, X * f, Z * f), (S.castShadow = !0), (S.receiveShadow = !0), c.add(S), S);
      };
    if (t === "mesa-ratona-cubo") {
      var m = 1.8,
        p = -a / 2,
        h = s,
        E = v;
      (r(a - 8, 4, n - 8, 0, 2, 0, h),
        r(a, m, n, 0, 4 + m / 2, 0, h),
        r(m, o - 4 - m, n, a / 2 - m / 2, 4 + m + (o - 4 - m) / 2 - m / 2, 0, h));
      var g = p + a * 0.28;
      r(a / 2 - g, m, n, (g + a / 2) / 2, o - m / 2, 0, h);
      var V = p + a * 0.45;
      return (
        r(V - p, m, n, (p + V) / 2, 4 + m * 1.5, 0, E),
        r(m, o - 4 - 2 * m, n, p + m / 2, 4 + m + (o - 4 - 2 * m) / 2, 0, E),
        r(m, o - 4 - 3 * m, n, V - m / 2, 4 + 2 * m + (o - 4 - 3 * m) / 2, 0, E),
        r(g - p, m, n, (p + g) / 2, o - m / 2, 0, E),
        c
      );
    }
    var A = t === "mesa-ratona-elevable",
      x = A ? 2.5 : 3;
    if (A) {
      var b = 16,
        k = 10,
        w = new e.MeshStandardMaterial({ color: 1710618, roughness: 0.4, metalness: 0.5 });
      (r(a + 4, x, n + 4, 0, o + b - x / 2, k, s),
        [-1, 1].forEach(function (B) {
          var j = r(1.2, b + 8, 2.2, B * (a * 0.28), o - 2 + b / 2, k * 0.4, w);
          j.rotation.x = -0.55;
          var W = r(1.2, b + 6, 2.2, B * (a * 0.28), o - 2 + b / 2, k * 0.4 + 2, w);
          W.rotation.x = 0.45;
        }));
    } else r(a + 4, x, n + 4, 0, o - x / 2, 0, s);
    var U = 7;
    return (
      [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].forEach(function (B) {
        r(U, o - x, U, B[0] * (a / 2 - U / 2), (o - x) / 2, B[1] * (n / 2 - U / 2), v);
      }),
      r(a - 2 * U, 1.8, n - 4, 0, 10, 0, v),
      t === "mesa-ratona-elevable"
        ? (r(a - 2 * U, 12, 1.8, 0, o - x - 6, n / 2 - 1, v),
          r(a - 2 * U, 12, 1.8, 0, o - x - 6, -n / 2 + 1, v),
          r(1.8, 12, n - 2 * U, -a / 2 + U, o - x - 6, 0, v),
          r(1.8, 12, n - 2 * U, a / 2 - U, o - x - 6, 0, v),
          r(a - 2 * U, 1.8, n - 4, 0, o - x - 12, 0, v))
        : (r(a - 2 * U, 6, 1.8, 0, o - x - 3, n / 2 - 2, v), r(a - 2 * U, 6, 1.8, 0, o - x - 3, -n / 2 + 2, v)),
      c
    );
  }
  function Jn(e, t, a) {
    var o = t.children[0],
      n = t.children[1];
    (t.children.forEach(function (v) {
      (v.isPoints || (v.material && v.material.blending === e.AdditiveBlending)) && (v.visible = !1);
    }),
      n.children.forEach(function (v) {
        v.material && v.material.blending === e.AdditiveBlending && (v.visible = !1);
      }));
    var i = { hab: 12559762, liv: 11445396, come: 11571567, coc: 12235687, est: 9675403, com: 9408653 }[a] || 12891294;
    (n.material.color.setHex(i), o.userData.map0 || (o.userData.map0 = o.material.map));
    var d = { hab: 14206123, liv: 13220004, come: 12164480, est: 13220004 }[a];
    ((o.material.map = o.userData.map0), o.material.color.setHex(d || 13220004));
    var l = function (v, s, r) {
      var m = document.createElement("canvas");
      ((m.width = v), (m.height = s), r(m.getContext("2d")));
      var p = new e.CanvasTexture(m);
      return ((p.encoding = e.sRGBEncoding), (p.wrapS = p.wrapT = e.RepeatWrapping), p);
    };
    if (a === "coc") {
      var c = l(256, 256, function (v) {
        ((v.fillStyle = "#e4dfd7"), v.fillRect(0, 0, 256, 256), (v.strokeStyle = "#cdc6bb"), (v.lineWidth = 4));
        for (var s = 0; s <= 4; s++)
          (v.beginPath(),
            v.moveTo(s * 64, 0),
            v.lineTo(s * 64, 256),
            v.stroke(),
            v.beginPath(),
            v.moveTo(0, s * 64),
            v.lineTo(256, s * 64),
            v.stroke());
      });
      (c.repeat.set(22, 22), (o.material.map = c), o.material.color.setHex(16777215));
    }
    if (a === "com") {
      var f = l(512, 512, function (v) {
        ((v.fillStyle = "#a9a7a3"), v.fillRect(0, 0, 512, 512));
        for (var s = 0; s < 5e3; s++)
          ((v.fillStyle = "rgba(" + (Math.random() < 0.5 ? "255,255,255" : "0,0,0") + "," + Math.random() * 0.06 + ")"),
            v.fillRect(Math.random() * 512, Math.random() * 512, 2 + Math.random() * 4, 2 + Math.random() * 4));
      });
      (f.repeat.set(6, 6), (o.material.map = f), o.material.color.setHex(16777215));
    }
    o.material.needsUpdate = !0;
  }
  function bo() {
    if (!(!mo() || window.ixAmb3d)) {
      var e = Ka(),
        t = Object.keys(Oe)
          .filter(function (F) {
            return (
              (aa[F] || /^mostrador/.test(F)) &&
              e[F] &&
              vt.some(function (M) {
                return M[1].test(F);
              })
            );
          })
          .concat(Object.keys(Rt)),
        a = { items: [], cb: "Kendall", cf: "Blanco", p: et[0], lab: !0 },
        o,
        n,
        i,
        d,
        l,
        c,
        f,
        v,
        s,
        r = { az: 0.35, el: 0.24, dist: 4, tgt: null },
        m = !1,
        p = {},
        h = 0,
        E = {},
        g = !1,
        V = function () {
          Et().then(function (F) {
            (F.forEach(function (M) {
              var H = (M.u.match(/\/productos\/([^/]+)/) || [])[1];
              H && (E[H] = M);
            }),
              (g = !0),
              o && m && Z());
          });
        },
        A = function (F) {
          return !!Rt[F];
        },
        x = function (F) {
          if (A(F)) return Rt[F][1].slice();
          var M = e[F],
            H = {};
          try {
            kt(M, F).forEach(function (q) {
              H[q.k] = q.v;
            });
          } catch (q) {}
          var I = Oe[F] || {};
          return [
            H.W || (M.b ? M.b[0] : 100),
            H.H || I.h || (M.b ? M.b[1] : 75),
            H.D || I.d || (M.b ? M.b[2] : 0) || (Le(F) === "panel" ? 0 : 40),
          ];
        },
        b = function (F) {
          if (A(F)) return Rt[F][0];
          var M = (aa[F] || [F])[0];
          return ((M === F || /^[a-z0-9-]+$/.test(M)) && E[F] && (M = E[F].n), M);
        },
        k = function () {
          return 0.75;
        },
        w = function (F) {
          if (A(F)) return "rat";
          var M = Le(F);
          return M === "panel"
            ? "pan"
            : /^mesa-(brooklyn|king)/.test(F)
              ? "tab"
              : M === "barra"
                ? "bar"
                : M === "most"
                  ? "most"
                  : M === "luz"
                    ? "ml"
                    : M === "escr"
                      ? "desk"
                      : "wall";
        },
        U = function (F) {
          var M = a.cb,
            H = a.cf;
          return /^rack-34(-|$)/.test(F)
            ? { c: { cb: H, ct: M, base: "z" }, o: [H, M] }
            : w(F) === "pan"
              ? { c: { cf: H, cb: M }, o: [H, M] }
              : A(F)
                ? { c: {}, o: F === "mesa-ratona-cubo" ? [M, H] : [H, M] }
                : Le(F) === "mesa"
                  ? { c: { cb: M, ce: H }, o: [M, H] }
                  : { c: { cb: M, cf: H, base: (Oe[F] || {}).b || "z" }, o: [M, H] };
        },
        B = function () {
          if (!(!m || !r.tgt)) {
            var F = Math.cos(r.el);
            (l.position.set(
              r.tgt.x + Math.sin(r.az) * F * r.dist,
              r.tgt.y + Math.sin(r.el) * r.dist,
              r.tgt.z + Math.cos(r.az) * F * r.dist,
            ),
              l.lookAt(r.tgt),
              i.render(d, l));
          }
        },
        j = null,
        W = function (F) {
          var M = x(F),
            H = w(F),
            I;
          if (A(F)) I = F === "mesa-ratona-cubo" ? Gn(n, F, M[0], M[1], M[2], a.cb, a.cf, j) : Gn(n, F, M[0], M[1], M[2], a.cf, a.cb, j);
          else {
            var q = Kt(n, F, M[0], M[1], M[2], U(F).c),
              te = (q.top || 0) * 0.01;
            if (q.dg && H !== "tab" && H !== "bar") q.g.remove(q.dg);
            else if (q.dg) {
              var O = [];
              (q.dg.children.forEach(function (ve) {
                var we = !1;
                (ve.type === "Group" &&
                  ve.traverse(function (Me) {
                    Me.isMesh && Me.geometry && Me.geometry.type === "BoxGeometry" && (we = !0);
                  }),
                  we || O.push(ve));
              }),
                O.forEach(function (ve) {
                  q.dg.remove(ve);
                }));
            }
            ((I = q.g), (I.userData.btop = te));
          }
          I.traverse(function (ve) {
            ve.isMesh && ((ve.castShadow = !0), (ve.receiveShadow = !0));
          });
          var Ve = new n.Group();
          Ve.add(I);
          var $ = new n.Box3().setFromObject(I);
          return (
            (I.position.x -= ($.min.x + $.max.x) / 2),
            (I.position.z -= $.min.z),
            (Ve.userData = {
              w: $.max.x - $.min.x,
              d: $.max.z - $.min.z,
              h: $.max.y,
              y0: $.min.y,
              bt: I.userData.btop || $.max.y,
              cx: ($.min.x + $.max.x) / 2 - ($.min.x + $.max.x) / 2,
            }),
            Ve
          );
        },
        N = function () {
          if (m) {
            (c &&
              (d.remove(c),
              c.traverse(function (Q) {
                Q.geometry && Q.geometry.dispose();
              })),
              (c = new n.Group()));
            var F = a.p[0],
              M = new n.Group();
            c.add(M);
            var H = a.items.map(function (Q, ue) {
                return { s: Q, k: w(Q), i: ue };
              }),
              I = [],
              q = [],
              te = [];
            H.forEach(function (Q) {
              Q.k === "pan" ? te.push(Q) : Q.k === "rat" || Q.k === "tab" || Q.k === "bar" || Q.k === "most" ? q.push(Q) : I.push(Q);
            });
            var O = null,
              Ve = I.filter(function (Q) {
                return Q.k === "ml";
              });
            if (F === "hab") {
              O = { bed: 1 };
              var $ = Ve[0],
                ve = Ve[1],
                we = I.filter(function (Q) {
                  return Q !== $ && Q !== ve;
                });
              I = [].concat($ ? [$] : [], [O], ve ? [ve] : [], we);
            }
            var Me = 0.05,
              Ie = [],
              Re = 0,
              le = 0.3;
            I.forEach(function (Q, ue) {
              Q.bed
                ? ((Q.w = 1.51), (Q.d = 2.1), (Q.g = s.bed(0, 0, new n.Group())), (Q.g = Q.g.parent || Q.g))
                : ((Q.g = W(Q.s)), (Q.w = Q.g.userData.w), (Q.d = Q.g.userData.d));
              var Ue =
                ue && (Q.bed || I[ue - 1].bed) ? 0.06 : ue && Q.k !== I[ue - 1].k && !Q.bed && !I[ue - 1].bed && Q.k !== "ml" ? 0.35 : Me;
              ((Re += ue ? Ue : 0), (Q.x = Re + Q.w / 2), (Re += Q.w), Q.bed || (le = Math.max(le, Q.d)));
            });
            var Ce = Re;
            I.forEach(function (Q) {
              if (((Q.x -= Ce / 2), Q.bed)) {
                var ue = s.bed(Q.x, 0, c);
                Q.g = ue;
              } else (Q.g.position.set(Q.x, 0, 0), c.add(Q.g));
            });
            var De = I.length ? -Ce / 2 : -0.6,
              Xe = I.length ? Ce / 2 : 0.6,
              Be = I.find(function (Q) {
                return /^(rack|modulo)/.test(Q.s);
              }),
              _e = function (Q) {
                var ue = Q.g,
                  Ue = ue.userData.bt,
                  pe = 9,
                  Ae = -9;
                return (
                  ue.updateMatrixWorld(!0),
                  ue.traverse(function (Ge) {
                    if (Ge.isMesh) {
                      var pa = new n.Box3().setFromObject(Ge);
                      pa.max.y <= Ue + 0.02 &&
                        pa.max.y - pa.min.y < Ue + 0.05 &&
                        ((pe = Math.min(pe, pa.min.x)), (Ae = Math.max(Ae, pa.max.x)));
                    }
                  }),
                  pe < 9 ? (pe + Ae) / 2 : Q.x
                );
              },
              oa = Be ? _e(Be) : 0,
              Ye = 0;
            te.forEach(function (Q) {
              ((Q.g = W(Q.s)), (Ye += Q.g.userData.w + 0.1));
            });
            var ge = oa - (Ye - 0.1) / 2;
            if (
              (te.forEach(function (Q) {
                (Q.g.position.set(ge + Q.g.userData.w / 2, 0, 0.005), (ge += Q.g.userData.w + 0.1), c.add(Q.g), Q.g.updateMatrixWorld(!0));
                var ue = new n.Box3().setFromObject(Q.g),
                  Ue = ue.min.z + 0.03,
                  pe = 9;
                (Q.g.traverse(function (Ae) {
                  if (Ae.isMesh) {
                    var Ge = new n.Box3().setFromObject(Ae);
                    Ge.max.z > Ue + 0.02 && (pe = Math.min(pe, Ge.min.y));
                  }
                }),
                  pe >= 9 && (pe = ue.min.y),
                  I.forEach(function (Ae) {
                    if (!Ae.bed) {
                      var Ge = Ae.x - Ae.w / 2,
                        pa = Ae.x + Ae.w / 2;
                      if (!(pa < ue.min.x + 0.02 || Ge > ue.max.x - 0.02)) {
                        var ma = Ae.g.userData.bt;
                        (/^(rack|modulo)/.test(Ae.s) &&
                          Ae.g.traverse(function (ka) {
                            if (ka.isMesh) {
                              var va = new n.Box3().setFromObject(ka);
                              va.min.y > ma + 0.03 && (ka.visible = !1);
                            }
                          }),
                          pe < ma + 0.06 && (Q.g.position.y = Math.max(Q.g.position.y, ma + 0.08 - pe)));
                      }
                    }
                  }),
                  (Q.bb = new n.Box3().setFromObject(Q.g)));
              }),
              te.length)
            ) {
              var da = te[0],
                ua = (Oe[da.s] || {}).p || {},
                ye = da.bb,
                Ea = ye.max.x - ye.min.x,
                Va = Math.min(1.45, Ea * (ua.tvw || 0.66));
              s.tv(Va, (ye.min.x + ye.max.x) / 2 + (ua.tvx || 0) * Ea, ye.min.y + (ye.max.y - ye.min.y) * (ua.tvy || 0.55), 0.06, c);
            } else if (Be) {
              var xa = Be.g.userData.h > Be.g.userData.bt + 0.2;
              s.tv(Math.min(1.4, Be.w * 0.7), xa ? _e(Be) + (Be.x > _e(Be) ? -0.1 : 0.1) : Be.x, Be.g.userData.bt + 0.5, 0.03, c);
            }
            var We = Math.max(le, 0.4) + 1.05,
              Ba = { rat: 0.6, tab: 0.75, bar: 0.85, most: 1.05 },
              Qe = 0;
            (q.forEach(function (Q) {
              ((Q.g = W(Q.s)), (Q.fw = Q.g.userData.w), (Qe += Q.fw));
            }),
              (Qe += Math.max(0, q.length - 1) * 0.7));
            var fa =
                F === "com" && q.length === 1
                  ? Xe * 0.35
                  : Be &&
                      q.every(function (Q) {
                        return Q.k === "rat";
                      })
                    ? _e(Be)
                    : 0,
              ia = fa - Qe / 2,
              ie = !1;
            q.forEach(function (Q) {
              var ue = Q.g.userData,
                Ue = ia + Q.fw / 2,
                pe =
                  Math.max(le, 0.3) +
                  (Ba[Q.k] || 0.8) +
                  (I.some(function (Ge) {
                    return Ge.k === "desk";
                  })
                    ? 0.75
                    : 0) +
                  (F === "hab" && O ? 1.7 : 0);
              ((ia += Q.fw + 0.7), Q.g.position.set(Ue, 0, pe), c.add(Q.g));
              var Ae = pe + ue.d / 2;
              Q.k === "rat"
                ? (!ie && (F === "liv" || Be) && (s.rug(Math.max(2.4, Qe + 1.2), 1.7, fa, Ae + 0.1, "#e7ddce", "#cdbda5", M), (ie = !0)),
                  s.vase(Ue + 0.18, ue.h, Ae, c),
                  s.B(0.3, 0.02, 0.2, Ue - 0.15, ue.h + 0.01, Ae, s.M(11901818), c))
                : Q.k === "tab"
                  ? (s.rug(Math.max(2.4, ue.w + 0.6), Math.max(2, ue.d + 0.6), Ue, Ae, "#d9c9b0", "#b99b74", M), s.pendant(Ue, Ae, 1.55, c))
                  : Q.k === "bar"
                    ? (s.pendant(Ue - 0.35, Ae, 1.6, c), s.pendant(Ue + 0.35, Ae, 1.6, c))
                    : s.boxes(Ue - 0.3, ue.h, Ae - 0.05, c);
            });
            var ce = q.reduce(function (Q, ue) {
              return Math.max(Q, ue.g.position.x + ue.fw / 2);
            }, Xe);
            if (F === "liv") {
              var se = Be ? _e(Be) : 0,
                re = q.find(function (Q) {
                  return Q.k === "rat";
                }),
                ze = re ? re.g.position.z + re.g.userData.d / 2 : We + 0.2,
                ne = Math.min(se - 1.55, (re ? re.g.position.x - re.fw / 2 : se) - 1);
              (s.sofa(2.1, ne, ze, Math.PI / 2, M),
                s.floorLamp(ne - 0.1, ze - 1.35, M),
                s.armchair(Math.max(se + 1.75, (re ? re.g.position.x + re.fw / 2 : se) + 1.1), ze + 0.45, -Math.PI / 2 + 0.35, M),
                s.plant(ce + 0.45, 0.35, 1.1, M),
                s.frame(0.5, 0.7, De - 0.6, 1.55, 0.015, "#c9b89c", "#e9e1d4", M));
            }
            if (F === "hab") {
              var Ma = O
                ? I.find(function (Q) {
                    return Q.bed;
                  }).x
                : 0;
              (s.rug(2.4, 1.6, Ma, 1.75, "#efe6dc", "#d8c6b2", M),
                Ve.forEach(function (Q) {
                  s.tableLamp(Q.x, Q.g.userData.h, 0.15, c);
                }),
                s.frame(0.9, 0.6, Ma, 1.55, 0.015, "#d7b9a0", "#efe3d6", M),
                s.plant(ce + 0.45, 0.3, 1.2, M),
                I.filter(function (Q) {
                  return /^(comoda|chifonier)/.test(Q.s);
                }).forEach(function (Q) {
                  (s.vase(Q.x + Q.w / 2 - 0.15, Q.g.userData.h, 0.2, c), s.books(Q.x - Q.w / 2 + 0.1, Q.g.userData.h, 0.2, 4, c));
                }));
            }
            (F === "come" &&
              (s.frame(0.55, 0.75, De - 0.55, 1.5, 0.015, "#d9b48f", "#f3e6d4", M),
              s.frame(0.55, 0.75, Xe + 0.55, 1.5, 0.015, "#b08a6a", "#efe2cf", M),
              s.plant(ce + 0.5, 0.3, 1.2, M),
              I.forEach(function (Q) {
                Q.g.userData.h < 1.3 && s.vase(Q.x, Q.g.userData.h, 0.2, c);
              })),
              F === "coc" && (s.kitchen(0, De - 1.05, M), s.plant(ce + 0.45, 0.3, 0.9, M)),
              F === "est" &&
                (I.filter(function (Q) {
                  return Q.k === "desk";
                }).forEach(function (Q) {
                  (s.officeChair(Q.x, 0.85, Math.PI, M),
                    s.tableLamp(Q.x - Q.w / 2 + 0.2, Q.g.userData.h, 0.15, c),
                    s.B(0.36, 0.02, 0.25, Q.x + 0.1, Q.g.userData.h + 0.01, 0.25, s.M(2829099, 0.3), c));
                }),
                s.rug(2.2, 1.6, 0, 1.2, "#d5dccd", "#a9b59f", M),
                s.frame(0.7, 0.5, 0, 1.85, 0.015, "#9fb3a8", "#e9e4d6", M),
                s.plant(ce + 0.45, 0.3, 1.2, M),
                s.floorLamp(De - 0.4, 0.4, M)),
              F === "com" &&
                (s.stoolsign("TU LOCAL", 0, 2.15, 0.02, c),
                s.spots(De, Xe, 1.6, M),
                s.plant(ce + 0.45, 0.3, 1.2, M),
                s.plant(De - 0.45, 0.3, 1, M)),
              a.lab &&
                H.forEach(function (Q) {
                  if (Q.g) {
                    Q.g.updateMatrixWorld(!0);
                    var ue = new n.Box3();
                    (Q.g.traverse(function (ma) {
                      if (ma.isMesh && ma.visible) {
                        for (var ka = !0, va = ma.parent; va;) (va.visible === !1 && (ka = !1), (va = va.parent));
                        ka && ue.union(new n.Box3().setFromObject(ma));
                      }
                    }),
                      ue.isEmpty() && ue.setFromObject(Q.g));
                    var Ue = document.createElement("canvas");
                    Ue.width = Ue.height = 128;
                    var pe = Ue.getContext("2d");
                    ((pe.fillStyle = "#fff"),
                      pe.beginPath(),
                      pe.arc(64, 64, 62, 0, 6.3),
                      pe.fill(),
                      (pe.fillStyle = "#bf935e"),
                      pe.beginPath(),
                      pe.arc(64, 64, 52, 0, 6.3),
                      pe.fill(),
                      (pe.fillStyle = "#fff"),
                      (pe.font = "800 64px Montserrat,Arial"),
                      (pe.textAlign = "center"),
                      pe.fillText(String(Q.i + 1), 64, 86));
                    var Ae = new n.CanvasTexture(Ue);
                    Ae.encoding = n.sRGBEncoding;
                    var Ge = new n.Sprite(new n.SpriteMaterial({ map: Ae, depthTest: !1, transparent: !0 }));
                    ((Ge.renderOrder = 10), Ge.scale.set(0.17, 0.17, 1));
                    var pa = Q.k === "pan" ? ue.max.y - 0.12 : ue.max.y + 0.1;
                    (Ge.position.set(
                      (ue.min.x + ue.max.x) / 2 + (Q.k === "pan" ? (ue.max.x - ue.min.x) / 2 - 0.12 : 0),
                      pa,
                      ue.max.z + 0.02,
                    ),
                      c.add(Ge));
                  }
                }),
              (v.position.x = Math.min(De, -1.2) - (F === "coc" ? 2.2 : F === "liv" ? 2.9 : 1.4)),
              (c.position.z = 0.002),
              d.add(c));
            var be = new n.Box3().setFromObject(c),
              Oa = (be.min.x + be.max.x) / 2,
              Ca = (be.min.z + be.max.z) / 2,
              ca = be.max.x - be.min.x,
              Da = be.max.z - be.min.z,
              na = Math.max(1.2, be.max.y),
              Ia = l.aspect || 1.5,
              tt = Math.tan((l.fov * Math.PI) / 360),
              jt = Math.max((Ia < 1 ? ca * 0.7 : ca + 0.4) / (2 * tt * Ia), (na + 0.4) / (2 * tt));
            ((r.dist = jt * 1.02 + Da * (Ia < 1 ? 0.35 : 0.55)), (r.tgt = new n.Vector3(Oa, na * 0.42, Ca)), B(), Z(), R());
          }
        },
        X = function (F) {
          var M = E[F];
          return M && M.i ? '<img src="' + M.i + '" alt="">' : '<span class="a3-ph"></span>';
        },
        Z = function () {
          var F = u(".a3-l", o);
          ((F.innerHTML =
            a.items
              .map(function (M, H) {
                return (
                  '<div class="a3-it"><a class="a3-tw" href="/productos/' +
                  M +
                  '/" target="_blank" rel="noopener">' +
                  X(M) +
                  "<i>" +
                  (H + 1) +
                  '</i></a><div><a class="a3-nm" href="/productos/' +
                  M +
                  '/" target="_blank" rel="noopener">' +
                  _(b(M)) +
                  " <u>Ver producto ↗</u></a><small>" +
                  x(M).filter(Boolean).join(" × ") +
                  ' cm</small><button type="button" class="a3-ch" data-k="c" data-i="' +
                  H +
                  '">Cambiar</button></div><span class="a3-mv"><button type="button" data-k="l" data-i="' +
                  H +
                  '" aria-label="Mover a la izquierda"' +
                  (H ? "" : " disabled") +
                  '>←</button><button type="button" data-k="r" data-i="' +
                  H +
                  '" aria-label="Mover a la derecha"' +
                  (H < a.items.length - 1 ? "" : " disabled") +
                  '>→</button><button type="button" data-k="x" data-i="' +
                  H +
                  '" aria-label="Sacar">×</button></span></div>'
                );
              })
              .join("") || '<p class="a3-e">Agregá muebles para armar tu ambiente.</p>'),
            y("button", F).forEach(function (M) {
              M.addEventListener("click", function () {
                var H = +M.dataset.i,
                  I = a.items;
                if (M.dataset.k === "c") return T(H);
                if (M.dataset.k === "x") I.splice(H, 1);
                else {
                  var q = M.dataset.k === "l" ? H - 1 : H + 1,
                    te = I[H];
                  ((I[H] = I[q]), (I[q] = te));
                }
                N();
              });
            }));
        },
        T = function (F) {
          var M = u(".a3-pk", o),
            H = t.filter(function (O) {
              return !g || E[O];
            }),
            I = vt.filter(function (O) {
              return H.some(function (Ve) {
                return O[1].test(Ve);
              });
            }),
            q =
              F != null
                ? I.findIndex(function (O) {
                    return O[1].test(a.items[F]);
                  })
                : -1;
          q < 0 &&
            (q = Math.max(
              0,
              I.findIndex(function (O) {
                return a.p[0] === "liv" ? O[2] === "liv" : !O[2];
              }),
            ));
          var te = function () {
            ((M.innerHTML =
              '<div class="a3-pkh"><b>' +
              (F != null ? "Cambiar " + _(b(a.items[F])) : "Agregar un mueble") +
              '</b><button type="button" class="a3-pkx" aria-label="Cerrar">×</button></div><div class="a3-pkc">' +
              I.map(function (O, Ve) {
                return '<button type="button" data-g="' + Ve + '" class="' + (Ve === q ? "on" : "") + '">' + O[0] + "</button>";
              }).join("") +
              '</div><div class="a3-pkg">' +
              H.filter(function (O) {
                return I[q][1].test(O);
              })
                .map(function (O) {
                  return (
                    '<button type="button" data-s="' +
                    O +
                    '" class="' +
                    (F != null && a.items[F] === O ? "on" : "") +
                    '">' +
                    X(O) +
                    "<b>" +
                    _(b(O)) +
                    "</b><small>" +
                    x(O).filter(Boolean).join(" × ") +
                    " cm</small></button>"
                  );
                })
                .join("") +
              "</div>"),
              (u(".a3-pkx", M).onclick = function () {
                M.hidden = !0;
              }),
              y(".a3-pkc button", M).forEach(function (O) {
                O.onclick = function () {
                  ((q = +O.dataset.g), te());
                };
              }),
              y(".a3-pkg button", M).forEach(function (O) {
                O.onclick = function () {
                  (F != null ? (a.items[F] = O.dataset.s) : a.items.push(O.dataset.s), (M.hidden = !0), N());
                };
              }));
          };
          (te(), (M.hidden = !1));
        },
        S = function (F) {
          return (
            p[F] ||
              (p[F] = ha("/productos/" + F + "/")
                .then(function (M) {
                  return wa(M, "/productos/" + F + "/");
                })
                .catch(function () {
                  return null;
                })),
            p[F]
          );
        },
        z = function (F, M) {
          if (!F || !F.variants) return null;
          var H = F.variants,
            I = U(M).o;
          return (
            H.find(function (q) {
              return q.option0 === I[0] && (q.option1 === I[1] || q.option1 == null);
            }) ||
            H.find(function (q) {
              return q.option0 === I[0];
            }) ||
            H[0]
          );
        },
        R = function () {
          var F = ++h,
            M = u(".a3-p", o);
          ((M.innerHTML = "Calculando…"),
            Promise.all(a.items.map(S)).then(function (H) {
              if (F === h) {
                var I = 0;
                (H.forEach(function (q, te) {
                  var O = z(q, a.items[te]);
                  O && (I += Math.round((O.price_number || 0) * k()));
                }),
                  (M.innerHTML = a.items.length
                    ? "<span>Total en efectivo</span><b>" +
                      ke(I) +
                      "</b><small>" +
                      a.items.length +
                      " mueble" +
                      (a.items.length > 1 ? "s" : "") +
                      " · se entregan armados</small>"
                    : ""));
              }
            }));
        },
        C = function () {
          var F = u(".a3-add", o);
          ((F.disabled = !0),
            (F.textContent = "Agregando…"),
            Promise.all(a.items.map(S))
              .then(function (M) {
                var H = M.map(function (I, q) {
                  var te = z(I, a.items[q]);
                  return te ? [I.id, te.id, 1] : null;
                }).filter(Boolean);
                return an(H);
              })
              .then(function () {
                try {
                  ixTrack && ixTrack("amb3d_carrito");
                } catch (M) {}
                location.href = "/comprar/";
              })
              .catch(function () {
                ((F.disabled = !1), (F.textContent = "Agregar todo al carrito"));
              }));
        },
        L = function (F) {
          return F === "Macadam" ? "Gris" : F;
        },
        P = function (F) {
          return a.p[4]
            .map(function (M) {
              return (
                '<button type="button" class="a3-c' +
                (a[F] === M ? " on" : "") +
                '" data-k="' +
                F +
                '" data-c="' +
                M +
                '" title="' +
                L(M) +
                '" style="background:' +
                ut[M] +
                '"></button>'
              );
            })
            .join("");
        },
        he = function () {
          ((u(".a3-cb", o).innerHTML = P("cb")),
            (u(".a3-cf", o).innerHTML = P("cf")),
            (u(".a3-cbl", o).textContent = L(a.cb)),
            (u(".a3-cfl", o).textContent = L(a.cf)),
            y(".a3-c", o).forEach(function (F) {
              F.addEventListener("click", function () {
                ((a[F.dataset.k] = F.dataset.c), he(), N());
              });
            }));
        },
        xe = function (F) {
          ((a.p = F),
            (a.items = F[2].slice()),
            (a.cb = F[3][0]),
            (a.cf = F[3][1]),
            (r.az = 0.35),
            (r.el = 0.24),
            y(".a3-t button", o).forEach(function (M) {
              M.classList.toggle("on", M.dataset.p === F[0]);
            }),
            (u(".a3-pk", o).hidden = !0),
            he(),
            m && Jn(n, f, F[0]),
            N());
        },
        Fe = function (F) {
          var M = null,
            H = null;
          if (
            typeof F == "string" &&
            ((M = et.find(function ($) {
              return $[0] === F;
            })),
            !M && t.indexOf(F) >= 0)
          ) {
            H = F;
            var I = Le(F);
            M = et.find(function ($) {
              return (
                $[0] ===
                (/^(rack|modulo|panel|mesa-ratona)/.test(F)
                  ? "liv"
                  : /^(comoda|chifonier|mesa-de-luz|botinero|placard|modelo-)/.test(F)
                    ? "hab"
                    : /^(vajillero-biblioteca|biblioteca|escritorio)/.test(F)
                      ? "est"
                      : /^(vajillero|mesa-)/.test(F)
                        ? "come"
                        : /^barra/.test(F)
                          ? "coc"
                          : /^(mostrador|armario)/.test(F)
                            ? "com"
                            : "hab")
              );
            });
          }
          g || V();
          var q = !o;
          if (!o) {
            ((o = document.createElement("div")),
              (o.className = "a3m"),
              (o.innerHTML =
                '<div class="a3m-bx" role="dialog" aria-label="Armá tu ambiente en 3D"><div class="a3m-hd"><div><small>NUEVO</small><b>Armá tu ambiente en 3D</b></div><button type="button" class="a3m-x" aria-label="Cerrar">×</button></div><div class="a3-t">' +
                et
                  .map(function ($) {
                    return '<button type="button" data-p="' + $[0] + '">' + $[1] + "</button>";
                  })
                  .join("") +
                '</div><div class="a3-g"><div class="a3-st"><div class="v3m-ld">Cargando 3D…</div></div><div class="a3-lg"><span><i>1</i> Muebles Inefable: el número es el de la lista</span><span class="a3-dec">Decoración ilustrativa: no se vende</span><button type="button" class="a3-lb">Ocultar números</button></div><div class="a3-sd"><div class="a3-pk" hidden></div><div class="a3-sec"><h4>Muebles</h4><div class="a3-l"></div><button type="button" class="a3-addm">+ Agregar un mueble</button></div><div class="a3-sec"><h4>Color del cuerpo: <span class="a3-cbl"></span></h4><div class="a3-cb a3-cs"></div><h4>Color del frente: <span class="a3-cfl"></span></h4><div class="a3-cf a3-cs"></div></div><div class="a3-p"></div><button type="button" class="a3-add">Agregar todo al carrito</button><p class="a3-n">Arrastrá para girar. Medidas estándar de cada mueble; también los hacemos a medida. La decoración es ilustrativa.</p></div></div></div>'),
              document.body.appendChild(o),
              u(".a3m-x", o).addEventListener("click", oe),
              o.addEventListener("click", function ($) {
                $.target === o && oe();
              }),
              y(".a3-t button", o).forEach(function ($) {
                $.addEventListener("click", function () {
                  xe(
                    et.find(function (ve) {
                      return ve[0] === $.dataset.p;
                    }),
                  );
                });
              }),
              u(".a3-addm", o).addEventListener("click", function () {
                T(null);
              }),
              u(".a3-lb", o).addEventListener("click", function ($) {
                ((a.lab = !a.lab), ($.target.textContent = a.lab ? "Ocultar números" : "Mostrar números"), N());
              }),
              u(".a3-add", o).addEventListener("click", C));
            var te = u(".a3-st", o);
            Zt()
              .then(function ($) {
                ((n = $),
                  (s = po(n)),
                  (j = function (le) {
                    var Ce = new n.MeshStandardMaterial({
                      color: 16777215,
                      map: _t(n, le),
                      roughness: le === "Kendall" || le === "Larice" ? 1 : 0.6,
                    });
                    return ((le === "Kendall" || le === "Larice") && Ce.color.setHex(12434877), (Ce.userData.wood = 0), Ce);
                  }),
                  (i = new n.WebGLRenderer({ antialias: !0 })),
                  i.setPixelRatio(Math.min(2, devicePixelRatio || 1)),
                  (i.outputEncoding = n.sRGBEncoding),
                  (i.shadowMap.enabled = !0),
                  (i.shadowMap.type = n.PCFSoftShadowMap),
                  (te.innerHTML = ""),
                  te.appendChild(i.domElement),
                  (d = new n.Scene()),
                  (d.background = new n.Color(16183270)),
                  (l = new n.PerspectiveCamera(34, 1.5, 0.05, 60)),
                  d.add(new n.HemisphereLight(16777215, 12101262, 0.5)));
                var ve = new n.DirectionalLight(16774890, 0.75);
                (ve.position.set(2.5, 4.5, 4), (ve.castShadow = !0), ve.shadow.mapSize.set(2048, 2048));
                var we = ve.shadow.camera;
                ((we.left = -5),
                  (we.right = 5),
                  (we.top = 4),
                  (we.bottom = -2),
                  (we.near = 0.5),
                  (we.far = 16),
                  (ve.shadow.bias = -4e-4),
                  (ve.shadow.radius = 4),
                  d.add(ve));
                var Me = new n.DirectionalLight(16774118, 0.28);
                (Me.position.set(-3, 2, 3),
                  d.add(Me),
                  (f = Rn(n)),
                  d.add(f),
                  (v = new n.Mesh(new n.PlaneGeometry(14, 6), f.children[1].material)),
                  (v.rotation.y = Math.PI / 2),
                  v.position.set(-3, 3, 7),
                  (v.receiveShadow = !0),
                  d.add(v),
                  (m = !0),
                  Jn(n, f, a.p[0]));
                var Ie = function () {
                  var le = te.clientWidth || 600,
                    Ce = te.clientHeight || Math.round(le * 0.62);
                  (i.setSize(le, Ce), (l.aspect = le / Ce), l.updateProjectionMatrix(), N());
                };
                (Ie(), window.ResizeObserver && new ResizeObserver(Ie).observe(te));
                var Re = null;
                ((i.domElement.style.touchAction = "pan-y"),
                  i.domElement.addEventListener("pointerdown", function (le) {
                    Re = { x: le.clientX, y: le.clientY, az: r.az, el: r.el };
                  }),
                  addEventListener("pointermove", function (le) {
                    Re &&
                      ((r.az = Math.max(-0.25, Math.min(1.1, Re.az - (le.clientX - Re.x) * 0.008))),
                      (r.el = Math.max(0.05, Math.min(0.75, Re.el + (le.clientY - Re.y) * 0.005))),
                      B());
                  }),
                  addEventListener("pointerup", function () {
                    Re = null;
                  }),
                  ixVigilar(function () {
                    o.classList.contains("on") && B();
                  }, { raiz: o, seg: 3 }));
              })
              .catch(function () {
                te.innerHTML = '<div class="v3m-ld">No pudimos cargar el 3D en este dispositivo.</div>';
              });
          }
          if ((q || M) && (xe(M || et[0]), H)) {
            var O = vt.findIndex(function ($) {
                return $[1].test(H);
              }),
              Ve = a.items.findIndex(function ($) {
                return vt[O] && vt[O][1].test($);
              });
            (Ve >= 0 ? (a.items[Ve] = H) : a.items.push(H), N());
          }
          (o.classList.add("on"), document.documentElement.classList.add("v3m-lock"));
          try {
            ixTrack && ixTrack("amb3d_abrir");
          } catch ($) {}
        };
      window.ixAmb3d = Fe;
      var oe = function () {
          (o.classList.remove("on"), document.documentElement.classList.remove("v3m-lock"));
        },
        G = location.search.match(/[?&]amb3d=([a-z0-9-]+)/);
      (G || location.hash === "#ambiente-3d") &&
        setTimeout(function () {
          Fe(G && G[1] !== "1" ? G[1] : null);
        }, 700);
    }
  }
  function ho() {
    return !0;
    var e;
  }
  var go = [
      ["living", "Living", "Para la tele y el living"],
      ["dorm", "Habitación", "Ropa, zapatos, mesas de luz"],
      ["come", "Comedor y cocina", "Vajilla, mesa, barra"],
      ["estu", "Estudio u oficina", "Escritorio y bibliotecas"],
      ["loca", "Local comercial", "Mostradores"],
    ],
    Zn = {
      living: [
        ["rack", "Un rack o módulo para la tele", /^(rack|modulo)/, "Ver todos los racks", "/linea-living/racks/"],
        ["panel", "Un panel para colgar la tele", /^panel/, "Ver todos los paneles", "/linea-living/paneles/"],
      ],
      dorm: [
        ["ropa", "Guardar ropa (cómoda o chifonier)", /^(comoda|chifonier)/, "Ver todas las cómodas", "/linea-habitacion/comodas/"],
        ["zap", "Guardar zapatos", /^(botinero|comoda-botinero)/, "Ver todos los botineros", "/linea-habitacion/botineros/"],
        ["luz", "Mesas de luz", /^mesa-de-luz/, "Ver todas las mesas de luz", "/linea-habitacion/mesas-de-luz/"],
        ["plac", "Un placard", /^(placard|modelo-)/, "Ver todos los placares", "/linea-habitacion/placard/"],
        ["cama", "Cama con cajones", /^cama/, "Ver todas las camas", "/linea-habitacion/camas-box/"],
      ],
      come: [
        [
          "vaji",
          "Guardar vajilla (vajillero)",
          /^vajillero-(?!biblioteca)/,
          "Ver todos los vajilleros",
          "/linea-cocina-comedor/vajilleros/",
        ],
        ["mesa", "Mesa de comedor", /^mesa-(brooklyn|king)/, "Ver todas las mesas", "/linea-cocina-comedor/mesas/comedor/"],
        ["barra", "Barra desayunadora", /^barra/, "Ver todas las barras", "/linea-cocina-comedor/barra-desayunadora/"],
        ["reci", "Mesa recibidora", /^mesa-modelo/, "Ver todas las recibidoras", "/linea-cocina-comedor/mesas/recibidoras/"],
      ],
      estu: [
        ["escr", "Escritorio", /^escritorio/, "Ver todos los escritorios", "/linea-estudio/escritorios/"],
        [
          "bibl",
          "Biblioteca o estantería",
          /^(biblioteca|vajillero-biblioteca)/,
          "Ver todas las bibliotecas",
          "/linea-estudio/bibliotecas/",
        ],
        ["arma", "Armario con puertas", /^(armario|biblioteca-baja)/, "Ver muebles de oficina", "/linea-comercial/oficina/"],
      ],
      loca: [
        ["most", "Mostrador", /^mostrador/, "Ver todos los mostradores", "/linea-comercial/mostradores/"],
        ["arma", "Armario o biblioteca", /^(armario|biblioteca)/, "Ver muebles de oficina", "/linea-comercial/oficina/"],
      ],
    },
    Ao = [
      [
        "claro",
        "Claros",
        "Blanco y tonos suaves",
        [
          ["Blanco", "Blanco"],
          ["Kendall", "Blanco"],
          ["Blanco", "Kendall"],
        ],
        "#f3f1ec",
      ],
      [
        "madera",
        "Madera",
        "Kendall, Riviera, Larice",
        [
          ["Kendall", "Kendall"],
          ["Riviera", "Riviera"],
          ["Kendall", "Blanco"],
          ["Larice", "Larice"],
        ],
        "#c9a678",
      ],
      [
        "oscuro",
        "Oscuros",
        "Negro y Wengue",
        [
          ["Negro", "Negro"],
          ["Wengue", "Wengue"],
          ["Negro", "Riviera"],
          ["Negro", "Blanco"],
        ],
        "#2b2b2b",
      ],
      [
        "combi",
        "Combinados",
        "Dos colores que contrastan",
        [
          ["Blanco", "Negro"],
          ["Negro", "Riviera"],
          ["Kendall", "Blanco"],
          ["Blanco", "Riviera"],
        ],
        "linear-gradient(90deg,#f3f1ec 50%,#2b2b2b 50%)",
      ],
    ];
  function Eo() {
    if (!(!ho() || window.ixQuiz)) {
      var e = Ka(),
        t = {},
        a = null,
        o = null,
        n = function (p) {
          var h = e[p];
          if (!h) return 0;
          if (h.b) return h.b[0];
          var E = (h.d || []).find(function (g) {
            return /ancho|largo|di[aá]metro/i.test(g[0]);
          });
          return E ? E[1] : 0;
        },
        i = function (p, h, E, g, V, A) {
          ((o.innerHTML =
            '<div class="qz-pr"><i style="width:' +
            p * 25 +
            '%"></i></div><div class="qz-n">Pregunta ' +
            p +
            " de 4</div><h3>" +
            h +
            "</h3>" +
            (E ? '<p class="qz-s">' + E + "</p>" : "") +
            '<div class="qz-o' +
            (g.length > 4 ? " qz-o2" : "") +
            '">' +
            g
              .map(function (b, k) {
                return (
                  '<button type="button" data-i="' +
                  k +
                  '">' +
                  (b.sw ? '<i class="qz-sw" style="background:' + b.sw + '"></i>' : "") +
                  "<b>" +
                  _(b.t) +
                  "</b>" +
                  (b.s ? "<span>" + _(b.s) + "</span>" : "") +
                  "</button>"
                );
              })
              .join("") +
            "</div>" +
            (A ? '<button type="button" class="qz-bk">← Volver</button>' : "")),
            y(".qz-o button", o).forEach(function (b) {
              b.addEventListener("click", function () {
                V(g[+b.dataset.i]);
              });
            }));
          var x = u(".qz-bk", o);
          x && x.addEventListener("click", A);
        },
        d = function () {
          ((t = {}),
            i(
              1,
              "¿Para qué ambiente es?",
              "",
              go.map(function (p) {
                return { t: p[1], s: p[2], v: p[0] };
              }),
              function (p) {
                ((t.amb = p.v), l());
              },
            ));
        },
        l = function () {
          i(
            2,
            "¿Qué necesitás?",
            "",
            Zn[t.amb].map(function (p) {
              return { t: p[1], v: p };
            }),
            function (p) {
              ((t.need = p.v), f());
            },
            d,
          );
        },
        c = function () {
          return Object.keys(e)
            .filter(function (p) {
              return (t.need[2].test(p) && !/(-grande|-mediano)$/.test(p)) || t.need[2].test(p);
            })
            .filter(function (p, h, E) {
              return E.indexOf(p) === h && n(p) > 0;
            });
        },
        f = function () {
          var p = c()
              .map(n)
              .filter(function (V, A, x) {
                return x.indexOf(V) === A;
              })
              .sort(function (V, A) {
                return V - A;
              }),
            h = [];
          if (p.length <= 4) h = p;
          else for (var E = 1; E <= 4; E++) h.push(p[Math.min(p.length - 1, Math.round((E * (p.length - 1)) / 4))]);
          h = h.filter(function (V, A, x) {
            return x.indexOf(V) === A;
          });
          var g = h.map(function (V, A) {
            return {
              t: A === h.length - 1 ? "Más de " + (h[A - 1] || V - 1) + " cm" : "Hasta " + V + " cm",
              v: A === h.length - 1 ? 9999 : V,
            };
          });
          (g.push({ t: "No sé / me da igual", v: 0 }),
            i(
              3,
              "¿Cuánto lugar de ancho tenés?",
              "Medí la pared o el espacio donde va el mueble.",
              g,
              function (V) {
                ((t.w = V.v), v());
              },
              l,
            ));
        },
        v = function () {
          i(
            4,
            "¿Qué colores te gustan?",
            "Todos los muebles se pueden pedir en otros colores.",
            Ao.map(function (p) {
              return { t: p[1], s: p[2], v: p, sw: p[4] };
            }),
            function (p) {
              ((t.col = p.v), s());
            },
            f,
          );
        },
        s = function () {
          o.innerHTML = '<div class="qz-ld">Buscando los mejores para vos…</div>';
          try {
            ixTrack && ixTrack("quiz_fin");
          } catch (p) {}
          Et().then(function (p) {
            var h = {};
            p.forEach(function (x, b) {
              var k = (x.u.match(/\/productos\/([^/]+)/) || [])[1];
              k && (h[k] = { i: b, x });
            });
            var E = c().filter(function (x) {
                return h[x];
              }),
              g = E.filter(function (x) {
                return !t.w || t.w === 9999 || n(x) <= t.w;
              }),
              V = !g.length;
            (V && (g = E.slice()),
              g.sort(function (x, b) {
                if (t.w && t.w !== 9999 && !V) {
                  var k = t.w - n(x) - (t.w - n(b));
                  if (Math.abs(k) > 15) return k;
                }
                return (t.w === 9999 && n(b) - n(x)) || h[x].i - h[b].i;
              }));
            var A = g.slice(0, 3);
            return Promise.all(
              A.map(function (x) {
                var b = "/productos/" + x + "/";
                return ha(b)
                  .then(function (k) {
                    var w = wa(k, b),
                      U = { s: x, x: h[x].x, u: b, img: h[x].x.i };
                    if (w && w.variants) {
                      var B = w.variants,
                        j = t.col[3],
                        W = null;
                      (j.some(function (N) {
                        return (
                          (W = B.find(function (X) {
                            return (
                              X.option0 === N[0] &&
                              (X.option1 == null || X.option1 === N[1] || /^(Base|Correderas|Sin|Con|\d)/.test(X.option1))
                            );
                          })),
                          !!W
                        );
                      }),
                        W ||
                          (W = B.find(function (N) {
                            return j.some(function (X) {
                              return N.option0 === X[0];
                            });
                          })),
                        W &&
                          ((U.u = b + "?variant=" + W.id),
                          W.image_url &&
                            (U.img = W.image_url.replace(/^\/\//, "https://").replace(/-\d+-\d+\.(webp|jpg|png)$/, "-640-0.$1")),
                          (U.c = [W.option0, W.option1]
                            .filter(function (N) {
                              return N && !/^(Base|Correderas|Sin|Con|\d)/.test(N);
                            })
                            .join(" / ")
                            .replace("Macadam", "Gris"))));
                    }
                    return U;
                  })
                  .catch(function () {
                    return { s: x, x: h[x].x, u: b, img: h[x].x.i };
                  });
              }),
            ).then(function (x) {
              var b = function (k) {
                var w = e[k];
                return w.b
                  ? w.b.slice(0, 3).filter(Boolean).join(" × ") + " cm"
                  : (w.d || [])
                      .slice(0, 3)
                      .map(function (U) {
                        return U[1];
                      })
                      .join(" × ") + " cm";
              };
              ((o.innerHTML =
                '<div class="qz-pr"><i style="width:100%"></i></div><h3>' +
                (V ? "Ninguno entra justo en ese espacio, pero te lo hacemos a medida" : "Estos son para vos") +
                '</h3><p class="qz-s">' +
                (V
                  ? "Estos son los más parecidos. Podés pedir cualquiera en la medida exacta que necesitás."
                  : "Elegidos según tu espacio y los más vendidos. Los ves en " +
                    t.col[1].toLowerCase() +
                    ", pero podés cambiar el color en cada uno.") +
                '</p><div class="qz-r">' +
                x
                  .map(function (k, w) {
                    return (
                      '<a class="qz-c" href="' +
                      k.u +
                      '">' +
                      (w === 0 && !V ? "<em>Mejor opción</em>" : "") +
                      '<img src="' +
                      k.img +
                      '" alt=""><b>' +
                      _(k.x.n) +
                      "</b><small>" +
                      b(k.s) +
                      (k.c ? " · " + _(k.c) : "") +
                      "</small><span>" +
                      _(k.x.p) +
                      " <i>en efectivo</i></span><u>Ver el mueble →</u></a>"
                    );
                  })
                  .join("") +
                '</div><a class="qz-all" href="' +
                t.need[4] +
                '">' +
                _(t.need[3]) +
                ' →</a><div class="qz-ft"><button type="button" class="qz-re">Volver a empezar</button><a class="qz-wa" href="https://wa.me/' +
                Ya +
                "?text=" +
                encodeURIComponent(
                  "Hola! Busco " +
                    t.need[1].toLowerCase() +
                    (t.w && t.w !== 9999 ? " de hasta " + t.w + " cm de ancho" : "") +
                    ". ¿Me ayudan a elegir?",
                ) +
                '" target="_blank" rel="noopener">¿Necesitás otra medida? Escribinos</a></div>'),
                u(".qz-re", o).addEventListener("click", d));
            });
          });
        },
        r = function (p) {
          (a ||
            ((a = document.createElement("div")),
            (a.className = "qzm"),
            (a.innerHTML =
              '<div class="qzm-bx" role="dialog" aria-label="Encontrá tu mueble"><button type="button" class="qzm-x" aria-label="Cerrar">×</button><div class="qzm-hd">ENCONTRÁ TU MUEBLE</div><div class="qzm-b"></div></div>'),
            document.body.appendChild(a),
            (o = u(".qzm-b", a)),
            u(".qzm-x", a).addEventListener("click", m),
            a.addEventListener("click", function (h) {
              h.target === a && m();
            })),
            a.classList.add("on"),
            document.documentElement.classList.add("v3m-lock"),
            p && Zn[p] ? ((t = { amb: p }), l()) : d());
          try {
            ixTrack && ixTrack("quiz_abrir");
          } catch (h) {}
        };
      window.ixQuiz = r;
      var m = function () {
        (a.classList.remove("on"), document.documentElement.classList.remove("v3m-lock"));
      };
      (/[?&]quiz=1/.test(location.search) || location.hash === "#test") &&
        setTimeout(function () {
          r();
        }, 600);
    }
  }
  function Vo() {
    return !1;
    var e = !1;
    try {
      (/[?&]ar=1/.test(location.search) && (localStorage.ixar = "1"),
        /[?&]ar=0/.test(location.search) && localStorage.removeItem("ixar"),
        (e = localStorage.ixar === "1"));
    } catch (t) {
      e = /[?&]ar=1/.test(location.search);
    }
    return e;
  }
  var Qt = null,
    Ct = null;
  function xo() {
    return (
      Qt ||
      ((Qt = new Promise(function (e, t) {
        if (window.customElements && customElements.get("model-viewer")) return e();
        var a = document.createElement("script");
        ((a.type = "module"),
          (a.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js"),
          (a.onload = function () {
            customElements.whenDefined("model-viewer").then(e);
          }),
          (a.onerror = t),
          document.head.appendChild(a));
      })),
      Qt)
    );
  }
  function Bo() {
    return (
      Ct ||
      ((Ct = new Function("u", "return import(u)")(
        "https://cdn.jsdelivr.net/npm/three@0.149.0/examples/jsm/exporters/GLTFExporter.js/+esm",
      ).then(function (e) {
        return e.GLTFExporter;
      })),
      Ct)
    );
  }
  function _n(e, t) {
    var a = Le(e);
    return a === "panel" || /estante-flotante/.test(e) || (a === "rack" && t && t.base === "f");
  }
  function ko(e, t, a, o, n) {
    return Zt().then(function (i) {
      return Bo().then(function (d) {
        var l = Kt(i, e, t, a, o, n),
          c = l.g;
        l.dg && c.remove(l.dg);
        var f = new i.Scene();
        (f.add(c), c.updateMatrixWorld(!0));
        var v = new i.Box3().setFromObject(c);
        return (
          (c.position.x -= (v.min.x + v.max.x) / 2),
          (c.position.z -= (v.min.z + v.max.z) / 2),
          (c.position.y -= v.min.y),
          f.traverse(function (s) {
            if (s.isMesh && s.material) {
              var r = [].concat(s.material);
              r.forEach(function (m) {
                (m.emissiveMap && ((m.emissiveMap = null), m.emissive && m.emissive.setHex(0)),
                  m.map && m.userData.wood == null && (m.userData.wood = 0));
              });
            }
          }),
          new Promise(function (s, r) {
            new d().parse(
              f,
              function (m) {
                s(new Blob([m], { type: "model/gltf-binary" }));
              },
              function (m) {
                r(m);
              },
              { binary: !0, maxTextureSize: 1024 },
            );
          })
        );
      });
    });
  }
  function wo(e, t, a, o, n, i) {
    var d = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
    if (!d) {
      i.innerHTML =
        '<div class="arq"><b>Abrilo desde tu celular</b><p>Escaneá este código con la cámara del celular y tocá "Ver en tu casa".</p><div class="arq-c"></div></div>';
      var l =
          location.origin +
          location.pathname +
          "?ar=1" +
          (location.search.match(/variant=\d+/) ? "&" + location.search.match(/variant=\d+/)[0] : ""),
        c = function () {
          try {
            new QRCode(u(".arq-c", i), { text: l, width: 180, height: 180 });
          } catch (v) {
            u(".arq-c", i).textContent = l;
          }
        };
      if (window.QRCode) c();
      else {
        var f = document.createElement("script");
        ((f.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"), (f.onload = c), document.head.appendChild(f));
      }
      return;
    }
    ((i.innerHTML = '<div class="arq"><b>Preparando el mueble…</b></div>'),
      Promise.all([ko(e, t, a, o, n), xo()])
        .then(function (v) {
          var s = URL.createObjectURL(v[0]),
            r = document.createElement("model-viewer");
          (r.setAttribute("src", s),
            r.setAttribute("ar", ""),
            r.setAttribute("ar-modes", "webxr scene-viewer quick-look"),
            r.setAttribute("ar-scale", "fixed"),
            r.setAttribute("camera-controls", ""),
            r.setAttribute("shadow-intensity", "1"),
            r.setAttribute("alt", "Mueble en realidad aumentada"),
            _n(e, n) && r.setAttribute("ar-placement", "wall"),
            (r.className = "armv"),
            (i.innerHTML = ""),
            i.appendChild(r));
          var m = document.createElement("p");
          ((m.className = "ar-h"),
            i.appendChild(m),
            r.addEventListener("load", function () {
              if (r.canActivateAR) {
                m.textContent =
                  "Tocá el botón, apuntá el celular " +
                  (_n(e, n) ? "a la pared" : "al piso") +
                  " y mové el teléfono despacio hasta que aparezca el mueble. Lo podés arrastrar y girar.";
                var p = document.createElement("button");
                ((p.type = "button"),
                  (p.className = "ar-go"),
                  (p.textContent = "Abrir la cámara"),
                  (p.onclick = function () {
                    r.activateAR();
                  }),
                  i.insertBefore(p, m));
              } else
                m.textContent =
                  "Este celular no permite ver muebles con la cámara (hace falta un Android con ARCore o un iPhone). Igual lo podés girar acá.";
            }),
            r.addEventListener("ar-status", function (p) {
              p.detail.status === "failed" && (m.textContent = "No se pudo abrir la cámara en este celular.");
            }));
        })
        .catch(function (v) {
          i.innerHTML = '<div class="arq"><b>No pudimos preparar el modelo.</b><p>' + _(String((v && v.message) || v)) + "</p></div>";
        }));
  }
  var Uo = [
      "modulo-moderno-2-40",
      "comoda-9-cajones-mediano",
      "comoda-9-cajones-grande",
      "rack-34",
      "vajillero-ares",
      "comoda-6-cajones-chico",
      "mesa-de-luz-3-cajones",
    ],
    Fo = !0;
  function Mo(e) {
    var t = !1;
    try {
      (/[?&]v3d=1/.test(location.search) && (localStorage.ix3d = "1"),
        /[?&]v3d=0/.test(location.search) && localStorage.removeItem("ix3d"),
        (t = localStorage.ix3d === "1"));
    } catch (a) {
      t = /[?&]v3d=1/.test(location.search);
    }
    return Fo ? !0 : t && Uo.indexOf(e) >= 0;
  }
  function Ro() {
    var e = Pa();
    if (!(!e || u(".v3b")) && Mo(e)) {
      var t = Ka();
      if (!(!t || !t[e] || !Oe[e] || !Le(e) || !aa[e] || t[e].t === "v")) {
        try {
          var a = document.createElement("canvas");
          if (!(a.getContext("webgl") || a.getContext("experimental-webgl"))) return;
        } catch (g) {
          return;
        }
        var o = u(".js-swiper-product");
        if (o) {
          var n = document.createElement("button");
          ((n.type = "button"),
            (n.className = "v3b"),
            (n.innerHTML =
              '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/></svg><span>Ver en 3D</span><small>Abrí puertas y cajones</small>'),
            o.parentNode.insertBefore(n, o.nextSibling));
          var i = null,
            d = null,
            l = null,
            c = !1,
            f = null,
            v = { z: /z[oó]calo/i, f: /flotante/i, l: /patas de acero/i, n: /sin patas|sobre el piso/i },
            s = function () {
              var g = Yt(e),
                V = {},
                A = y("select[name^='variation']").sort(function (U, B) {
                  return +(U.name.match(/\d+/) || [0])[0] - +(B.name.match(/\d+/) || [0])[0];
                });
              g.cols.forEach(function (U, B) {
                var j = A[B] && A[B].value;
                (j === "Gris" && (j = "Macadam"), (V[U.k] = U.o.indexOf(j) >= 0 ? j : null));
              });
              var x = (Fn[e] || "Blanco,Blanco").split(","),
                b = { cb: x[0], cf: x[1] || x[0], ct: x[2], ce: x[3] };
              if (
                (g.cols.forEach(function (U) {
                  V[U.k] || (V[U.k] = b[U.k] && U.o.indexOf(b[U.k]) >= 0 ? b[U.k] : U.o[0]);
                }),
                g.bases.length)
              ) {
                var k = A.map(function (U) {
                    return U.value;
                  }).join(" "),
                  w = /z[oó]calo/i.test(k)
                    ? "z"
                    : /flotante/i.test(k)
                      ? "f"
                      : /patas de acero/i.test(k)
                        ? "l"
                        : /sin patas|piso/i.test(k)
                          ? "n"
                          : (Oe[e] || {}).b || g.bases[0][1];
                (f && (w = f),
                  g.bases.some(function (U) {
                    return U[1] === w;
                  }) || (w = g.bases[0][1]),
                  (V.base = w));
              }
              return V;
            },
            r = function () {
              var g = t[e],
                V = kt(g, e),
                A = {};
              V.forEach(function (k) {
                A[k.k] = k.v;
              });
              var x = Oe[e] || {},
                b = A.W || (g.b ? g.b[0] : 0);
              return (
                y("select[name^='variation']").forEach(function (k) {
                  var w = (k.value || "").match(/^(\d)[.,](\d{2})\s?m$/) || (k.value || "").match(/^(\d{2,3})\s?cm$/);
                  w && (b = w[2] ? +(w[1] + w[2]) : +w[1]);
                }),
                [b, A.H || x.h || 45, A.D || x.d || (Le(e) === "panel" ? 0 : 35)]
              );
            },
            m = function () {
              var g = i && u(".v3m-bs", i);
              if (g) {
                var V = Yt(e);
                if (!V.bases.length) {
                  g.hidden = !0;
                  return;
                }
                var A = s().base;
                ((g.innerHTML = V.bases
                  .map(function (x) {
                    return (
                      '<button type="button" data-b="' +
                      x[1] +
                      '" class="' +
                      (x[1] === A ? "on" : "") +
                      '">' +
                      _(x[0].replace(/ \(.*$/, "")) +
                      "</button>"
                    );
                  })
                  .join("")),
                  y("button", g).forEach(function (x) {
                    x.addEventListener("click", function () {
                      var b = x.dataset.b,
                        k = !1;
                      (y("select[name^='variation']").forEach(function (w) {
                        var U = [].slice.call(w.options).find(function (B) {
                          return v[b] && v[b].test(B.value);
                        });
                        U &&
                          !k &&
                          ((k = !0),
                          (f = null),
                          (w.value = U.value),
                          w.dispatchEvent(new Event("change", { bubbles: !0 })),
                          window.jQuery && jQuery(w).trigger("change"));
                      }),
                        k || (f = b),
                        setTimeout(p, 80));
                    });
                  }));
              }
            },
            p = function () {
              if (d) {
                m();
                var g = i && u(".v3m-arbx", i);
                g && !g.hidden && ((g.hidden = !0), (g.innerHTML = ""));
                var V = r();
                d.set(e, V[0], V[1], V[2], s());
                var A = i && u(".v3m-op", i);
                A && (A.hidden = !0);
                var x = 0,
                  b = setInterval(function () {
                    var k = i && u(".v3m-op", i);
                    k && d.movers() > 0 ? ((k.hidden = !1), clearInterval(b)) : ++x > 40 && (k && (k.hidden = !0), clearInterval(b));
                  }, 250);
              }
            },
            h = function () {
              if (!i) {
                ((i = document.createElement("div")),
                  (i.className = "v3m"),
                  (i.innerHTML =
                    '<div class="v3m-bx" role="dialog" aria-label="Vista 3D"><div class="v3m-hd"><b>' +
                    _(((u("h1") || {}).textContent || "").trim()) +
                    '</b><button type="button" class="v3m-x" aria-label="Cerrar">×</button></div><div class="v3m-wr"><div class="v3m-st"></div><div class="v3m-bs"></div><div class="v3m-bt"><button type="button" class="v3m-op">Abrir puertas y cajones</button><button type="button" class="v3m-fr">Ver de frente</button><button type="button" class="v3m-ar" hidden>📱 Ver en tu casa</button></div><div class="v3m-arbx" hidden></div></div><p class="v3m-n">Arrastrá para girarlo. Medidas en cm. Imagen ilustrativa: detalles como manijas o terminaciones pueden variar.</p><a class="v3m-dz" href="/disena-tu-mueble/?m=' +
                    e +
                    '">¿Lo querés en otra medida? Diseñalo <i>→</i></a><button type="button" class="v3m-dz v3m-amb">Miralo en un ambiente con otros muebles <i>→</i></button></div>'),
                  document.body.appendChild(i),
                  (l = u(".v3m-st", i)),
                  u(".v3m-x", i).addEventListener("click", E),
                  i.addEventListener("click", function (w) {
                    w.target === i && E();
                  }),
                  document.addEventListener("keydown", function (w) {
                    w.key === "Escape" && i.classList.contains("on") && E();
                  }));
                var g = u(".v3m-op", i);
                g.addEventListener("click", function () {
                  ((c = !c),
                    (g.textContent = c ? "Cerrar puertas y cajones" : "Abrir puertas y cajones"),
                    g.classList.toggle("on", c),
                    d && d.open(c));
                });
                var V = u(".v3m-amb", i);
                V &&
                  V.addEventListener("click", function () {
                    (E(), window.ixAmb3d && ixAmb3d(e));
                  });
                var A = u(".v3m-ar", i),
                  x = u(".v3m-arbx", i);
                (Vo() && (A.hidden = !1),
                  A.addEventListener("click", function () {
                    x.hidden = !1;
                    var w = r();
                    wo(e, w[0], w[1], w[2], s(), x);
                    try {
                      ixTrack && ixTrack("ar_click");
                    } catch (U) {}
                  }));
                var b = u(".v3m-fr", i),
                  k = !1;
                b.addEventListener("click", function () {
                  ((k = !k), (b.textContent = k ? "Ver en 3D" : "Ver de frente"), d && (k ? d.view(0, 0.06) : d.view(0.42, 0.2)));
                });
              }
              if ((i.classList.add("on"), document.documentElement.classList.add("v3m-lock"), !d)) {
                ((l.innerHTML = '<div class="v3m-ld">Cargando 3D…</div>'),
                  (l.__fb = function () {
                    l.innerHTML = '<div class="v3m-ld">No pudimos cargar la vista 3D en este dispositivo.</div>';
                  }));
                try {
                  d = Qn(l);
                } catch (w) {
                  l.__fb();
                }
              }
              p();
            },
            E = function () {
              (i && i.classList.remove("on"), document.documentElement.classList.remove("v3m-lock"));
            };
          (n.addEventListener("click", h),
            y("select[name^='variation']").forEach(function (g) {
              g.addEventListener("change", function () {
                i && i.classList.contains("on") && setTimeout(p, 60);
              });
            }));
        }
      }
    }
  }
  function He(e, t) {
    t = t || {};
    try {
      if (window.gtag) window.gtag("event", e, t);
      else if (window.dataLayerTN) {
        var a = function () {
          window.dataLayerTN.push(arguments);
        };
        a("event", e, Object.assign({ send_to: "G-R80GLPTFXF" }, t));
      }
    } catch (o) {}
    try {
      window.fbq && window.fbq("trackCustom", e, t);
    } catch (o) {}
  }
  function Qo() {
    if (!window.__trk) {
      window.__trk = 1;
      var e = Pa();
      document.addEventListener(
        "click",
        function (t) {
          var a = t.target;
          if (!(!a || !a.closest)) {
            var o;
            (o = a.closest(".v3b"))
              ? He("ver_3d", { producto: e })
              : (o = a.closest(".v3m-op"))
                ? He("3d_abrir_puertas", { producto: e })
                : (o = a.closest(".v3m-bs button"))
                  ? He("3d_cambiar_base", { producto: e, base: o.textContent })
                  : (o = a.closest(".v3m-dz"))
                    ? He("3d_ir_disenador", { producto: e })
                    : (o = a.closest(".cmb-o"))
                      ? He("combo_cambiar_modelo", { combo: e, modelo: o.getAttribute("data-s") })
                      : (o = a.closest(".cmb-q button"))
                        ? He("combo_cambiar_cantidad", { combo: e })
                        : (o = a.closest(".cmb-up-b"))
                          ? He("sugerencia_mesas_agregar", { producto: e })
                          : (o = a.closest(".cmb-cart button"))
                            ? He("carrito_mesas_agregar", {})
                            : (o = a.closest(".cmb-mc a"))
                              ? He("sugerencia_comoda_click", { producto: e })
                              : (o = a.closest(".cbh-c"))
                                ? He("inicio_combo_click", { combo: (o.getAttribute("href") || "").split("/")[2] || "" })
                                : (o = a.closest(".cbh-all"))
                                  ? He("inicio_ver_combos", {})
                                  : (o = a.closest(".cb-it")) && u(".cb-ah", o)
                                    ? He("combinalo_mesa_click", { producto: e })
                                    : (o = a.closest(".js-addtocart")) &&
                                      u(".cmb-c") &&
                                      He("combo_agregar_carrito", {
                                        combo: e,
                                        modificado: document.body.classList.contains("cmb-mod") ? 1 : 0,
                                      });
          }
        },
        !0,
      );
    }
  }
  function Co() {
    var e = Pa();
    if (!(!at(ft, e) || u(".cmb-mc"))) {
      var t = u(".js-product-form");
      if (t) {
        var a =
            e === "mesa-de-luz-desayunador"
              ? "combo-dormitorio-comoda-8-cajones-1-40-mesas-de-luz-desayunador"
              : "combo-dormitorio-comoda-6-cajones-1-20-mesas-de-luz-3-cajones",
          o = document.createElement("div");
        ((o.className = "cmb-up cmb-mc"),
          (o.innerHTML =
            '<img src="' +
            Ha +
            aa["comoda-6-cajones-chico"][1] +
            '-240-0.webp" alt=""><div class="cmb-up-t"><b>¿Le sumás una cómoda?</b><span>Cómoda + 2 mesas de luz en los mismos colores: <strong>ahorrás $30.000</strong> pagando en efectivo. Elegís la cómoda y los colores.</span></div><a class="cmb-up-b" href="/productos/' +
            a +
            "/?ml=" +
            e +
            '">Armá tu combo →</a>'));
        var n = u("input.js-addtocart", t),
          i = n && n.parentElement && n.parentElement.parentElement;
        i && i.parentNode ? i.parentNode.insertBefore(o, i.nextSibling) : t.parentNode.insertBefore(o, t.nextSibling);
      }
    }
  }
  function jo(e, t) {
    var a = lo[e];
    if (!a || !t || !/combo-living-rack-34/.test(Pa())) return null;
    var o = a[t.option0];
    return o ? Ha + o : null;
  }
  function To(e, t) {
    return e && e.image_url ? "https:" + e.image_url.replace(/-\d+-\d+\.(webp|jpg|png)/, "-240-0.$1") : (t && t.img) || "";
  }
  function So(e, t, a) {
    return e
      .map(function (o) {
        return (
          '<button type="button" class="cmb-o' +
          (o[0] === t ? " on" : "") +
          '" data-k="' +
          a +
          '" data-s="' +
          o[0] +
          '"><img loading="lazy" src="' +
          Ha +
          (/\.\w+$/.test(o[3]) ? o[3] : o[3] + "-240-0.webp") +
          '" alt=""><span>' +
          _(o[1]) +
          (o[2] ? "<small>" + _(o[2]) + "</small>" : "") +
          "</span></button>"
        );
      })
      .join("");
  }
  var tn = { h30: [384296539, 1649282030, 3e4], h15: [384296587, 1649282237, 15e3], l30: [384296698, 1649282756, 3e4] };
  function at(e, t) {
    return e.some(function (a) {
      return a[0] === t;
    });
  }
  function Yn(e) {
    var t = 0,
      a = !1,
      o = !1,
      n = !1,
      mo = !1,
      ot = !1;
    e.forEach(function (l) {
      (at(ft, l[0]) && (t += l[1]),
        (at(Pn, l[0]) || at(On, l[0])) && (a = !0),
        /^rack-34(-|$)/.test(l[0]) && (o = !0),
        at(RAT, l[0]) && (n = !0),
        at(MOD, l[0]) && (mo = !0),
        (/^mesa-ratona-/.test(l[0]) || l[0] === "panel-9090") && (ot = !0));
    });
    var i = [];
    if (a) t >= 2 && i.push("h30");
    else for (var d = 0; d < Math.floor(t / 2); d++) i.push("h15");
    return (((o && n) || (mo && ot)) && i.push("l30"), i);
  }
  function Kn(e) {
    return e.reduce(function (t, a) {
      return t + tn[a][2];
    }, 0);
  }
  var nn = null;
  function yo() {
    if (!nn) {
      var e = u('script[src*="inefable-tienda@"]'),
        t = e ? e.src.replace(/ix(\.min)?\.js.*$/, "cmb.json") : "";
      nn = t
        ? fetch(t)
            .then(function (a) {
              return a.json();
            })
            .catch(function () {
              return null;
            })
        : Promise.resolve(null);
    }
    return nn;
  }
  function Lo(e, t, a) {
    if (!e || !e.p[t]) return null;
    var o = e.c,
      n = o.indexOf(a.cu),
      i = o.indexOf(a.fr);
    if (n < 0 || i < 0) return null;
    var d = e.p[t],
      l = d[1][n * 5 + i];
    return l == null || l < 0 ? null : Ha + d[0][l].replace(/\.(webp|jpg|png)$/, "-240-0.$1");
  }
  function qn(e, t) {
    return e && e.image_url ? "https:" + e.image_url.replace(/-\d+-\d+\.(webp|jpg|png)/, "-1024-1024.$1") : (t && t.img) || "";
  }
  function Do(e, t, a, o, n) {
    return new Promise(function (i) {
      var d = function (l) {
        return new Promise(function (c) {
          var f = new Image();
          ((f.crossOrigin = "anonymous"),
            (f.onload = function () {
              c(f);
            }),
            (f.onerror = function () {
              c(null);
            }),
            (f.src = l));
        });
      };
      Promise.all([d(e), d(t)]).then(function (l) {
        try {
          var c = document.createElement("canvas");
          c.width = c.height = 1080;
          var f = c.getContext("2d"),
            v = function (r, m, p, h, E) {
              if (!r) {
                ((f.fillStyle = "#efe7dc"), f.fillRect(m, p, h, E));
                return;
              }
              var g = Math.max(h / r.width, E / r.height),
                V = h / g,
                A = E / g;
              f.drawImage(r, (r.width - V) / 2, (r.height - A) / 2, V, A, m, p, h, E);
            };
          ((f.fillStyle = "#fff"),
            f.fillRect(0, 0, 1080, 1080),
            v(l[0], 0, 0, 1080, 630),
            v(l[1], 0, 630, 450, 450),
            (f.fillStyle = "#f6efe7"),
            f.fillRect(450, 630, 630, 450),
            (f.fillStyle = "#9b7b5c"),
            (f.font = "600 22px Montserrat, Arial, sans-serif"),
            f.fillText("TU COMBO", 495, 720));
          var s = function (r, m) {
            var p = 46;
            do ((f.font = "700 " + p + "px Montserrat, Arial, sans-serif"), p--);
            while (f.measureText(r).width > 545 && p > 20);
            f.fillText(r, 495, m);
          };
          ((f.fillStyle = "#1d1d1d"),
            s(o, 790),
            s(n, 848),
            (f.fillStyle = "#666"),
            (f.font = "400 24px Montserrat, Arial, sans-serif"),
            f.fillText("En los mismos colores", 495, 920),
            f.fillText("Se entregan armados", 495, 958),
            a > 1 &&
              ((f.fillStyle = "rgba(20,20,20,.85)"),
              f.beginPath(),
              f.roundRect ? f.roundRect(20, 1014, 84, 46, 23) : f.rect(20, 1014, 84, 46),
              f.fill(),
              (f.fillStyle = "#fff"),
              (f.font = "700 24px Montserrat, Arial, sans-serif"),
              f.fillText("x " + a, 42, 1046)),
            i(c.toDataURL("image/jpeg", 0.86)));
        } catch (r) {
          i(null);
        }
      });
    });
  }
  function Xo() {
    var e = Pa(),
      t = qa[e];
    if (!(!t || u(".cmb-inc"))) {
      var a = u(".js-product-form");
      if (a) {
        var o = /^par-de-mesas/.test(e),
          n = o || /^combo-dormitorio/.test(e),
          lv = /^combo-living/.test(e),
          i = t.map(function (S) {
            return S.slice();
          }),
          d = {},
          l = function () {
            return i.reduce(function (S, z) {
              return S + z[1];
            }, 0);
          },
          c = -1;
        i.forEach(function (S, z) {
          at(ft, S[0]) && (c = z);
        });
        var f = (location.search.match(/[?&]ml=([\w-]+)/) || [])[1];
        n && c >= 0 && f && at(ft, f) && (i[c][0] = f);
        var v = /^cama-/.test(i[0][0]),
          s = document.createElement("div");
        s.className = "cmb-inc cmb-c";
        var r = i.map(function (S, z) {
            return n ? (z === c ? ft : z === 0 && !o ? (v ? On : Pn) : null) : at(MOD, S[0]) ? MOD : at(RAT, S[0]) ? RAT : null;
          }),
          m = function (S) {
            return lv ? (at(MOD, i[S][0]) ? "Módulo" : at(RAT, i[S][0]) ? "Mesa ratona" : "") : S === c ? "Mesas de luz" : v ? "Cama box" : /^comoda-/.test(i[S][0]) ? "Cómoda" : "";
          };
        ((s.innerHTML =
          "<b>" +
          (o ? "Elegí el modelo" : n || lv ? "Armá tu combo" : "Incluye") +
          "</b>" +
          i
            .map(function (S, z) {
              return (
                '<div class="cmb-ln" data-i="' +
                z +
                '"><img alt=""><div class="cmb-ln-t"><small>' +
                m(z) +
                "</small><span></span></div>" +
                (z === c && !o && n
                  ? '<div class="cmb-q"><button type="button" data-d="-1" aria-label="Menos">−</button><em></em><button type="button" data-d="1" aria-label="Más">+</button></div>'
                  : o && z === c
                    ? '<div class="cmb-q cmb-q2"><em>x 2</em></div>'
                    : n || lv || !r[z]
                      ? ""
                      : '<div class="cmb-q cmb-q2"><em>x ' + S[1] + "</em></div>") +
                (r[z] ? '<button type="button" class="cmb-ch">Cambiar</button>' : "") +
                "</div>" +
                (r[z] ? '<div class="cmb-os' + (r[z] === MOD ? " cmb-os4" : "") + '" data-k="' + z + '" hidden>' + So(r[z], S[0], z) + "</div>" : "")
              );
            })
            .join("") +
          '<small class="cmb-nt">Todos en los mismos colores · Se entregan armados.</small>'),
          a.parentNode.insertBefore(s, a));
        var p = u(".js-price-container"),
          h = document.createElement("div");
        ((h.className = "cmb-pr"), p ? p.parentNode.insertBefore(h, p.nextSibling) : s.insertAdjacentElement("afterbegin", h));
        var E = function () {
            return i.some(function (S, z) {
              return S[0] !== t[z][0] || S[1] !== t[z][1];
            });
          },
          g = null,
          V = [];
        (function () {
          var S = y("p strong, h2, h3").filter(function (z) {
            return !s.contains(z) && /^(Incluye|Características|Medidas)/i.test(z.textContent.trim());
          });
          S.forEach(function (z) {
            var R = z.tagName === "STRONG" ? z.closest("p") : z;
            if (R) {
              var C = R.nextElementSibling;
              (V.push(R), C && C.tagName === "UL" && V.push(C), (g = g || R.parentNode));
            }
          });
        })();
        var A = null,
          x = function (S, z) {
            (V.forEach(function (R) {
              R.style.display = S ? "none" : "";
            }),
              g &&
                (S
                  ? (A || ((A = document.createElement("p")), (A.className = "cmb-dn"), g.insertBefore(A, V[0] || null)),
                    (A.innerHTML =
                      "<strong>Tu combo</strong><br>" +
                      i
                        .map(function (R) {
                          var C = d[R[0]];
                          return C ? R[1] + ' x <a href="' + C.url + '">' + _(C.name) + "</a>" : "";
                        })
                        .join("<br>") +
                      "<br><small>Las medidas y características de cada mueble están en su ficha.</small>"),
                    (A.style.display = ""))
                  : A && (A.style.display = "none")));
          },
          h1 = u("h1.js-product-name") || u("h1"),
          h0 = h1 && h1.textContent,
          // el título sigue a lo elegido (solo combos de living)
          tit = function (S, z) {
            if (h1) h1.textContent = S ? "Combo Living: " + z.map(function (R) { return R.name; }).join(" + ") : h0;
          },
          b = null,
          k = null,
          w = 0,
          U = null,
          B = !1,
          j = function (S) {
            return (S.getAttribute("src") || "") + " " + (S.getAttribute("srcset") || "") + " " + (S.getAttribute("data-srcset") || "");
          },
          W = function (S, z) {
            U === null &&
              (U = y(".js-swiper-product img, .js-product-slide img").filter(function (F) {
                return /\/combo-\d{6,}-/.test(j(F));
              }));
            var R = U.length > 0;
            if (!R) {
              if (!b) {
                if (((b = u(".js-swiper-product .swiper-slide img") || u(".js-product-slide img")), !b)) return;
                k = [b.getAttribute("src"), b.getAttribute("srcset"), b.getAttribute("data-srcset")];
              }
              if (!S) {
                (b.setAttribute("src", k[0] || ""), k[1] && b.setAttribute("srcset", k[1]), k[2] && b.setAttribute("data-srcset", k[2]));
                return;
              }
            }
            var C = ++w,
              L = d[i[0][0]],
              kk = lv ? 1 : c,
              P = d[i[kk][0]];
            if (!(!L || !P)) {
              var he = La(L, z, null, null, i[0][2]),
                xe = La(P, z, null, null, i[kk][2]),
                Fe = o ? i[c][1] + " mesas de luz" : L.name.replace(/(\d)\.(\d+)\s?m$/i, "$1,$2 m"),
                oe = lv ? "+ " + P.name : o ? P.name.replace(/^Mesa de Luz\s*/i, "") : "+ " + i[c][1] + " " + (i[c][1] > 1 ? "mesas de luz" : "mesa de luz"),
                G = B;
              ((B = !0),
                Do(qn(he, L), qn(xe, P), i[kk][1], Fe, oe).then(function (F) {
                  if (!(!F || C !== w)) {
                    var M = R ? U : [b];
                    M.forEach(function (te) {
                      (te.removeAttribute("srcset"),
                        te.removeAttribute("data-srcset"),
                        te.setAttribute("src", F),
                        te.classList.remove("lazyload"),
                        te.classList.add("lazyloaded"));
                    });
                    var H = u(".js-swiper-product");
                    try {
                      if (H && H.swiper) {
                        if (!R) H.swiper.slideTo(0);
                        else if (G) {
                          var I = M[0].closest(".swiper-slide"),
                            q = I ? +(I.getAttribute("data-swiper-slide-index") || -1) : -1;
                          (q < 0 && I && (q = [].indexOf.call(I.parentNode.children, I)),
                            q >= 0 && (H.swiper.params.loop ? H.swiper.slideToLoop(q) : H.swiper.slideTo(q)));
                        }
                      }
                    } catch (te) {}
                  }
                }));
            }
          },
          N = function () {
            var S = Mt(),
              z = i.map(function (oe) {
                return d[oe[0]];
              });
            if (
              z.some(function (oe) {
                return !oe;
              })
            ) {
              h.textContent = "Calculando…";
              return;
            }
            var R = 0,
              C = 0;
            i.forEach(function (oe, G) {
              var F = z[G],
                M = La(F, S, null, null, oe[2]);
              ((R += M.price_number * oe[1]), (C += Aa(M) * oe[1]));
              var H = u('.cmb-ln[data-i="' + G + '"]', s);
              if (H) {
                ((u("img", H).src = jo(oe[0], M) || To(M, F)),
                  (u(".cmb-ln-t span", H).innerHTML = _(F.name) + (M.__ok ? "" : " <i>(consultá este color)</i>")));
                var I = u(".cmb-q em", H);
                I && !u(".cmb-q2", H) && (I.textContent = oe[1]);
              }
            });
            var L = Kn(Yn(i)),
              P = E();
            (document.body.classList.add("cmb-mod"),
              (h.innerHTML = L
                ? '<span class="cmb-ah">Ahorrás ' +
                  ke(L) +
                  (o ? " por llevar 2 o más mesas de luz" : " por comprar el combo") +
                  "</span><small>Pagando en efectivo. Con tarjeta no aplica este ahorro.</small>"
                : ""));
            var he = u("#price_display");
            (he && (he.textContent = ke(R)),
              y(".js-payment-discount-price-product")
                .filter(function (oe) {
                  return !oe.closest(".js-item-product");
                })
                .forEach(function (oe) {
                  oe.textContent = ke(C - L) + " ";
                }));
            var xe = u(".dsb-p b");
            xe && (xe.textContent = ke(C - L));
            var Fe = u(".sb-p b");
            (Fe && (Fe.textContent = ke(C - L)),
              yo().then(function (oe) {
                oe &&
                  y(".cmb-o", s).forEach(function (G) {
                    var F = Lo(oe, G.getAttribute("data-s"), S),
                      M = u("img", G);
                    F && M && M.getAttribute("src") !== F && M.setAttribute("src", F);
                  });
              }),
              (n || lv) && (W(P, S), x(P, z)),
              lv && tit(P, z));
          },
          X = function (S) {
            return d[S]
              ? Promise.resolve(d[S])
              : en(S).then(function (z) {
                  return (z && (d[S] = z), z);
                });
          };
        (Promise.all(
          i.map(function (S) {
            return X(S[0]);
          }),
        ).then(N),
          y("select[name^='variation']").forEach(function (S) {
            S.addEventListener("change", function () {
              (setTimeout(N, 60), setTimeout(N, 400));
            });
          }),
          y(".cmb-ch", s).forEach(function (S) {
            S.addEventListener("click", function () {
              var z = S.closest(".cmb-ln").getAttribute("data-i"),
                R = u('.cmb-os[data-k="' + z + '"]', s),
                C = R.hidden;
              (y(".cmb-os", s).forEach(function (L) {
                L.hidden = !0;
              }),
                y(".cmb-ch", s).forEach(function (L) {
                  L.textContent = "Cambiar";
                }),
                (R.hidden = !C),
                (S.textContent = C ? "Cerrar" : "Cambiar"));
            });
          }),
          y(".cmb-o", s).forEach(function (S) {
            S.addEventListener("click", function () {
              var z = +S.getAttribute("data-k"),
                R = S.getAttribute("data-s");
              y('.cmb-o[data-k="' + z + '"]', s).forEach(function (L) {
                L.classList.toggle("on", L === S);
              });
              var C = S.closest(".cmb-os");
              ((C.hidden = !0),
                y(".cmb-ch", s).forEach(function (L) {
                  L.textContent = "Cambiar";
                }),
                i[z][0] !== R &&
                  ((i[z][0] = R),
                  (h.textContent = "Calculando…"),
                  X(R)
                    .then(N)
                    .catch(function () {
                      ht("No se pudo cargar ese modelo. Probá de nuevo.");
                    })));
            });
          }),
          y(".cmb-q button", s).forEach(function (S) {
            S.addEventListener("click", function () {
              var z = i[c][1] + +S.getAttribute("data-d");
              z < 1 || z > 4 || ((i[c][1] = z), N());
            });
          }));
        var Z = function (S) {
            (S.preventDefault(), S.stopPropagation(), S.stopImmediatePropagation && S.stopImmediatePropagation());
            var z = Mt();
            if (
              !i.some(function (C) {
                return !d[C[0]];
              })
            ) {
              $a(T, "Agregando…");
              var R = i.map(function (C) {
                var L = d[C[0]],
                  P = La(L, z, null, null, C[2]);
                return [L.id, P.id, C[1]];
              });
              an(R)
                .then(function () {
                  location.href = "/comprar/";
                })
                .catch(function () {
                  ($a(T), ht("No se pudo agregar. Probá de nuevo o escribinos por WhatsApp."));
                });
            }
          },
          T = u("input.js-addtocart", a) || u(".js-addtocart", a);
        (T && T.addEventListener("click", Z, !0), a.addEventListener("submit", Z, !0));
      }
    }
  }
  function $n() {
    return y(".js-cart-item")
      .map(function (e) {
        var t = u("input.js-cart-quantity-input,input[type=number],input[name^='quantity']", e);
        return e.getAttribute("data-item-id") + ":" + (t ? t.value : 1);
      })
      .join(",");
  }
  function No() {
    if (/^\/comprar\/?$/.test(location.pathname)) {
      var e = $n(),
        t = !1;
      ixVigilar(function () {
        !t &&
          $n() !== e &&
          ((t = !0),
          setTimeout(function () {
            location.reload();
          }, 900));
      }, { cada: 700 });
      var a = y(".js-cart-item"),
        o = function (A) {
          var x = u("a[href*='/productos/']", A);
          return (x && (x.getAttribute("href").match(/\/productos\/([^/?#]+)/) || [])[1]) || "";
        },
        n = function (A) {
          var x = u("input.js-cart-quantity-input,input[type=number],input[name^='quantity']", A);
          return (x && +x.value) || 1;
        },
        i = function (A) {
          return (u("[data-component='name.short-variant-name']", A) || {}).textContent || "";
        },
        d = {},
        l = {},
        c = [],
        f = [];
      a.forEach(function (A) {
        var x = o(A),
          b = A.getAttribute("data-item-id"),
          k = ((u(".cart-item-name", A) || {}).textContent || "").trim(),
          w = /^Ahorro por combo living/i.test(k)
            ? "l30"
            : /^Ahorro por combo/i.test(k)
              ? "h30"
              : /^Ahorro por mesas de luz/i.test(k)
                ? "h15"
                : null;
        if (w) {
          (A.classList.add("cx-ah"), d[w] ? f.push(b) : ((d[w] = b), (l[w] = n(A))));
          return;
        }
        var riv = /Riviera/.test(i(A));
        (/^rack-34(-|$)/.test(x) && !riv) || (x === "panel-9090" && !/65/.test(i(A))) || c.push([at(RAT, x) && !riv ? "mesa-ratona-otro-color" : x, n(A)]);
      });
      var v = Yn(c),
        s = {};
      v.forEach(function (A) {
        s[A] = (s[A] || 0) + 1;
      });
      var r = Object.keys(d),
        m = r
          .filter(function (A) {
            return s[A] !== l[A];
          })
          .map(function (A) {
            return d[A];
          })
          .concat(f),
        p =
          f.length || m.length
            ? []
            : Object.keys(s).filter(function (A) {
                return !d[A];
              }),
        h = 0;
      try {
        h = +sessionStorage.ixah || 0;
      } catch (A) {}
      if ((p.length || m.length) && h < 4) {
        try {
          sessionStorage.ixah = h + 1;
        } catch (A) {}
        var E = p.map(function (A) {
          return st(tn[A][0], tn[A][1], s[A]);
        });
        (m.forEach(function (A, x) {
          setTimeout(function () {
            try {
              LS.removeItem(+A);
            } catch (b) {}
          }, x * 1500);
        }),
          Promise.all(E).then(function () {
            setTimeout(
              function () {
                location.reload();
              },
              m.length ? 1500 * m.length + 800 : 200,
            );
          }));
        return;
      }
      try {
        sessionStorage.ixah = 0;
      } catch (A) {}
      var g = Kn(
        v.filter(function (A) {
          return d[A] && l[A] === s[A];
        }),
      );
      if (
        (y(".cx-ah").forEach(function (A) {
          var x = (u(".cart-item-name", A) || {}).textContent || "",
            b = x.match(/\$\s?([\d.]+)/),
            k = b ? +b[1].replace(/\./g, "") * n(A) : 0;
          y("span,div,strong,p", A).forEach(function (w) {
            !w.children.length && /^\$\s?0(,00)?$/.test(w.textContent.trim()) && (w.textContent = (k ? "−" + ke(k) : "") + " en efectivo");
          });
        }),
        !!g)
      ) {
        var V = function () {
          var A = u(".js-payment-discount-price-cart");
          if (A && A.textContent !== A.getAttribute("data-ixs")) {
            var x = parseFloat(A.textContent.replace(/[^\d,]/g, "").replace(",", ".")) || 0,
              b = ke(Math.max(0, x - g));
            ((A.textContent = b), A.setAttribute("data-ixs", b));
          }
          var k = u(".ef");
          k &&
            !u(".cmb-ahn") &&
            k.insertAdjacentHTML(
              "afterend",
              '<div class="cmb-ahn">Incluye el <b>ahorro por combo de ' +
                ke(g) +
                "</b> (solo pagando en efectivo; se descuenta al abonar).</div>",
            );
        };
        ixVigilar(V);
      }
    }
  }
  function Ho() {
    var e = Pa();
    if (!(!/^comoda-/.test(e) || /-en-stock/.test(e) || qa[e] || u(".cmb-up"))) {
      var t = u(".js-product-form");
      if (t && !window.__ixUp) {
        window.__ixUp = 1;
        // La mesa de luz del combo se pide cuando el botón de comprar está por verse (22/12/2026).
        // Su lugar se reserva desde el principio, para que quede en el mismo orden que los otros avisos.
        var i = document.createElement("div");
        i.className = "cmb-up";
        i.style.display = "none";
        var d = u("input.js-addtocart", t),
          l = d && d.parentElement && d.parentElement.parentElement;
        l && l.parentNode ? l.parentNode.insertBefore(i, l.nextSibling) : t.parentNode.insertBefore(i, t.nextSibling);
        ixCerca(t, function () {
        var a = Wn(e),
          o = wa(document, location.pathname);
        o &&
          en(a.ml).then(function (n) {
            if (n) {
              i.style.display = "";
              var c = function () {
                var f = Mt(),
                  v = La(n, f.cu, f.fr, f.tele),
                  s = Aa(v) * 2;
                ((i.innerHTML =
                  '<img src="' +
                  _(v && v.image_url ? "https:" + v.image_url.replace(/-\d+-\d+\.(webp|jpg|png)/, "-240-0.$1") : n.img) +
                  '" alt=""><div class="cmb-up-t"><b>Sumá 2 ' +
                  _(In(n.name)) +
                  " en el mismo color</b><span>+" +
                  ke(s - 3e4) +
                  " en efectivo las dos (ahorrás $30.000 por el combo)" +
                  (a.combo ? ' · <a href="/productos/' + a.combo + '/">Ver el combo</a>' : "") +
                  '</span></div><button type="button" class="cmb-up-b">Agregar cómoda + 2 mesas de luz</button>'),
                  (u(".cmb-up-b", i).onclick = function () {
                    var r = this,
                      m = Mt(),
                      p = La(o, m.cu, m.fr, m.tele),
                      h = La(n, m.cu, m.fr, m.tele),
                      E = u("input[name='variant_id'],input[name='variation_id']", t);
                    ($a(r, "Agregando…"),
                      an([
                        [o.id, p.id, 1],
                        [n.id, h.id, 2],
                      ])
                        .then(function () {
                          location.href = "/comprar/";
                        })
                        .catch(function () {
                          ($a(r), ht("No se pudo agregar. Probá de nuevo."));
                        }));
                  }));
              };
              (c(),
                y("select[name^='variation']").forEach(function (f) {
                  f.addEventListener("change", function () {
                    setTimeout(c, 50);
                  });
                }));
            }
          });
        }, 300);
      }
    }
  }
  function zo() {
    if (!(!/^\/comprar\/?$/.test(location.pathname) || u(".cmb-cart"))) {
      var e = y(".js-cart-item");
      if (e.length) {
        var t = function (c) {
            var f = u("a[href*='/productos/']", c);
            return f ? f.getAttribute("href") : "";
          },
          a = e.some(function (c) {
            return /\/productos\/mesa-de-luz/.test(t(c));
          });
        if (!a) {
          var o = e.find(function (c) {
            var f = t(c).match(/\/productos\/(comoda-[^/?]+)/);
            return f && !/-en-stock/.test(f[1]) && !qa[f[1]];
          });
          if (o) {
            var n = t(o).match(/\/productos\/(comoda-[^/?]+)/)[1],
              i = (u("[data-component='name.short-variant-name']", o) || {}).textContent || "",
              d = i
                .replace(/[()]/g, "")
                .split(",")
                .map(function (c) {
                  return c.trim();
                }),
              l = Wn(n);
            en(l.ml).then(function (c) {
              if (!(!c || u(".cmb-cart"))) {
                var f = La(c, d[0], d[1], /telesc/i.test(i)),
                  v = Aa(f) * 2,
                  s = document.createElement("div");
                ((s.className = "cmb-cart"),
                  (s.innerHTML =
                    '<img src="' +
                    _(f && f.image_url ? "https:" + f.image_url.replace(/-\d+-\d+\.(webp|jpg|png)/, "-240-0.$1") : c.img) +
                    '" alt=""><div><b>¿Le sumás las mesas de luz?</b><span>2 ' +
                    _(In(c.name)) +
                    " en " +
                    _(
                      d
                        .slice(0, 2)
                        .join(" / ")
                        .replace(/Macadam/g, "Gris"),
                    ) +
                    " · +" +
                    ke(v - 3e4) +
                    ' en efectivo (ahorrás $30.000 por el combo)</span></div><button type="button">Agregar las 2</button>'));
                var r = e[e.length - 1];
                (r.parentNode.insertBefore(s, r.nextSibling),
                  (u("button", s).onclick = function () {
                    var m = this;
                    ($a(m, "Agregando…"),
                      st(c.id, f.id, 2)
                        .then(function () {
                          location.reload();
                        })
                        .catch(function () {
                          $a(m);
                        }));
                  }));
              }
            });
          }
        }
      }
    }
  }
  var er = {
      ig: "https://instagram.com/inefable.muebles",
      tt: "https://www.tiktok.com/@inefablemuebles",
      fb: "https://www.facebook.com/muebles.inefable",
      wa: "https://wa.me/5491124684500?text=%C2%A1Hola!%20Tengo%20una%20consulta.",
    },
    Po =
      '<svg viewBox="0 0 448 512"><path d="M448 209.9a210 210 0 0 1-122.8-39.2v178.7A162.6 162.6 0 1 1 185 188.3v89.9a74.6 74.6 0 1 0 52.2 71.2V0h88a121 121 0 0 0 1.9 22.2A122.2 122.2 0 0 0 381 102.4a121.4 121.4 0 0 0 67 20.1z"/></svg>',
    Oo =
      '<svg viewBox="0 0 320 512"><path d="M279.1 288l14.2-92.7h-88.9v-60.1c0-25.4 12.4-50.1 52.2-50.1h40.4V6.3S260.4 0 225.4 0c-73.2 0-121.1 44.4-121.1 124.7v70.6H22.9V288h81.4v224h100.2V288z"/></svg>',
    Io =
      '<svg viewBox="0 0 512 512"><path d="M48 96h416a32 32 0 0 1 32 32v256a32 32 0 0 1-32 32H48a32 32 0 0 1-32-32V128a32 32 0 0 1 32-32zm8 48v8l200 132 200-132v-8zm400 64L265 334a16 16 0 0 1-18 0L56 208v160h400z"/></svg>',
    Wo =
      '<svg viewBox="0 0 384 512"><path d="M192 0C86 0 0 84 0 188c0 136 192 324 192 324s192-188 192-324C384 84 298 0 192 0zm0 268a80 80 0 1 1 0-160 80 80 0 0 1 0 160z"/></svg>';
  function ar() {
    var e = u("footer");
    if (!(!e || u(".ftn", e))) {
      var t = y(".footer-menu-link", e);
      if (t.length) {
        var a = u(".social-footer svg", e),
          o = u('a[href*="wa.me"] svg'),
          n = function (E) {
            return E ? E.outerHTML.replace(/ class="[^"]*"/, "") : "";
          },
          i = /como-comprar|preguntas-frecuentes|materiales|cambios-y-devoluciones|\/blog\/?$/,
          d = [],
          l = [];
        if (
          (t.forEach(function (E) {
            var g = E.getAttribute("href") || "",
              V = E.textContent.trim();
            /black-friday/.test(g) || (i.test(g) ? l : d).push([g, V]);
          }),
          !d.some(function (E) {
            return /combos/.test(E[0]);
          }))
        ) {
          var c = 0;
          (d.forEach(function (E, g) {
            /linea-/.test(E[0]) && (c = g + 1);
          }),
            d.splice(c, 0, ["/combos-ltm0n/", "Combos"]));
        }
        var f = function (E) {
            return '<li><a href="' + E[0] + '">' + E[1] + "</a></li>";
          },
          v = [
            ["ig", "Instagram", n(a)],
            ["tt", "TikTok", Po],
            ["fb", "Facebook", Oo],
            ["wa", "WhatsApp", n(o)],
          ]
            .filter(function (E) {
              return er[E[0]] && E[2];
            })
            .map(function (E) {
              return (
                '<a class="ftn-s ftn-' +
                E[0] +
                '" href="' +
                er[E[0]] +
                '" target="_blank" rel="noopener" aria-label="' +
                E[1] +
                ' de Inefable">' +
                E[2] +
                "</a>"
              );
            })
            .join(""),
          s = u(".logo-img"),
          r = document.createElement("div");
        ((r.className = "ftn"),
          (r.innerHTML =
            '<div class="container"><div class="ftn-g"><div class="ftn-b">' +
            (s
              ? '<a href="/" class="ftn-lg"><img src="' +
                (s.currentSrc || s.src) +
                '" alt="Inefable Muebles" width="120" height="120" loading="lazy"></a>'
              : "") +
            '<p>Muebles de melamina en el color y la medida que elijas. Te los entregamos armados en CABA y GBA.</p><div class="ftn-so">' +
            v +
            '</div></div><div class="ftn-c"><h4>Tienda</h4><ul>' +
            d.map(f).join("") +
            '</ul></div><div class="ftn-c"><h4>Ayuda</h4><ul>' +
            l.map(f).join("") +
            '</ul></div><div class="ftn-c ftn-k"><h4>Contacto</h4><ul><li><a href="https://wa.me/5491124684500" target="_blank" rel="noopener">' +
            n(o) +
            '11 2468-4500</a></li><li><a href="mailto:inefablemueble@gmail.com">' +
            Io +
            "inefablemueble@gmail.com</a></li><li><span>" +
            Wo +
            'Zona Sur, Buenos Aires</span></li></ul><div class="ftn-nw"><h4>Novedades y promos</h4></div></div></div></div>'));
        var m = u(".js-newsletter form", e);
        if (m) u(".ftn-nw", r).appendChild(m);
        else {
          var p = u(".ftn-nw", r);
          p.parentNode.removeChild(p);
        }
        var h = u(".container.py-md-3", e) || u(".container", e);
        (e.insertBefore(r, h),
          e.classList.add("ftx"),
          e.addEventListener("click", function (E) {
            var g = E.target.closest && E.target.closest(".ftn-s");
            if (g)
              try {
                He("footer_red_social", { red: g.className.replace(/.*ftn-/, "") });
              } catch (V) {}
          }));
      }
    }
  }
  function tr(e) {
    return /^(comoda|chifonier|mesa-de-luz|botinero|placard|modelo-|cama|respaldo|baulera|combo-dormitorio|par-de-mesas)/.test(e)
      ? "dorm"
      : /^(rack|modulo|panel|estante|mesa-ratona|combo-living)/.test(e)
        ? "liv"
        : /^(vajillero|barra|mesa)/.test(e)
          ? "coc"
          : "est";
  }
  function Go() {
    var e = location.pathname.match(/\/productos\/([^\/]+)/);
    if (!(!e || u(".prv"))) {
      var t = e[1],
        a = u('script[src*="inefable-tienda@"]');
      if (a) {
        var o = t.indexOf("combo-") === 0 || t === "par-de-mesas";
        fetch(a.src.replace(/ix(\.min)?\.js.*$/, "rv.json"))
          .then(function (n) {
            return n.json();
          })
          .then(function (n) {
            if (!u(".prv")) {
              var i = tr(t),
                her = t === "modulo-moderno-1-60" ? "modulo-moderno-chico" : t === "modulo-moderno-2-00" ? "modulo-moderno-2-40" : /^rack-34-/.test(t) ? "rack-34" : "",
                d = function (E) {
                  return String(E).replace(/[&<>"]/g, function (g) {
                    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[g];
                  });
                },
                l = n.v
                  .map(function (E) {
                    var g = E.p.length > 0,
                      V = g ? E.ps === t || E.ps === her : E.m.indexOf(t) >= 0 || E.m.indexOf(her) >= 0,
                      A = g && E.ps ? tr(E.ps) === i : E.f.indexOf(i) >= 0,
                      x =
                        (g ? 1e4 : 0) +
                        (V && (!g || !E.ps || E.ps === t || E.ps === her) ? 1e3 : 0) +
                        (E.ps === t ? 500 : 0) +
                        (A ? 200 : 0) +
                        Math.min(40, E.t.length / 10);
                    return { v: E, ex: V, ph: g, sc: x };
                  })
                  .filter(function (E) {
                    return E.v.t || E.ph;
                  })
                  .sort(function (E, g) {
                    return g.sc - E.sc;
                  }),
                c = l
                  .filter(function (E) {
                    return E.ph;
                  })
                  .slice(0, 16),
                f = [];
              l = c.concat(f);
              var v = l.filter(function (E) {
                  return E.ex;
                }).length,
                s = function (E) {
                  return "★★★★★".slice(0, E) + "☆☆☆☆☆".slice(0, 5 - E);
                },
                r = function (E, g) {
                  var V = E.v,
                    A =
                      V.ps && E.ph
                        ? V.ps === t
                          ? '<span class="prv-b">✓ Compró este modelo</span>'
                          : n.nm[V.ps]
                            ? '<a class="prv-b prv-bo" href="/productos/' + V.ps + '/">Compró: ' + d(n.nm[V.ps]) + "</a>"
                            : ""
                        : E.ex
                          ? '<span class="prv-b">✓ Compró este modelo</span>'
                          : "";
                  return (
                    '<div class="prv-c' +
                    (E.ph ? "" : " prv-q") +
                    '">' +
                    (E.ph
                      ? '<button class="prv-im" data-i="' +
                        g +
                        '" aria-label="Ver fotos"><img src="' +
                        V.p[0] +
                        '=w640"' +
                        (V.o ? ' style="object-position:50% ' + V.o + '%"' : "") +
                        ' alt="Foto de ' +
                        d(V.n) +
                        '" loading="lazy">' +
                        (V.p.length > 1 ? "<span>+" + (V.p.length - 1) + "</span>" : "") +
                        "</button>"
                      : '<div class="prv-qt"><span>“</span><p>' + d(V.t) + "</p></div>") +
                    '<div class="prv-bd"><div class="prv-st">' +
                    s(V.s) +
                    "</div>" +
                    (V.t && E.ph ? '<p class="prv-tx">' + d(V.t) + '</p><button class="prv-mo">Ver más</button>' : "") +
                    '<div class="prv-ft"><b>' +
                    d(V.n) +
                    "</b><small>" +
                    d(V.w) +
                    " · Google</small></div>" +
                    A +
                    "</div></div>"
                  );
                },
                m = document.createElement("section");
              ((m.className = "prv"),
                (m.innerHTML =
                  '<div class="container"><div class="prv-hd"><div><h3>Opiniones de clientes</h3><p>Reseñas reales de clientes de Inefable</p></div><a class="prv-g" href="' +
                  n.u +
                  '" target="_blank" rel="noopener"><b>' +
                  String(n.r).replace(".", ",") +
                  "</b><span><i>★★★★★</i>" +
                  n.c +
                  ' reseñas en Google</span></a></div><div class="prv-row">' +
                  l.map(r).join("") +
                  '</div><a class="prv-all" href="' +
                  n.u +
                  '" target="_blank" rel="noopener">Ver todas las reseñas en Google →</a></div>'));
              var p = u("section.rw");
              if (p) (p.parentNode.insertBefore(m, p), (p.style.display = "none"));
              else {
                var h = u("footer");
                if (!h) return;
                h.parentNode.insertBefore(m, h);
              }
              (y(".prv-tx", m).forEach(function (E) {
                E.scrollHeight <= E.clientHeight + 2 && (E.nextSibling.style.display = "none");
              }),
                m.addEventListener("click", function (E) {
                  var g = E.target.closest ? E.target : null;
                  if (g) {
                    var V = g.closest(".prv-mo");
                    if (V) {
                      var A = V.previousSibling;
                      (A.classList.toggle("on"), (V.textContent = A.classList.contains("on") ? "Ver menos" : "Ver más"));
                      return;
                    }
                    var x = g.closest(".prv-im");
                    if (x) {
                      var b = l[+x.getAttribute("data-i")].v,
                        k = 0,
                        w = document.createElement("div");
                      w.className = "prv-lb";
                      var U = function () {
                        w.innerHTML =
                          '<img src="' +
                          b.p[k] +
                          '=w1400" alt=""><button class="prv-x" aria-label="Cerrar">×</button>' +
                          (b.p.length > 1
                            ? '<button class="prv-pv" aria-label="Anterior">‹</button><button class="prv-nx" aria-label="Siguiente">›</button>'
                            : "") +
                          '<div class="prv-cp">' +
                          d(b.n) +
                          " · " +
                          s(b.s) +
                          "</div>";
                      };
                      (U(),
                        w.addEventListener("click", function (B) {
                          var j = B.target;
                          j.classList.contains("prv-nx")
                            ? ((k = (k + 1) % b.p.length), U())
                            : j.classList.contains("prv-pv")
                              ? ((k = (k + b.p.length - 1) % b.p.length), U())
                              : j.tagName !== "IMG" && w.remove();
                        }),
                        document.body.appendChild(w));
                      try {
                        He("resena_ver_fotos", { producto: t });
                      } catch (B) {}
                    }
                  }
                }));
            }
          })
          .catch(function () {});
      }
    }
  }
  function Jo() {
    var e = location.pathname.match(/\/productos\/([^\/]+)/);
    if (!(!e || u(".csr"))) {
      var t = e[1],
        a = u('script[src*="inefable-tienda@"]'),
        o = {},
        n = [];
      y('.js-product-slide img, [data-store^="product-image"] img').forEach(function (d) {
        var l = (d.getAttribute("data-srcset") || d.getAttribute("srcset") || d.getAttribute("data-src") || d.src || "")
          .split(",")
          .map(function (f) {
            return f.trim().split(" ")[0];
          })
          .filter(function (f) {
            return /-real-\d/.test(f);
          })[0];
        if (l) {
          var c = l.replace(/-\d+-\d+\.(webp|jpg|png|jpeg)$/, "");
          o[c] || ((o[c] = 1), n.push({ u: c + "-1024-1024.webp", t: c + "-480-0.webp" }));
        }
      });
      var i = function (d) {
        if (!u(".csr")) {
          var l = n.concat(d);
          if (l.length) {
            var c = l.length,
              f = 0,
              v = document.createElement("section");
            ((v.className = "csr"),
              (v.innerHTML =
                '<div class="csr-in"><div class="csr-ph">' +
                l
                  .map(function (A, x) {
                    return (
                      '<button class="csr-sl' +
                      (x ? "" : " on") +
                      '" data-i="' +
                      x +
                      '" aria-label="Ver foto en grande"><img data-src="' +
                      A.u +
                      '" alt="' +
                      (A.n ? "Foto de " + A.n : "Mueble entregado por Inefable") +
                      '">' +
                      (A.n ? "<span>" + A.n + " · reseña</span>" : "") +
                      "</button>"
                    );
                  })
                  .join("") +
                (c > 1
                  ? '<button class="csr-ar csr-l" aria-label="Anterior">‹</button><button class="csr-ar csr-r" aria-label="Siguiente">›</button>'
                  : "") +
                '</div><div class="csr-tx"><span class="csr-k">En casas de clientes</span><h3>Así quedan en casas reales</h3><p>Fotos de entregas y de clientes de Inefable: así se ve este mueble en casas de verdad, con su luz y sus ambientes.</p>' +
                (c > 1
                  ? '<div class="csr-nv"><button class="csr-ar2 csr-l" aria-label="Anterior">←</button><button class="csr-ar2 csr-r" aria-label="Siguiente">→</button></div>'
                  : "") +
                "</div></div>"));
            var s = u(".prv") || u("section.rw") || u("footer");
            if (s) {
              s.parentNode.insertBefore(v, s);
              var r = function (A) {
                var x = u('.csr-sl[data-i="' + (((A % c) + c) % c) + '"] img', v);
                x && !x.src && x.dataset.src && (x.src = x.dataset.src);
              };
              if ("IntersectionObserver" in window) {
                var m = new IntersectionObserver(
                  function (A) {
                    A[0].isIntersecting && (r(0), r(1), m.disconnect());
                  },
                  { rootMargin: "700px" },
                );
                m.observe(v);
              } else (r(0), r(1));
              var p = v.querySelectorAll(".csr-sl"),
                h = v.querySelector(".csr-ct"),
                E = function (A) {
                  ((f = (A + c) % c),
                    r(f),
                    r(f + 1),
                    r(f - 1),
                    p.forEach(function (x, b) {
                      x.classList.toggle("on", b === f);
                    }),
                    h && (h.textContent = f + 1 + " / " + c));
                },
                g = v.querySelector(".csr-ph"),
                V = null;
              (g.addEventListener(
                "touchstart",
                function (A) {
                  V = A.touches[0].clientX;
                },
                { passive: !0 },
              ),
                g.addEventListener(
                  "touchend",
                  function (A) {
                    if (V !== null) {
                      var x = A.changedTouches[0].clientX - V;
                      ((V = null), Math.abs(x) > 40 && (E(f + (x < 0 ? 1 : -1)), (g.__sw = Date.now())));
                    }
                  },
                  { passive: !0 },
                ),
                v.addEventListener("click", function (A) {
                  var x = A.target.closest && A.target.closest(".csr-ar,.csr-ar2");
                  if (x) {
                    E(f + (x.classList.contains("csr-l") ? -1 : 1));
                    return;
                  }
                  var b = A.target.closest && A.target.closest(".csr-sl");
                  if (!(!b || (g.__sw && Date.now() - g.__sw < 400))) {
                    var k = +b.getAttribute("data-i"),
                      w = document.createElement("div");
                    w.className = "prv-lb";
                    var U = function () {
                      w.innerHTML =
                        '<img src="' +
                        l[k].u +
                        '" alt=""><button class="prv-x" aria-label="Cerrar">×</button>' +
                        (l.length > 1
                          ? '<button class="prv-pv" aria-label="Anterior">‹</button><button class="prv-nx" aria-label="Siguiente">›</button>'
                          : "") +
                        '<div class="prv-cp">' +
                        (k + 1) +
                        " / " +
                        l.length +
                        "</div>";
                    };
                    (U(),
                      w.addEventListener("click", function (B) {
                        var j = B.target;
                        j.classList.contains("prv-nx")
                          ? ((k = (k + 1) % l.length), U())
                          : j.classList.contains("prv-pv")
                            ? ((k = (k + l.length - 1) % l.length), U())
                            : j.tagName !== "IMG" && w.remove();
                      }),
                      document.body.appendChild(w));
                    try {
                      He("casas_ver_foto", { producto: t });
                    } catch (B) {}
                  }
                }));
            }
          }
        }
      };
      if (!a) {
        i([]);
        return;
      }
      fetch(a.src.replace(/ix(\.min)?\.js.*$/, "rv.json"))
        .then(function (d) {
          return d.json();
        })
        .then(function (d) {
          i(
            d.v
              .filter(function (l) {
                return l.ps === t && l.p.length;
              })
              .map(function (l) {
                return { u: l.p[0] + "=w1400", t: l.p[0] + "=w500", n: l.n };
              }),
          );
        })
        .catch(function () {
          i([]);
        });
    }
  }
  function nr() {
    [1600, 4e3].forEach(function (d) {
      setTimeout(function () {
        try {
          Jo();
        } catch (l) {}
      }, d);
    });
    try {
      to();
    } catch (d) {}
    (setTimeout(function () {
      try {
        Eo();
      } catch (d) {}
      try {
        bo();
      } catch (d) {}
    }, 1200),
      ixVigilar(Sn, { cada: 1500 }),
      setTimeout(function () {
        try {
          (Sn(), yn());
        } catch (d) {}
      }, 1e3),
      setTimeout(function () {
        try {
          yn();
        } catch (d) {}
      }, 3e3),
      [1200, 3500].forEach(function (d) {
        setTimeout(function () {
          try {
            Go();
          } catch (l) {}
        }, d);
      }));
    try {
      ar();
    } catch (d) {}
    [1500, 4e3].forEach(function (d) {
      setTimeout(function () {
        try {
          ar();
        } catch (l) {}
      }, d);
    });
    try {
      _r();
    } catch (d) {}
    try {
      yr();
    } catch (d) {}
    try {
      Br();
    } catch (d) {}
    try {
      Xr();
    } catch (d) {}
    try {
      jr();
    } catch (d) {}
    try {
      Lr();
    } catch (d) {}
    var e = 0,
      t = setInterval(function () {
        try {
          kr();
        } catch (d) {}
        (++e > 40 || (u(".js-swiper-categories") || {}).__ixl) && clearInterval(t);
      }, 500);
    try {
      Ot();
    } catch (d) {}
    ([600, 1800, 4e3].forEach(function (d) {
      setTimeout(function () {
        try {
          Ot();
        } catch (l) {}
      }, d);
    }),
      [800, 2500, 6e3].forEach(function (d) {
        setTimeout(function () {
          try {
            Rr();
          } catch (l) {}
        }, d);
      }));
    try {
      fo();
    } catch (d) {}
    try {
      Qo();
    } catch (d) {}
    if (
      ($t &&
        setTimeout(function () {
          try {
            Co();
          } catch (d) {}
        }, 1300),
      [900, 2500].forEach(function (d) {
        setTimeout(function () {
          try {
            Ro();
          } catch (l) {}
        }, d);
      }),
      so())
    ) {
      try {
        Xo();
      } catch (d) {}
      (setTimeout(function () {
        try {
          Ho();
        } catch (d) {}
      }, 1200),
        [300, 1500].forEach(function (d) {
          setTimeout(function () {
            try {
              zo();
            } catch (l) {}
          }, d);
        }),
        setTimeout(function () {
          try {
            No();
          } catch (d) {}
        }, 700),
        [800, 2e3, 4e3, 7e3].forEach(function (d) {
          setTimeout(function () {
            try {
              uo();
            } catch (l) {}
          }, d);
        }));
    }
    if (u(".js-product-detail") || u("[data-store^='product-form']")) {
      var a = mn(),
        o = ((u("h1") || {}).textContent || "").trim(),
        n = 0,
        i = setInterval(function () {
          if (u(".pm") || ++n > 25) {
            clearInterval(i);
            try {
              Pr();
            } catch (d) {}
            try {
              Fr(a);
            } catch (d) {}
          }
        }, 200);
      try {
        Qr();
      } catch (d) {}
      [2500, 5e3, 8e3].forEach(function (d) {
        setTimeout(function () {
          try {
            Cr();
          } catch (l) {}
        }, d);
      });
    }
  }
  /* "Combinalo con" ahora llega cuando la persona baja: al aparecer se le pone el ahorro y su lugar en compu */
  document.addEventListener("ixcb", function () {
    [60, 900].forEach(function (d) {
      setTimeout(function () {
        try {
          so() && uo();
        } catch (l) {}
        try {
          Cr();
        } catch (l) {}
      }, d);
    });
  });
  document.readyState === "loading"
    ? document.addEventListener("DOMContentLoaded", function () {
        setTimeout(nr, 300);
      })
    : setTimeout(nr, 300);
})();
(function () {
  var d = document,
    s = sessionStorage,
    t = Date.now(),
    f = 0.75,
    q = function (x) {
      return [].slice.call(d.querySelectorAll(x));
    },
    k = 0;
  ixVigilar(function () {
    q(".js-cart-item-subtotal").forEach(function (e) {
      var n = +e.textContent.replace(/[^\d,]/g, "").replace(",", "."),
        x = e.nextElementSibling;
      if (!x || x.className != "ief") {
        x = d.createElement("div");
        x.className = "ief";
        e.after(x);
      }
      var nt = n ? "$" + Math.round(n * f).toLocaleString("es-AR") + " en efectivo" : "";
      x.textContent !== nt && (x.textContent = nt);
    });
    var r = q("input[name=option]").map(function (i) {
        return [i, (i.closest("label") || i.parentElement).textContent];
      }),
      h = r.filter(function (i) {
        return /domicilio/i.test(i[1]);
      })[0];
    try {
      if (
        !s.ief2 &&
        h &&
        r.some(function (i) {
          return i[0].checked && /Retiro/.test(i[1]);
        })
      ) {
        s.ief2 = 1;
        h[0].click();
      }
    } catch (e) {}
    if (k++ < 15) {
      var c = q(".ixcol")[0],
        b = q(".js-product-form>.row.mb-4")[0],
        a = q(".dzh")[0] || q(".cbh")[0] || q(".ab")[0],
        g = q("[data-store=home-products-featured]")[0];
      innerWidth < 768 && c && b && c.previousElementSibling != b && b.after(c);
      0;
    }
  }, { cada: 700 });
})();

/* ===== track.js ===== */
;(function(){
if(window.__ixtk)return;window.__ixtk=1;
var WA="5491124684500",d=document;
function send(n,p){p=p||{};try{if(window.gtag)window.gtag("event",n,p);else if(window.dataLayerTN){var a=function(){window.dataLayerTN.push(arguments)};a("event",n,Object.assign({send_to:"G-R80GLPTFXF"},p))}}catch(e){}try{window.fbq&&window.fbq("trackCustom",n,p)}catch(e){}}
function slug(){var m=location.pathname.match(/\/productos\/([^/]+)/);return m?m[1]:location.pathname}
window.ixTrack=function(n,p){p=p||{};if(!p.pagina)p.pagina=slug();send(n,p)};
var R=[
[".qz-o button",function(e){var h=e.closest(".qz-o"),s=h&&h.parentElement,t=s&&s.querySelector(".qz-n");return["quiz_respuesta",{paso:t?t.textContent.replace(/\D+/g," ").trim().split(" ")[0]:"",opcion:(e.querySelector("b")||e).textContent.trim().slice(0,60)}]}],
[".qz-c",function(e){return["quiz_ver_mueble",{destino:(e.getAttribute("href")||"").split("/")[2]||"",mejor:e.querySelector("em")?1:0}]}],
[".qz-all",function(e){return["quiz_ver_todos",{destino:e.getAttribute("href")||""}]}],
[".qz-wa",function(){return["quiz_whatsapp",{}]}],
[".qz-re",function(){return["quiz_reiniciar",{}]}],
[".a3-nm",function(e){return["amb3d_ver_producto",{destino:(e.getAttribute("href")||"").split("/")[2]||""}]}],
[".a3-ch",function(){return["amb3d_cambiar_mueble",{}]}],
[".ix-cmp-b",function(){return["comparar_abrir",{}]}],
[".cx-go",function(e){return["comparar_ver_producto",{destino:(e.getAttribute("href")||"").split("/")[2]||""}]}],
[".md-tg",function(){return["medida_abrir",{}]}],
[".md-go",function(){var v=[].slice.call(d.querySelectorAll(".md-in input")).map(function(i){return i.value}).join("x");return["medida_calcular",{medidas:v}]}],
[".ixcol-it",function(e){return["color_miniatura",{color:(e.querySelector("span")||e).textContent.trim()}]}],
[".dz-pill",function(e){return["linea_boton",{tipo:e.classList.contains("dz-p2")?"ambiente_3d":e.classList.contains("dz-p3")?"quiz":"disenador"}]}],
[".ixt-b",function(e){return["inicio_boton",{tipo:e.getAttribute("data-t")==="amb"?"ambiente_3d":"quiz"}]}],
[".dzh-ph",function(){return["inicio_disenador",{}]}],
[".v3m-amb",function(){return["3d_ir_ambiente",{}]}],
[".tvg button",function(e){return["guia_tele",{pulgadas:e.textContent.trim()}]}],
[".ixsn",function(){return["carrito_sena_whatsapp",{}]}],
["a[href*='wa.me'],a[href*='whatsapp']",function(e){var c=(e.closest("[class]")||e).className||"";return["whatsapp_click",{ubicacion:/nc-w/.test(c)?"carrito":/ixwa/.test(c)?(living()?"ficha_living":"ficha"):/wa-fl/.test(c)?"flotante":/ftn/.test(c)?"pie":/qz/.test(c)?"quiz":/tvg/.test(c)?"guia_tele":String(c).split(" ")[0].slice(0,30)}]}]
];
d.addEventListener("click",function(ev){var t=ev.target;if(!t||!t.closest)return;for(var i=0;i<R.length;i++){var e=t.closest(R[i][0]);if(e){var r=R[i][1](e);if(r){r[1].pagina=slug();send(r[0],r[1]);if(r[0]==="whatsapp_click"||r[0]==="carrito_sena_whatsapp"){try{window.fbq&&window.fbq("track","Contact")}catch(x){}}}return}}},!0);
function living(){var b=d.querySelector(".breadcrumbs,.breadcrumb");return!!(b&&/L[ií]nea Living/i.test(b.textContent))&&!!d.querySelector(".js-product-form")}
function opts(){return[].slice.call(d.querySelectorAll(".js-product-form select[name^='variation']")).map(function(s){return s.value}).filter(Boolean).join(", ")}
function wa(){if(d.querySelector(".ixwa"))return;var b=d.querySelector(".js-product-form input.js-addtocart"),row=b&&b.closest(".row");if(!row)return;var n=((d.querySelector("h1")||{}).textContent||"").trim();
var w=d.createElement("div");w.className="ixwa";w.innerHTML='<a href="#" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3z"/></svg><span><b>¿Dudas con la medida o el color?</b><small>Consultanos por WhatsApp y te asesoramos</small></span></a>';
row.insertAdjacentElement("afterend",w);var a=w.querySelector("a");var up=function(){var o=opts();a.href="https://wa.me/"+WA+"?text="+encodeURIComponent("Hola! Quiero consultar por el "+n+(o?" ("+o+")":"")+". "+location.href.split("?")[0])};up();a.addEventListener("mouseenter",up);a.addEventListener("touchstart",up,{passive:!0});a.addEventListener("focus",up)}
var st=d.createElement("style");st.textContent=".ixwa{margin:-8px 0 16px}.ixwa a{display:flex;align-items:center;gap:10px;border:1.5px solid #25a35a;border-radius:6px;padding:9px 14px;color:#1d7f46;text-decoration:none;background:#f4fbf6}.ixwa a:hover{background:#e8f6ed}.ixwa svg{flex:none;color:#25a35a}.ixwa span{display:flex;flex-direction:column;line-height:1.25}.ixwa b{font-size:14px;font-weight:600}.ixwa small{font-size:12.5px;color:#3c6b4e}";d.head.appendChild(st);
var k=0,iv=setInterval(function(){try{wa()}catch(e){}if(++k>20)clearInterval(iv)},600);
})();

/* ===== cartbar.js ===== */
;(function(){
if(window.__ixcb||!/^\/comprar\/?$/.test(location.pathname))return;window.__ixcb=1;
var d=document;
function go(){var b=d.querySelector('input[value="Iniciar Compra"],.js-cart-checkout-btn input,[name="go_to_checkout"]');return b}
function tot(){if(window.__ixTot)return window.__ixTot.v;var t=d.querySelector(".ef-t b,.ef-t span:last-child"),p=d.querySelector(".ef-p");var r=d.querySelector(".ef");if(!r)return"";var rows=r.innerText.split("\n");for(var i=0;i<rows.length;i++){if(/total en efectivo/i.test(rows[i]))return(rows[i].match(/\$\s?[\d.]+/)||[rows[i+1]||""])[0]}return p?p.textContent.trim():""}
var st=d.createElement("style");st.textContent=".ixcb{position:fixed;left:0;right:0;bottom:0;z-index:999;background:#fff;box-shadow:0 -2px 12px rgba(0,0,0,.12);padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));display:none;align-items:center;gap:12px}.ixcb.on{display:flex}.ixcb span{flex:1;line-height:1.15;font-size:12px;color:#555}.ixcb b{display:block;font-size:18px;color:#1e1a16}.ixcb button{flex:none;background:#c29a62;color:#fff;border:0;border-radius:4px;padding:12px 18px;font-weight:700;letter-spacing:.04em;font-size:13px;text-transform:uppercase}body.ixcb-on .wa-fl,body.ixcb-on .whatsapp-float,body.ixcb-on [class*='wa-fl']{bottom:84px!important}@media(min-width:768px){.ixcb{display:none!important}}";d.head.appendChild(st);
var bar=d.createElement("div");bar.className="ixcb";bar.innerHTML='<span>Total en efectivo<b></b></span><button type="button">Iniciar compra</button>';d.body.appendChild(bar);
bar.querySelector("button").addEventListener("click",function(){try{window.ixTrack&&ixTrack("carrito_barra_iniciar")}catch(e){}var b=go();b&&b.click()});
d.addEventListener("click",function(){setTimeout(upd,400)});var vis=!1;function upd(){var b=go(),t=tot();bar.querySelector("b").textContent=t;bar.querySelector("span").firstChild.textContent=window.__ixTot&&window.__ixTot.tj?"Total con tarjeta":"Total en efectivo";var show=!!b&&!!t&&!vis&&innerWidth<768;bar.classList.toggle("on",show);d.body.classList.toggle("ixcb-on",show);var ck=d.querySelector(".js-notification-cookie-banner"),ch=ck&&ck.offsetHeight&&getComputedStyle(ck).display!=="none"&&getComputedStyle(ck).position==="fixed"?ck.offsetHeight:0;bar.style.bottom=ch+"px"}
var k=0,iv=setInterval(function(){var b=go();if(b&&!b.__io&&"IntersectionObserver"in window){b.__io=1;new IntersectionObserver(function(e){vis=e[0].isIntersecting;upd()}).observe(b)}upd();if(++k>400)clearInterval(iv)},700);
})();

/* ===== promos.js ===== */
;(function(){
// CALENDARIO DE PROMOS de la franja de arriba (home-banner-promotional). Se prende y apaga sola, con la hora de Argentina.
// - Fechas de regalo (Navidad, Día de la Madre, Día del Padre): la fecha límite de pedido se calcula sola con los plazos de entrega
//   (10 días hábiles) para que llegue el día anterior. Se anuncia desde 3 semanas antes del límite.
//   Muestra "PEDÍ HASTA EL …" y, pasado el límite, vuelve la franja normal (sin aviso aparte para Living: decisión de Astor 08/12/2026).
// - Las fechas fijas de ESP (Hot Sale, Cyber, Black Friday: Tiendanube/CACE las anuncian cada año).
// - Sin promo: la franja normal. Hasta el 31/01/2027 se fuerza la normal para tapar la regla vieja del 9/12 que quedó en el CSS del panel.
// Días hábiles: lunes a viernes, sin feriados nacionales (lista FER) ni 24 y 31 de diciembre. Revisar FER cada año.
var FER="2026-12-08 2026-12-25 2027-01-01 2027-02-08 2027-02-09 2027-03-24 2027-03-25 2027-03-26 2027-04-02 2027-05-01 2027-05-25 2027-06-20 2027-06-21 2027-07-09 2027-08-16 2027-10-11 2027-11-22 2027-12-08 2027-12-25";
var ESP=[ // fechas especiales a mano: {desde:"AAAA-MM-DD",hasta:"AAAA-MM-DD",txt:"TEXTO EN MAYÚSCULAS"}
];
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
    if(r)return;var llega=mas(f[1],-1),j=limite(llega,10);
    if(h>=ymd(mas(j,-21))&&h<=ymd(j))r={txt:"PEDÍ HASTA EL "+fmt(j)+" Y TE LLEGA ANTES "+f[0]};
  })});
  if(!r&&h<=NORMAL_HASTA)r={txt:"",normal:1};
  return r;
};
var p=window.ixPromo(Date.now());if(!p)return;
var b="   •   ",m=(p.txt?p.txt+b:"")+"25% DE DESCUENTO EN EFECTIVO"+b+"LOS MUEBLES SE ENTREGAN ARMADOS"+b,s=m+m+m+m;
var col=p.normal?"background:#f6ede4!important;color:#1b1b1b!important":"background:#1e4434!important;color:#f3dfae!important";
var st=document.createElement("style");st.id="ixnav";st.textContent='html body section[data-store="home-banner-promotional"]::before,html body [data-store="home-banner-promotional"]::before{content:"'+s+'"!important;'+col+'}';(document.head||document.documentElement).appendChild(st);
})();

/* ===== wrapped.js ===== */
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

/* ===== wa-cookies.js ===== */
;(function(){
// Celular: mientras se ve el cartel de cookies, el botón de WhatsApp y la barra "Comprar" de la ficha suben para no tapar "Entendido".
// body.ck-show = el cartel está a la vista; --ckh = su alto (16/12/2026: antes se revisaba cada medio segundo durante 5 minutos).
function chk(){var b=document.querySelector(".js-notification-cookie-banner"),h=b&&getComputedStyle(b).display!=="none"?b.getBoundingClientRect().height:0,v=h>0;
 if(!document.body)return;document.body.classList.toggle("ck-show",v);var nv=v?Math.round(h)+"px":"0px";if(document.documentElement.style.getPropertyValue("--ckh")!==nv)document.documentElement.style.setProperty("--ckh",nv)}
ixVigilar(chk,{seg:15});addEventListener("resize",chk);
})();

/* ===== sena-carrito.js ===== */
;(function(){
// Carrito: "Reservá con seña por WhatsApp" debajo de "Iniciar compra", para quien duda en el pago. Manda la lista del carrito armada.
if(window.__ixsn||!/^\/comprar\/?$/.test(location.pathname))return;window.__ixsn=1;
var d=document,WA="5491124684500";
function txt(){var it=[].slice.call(d.querySelectorAll(".js-cart-item")).map(function(e){var n=e.querySelector(".cart-item-name"),q=e.querySelector(".js-cart-quantity-input");var s=n?n.textContent.replace(/\s+/g," ").trim():"";var c=q?parseInt(q.value,10)||1:1;return s?"• "+(c>1?c+" x ":"")+s:""}).filter(Boolean);
var ef=d.querySelector(".ef"),t="";if(ef){var m=ef.innerText.match(/\$\s?[\d.]+(,\d+)?/);t=m?m[0]:""}if(window.__ixTot)t=window.__ixTot.ef;
return"¡Hola! Quiero reservar con seña:\n"+it.join("\n")+(t?"\nTotal en efectivo: "+t:"")}
function put(){var b=d.getElementById("go-to-checkout")||d.querySelector('[name="go_to_checkout"]');if(!b||d.querySelector(".ixsn-w"))return!!b;
var w=d.createElement("div");w.className="ixsn-w";w.innerHTML='<p>¿Preferís hablar con alguien? Reservás con una seña y pagás el resto cuando te llega.</p><a class="ixsn" href="#" target="_blank" rel="noopener"><svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.1 19.7L3 29l6.5-1.8A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.7-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.3z"/></svg>Reservar con seña por WhatsApp</a>';
b.insertAdjacentElement("afterend",w);var a=w.querySelector("a");var up=function(){a.href="https://wa.me/"+WA+"?text="+encodeURIComponent(txt())};up();a.addEventListener("mousedown",up);a.addEventListener("touchstart",up,{passive:!0});a.addEventListener("click",up,!0);return!0}
var st=d.createElement("style");st.textContent=".ixsn-w{margin:4px 0 12px;text-align:center}.ixsn-w p{font-size:12px;color:#666;margin:0 0 6px;line-height:1.3}.ixsn{display:flex;align-items:center;justify-content:center;gap:8px;border:1.5px solid #25d366;color:#128c4a!important;border-radius:4px;padding:10px 12px;font-weight:700;font-size:13px;text-decoration:none!important;background:#fff}.ixsn:hover{background:#f1fcf5}";d.head.appendChild(st);
var k=0,iv=setInterval(function(){try{put()}catch(e){}if(++k>40)clearInterval(iv)},500);
})();

/* ===== busqueda.js ===== */
;(function(){
// Búsqueda que perdona errores: "vajiyero" → vajillero, "zapatero" → botinero, "ropero" → placard, "bibloteca" → biblioteca…
// Corrige al buscar y, si una búsqueda da 0 resultados, prueba con la palabra corregida y avisa "Mostramos resultados de…".
if(window.__ixbq)return;window.__ixbq=1;
var d=document;
var V="vajillero chifonier comoda botinero placard biblioteca escritorio rack respaldo desayunador desayunadora modulo panel estante ratona barra mostrador recibidor recibidora mesa cama cajones dormitorio living comedor flotante moderno vigilante venecia kendall wengue macadam blanco negro larice".split(" ");
var F={"mesa de centro":"mesa ratona","mesa de living":"mesa ratona","centro de entretenimiento":"rack","juego de dormitorio":"dormitorio","mueble de tv":"rack","mueble para tv":"rack","porta tv":"rack","mesa de noche":"mesa de luz","mesita de noche":"mesa de luz","mesa de comedor":"mesa comedor"};
var S={zapatero:"botinero",zapatera:"botinero",zapateros:"botinero",zapatera:"botinero",ropero:"placard",roperos:"placard",armario:"placard",armarios:"placard",guardarropa:"placard",guardarropas:"placard",closet:"placard",placar:"placard",placares:"placard",aparador:"vajillero",aparadores:"vajillero",alacena:"vajillero",modular:"rack",modulares:"rack",cajonera:"comoda",cajoneras:"comoda",sinfonier:"chifonier",sifonier:"chifonier",chiffonier:"chifonier",chifonie:"chifonier",cabecera:"respaldo",respaldar:"respaldo",estanteria:"estante",repisa:"estante",repisas:"estante",mesita:"mesa",tocador:"comoda",cuna:"cama"};
var NO=" de la el los las con para por sin una uno y en del ";
function n(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/\s+/g," ").trim()}
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;var p=[],i,j;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){var c=[i];for(j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
function fix(q){var s=n(q);Object.keys(F).forEach(function(k){s=(" "+s+" ").split(" "+k+" ").join(" "+F[k]+" ").trim()});
return s.split(" ").map(function(w){if(S[w]!=null)return S[w];if(w.length<5||NO.indexOf(" "+w+" ")>=0||/\d/.test(w))return w;var b=w.replace(/(es|s)$/,"");if(V.indexOf(w)>=0||V.indexOf(b)>=0)return w;
var best=w,bd=9;V.forEach(function(v){var x=lev(w,v);if(x<bd){bd=x;best=v}});return bd<=(w.length>=7?2:1)?best:w}).join(" ")}
window.ixBuscar=fix;
function tk(n,p){try{window.ixTrack&&window.ixTrack(n,p)}catch(e){}}
d.addEventListener("submit",function(e){var f=e.target;if(!f||!/\/search\/?$/.test(f.getAttribute("action")||f.action||""))return;var i=f.querySelector('[name="q"]');if(!i)return;var o=i.value,c=fix(o);if(c&&c!==n(o)){i.value=c;var h=d.createElement("input");h.type="hidden";h.name="ixq";h.value=o;f.appendChild(h);tk("busqueda_corregida",{busco:o.slice(0,40),corregido:c})}},!0);
if(/^\/search\/?$/.test(location.pathname)){var P=new URLSearchParams(location.search),q=P.get("q")||"",o=P.get("ixq");
  if(!o){var go=function(){if(d.querySelector(".js-item-product"))return;var c=fix(q);if(c&&c!==n(q)){tk("busqueda_corregida",{busco:q.slice(0,40),corregido:c});location.replace("/search/?q="+encodeURIComponent(c)+"&ixq="+encodeURIComponent(q))}};d.readyState==="loading"?d.addEventListener("DOMContentLoaded",go):go()}
  else{var put=function(){var t=d.querySelector("h1")||d.querySelector(".js-product-table,.js-search-container,main");if(!t||d.querySelector(".ixbq"))return;var p=d.createElement("p");p.className="ixbq";p.style.cssText="margin:8px 0 14px;font-size:14px;color:#555";p.textContent="Mostramos resultados de “"+q+"” (buscaste “"+o+"”).";t.insertAdjacentElement("afterend",p)};d.readyState==="loading"?d.addEventListener("DOMContentLoaded",put):put()}}
})();

/* ===== contadores.js ===== */
;(function(){
// Contadores del inicio (+5.000 muebles, 4,9 ★, 150 reseñas…): el código del panel los pone en 0 y los anima al verlos.
// Red de seguridad: si la animación no termina (pestaña en segundo plano, celular lento) o quien mira es un buscador (Google),
// se muestra el número real. La animación sigue siendo solo un adorno.
if(window.__ixcu)return;window.__ixcu=1;
var d=document,bot=/bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent||"");
function fin(t){var v=parseFloat(t.getAttribute("data-cu")),n=+(t.getAttribute("data-d")||0);if(isNaN(v))return;
var s=n?v.toLocaleString("es-AR",{minimumFractionDigits:n,maximumFractionDigits:n}):Math.round(v).toLocaleString("es-AR");
var x=(t.getAttribute("data-pre")||"")+s+(t.getAttribute("data-suf")||"");if(t.textContent!==x)t.textContent=x}
var k=0,iv=setInterval(function(){[].slice.call(d.querySelectorAll("[data-cu]")).forEach(function(t){
  if(bot){t.setAttribute("data-cu-done","1");fin(t);return}
  if(t.getAttribute("data-cu-done")){if(!t.__ixs)t.__ixs=Date.now();else if(Date.now()-t.__ixs>2500)fin(t)}});
  if(++k>120)clearInterval(iv)},500);
})();

/* ===== mejoras-1012.js ===== */
;(function(){
// Mejoras del 10/12/2026 (pedido de Astor):
// 1) Inicio: bloque "inefable" estilo diccionario, abajo de todo (justo antes del pie de página). Desde el 11/12.
// 2) Buscador: escribe y borra ejemplos solo (Cómodas, Racks, Paneles TV…); se frena cuando el cliente toca para escribir.
// 3) Celular: el buscador deja de quedar fijo. Arriba de todo se ve; al bajar se esconde y queda una lupita al lado del carrito.
// 4) Banners principales del inicio: en bucle (después del último vuelve al primero sin saltos). Sin zoom desde el 11/12.
// 5) Lista de productos (categorías y búsqueda): las fotos se pasan con el dedo. Las demás fotos se cargan recién cuando
//    el cliente empieza a deslizar (o pasa el mouse), para que la página no se ponga lenta.
// La franja de arriba (arranca vacía y el texto entra desde la derecha) es solo CSS: ver "franja" en ix.css.
if(window.__ix1012)return;window.__ix1012=1;
var d=document,quieto=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function q(s,c){return(c||d).querySelector(s)}
function qa(s,c){return[].slice.call((c||d).querySelectorAll(s))}
function tk(n,p){try{window.ixTrack&&window.ixTrack(n,p||{})}catch(e){}}

/* 1) Diccionario */
function dicc(){
  var ks=q("section.ks"),pie=q("footer.js-footer")||q("body>footer");if(!ks||!pie)return;
  var s=q(".ixdic");
  if(!s){
    s=d.createElement("section");s.className="ixdic";
    s.innerHTML='<div class="ixdic-in"><div class="ixdic-w">inefable</div><div class="ixdic-t"><i>adjetivo</i></div>'+
      '<p class="ixdic-d"><b>1.</b> Que no se puede explicar con palabras.</p>'+
      '<p class="ixdic-n">Así queremos que se sienta tu casa.</p></div>';
  }
  // Siempre justo antes del pie (si otra sección se agrega al final después, se vuelve a acomodar)
  if(s.nextElementSibling!==pie)pie.parentNode.insertBefore(s,pie);
}

/* 2) Buscador que escribe solo */
var EJ=["Cómodas","Racks","Paneles TV","Mesas de luz","Placares","Vajilleros","Camas","Escritorios"];
function maquina(){
  var ins=qa("input.js-search-input");if(!ins.length)return;
  ins.forEach(function(i){if(!i.__ph0)i.__ph0=i.getAttribute("placeholder")||""});
  if(quieto){ins.forEach(function(i){i.setAttribute("placeholder","Buscá cómodas, racks, paneles…")});return}
  var w=0,n=0,borrando=0;
  function paso(){
    var activo=ins.some(function(i){return i===d.activeElement||i.value});
    if(d.hidden||activo){if(activo)ins.forEach(function(i){i.setAttribute("placeholder",i.__ph0)});n=0;borrando=0;return setTimeout(paso,600)}
    var p=EJ[w],t;
    if(!borrando){n++;t=n>=p.length?1400:85+Math.random()*50;if(n>=p.length)borrando=1}
    else{n--;t=n<=0?350:40;if(n<=0){borrando=0;w=(w+1)%EJ.length}}
    var txt="Buscá "+p.slice(0,n).toLowerCase()+"|";
    ins.forEach(function(i){i.setAttribute("placeholder",txt)});
    setTimeout(paso,t);
  }
  paso();
}

/* 3) Celular: buscador que se esconde al bajar + lupita */
function lupa(){
  var h=q(".js-head-main"),bar=h&&q(".js-big-search-mobile",h),cart=h&&q(".cart-summary",h);
  if(!h||!bar||!cart||q(".ixlu",h))return;
  var col=cart.closest(".col-auto");if(!col)return;
  var b=d.createElement("div");b.className="col-auto col-utility order-2 d-md-none ixlu";
  b.innerHTML='<a href="#" class="btn btn-utility" aria-label="Buscar"><svg class="icon-inline utilities-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M10.5 3.5a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM15.8 15.8 21 21"/></svg></a>';
  col.parentNode.insertBefore(b,col);
  var inp=q("input",bar),cerrado=0,ancla=0;
  function poner(c){if(c===cerrado)return;cerrado=c;h.classList.toggle("ixsq-c",!!c)}
  function mirar(){
    if(innerWidth>=768)return poner(0);
    var y=scrollY||d.documentElement.scrollTop||0;
    if(inp&&(inp===d.activeElement||inp.value))return;
    if(ancla){if(Math.abs(y-ancla)>120){ancla=0;poner(y>10?1:0)}return}
    if(y<10)poner(0);else if(y>120)poner(1);
  }
  b.querySelector("a").addEventListener("click",function(e){
    e.preventDefault();ancla=scrollY||1;poner(0);tk("buscador_lupa");
    setTimeout(function(){inp&&inp.focus()},60);
  });
  addEventListener("scroll",mirar,{passive:true});addEventListener("resize",mirar);mirar();
}

/* 4) Banners en bucle */
function bucle(){
  qa(".js-swiper-banners-promotional,.js-swiper-banners-promotional-mobile").forEach(function(c){
    var w=c.swiper;if(!w||w.__ixLoop||!w.loopCreate)return;
    if(w.slides.length<2)return;w.__ixLoop=1;
    try{
      var i=w.realIndex||0;
      w.params.loop=true;w.params.loopedSlides=w.slides.length;
      w.loopCreate();w.update();w.slideToLoop(i,0,false);
      if(w.autoplay&&w.params.autoplay&&w.params.autoplay.enabled){w.autoplay.stop();w.autoplay.start()}
    }catch(e){}
  });
}

/* 5) Fotos que se deslizan en la lista de productos */
var CACHE={};try{CACHE=JSON.parse(sessionStorage.getItem("ixgal")||"{}")}catch(e){}
function guardar(){try{sessionStorage.setItem("ixgal",JSON.stringify(CACHE))}catch(e){}}
function url640(img){
  var s=img.getAttribute("data-srcset")||img.getAttribute("srcset")||"";
  var l=s.split(",").map(function(x){return x.trim().split(" ")[0]}).filter(Boolean);
  return l.filter(function(u){return/-640-0\./.test(u)})[0]||l[l.length-1]||(/^data:/.test(img.src)?"":img.src);
}
function fotosDe(href,cb){
  var k=href.split("?")[0];if(CACHE[k])return cb(CACHE[k]);
  fetch(k,{credentials:"same-origin"}).then(function(r){return r.text()}).then(function(h){
    var doc=new DOMParser().parseFromString(h,"text/html"),vis={},out=[];
    qa(".js-product-slide img",doc).forEach(function(i){var u=url640(i);if(u&&!vis[u]){vis[u]=1;out.push(u)}});
    out=out.slice(0,8);CACHE[k]=out;guardar();cb(out);
  }).catch(function(){cb(null)});
}
function galeria(it){
  if(it.__ixg)return;it.__ixg=1;
  if(it.closest(".swiper-slide,.swiper-wrapper"))return;
  var box=q(".item-image",it),a=q("a[href*='/productos/']",it),f=box&&q("img.item-image-featured,img.product-item-image",box);
  if(!box||!a||!f)return;
  var sec=q("img.item-image-secondary",box),urls=[""];if(sec){var u2=url640(sec);if(u2)urls.push(u2)}
  var g=d.createElement("div");g.className="ixg";
  g.innerHTML='<div class="ixg-t"></div><div class="ixg-p"></div><button type="button" class="ixg-a ixg-l" aria-label="Foto anterior">‹</button><button type="button" class="ixg-a ixg-r" aria-label="Foto siguiente">›</button>';
  var t=q(".ixg-t",g),pts=q(".ixg-p",g),pedido=0;
  function slide(u){var s=d.createElement("a");s.className="ixg-s";s.href=a.href;s.title=a.title||"";s.setAttribute("tabindex","-1");if(u){var im=d.createElement("img");im.loading="lazy";im.alt="";im.src=u;s.appendChild(im);s.classList.add("ixg-f")}return s}
  function puntos(){var n=t.children.length;pts.innerHTML=n>1?new Array(n+1).join("<i></i>"):"";g.classList.toggle("ixg-1",n<2);marcar()}
  var pc=window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches,cur=0;if(pc)g.classList.add("ixg-pc");
  function idx(){return pc?cur:Math.round(t.scrollLeft/Math.max(1,t.clientWidth))}
  function marcar(){var i=idx();qa("i",pts).forEach(function(p,k){p.classList.toggle("on",k===i)})}
  urls.forEach(function(u){t.appendChild(slide(u))});puntos();
  // Compu: el recuadro nunca se corre de lugar (antes el navegador lo desplazaba al hacer clic y quedaban dos fotos por la mitad).
  // La 1ª foto queda transparente: así se sigue viendo el cambio de foto de la tienda al pasar el mouse.
  if(pc)g.addEventListener("scroll",function(){if(g.scrollLeft)g.scrollLeft=0});
  function mas(){
    if(pedido)return;pedido=1;
    fotosDe(a.href,function(l){
      if(!l)return;var ya={};urls.forEach(function(u){ya[u.replace(/-\d+-0\./,"-x-0.")]=1});
      var f0=url640(f);if(f0)ya[f0.replace(/-\d+-0\./,"-x-0.")]=1;
      l.forEach(function(u){var k=u.replace(/-\d+-0\./,"-x-0.");if(!ya[k]){ya[k]=1;t.appendChild(slide(u))}});puntos();
    });
  }
  var mov=0;
  t.addEventListener("scroll",function(){marcar();if(!mov){mov=1;tk("lista_fotos_deslizar")}mas()},{passive:true});
  g.addEventListener("touchstart",mas,{passive:true});g.addEventListener("mouseenter",mas);
  function ir(k){
    var n=t.children.length,i=Math.max(0,Math.min(n-1,idx()+k));
    if(!pc)return t.scrollTo({left:i*t.clientWidth,behavior:"smooth"});
    if(i===cur)return;cur=i;t.style.transform="translateX("+(-100*i)+"%)";marcar();if(!mov){mov=1;tk("lista_fotos_deslizar")}
  }
  if(pc){
    var ult=0;
    g.addEventListener("wheel",function(e){
      if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||Math.abs(e.deltaX)<6)return;
      e.preventDefault();var ah=Date.now();if(ah-ult<450)return;ult=ah;mas();ir(e.deltaX>0?1:-1);
    },{passive:false});
    var x0=null,arr=0;
    g.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse"&&e.button===0){x0=e.clientX;arr=0}});
    g.addEventListener("pointermove",function(e){if(x0!==null&&Math.abs(e.clientX-x0)>8)arr=1});
    g.addEventListener("pointerup",function(e){if(x0===null)return;var dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40){mas();ir(dx<0?1:-1)}});
    g.addEventListener("click",function(e){if(arr){e.preventDefault();e.stopPropagation();arr=0}},true);
    g.addEventListener("dragstart",function(e){e.preventDefault()});
  }
  q(".ixg-l",g).addEventListener("click",function(e){e.preventDefault();e.stopPropagation();ir(-1)});
  q(".ixg-r",g).addEventListener("click",function(e){e.preventDefault();e.stopPropagation();mas();ir(1)});
  box.appendChild(g);box.classList.add("ixg-on");
}
function lista(){
  // En todas las listas que no son carrusel (categorías, búsqueda, "Productos"). En la ficha, los "relacionados" son carrusel.
  qa(".js-item-product").forEach(galeria);
}

/* 6) Franja: más espacio entre los textos (11/12). El texto lo pone el panel; acá solo se agranda el espacio alrededor
   de cada separador (★ o •), así si cambia el texto en el panel la separación sigue igual. */
function franja(){
  if(q("#ixfr"))return;var sec=q('section.section-banners-home[data-store="home-banner-promotional"]');if(!sec)return;
  var c=getComputedStyle(sec,"::before").content;if(!c||c==="none"||c.length<3)return;
  var txt=c.slice(1,-1).replace(/\\"/g,'"');
  var sp=new Array(9).join(" "),nuevo=txt.replace(/\s*([★•])\s*/g,sp+"$1"+sp);
  if(nuevo===txt)return;
  var st=d.createElement("style");st.id="ixfr";
  st.textContent='html body section.section-banners-home[data-store="home-banner-promotional"]::before{content:"'+nuevo.replace(/"/g,'\\"')+'"!important}';
  d.head.appendChild(st);
}
/* 7) Inicio (11/12): después de "Más vendidos" va "Diseñá tu mueble", después los combos y después "¿Qué ambiente querés renovar?" */
function orden(){
  var prev=q("section.js-section-products-featured");if(!prev)return;
  ['[data-store="home-banner-news"]','[data-store="home-institutional-message"]',"section.dzh","section.cbh","section.ab"].forEach(function(s){
    var e=q(s);if(!e)return;if(prev.nextElementSibling!==e)prev.insertAdjacentElement("afterend",e);prev=e;
  });
}
function todo(){try{orden()}catch(e){}try{franja()}catch(e){}try{dicc()}catch(e){}try{lupa()}catch(e){}try{bucle()}catch(e){}try{lista()}catch(e){}}
var arr=0;function arranque(){if(arr)return;arr=1;try{maquina()}catch(e){}}
var k=0,iv=setInterval(function(){todo();if(q("input.js-search-input"))arranque();if(++k>30)clearInterval(iv)},500);
if("MutationObserver"in window){var mo=0;new MutationObserver(function(){clearTimeout(mo);mo=setTimeout(function(){try{lista()}catch(e){}},300)}).observe(d.documentElement,{childList:true,subtree:true})}
})();

/* ===== mejoras-1112.js ===== */
;(function(){
// Videos del 11/12/2026 (pedido de Astor). Los archivos están en la carpeta vd (comprimidos, con portada .jpg).
// 1) Inicio, "Mirá nuestros muebles": se suman videos a los 4 que ya había (esos 4 los pone el código del panel).
//    Orden pedido: 2º mesa ratona, 4º "empezar un proyecto juntos", último "mudanza capítulo 8". Debajo de cada video, etiqueta del producto (ETQ).
// 2) Páginas de producto: el video va segundo en la galería (con su miniatura en la compu y su puntito en el celular)
//    y también abajo, en la sección "Miralo en video" después de la descripción.
if(window.__ix1112)return;window.__ix1112=1;
var d=document,V="https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@12120d6/vd/";
function q(s,c){return(c||d).querySelector(s)}
function qa(s,c){return[].slice.call((c||d).querySelectorAll(s))}
function tk(n,p){try{window.ixTrack&&window.ixTrack(n,p||{})}catch(e){}}

// Inicio: posición final (empezando en 1) → video. Los lugares libres los ocupan los 4 que ya estaban, en su orden.
var INICIO=[[2,"mesa-ratona-elevable"],[4,"proyecto-juntos"],[7,"tres-funciones"],[8,"te-mudas"],
  [9,"expectativas"],[10,"es-funcional"],[11,"audios-clientes"],[12,"historias-comoda-6"],[13,"mudanza-8"]];

// Inicio: etiqueta debajo de cada video (video o código del video viejo → qué mostrar). Elegido por Astor el 11/12/2026.
// Un producto: nombre y precios se leen de su página, así siempre están al día.
// "@todos" = Ver productos, "@living" = Ver línea Living, "@funciones" = botones de las 3 funciones de la tienda.
var C34="combo-living-rack-34-mesa-ratona-elevable";
var ETQ={
  "7b2de4a0":"@todos","004acbd3":"@living","aabb0c15":"@todos","c70cc690":"@todos",
  "mesa-ratona-elevable":"mesa-ratona-elevable","proyecto-juntos":"rack-34","tres-funciones":"@funciones",
  "te-mudas":C34,"expectativas":"comoda-9-cajones-mediano","es-funcional":"@todos",
  "audios-clientes":"comoda-8-cajones-grande","historias-comoda-6":"comoda-6-cajones-grande","mudanza-8":C34
};
var LINK={"@todos":["Todos nuestros muebles","Ver productos","/productos/"],"@living":["Línea Living","Ver línea Living","/linea-living/"]};
var PRE={};try{PRE=JSON.parse(sessionStorage.getItem("ixpre2")||"{}")}catch(e){}
function datos(slug,cb){
  if(PRE[slug])return cb(PRE[slug]);
  fetch("/productos/"+slug+"/",{credentials:"same-origin"}).then(function(r){return r.text()}).then(function(h){
    var doc=new DOMParser().parseFromString(h,"text/html"),el=q("[data-variants]",doc),h1=q("h1",doc);if(!el||!h1)return;
    var vs=JSON.parse(el.getAttribute("data-variants")).filter(function(v){return v.price_number>0});if(!vs.length)return;
    var m=vs.reduce(function(a,b){return b.price_number<a.price_number?b:a});
    var lis="$"+Math.round(m.price_number).toLocaleString("es-AR");
    // Efectivo = el precio con descuento que da la tienda. En los combos se resta el ahorro por combo ($30.000),
    // igual que en la página del combo.
    var efn=Math.round(parseFloat(String(m.price_with_payment_discount_short||"").replace(/[^\d,]/g,"").replace(",","."))||m.price_number*.75);
    if(/^combo-/.test(slug))efn-=30000;
    var ef="$"+efn.toLocaleString("es-AR");
    var dist=vs.some(function(v){return v.price_number!==m.price_number});
    PRE[slug]={n:h1.textContent.trim(),ef:ef,li:lis,desde:dist};try{sessionStorage.setItem("ixpre2",JSON.stringify(PRE))}catch(e){}
    cb(PRE[slug]);
  }).catch(function(){});
}
function etiqueta(p,clave){
  var slug=ETQ[clave];if(!slug||q(".ixv-et",p))return;
  var e=d.createElement("div");e.className="ixv-et";
  var media=q("video,iframe",p);
  if(slug==="@funciones"){
    e.classList.add("ixv-fn");
    e.innerHTML='<b class="ixv-en">Nuestras funciones</b><span class="ixv-eb" data-f="amb">Armá tu ambiente</span><span class="ixv-eb" data-f="dis">Diseñá tu mueble</span><span class="ixv-eb" data-f="quiz">Ayudame a elegir</span>';
    qa(".ixv-eb",e).forEach(function(b){b.setAttribute("role","button");b.tabIndex=0;function go(){
      var f=b.getAttribute("data-f");tk("video_funcion",{funcion:f});
      var t=f!=="dis"&&q('.ixt-b[data-t="'+f+'"]');if(t)t.click();else location.href=f==="quiz"?"/productos/":"/disena-tu-mueble/";
    }b.addEventListener("click",go);b.addEventListener("keydown",function(k){if(k.key==="Enter")go()})});
  }else{
    var lk=LINK[slug],url=lk?lk[2]:"/productos/"+slug+"/";
    e.setAttribute("role","link");e.tabIndex=0;
    e.innerHTML=lk?'<b class="ixv-en">'+lk[0]+'</b><span class="ixv-eb">'+lk[1]+'</span>'
      :'<b class="ixv-en">&nbsp;</b><span class="ixv-ep">&nbsp;</span><s class="ixv-el">&nbsp;</s><span class="ixv-eb">Ver producto</span>';
    var ir=function(){tk("video_ver_producto",{producto:slug});location.href=url};
    e.addEventListener("click",ir);e.addEventListener("keydown",function(k){if(k.key==="Enter")ir()});
    if(!lk)datos(slug,function(x){
      q(".ixv-en",e).textContent=x.n;
      q(".ixv-ep",e).innerHTML=(x.desde?'<small>desde </small>':'')+x.ef+'<small class="ixv-ee"> en efectivo</small>';
      q(".ixv-el",e).textContent=x.li;
    });
  }
  media.parentNode.insertBefore(e,media.nextSibling);p.classList.add("ixv-con");
}

// Producto (lo que va después de /productos/) → videos
var VAJ="vajilleros",PROD={
  "comoda-4-cajones":["comoda-4-cajones"],"barra-mn":["barra-mn"],"rack-34":["rack-34"],"rack-34-1-60":["rack-34"],"rack-34-2-00":["rack-34"],"rack-34-2-20":["rack-34"],
  "mesa-ratona-elevable":["mesa-ratona-elevable"],"combo-living-rack-34-mesa-ratona-elevable":["rack-34","mesa-ratona-elevable"],
  "modulo-moderno-2-40":["modulo-moderno"],"modulo-moderno-2-00":["modulo-moderno"],"modulo-inferior-vigilante":["vigilante"],"biblioteca-venecia":["biblioteca-venecia"],
  "comoda-6-cajones-chico":["historias-comoda-6"],"comoda-6-cajones-mediano":["historias-comoda-6"],"comoda-6-cajones-grande":["historias-comoda-6"],
  "vajillero-noa-mediano":[VAJ],"vajillero-noa-grande":[VAJ],"vajillero-hades":[VAJ],"vajillero-frank":[VAJ],"vajillero-frank-xl":[VAJ],
  "vajillero-ares":[VAJ],"vajillero-ares-xl":[VAJ],"vajillero-astuk":[VAJ],"vajillero-madrid-mediano":[VAJ],"vajillero-biblioteca":[VAJ]
};

function video(n,extra){
  return '<video class="ixv-v'+(extra||"")+'" muted loop playsinline webkit-playsinline preload="none" poster="'+V+n+'.jpg" src="'+V+n+'.mp4" data-ixv="'+n+'"></video>';
}
function pantalla(v){
  try{if(v.requestFullscreen)v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else if(v.webkitRequestFullscreen)v.webkitRequestFullscreen()}catch(e){}
}
// Reproduce solo los videos que se ven (sin sonido); los demás quedan en pausa
var io="IntersectionObserver"in window?new IntersectionObserver(function(es){es.forEach(function(x){
  var v=x.target;if(x.isIntersecting&&x.intersectionRatio>.5){var p=v.play();p&&p.catch&&p.catch(function(){})}else if(!v.paused)v.pause();
})},{threshold:[0,.5,.6]}):null;
function mirar(v){if(io)io.observe(v);else v.preload="metadata"}

/* 1) Inicio */
function inicio(){
  var r=q(".ivr");if(!r||r.__ixv)return;
  var ps=qa(":scope > p",r);if(ps.length<4)return;r.__ixv=1;
  INICIO.forEach(function(x){
    var p=d.createElement("p");p.className="ixv-p";
    p.innerHTML=video(x[1])+'<a role="button" aria-label="Activar sonido"></a><a role="button" aria-label="Pantalla completa"></a>';
    var ref=r.children[x[0]-1];ref?r.insertBefore(p,ref):r.appendChild(p);
    mirar(q("video",p));
  });
  r.classList.add("ixv-ok");
  // Etiquetas de producto: se cargan cuando la fila de videos está cerca de la pantalla
  function poner(){qa(":scope > p",r).forEach(function(p){
    var v=q("video",p),f=q("iframe",p),k=v?v.dataset.ixv:((f&&(f.getAttribute("data-src")||f.src)||"").split("/")[3]||"").slice(0,8);
    etiqueta(p,k);
  })}
  if("IntersectionObserver"in window){var o2=new IntersectionObserver(function(es){if(es[0].isIntersecting){o2.disconnect();poner()}},{rootMargin:"600px"});o2.observe(r)}else poner();
  // Botones de sonido y pantalla completa de nuestros videos (los de los 4 viejos los maneja el panel)
  r.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a"),p=a&&a.parentNode,v=p&&q("video",p);if(!v)return;
    e.preventDefault();e.stopPropagation();
    if(/sonido/i.test(a.getAttribute("aria-label")||"")){
      var on=v.muted;qa("video.ixv-v",r).forEach(function(o){if(o!==v){o.muted=true}});
      qa("a.on",r).forEach(function(o){if(o!==a&&q("video",o.parentNode))o.classList.remove("on")});
      v.muted=!on;a.classList.toggle("on",on);if(on){var pl=v.play();pl&&pl.catch&&pl.catch(function(){})}
      tk("video_sonido",{video:v.dataset.ixv});
    }else{pantalla(v);tk("video_pantalla",{video:v.dataset.ixv})}
  },true);
  // Flechas en la compu (con 13 videos la fila no entra en la pantalla)
  if(!q(".ixv-fl")&&r.parentNode){
    var w=d.createElement("div");w.className="ixv-w";r.parentNode.insertBefore(w,r);w.appendChild(r);
    w.insertAdjacentHTML("beforeend",'<button type="button" class="ixv-fl ixv-l" aria-label="Videos anteriores">‹</button><button type="button" class="ixv-fl ixv-r" aria-label="Más videos">›</button>');
    function paso(k){r.scrollBy({left:k*Math.max(200,r.clientWidth*.8),behavior:"smooth"})}
    q(".ixv-l",w).addEventListener("click",function(){paso(-1)});q(".ixv-r",w).addEventListener("click",function(){paso(1)});
  }
}

/* 2) Página de producto */
// a) En la galería: segundo lugar (después de la primera foto). Se renumeran fotos y miniaturas para que
//    la tienda siga mostrando la foto correcta al elegir un color (la busca por su número de posición).
// b) Debajo de la descripción: sección "Miralo en video".
function botones(s,v,n){
  q(".ixv-son",s).addEventListener("click",function(e){e.preventDefault();e.stopPropagation();v.muted=!v.muted;this.classList.toggle("on",!v.muted);if(!v.muted){var p=v.play();p&&p.catch&&p.catch(function(){})}tk("video_sonido",{video:n})});
  q(".ixv-pan",s).addEventListener("click",function(e){e.preventDefault();e.stopPropagation();pantalla(v);tk("video_pantalla",{video:n})});
}
var BOT='<button type="button" class="ixv-b ixv-son" aria-label="Activar sonido"></button><button type="button" class="ixv-b ixv-pan" aria-label="Pantalla completa"></button>';
function numerar(w,tw){
  var J=window.jQueryNuvem||window.jQuery;
  [].slice.call(w.children).forEach(function(s,i){s.setAttribute("data-image-position",i);try{J&&J(s).data("imagePosition",i)}catch(e){}});
  if(tw)qa(".js-product-thumb",tw).forEach(function(a,i){a.setAttribute("data-thumb-loop",i);try{J&&J(a).data("thumbLoop",i)}catch(e){}});
}
function producto(){
  var m=location.pathname.match(/\/productos\/([^\/?#]+)/);if(!m)return;
  var lista=PROD[m[1]];if(!lista)return;
  var sw=q(".js-swiper-product");if(!sw||!sw.swiper||sw.__ixv)return;sw.__ixv=1;
  var w=q(".swiper-wrapper",sw),ts=q(".js-swiper-product-thumbs"),tw=ts&&q(".swiper-wrapper",ts);
  lista.forEach(function(n,k){
    var s=d.createElement("div");s.className="swiper-slide slider-slide product-slide ixv-s";
    s.innerHTML='<div class="ixv-in">'+video(n)+BOT+'</div>';
    var ref=w.children[1+k];ref?w.insertBefore(s,ref):w.appendChild(s);
    var v=q("video",s);botones(s,v,n);
    if(tw){
      var t=d.createElement("div");t.className="swiper-slide h-auto w-auto";
      t.innerHTML='<a href="#" class="js-product-thumb product-thumb d-block position-relative mr-3 mr-md-0 mb-md-3 ixv-t" style="padding-bottom:100%" aria-label="Ver video"><img class="img-absolute img-absolute-centered" src="'+V+n+'.jpg" alt="Video"></a>';
      var tref=tw.children[1+k];tref?tw.insertBefore(t,tref):tw.appendChild(t);
      q("a",t).addEventListener("click",function(e){e.preventDefault();e.stopPropagation();sw.swiper.slideTo([].indexOf.call(w.children,s));qa(".js-product-thumb.selected").forEach(function(o){o.classList.remove("selected")});this.classList.add("selected");tk("video_producto",{video:n})});
    }
  });
  numerar(w,tw);
  try{sw.swiper.update();ts&&ts.swiper&&ts.swiper.update();sw.swiper.slideTo(0,0)}catch(e){}
  // El recuadro de la galería tiene un alto propio (según la pantalla): el video se acomoda a ese alto para verse entero.
  function ajustar(){
    var h=sw.clientHeight,wd=sw.clientWidth;
    qa(".ixv-in",sw).forEach(function(x){x.style.paddingBottom="0";x.style.height=(h>80?Math.min(h,wd):wd)+"px"});
  }
  // Arranca solo el video de la foto que se está mirando, y solo si la galería está a la vista
  var visible=true;
  function activo(){
    var s=sw.swiper.slides[sw.swiper.activeIndex];
    qa(".ixv-s video",sw).forEach(function(v){
      if(visible&&s&&s.contains(v)){var p=v.play();p&&p.catch&&p.catch(function(){})}else if(!v.paused)v.pause();
    });
  }
  if("IntersectionObserver"in window)new IntersectionObserver(function(es){visible=es[0].isIntersecting;activo()},{threshold:.3}).observe(sw);
  ajustar();sw.swiper.on("slideChange",function(){ajustar();activo()});sw.swiper.on("slideChangeTransitionEnd",ajustar);
  addEventListener("resize",ajustar);[600,1500,3500].forEach(function(t){setTimeout(ajustar,t)});
  abajo(lista);
}
function abajo(lista){
  if(q(".ixv-ab"))return;
  var h=qa("h5,h4,h3,h2").filter(function(x){return /^\s*Descripci[oó]n\s*$/.test(x.textContent)})[0];
  var caja=h&&h.parentNode;if(!caja||!caja.parentNode)return;
  var sec=d.createElement("div");sec.className="ixv-ab px-md-3 pb-4";
  sec.innerHTML='<h5 class="font-big mb-3">Miralo en video</h5><div class="ixv-fila">'+lista.map(function(n){return '<div class="ixv-it">'+video(n)+BOT+'</div>'}).join("")+'</div>';
  caja.parentNode.insertBefore(sec,caja.nextSibling);
  qa(".ixv-it",sec).forEach(function(it,k){var v=q("video",it);botones(it,v,lista[k]);mirar(v)});
}

function todo(){try{inicio()}catch(e){}try{producto()}catch(e){}}
var k=0,iv=setInterval(function(){todo();if(++k>40)clearInterval(iv)},500);todo();
})();

/* ===== mejoras-1312.js ===== */
;(function(){
// Ficha y carrito nuevos (13/12/2026, aprobados por Astor en la maqueta).
// 1) Ficha: precio de lista tachado, efectivo, ahorro y dos recuadros (Efectivo con la seña / Tarjeta en cuotas).
//    Los montos se leen de la página: si cambia el precio, la medida o la opción, cambian solos.
// 2) Carrito (el que se abre al costado y la página /comprar): se elige Efectivo o Tarjeta y se ve cuánto se paga hoy y cuánto
//    en la entrega, con el envío ya incluido. Elegir acá solo muestra las cuentas: la forma de pago se elige al pagar.
// 3) Inicio: en "Más vendidos", "3 cuotas de $…".
// Nada de esto cambia precios, descuentos ni envíos. Si falta algún dato, queda lo que muestra Tiendanube.
if(window.__ixfc)return;window.__ixfc=1;
var d=document,WA="5491124684500";
function q(s,r){return(r||d).querySelector(s)}
function qa(s,r){return[].slice.call((r||d).querySelectorAll(s))}
function num(t){t=String(t||"").replace(/[^\d,]/g,"").replace(",",".");return t?+t||0:0}
function pl(n){return"$"+Math.round(n).toLocaleString("es-AR")}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function wa(t){return"https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
var LOGO='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" aria-hidden="true"><path d="M1.96,253.94C1.96,113.91,115.86,0,255.9,0c67.78,0,131.7,26.46,179.61,74.48,47.42,47.54,76.49,111.17,76.49,179.57,0,140.36-116.49,253.94-256.1,253.94h-.1c-39.03,0-77.43-8.96-112.17-26.11l-111.52,29.28c-8.85,2.32-18.26-.25-24.7-6.76-6.43-6.5-8.91-15.94-6.49-24.77l29.67-108.31C11.79,335.17,1.96,294.97,1.96,253.94ZM255.9,51.2c-111.76,0-202.74,90.98-202.74,202.74,0,35.75,9.32,70.64,27.03,101.4,3.41,5.92,4.31,12.95,2.5,19.53l-20.68,75.5,78.15-20.52c6.32-1.66,13.04-.84,18.77,2.29,29.54,16.14,62.86,24.64,96.86,24.64h.1c111.98,0,204.9-91.3,204.9-202.74,0-53.59-22.77-104.54-61.54-143.41-38.28-38.38-89.15-59.44-143.36-59.44Zm77.8,220.85c5.21,1.98,33.12,16.73,38.74,19.81,5.62,2.97,9.4,4.51,10.73,7.26,1.43,2.53,1.43,14.75-3.27,29.05-4.7,14.31-27.29,27.29-38.23,29.05-17.99,2.86-32.09,1.43-68.07-15.3-56.93-26.52-94.03-88.15-96.9-92.22-2.76-4.07-23.1-33.12-23.1-63.17s14.62-44.79,19.83-50.95c5.21-6.05,11.35-7.59,15.13-7.59s7.56,0,10.83,.22c3.48,.22,8.18-1.43,12.78,10.45,4.7,12.22,16.05,42.26,17.48,45.34,1.43,3.08,2.35,6.6,.51,10.67-10.83,23.33-22.49,22.56-16.66,33.34,21.98,40.61,43.85,54.69,77.17,72.63,5.62,3.08,9,2.53,12.27-1.54,3.37-4.18,14.21-17.83,17.99-23.99,3.78-6.16,7.56-5.17,12.77-3.08Z"></path></svg>';

/* ---------- seña y plazos ---------- */
var SENA={uno:30000,varios:60000,living:50000};
function esLiving(h){return/^(rack-|panel-|modulo-|mesa-ratona|estante-flotante|combo-living)/.test(h)}
function unidades(h){return/^(combo-|par-de-)/.test(h)?2:1}
function senaDe(jul,liv){return(jul>=2?SENA.varios:jul?SENA.uno:0)+(liv?SENA.living:0)}
function slug(u){return(String(u||"").match(/\/productos\/([^\/?#]+)/)||[])[1]||""}

/* ---------- 1) ficha ---------- */
function ficha(){
  var pc=q(".price-container"),h=slug(location.pathname);if(!pc||!h||!q(".js-product-form"))return;
  var l=num((q("#price_display",pc)||{}).textContent),e=num((q(".js-payment-discount-price-product",pc)||{}).textContent);
  var b=q(".nf",pc);
  if(!l||!e||e>=l){if(b){b.remove();d.body.classList.remove("nf-on")}return}
  var cn=num((q(".js-installment-amount",pc)||{}).textContent)||3,cp=num((q(".js-installment-price",pc)||{}).textContent)||l/cn;
  if(Math.abs(cp*cn-l)>cn)cp=l/cn;
  var liv=esLiving(h),s=liv?senaDe(0,1):senaDe(unidades(h),0),firma=[l,e,cn,s].join("|");
  if(!b){
    b=d.createElement("div");b.className="nf";pc.insertBefore(b,pc.firstChild);d.body.classList.add("nf-on");
    b.addEventListener("click",function(ev){if(ev.target.closest(".nf-tj")){var m=q(".js-product-payments-container",pc);m&&m.click()}});
  }
  if(b.getAttribute("data-f")!==firma){
    b.setAttribute("data-f",firma);
    b.innerHTML='<s>'+pl(l)+'</s><div class="nf-p"><b>'+pl(e)+'</b> en efectivo</div><div class="nf-a">Ahorrás '+pl(l-e)+' pagando en efectivo</div>'+
      '<div class="nf-o nf-ef"><b>Efectivo</b><strong>'+pl(e)+'</strong><span>Hoy pagás <b>solo '+pl(s)+' de seña</b> por transferencia. El resto, en efectivo cuando te llega.</span></div>'+
      '<div class="nf-o nf-tj" role="button" tabindex="0"><b>Tarjeta</b><strong>'+cn+' x '+pl(cp)+'</strong><span>Los muebles se pagan online en '+cn+' cuotas. El envío se abona en efectivo en la entrega.</span></div>';
  }
  var st=q(".ix-steps ol");
  if(st&&!st.getAttribute("data-nf")){
    st.setAttribute("data-nf",1);var li=qa("li",st);
    if(li.length===4){
      var fab=q("span",li[1]).innerHTML,fin=liv?" Si es flotante, la instalación en la pared es opcional.":"";
      q("span",li[1]).innerHTML="<b>Transferís la seña de "+pl(s)+"</b>Te mostramos los datos al terminar y nos mandás el comprobante por WhatsApp";
      q("span",li[2]).innerHTML=fab;
      q("span",li[3]).innerHTML="<b>Te llega armado</b>Coordinamos día y horario por WhatsApp. El resto se paga en efectivo al recibir."+fin;
    }
  }
}

/* ---------- 2) carrito ---------- */
var pago="ef";try{pago=sessionStorage.ixpago==="tj"?"tj":"ef"}catch(e){}
var avisado=false;
function carritos(){var r=[],m=q("#modal-cart form"),p=/^\/comprar\/?$/.test(location.pathname)&&q('form[data-store="cart-form"]:not(.js-ajax-cart-panel)');if(m)r.push(m);if(p)r.push(p);return r}
function envio(r){
  var i=qa("input.js-shipping-method",r).filter(function(x){return x.checked})[0];
  if(!i)return null;
  var n=i.getAttribute("data-name")||"",m=n.match(/\$\s?([\d.]+)/),pr=+i.getAttribute("data-price")||0;
  if(/retir/i.test(n))return{v:0,ret:true};
  if(m)return{v:num(m[1])};
  return pr?{v:pr}:{v:null};
}
function opciones(r){
  qa("input.js-shipping-method",r).forEach(function(i){
    var l=i.closest("label"),t=l&&q(".shipping-option-name",l);if(!t||q(".nc-en",t))return;
    var n=i.getAttribute("data-name")||"",ret=/retir/i.test(n),m=n.match(/\$\s?[\d.]+/);
    if(!ret&&!m)return;
    var tit=ret?n.split(/[,.]/)[0]:n.split(":")[0],sub=ret?"Coordiná por WhatsApp":"En efectivo al recibir";
    t.innerHTML='<span class="nc-en"><span>'+esc(tit)+"<small>"+esc(sub)+"</small></span><b>"+(ret?"Gratis":esc(m[0].replace(/\s/g,"")))+"</b></span>";
    var g=q('[data-component="option.price"]',l);if(g)g.style.display="none";
  });
}
function datos(r){
  var it=qa(".js-cart-item",r),jul=0,liv=0,aho=0,n=0,lin=[],ads=[];if(!it.length)return null;
  it.forEach(function(x){
    var a=q('a[href*="/productos/"]',x),h=slug(a&&a.getAttribute("href")),nm=((q(".cart-item-name",x)||{}).textContent||"").replace(/\s+/g," ").trim(),c=parseInt((q(".js-cart-quantity-input",x)||{}).value,10)||1;
    if(/^Ahorro por/i.test(nm)){var m=nm.match(/\$\s?([\d.]+)/);aho+=(m?num(m[1]):/mesas de luz/i.test(nm)?15000:30000)*c;return}
    lin.push("• "+(c>1?c+" x ":"")+nm);
    var ad=/^instalaci/i.test(nm)?["Instalación",40000]:/^soporte fijo/i.test(nm)?["Soporte para TV",20000]:null;if(ad){ads.push([ad[0],ad[1]*c,function(s){return/recibir/.test(s)?0:num(s)}((q(".js-cart-item-subtotal",x)||{}).textContent||"")]);return}
    var u=unidades(h)*c;n+=u;if(esLiving(h))liv+=u;else jul+=u;
  });
  var lista=num((q(".js-cart-total",r)||{}).textContent),p=q(".js-payment-discount-price-cart",r),ef=num((p||{}).textContent);
  if(!n||!lista||!ef||ef>lista)return null;
  if(n<2)aho=0;
  // adicionales: en efectivo se pagan al recibir; con tarjeta van a precio de lista, en las cuotas
  var rt=ef/lista,ae=0,al=0;ads=ads.map(function(a){var L=a[2]||a[1]/.75,E=a[2]?a[2]*rt:a[1];if(!a[2]){ef+=E;lista+=L}ae+=E;al+=L;return[a[0],E,L]});
  // en /comprar el precio en efectivo ya viene con el ahorro del combo restado
  if(p.getAttribute("data-ixs")===p.textContent)ef+=aho;
  var D=window.__ixD,sl=liv&&!jul;
  return{ef:ef-aho,bruto:ef-ae,lista:lista,mlista:lista-al,aho:aho,ads:ads,sena:senaDe(jul,liv),lin:lin,env:envio(r),pct:Math.round((1-ef/lista)*100),
    nom:((q(".js-payment-discount-name-cart",r)||{}).textContent||"").trim()||"Efectivo – 25% OFF",
    dias:sl?"5 a 7 días":"8 a 10 días hábiles",f1:D?D.za(sl?D.gt(5):D.At(8)):"",f2:D?D.za(sl?D.gt(7):D.At(10)):""};
}
function fila(a,b,c){return'<div class="nc-r'+(c?" "+c:"")+'"><span>'+a+"</span><span>"+b+"</span></div>"}
function pintar(r){
  opciones(r);
  var t=datos(r),btn=q('[name="go_to_checkout"]',r),tot=q(".cart-totals-container",r),a=q(".nc",r),z=q(".nc2",r),n=q(".nc3",r),bb=btn&&(btn.closest(".js-ajax-cart-submit")||btn);
  if(!t||!btn||!tot){r.classList.remove("nc-on");if(a)a.style.display="none";if(z)z.style.display="none";if(n)n.style.display="none";return null}
  if(!a){a=d.createElement("div");a.className="nc";tot.parentNode.insertBefore(a,tot);
    a.addEventListener("click",function(e){
      var b=e.target.closest(".nc-s button");if(b){pago=b.getAttribute("data-g");try{sessionStorage.ixpago=pago}catch(x){}try{window.ixTrack&&ixTrack("carrito_forma_pago",{forma:pago==="tj"?"tarjeta":"efectivo"})}catch(x){}todo();return}
      if(e.target.closest(".nc-cp")){e.preventDefault();pedirCp(r)}});}
  if(!z){z=d.createElement("div");z.className="nc2";bb.insertAdjacentElement("afterend",z)}
  if(!n){n=d.createElement("p");n.className="nc3 nc-n"}
  if(bb.nextElementSibling!==n)bb.insertAdjacentElement("afterend",n); // siempre pegado al botón, antes de "Reservar con seña"
  r.classList.add("nc-on");r.classList.toggle("nc-tjt",pago==="tj");a.style.display=z.style.display="";n.style.display=pago==="ef"?"":"none";
  var calc=qa(".js-shipping-calculator-spinner",r).some(function(x){return x.offsetHeight>0}),ev=t.env,
    falta=calc?"Calculando…":'<a href="#" class="nc-cp">Poné tu código postal</a>',
    et=!ev?falta:ev.ret?"Gratis (retiro)":ev.v===null?"A coordinar":pl(ev.v),v=ev&&ev.v||0,fad=function(i){return t.ads.map(function(x){return fila(x[0],pl(x[i]))}).join("")};
  var f=JSON.stringify([pago,t,calc]);
  if(a.getAttribute("data-f")!==f){
    a.setAttribute("data-f",f);
    var h='<div class="nc-s"><button type="button" data-g="ef"'+(pago==="ef"?' class="on"':"")+"><b>Efectivo</b>"+t.pct+'% OFF · seña hoy</button><button type="button" data-g="tj"'+(pago==="tj"?' class="on"':"")+"><b>Tarjeta</b>Online en 3 cuotas</button></div>";
    if(pago==="ef"){
      h+=fila("Muebles",pl(t.bruto))+(t.aho?fila("Ahorro por combo","−"+pl(t.aho),"nc-ah"):"")+fad(1)+fila("Envío",et)+fila("Total en efectivo",pl(t.ef+v),"nc-t")+
      '<div class="nc-h"><div class="nc-h1"><span>Hoy pagás solo la seña</span><b>'+pl(t.sena)+"</b></div><p>Por transferencia. Al terminar la compra te mostramos los datos para transferir.</p>"+
      '<div class="nc-h2"><span>'+(ev&&ev.ret?"Restaría abonar en efectivo al retirar:":"Restaría abonar en efectivo en la entrega:")+"</span>"+(ev?"<b>"+pl(t.ef+v-t.sena)+"</b>":falta)+"</div>"+
      (ev&&ev.v===null?"<p>Sin el envío: te confirmamos el valor por WhatsApp.</p>":"")+"</div>";
    }else{
      h+=fila("Muebles",pl(t.mlista))+fad(2)+fila("Envío<small>Se abona en efectivo en la entrega</small>",et)+fila("Total con tarjeta",pl(t.lista),"nc-t")+fila("En 3 cuotas de","<b>"+pl(t.lista/3)+"</b>")+
      '<p class="nc-n">Pagando en efectivo te sale <b>'+pl(t.ef)+"</b> (ahorrás "+pl(t.lista-t.ef)+").</p>";
    }
    a.innerHTML=h;
    var pag=!r.classList.contains("js-ajax-cart-panel");
    n.innerHTML="Al pagar, elegí <b>“"+esc(t.nom)+"”</b>.";
    z.innerHTML=""+
      (t.f1?'<div class="nc-e">🚚 Te lo entregamos <b>armado</b> entre el <b>'+t.f1+"</b> y el <b>"+t.f2+"</b><small>Fecha estimada · la coordinamos por WhatsApp</small></div>":"")+
      (pago==="ef"?'<div class="nc-q"><h3>Qué pasa después</h3><ol><li><i>1</i><div>Elegís y pagás<small>Al pagar, elegí <b>“'+esc(t.nom)+'”</b>.</small></div></li><li><i>2</i><div>Transferís la seña de '+pl(t.sena)+"<small>Te mostramos los datos al terminar y nos mandás el comprobante por WhatsApp.</small></div></li><li><i>3</i><div>Lo fabricamos<small>En "+t.dias+", en los colores que elegiste.</small></div></li><li><i>4</i><div>Te llega armado<small>Coordinamos día y horario por WhatsApp. El resto se paga en efectivo al recibir.</small></div></li></ol></div>":"")+
      (pag?"":'<a class="nc-w" target="_blank" rel="noopener" href="'+wa("¡Hola! Quiero consultar por este pedido:\n"+t.lin.join("\n"))+'">'+LOGO+"¿Dudas? Escribinos por WhatsApp</a>")+
      '<div class="nc-rs"><i>★★★★★</i>“Compramos online sin conocer el local y nos atendieron muy bien…”<small>Reseña de Google · 4,9 con más de 150 reseñas</small></div>';
  }
  return{tj:pago==="tj",ef:pl(t.ef+v),v:pago==="tj"?pl(t.lista):pl(t.ef+v)};
}
function pedirCp(r){
  var ch=q(".js-shipping-calculator-change-zipcode",r),i=q(".js-shipping-input",r);if(!i)return;
  if(ch&&ch.offsetHeight&&!qa("input.js-shipping-method",r).length)ch.click();
  i.classList.add("nc-falta");
  // 17/12/2026: además decir por qué no avanzó (antes solo marcaba el campo en rojo)
  var av=q(".nc-cpav",r);if(!av){av=d.createElement("p");av.className="nc-cpav";av.setAttribute("role","alert");(i.closest(".js-shipping-calculator-head")||i.closest(".input-append,.form-row")||i).insertAdjacentElement("afterend",av)}
  av.innerHTML="<b>Poné tu código postal</b> para ver el costo de envío y la fecha de entrega. Si preferís, volvé a tocar <b>Iniciar compra</b> y lo completás después.";
  i.addEventListener("input",function(){if(i.value.length>=4){i.classList.remove("nc-falta");av&&av.parentNode&&av.remove()}});
  try{i.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){}setTimeout(function(){i.focus({preventScroll:true})},350);
}
// "Iniciar compra" sin código postal: lo pide una vez (si vuelve a tocar, sigue igual para no trabar la compra)
d.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest('[name="go_to_checkout"]');if(!b||avisado)return;var r=b.closest("form");
  if(!r||!r.classList.contains("nc-on")||envio(r)||!q(".js-shipping-input",r))return;
  avisado=true;e.preventDefault();e.stopImmediatePropagation();pedirCp(r);
},true);
// "Consultas" por WhatsApp arriba del carrito
function cabeza(){
  var h=q("#modal-cart .modal-header .row");
  if(h&&!q(".nc-wa",h)){var c=d.createElement("div");c.className="col-auto";c.innerHTML='<a class="nc-wa" target="_blank" rel="noopener" href="'+wa("¡Hola! Tengo una consulta sobre mi carrito.")+'">'+LOGO+"Consultas</a>";h.insertBefore(c,h.lastElementChild);
    c.addEventListener("click",function(e){e.stopPropagation()})}
}

/* ---------- 3) inicio: "3 cuotas de $…" en los más vendidos ---------- */
function cuotas(){
  if(location.pathname!=="/")return;
  qa('[data-store="home-products-featured"] .product-installments').forEach(function(x){
    if(x.getAttribute("data-c"))return;var n=q(".js-installment-amount",x),p=q(".js-installment-price",x);if(!n||!p)return;
    x.setAttribute("data-c",1);qa("span",x).forEach(function(s){if(s!==n&&s!==p&&!s.contains(n)&&!s.contains(p))s.style.display="none"});
    n.insertAdjacentText("afterend"," cuotas de ");
  });
}
/* ---------- 4) listas: combos con el ahorro ya restado (igual que en su página) ---------- */
function precioCombos(){
  qa(".js-item-product").forEach(function(c){
    var a=q('a[href*="/productos/"]',c),h=slug(a&&a.getAttribute("href"));if(!/^(combo-|par-de-mesas)/.test(h))return;
    var p=q(".js-payment-discount-price-product",c);if(!p||p.getAttribute("data-nc"))return;
    var r=(+p.getAttribute("data-priceraw-without-shipping")||0)/100||num(p.textContent),par=/^par-/.test(h),ah=par?15000:30000;if(r<=ah)return;
    p.setAttribute("data-nc",1);p.textContent=pl(r-ah)+" ";
    var t=d.createElement("div");t.className="nl-ah";t.textContent="Ya con "+pl(ah)+" de ahorro"+(par?"":" por combo");
    var b=p.closest(".js-payment-discount-price-product-container")||p;b.parentNode.insertBefore(t,b.nextSibling);
  });
}
/* ---------- 5) Línea Habitación: los combos van al final y hay botones por tipo de mueble ---------- */
var CATS=[["Cómodas","comodas"],["Mesas de luz","mesas-de-luz"],["Camas","camas-box"],["Placards","placard"],["Botineros","botineros"],["Chifoniers","chifonier"],["Combos","combos-1muao"]];
function habitacion(){
  if(!/^\/linea-habitacion\//.test(location.pathname))return;
  // si el cliente elige un orden (precio, más vendidos…), se respeta el suyo
  d.body.classList.toggle("nl-hab",!/[?&]sort_by=(?!user)/.test(location.search));
  if(location.pathname!=="/linea-habitacion/")return;
  var h=q(".page-header h1")||q("h1"),v=q(".nl-cats");if(!h)return;
  if(v){if(h.nextElementSibling!==v)h.insertAdjacentElement("afterend",v);return}
  var n=d.createElement("nav");n.className="nl-cats";n.setAttribute("aria-label","Tipos de mueble");
  n.innerHTML=CATS.map(function(c){return'<a href="/linea-habitacion/'+c[1]+'/">'+c[0]+"</a>"}).join("");h.insertAdjacentElement("afterend",n);
}
/* ---------- 6) ficha: qué no viene incluido (en las fotos se ven) ---------- */
function incluye(){
  var h=slug(location.pathname),f=q(".js-product-form");if(!f||q(".nf-no"))return;
  var t=/^mesa-(redonda|king|brooklyn)/.test(h)?"Las sillas no están incluidas.":/^(cama-|combo-dormitorio-cama)/.test(h)?"El colchón no está incluido.":"";if(!t)return;
  var p=d.createElement("p");p.className="nf-no";p.textContent=t;f.parentNode.insertBefore(p,f);
}
function todo(){
  try{precioCombos()}catch(e){}try{habitacion()}catch(e){}try{incluye()}catch(e){}
  try{ficha()}catch(e){}try{cabeza()}catch(e){}try{cuotas()}catch(e){}
  var u=null;carritos().forEach(function(r){try{var x=pintar(r);if(x&&!r.classList.contains("js-ajax-cart-panel"))u=x}catch(e){r.classList.remove("nc-on")}});
  window.__ixTot=u;
}
ixVigilar(todo,{cada:400});
})();

/* ===== mejoras-1412.js ===== */
;(function(){
// Ficha: instalación y soporte para TV junto a "Elegí cómo lo querés" (14/12/2026, aprobado por Astor). En la ficha no se muestran los valores con tarjeta.
// Muebles para TV de más de 65": no se ofrece el soporte (ni en la ficha, ni en el carrito, ni en las preguntas).
if(window.__ixad)return;window.__ixad=1;
var d=document,GRANDE=/^(modulo-moderno-2-40|modulo-moderno-2-00|combo-living-modulo-moderno-2-40-mesa-ratona-clasica|modulo-inferior-vigilante|rack-moderno|rack-vigilante)$/,X=[
 {k:"ins",id:"381282471",v:"1639824252",n:"Instalación a domicilio",t:"Instalación en la pared",s:"El día de la entrega",p:40000},
 {k:"sop",id:"381282528",v:"1639824493",n:"Soporte fijo",t:"Soporte fijo para TV",s:'Para TV de hasta 65"',p:20000}];
function q(s,r){return(r||d).querySelector(s)}
function qa(s,r){return[].slice.call((r||d).querySelectorAll(s))}
function pl(n){return"$"+Math.round(n).toLocaleString("es-AR")}
function slug(u){return(String(u||"").match(/\/productos\/([^\/?#]+)/)||[])[1]||""}
function nom(i){return((q(".cart-item-name",i)||{}).textContent||"").trim()}
function enCarrito(x){return qa(".js-cart-item").some(function(i){return nom(i).indexOf(x.n)===0})}
function llevaSoporte(h){return/^(rack-|panel-|modulo-|combo-living-)/.test(h)&&!GRANDE.test(h)}
var sel={};
function armar(){
  var f=q("#product_form"),h=slug(location.pathname),vr=f&&q(".js-product-variants",f);
  if(!f||!vr||!/^(rack-|panel-|modulo-|estante-flotante|combo-living-)/.test(h))return;
  var op=qa("select",vr).filter(function(s){return qa("option",s).some(function(o){return/^Flotante/i.test(o.textContent.trim())})})[0];
  var cuelga=/^(panel-|estante-|combo-living-panel)/.test(h)||!!op&&/^Flotante/i.test(((op.options[op.selectedIndex]||{}).textContent||"").trim());
  var ver={ins:cuelga,sop:llevaSoporte(h)},b=q(".ad");
  if(!b){
    b=d.createElement("div");b.className="ad";
    b.innerHTML='<p class="ad-h">¿Le sumás algo? <span>Opcional</span></p>'+X.map(function(x){return'<label class="ad-o" data-k="'+x.k+'"><input type="checkbox"><span><b>'+x.t+"</b><small>"+x.s+"</small></span><em>+"+pl(x.p)+"<small>en efectivo</small></em></label>"}).join("")+
      '<p class="ad-n"><b>En efectivo con seña:</b> lo pagás cuando recibís el mueble. <b>Con tarjeta:</b> se suma a las 3 cuotas.</p>';
    vr.insertAdjacentElement("afterend",b);
    b.addEventListener("change",function(e){var l=e.target.closest(".ad-o");if(l){sel[l.getAttribute("data-k")]=e.target.checked;armar()}});
  }
  qa(".ad-o",b).forEach(function(l){var k=l.getAttribute("data-k"),i=q("input",l);if(!ver[k])sel[k]=false;l.style.display=ver[k]?"":"none";i.checked=!!sel[k];l.classList.toggle("on",!!sel[k])});
  b.style.display=ver.ins||ver.sop?"":"none";
}
function preguntas(){
  var h=slug(location.pathname);if(!h)return;
  qa("details").forEach(function(x){
    if(x.getAttribute("data-ad"))return;var s=q("summary",x),t=s?s.textContent:"",r=s&&s.nextElementSibling;if(!r)return;
    if(/Hacen la instalación/.test(t)){x.setAttribute("data-ad",1);r.textContent="Sí, lo instalamos cuando te entregamos el mueble: "+pl(40000)+" en efectivo al recibir. Si pagás con tarjeta, se suma a las 3 cuotas. Lo tildás antes de agregar el mueble al carrito."}
    else if(/soporte de la TV/.test(t)){x.setAttribute("data-ad",1);r.textContent=llevaSoporte(h)?'No viene incluido, pero podés sumar un soporte fijo para TV de hasta 65": '+pl(20000)+" en efectivo al recibir. Si pagás con tarjeta, se suma a las 3 cuotas.":"No, el soporte de la TV no está incluido."}
  });
}
function carrito(){
  var hs=qa(".js-cart-item").map(function(i){var a=q('a[href*="/productos/"]',i);return slug(a&&a.getAttribute("href"))}),sop=hs.some(llevaSoporte);
  qa(".js-cart-item").forEach(function(i){
    var x=X.filter(function(x){return nom(i).indexOf(x.n)===0})[0];if(!x)return;i.classList.add("ad-it");
    var c=parseInt((q(".js-cart-quantity-input",i)||{}).value,10)||1,p=q(".ad-p",i);if(!p){p=d.createElement("span");p.className="ad-p";(q(".js-cart-item-subtotal",i)||q(".cart-item-name",i)).insertAdjacentElement("afterend",p)}
    if(p.getAttribute("data-c")!=c){p.setAttribute("data-c",c);p.innerHTML='<i class="ad-ef">'+pl(x.p*c)+' en efectivo</i><i class="ad-tj">'+pl(x.p*c/.75)+"</i>"}
    var nn=q(".cart-item-name",i),tx=[].slice.call(nn.childNodes).concat(qa("*",nn).reduce(function(a,e){return a.concat([].slice.call(e.childNodes))},[]));
    tx.forEach(function(n){if(n.nodeType===3&&/\(se abona/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/\s*\(se abona[^)]*\)/,"")});
  });
  qa(".ckx-o").forEach(function(o){
    var i=q("input",o),x=X.filter(function(x){return x.id===i.getAttribute("data-x")})[0];if(!x)return;
    if(x.k==="sop")o.style.display=sop||i.checked?"":"none";
    var m=q("em i",o),t="en efectivo · "+pl(x.p/.75)+" con tarjeta";if(m&&m.textContent!==t)m.textContent=t;
  });
}
// al agregar el mueble, primero entran los adicionales elegidos (los mismos que ya existen en el carrito)
var listo=false;
d.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("#product_form .js-addtocart:not(.js-addtocart-placeholder)");if(!b||listo)return;
  var v=X.filter(function(x){return sel[x.k]&&!enCarrito(x)});if(!v.length)return;
  e.preventDefault();e.stopImmediatePropagation();b.disabled=true;
  v.reduce(function(p,x){return p.then(function(){var o=new FormData;o.append("add_to_cart",x.id);o.append("variant_id",x.v);o.append("quantity","1");return fetch("/comprar/",{method:"POST",body:o,credentials:"same-origin"})})},Promise.resolve())
   .catch(function(){}).then(function(){b.disabled=false;listo=true;b.click();listo=false});
},true);
function todo(){try{armar()}catch(e){}try{preguntas()}catch(e){}try{carrito()}catch(e){}}
ixVigilar(todo,{cada:400});
})();

/* ===== mejoras-1512.js ===== */
;(function(){
// 14/12/2026, pedido por Astor:
// 1) Menú: en el desplegable de Categorías no dice "Línea" (los tres links de arriba se cambiaron en Tiendanube → Menús).
// 2) Inicio: reseñas más rápidas y cuatro a la vez en computadora.
// 3) Celular: el círculo de WhatsApp se esconde mientras taparía el botón de comprar, el nombre, el precio o el envío.
// 4) Ficha: "¿Necesitás otra medida?" al lado de las opciones; abre el cálculo que ya existe más abajo.
if(window.__ixm15)return;window.__ixm15=1;
var d=document;
function q(s,r){return(r||d).querySelector(s)}
function qa(s,r){return[].slice.call((r||d).querySelectorAll(s))}
function menu(){
  qa(".js-head-main a,#nav-hamburger a,#nav-hamburger .js-toggle-menu-back,.footer-menu-link").forEach(function(a){
    if(a.__l||!/^\s*Línea /.test(a.textContent))return;a.__l=1;
    var w=d.createTreeWalker(a,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode())if(/^\s*Línea /.test(n.nodeValue)){n.nodeValue=n.nodeValue.replace("Línea ","");break}
  });
}
var LISTO=false;
function resenas(){
  if(LISTO)return;var c=q(".js-swiper-banners-news"),s=c&&c.swiper;
  if(!s)return; // espera a que la tienda arme el carrusel
  LISTO=true;c.dataset.ap=1;
  [].forEach.call(c.querySelectorAll("[data-srcset]"),function(n){n.srcset=n.dataset.srcset});
  var C=s.constructor;s.destroy(true,true);
  var ns=new C(c,{loop:true,slidesPerView:1.15,spaceBetween:15,breakpoints:{768:{slidesPerView:3},1200:{slidesPerView:4}},speed:innerWidth<768?4800:3800,autoplay:{delay:0,disableOnInteraction:false}});
  // se frena cuando no está en pantalla (16/12/2026)
  // 17/12/2026: a veces quedaba trabado a mitad de un movimiento (no terminaba nunca). Si está en pantalla y no se movió en 2 s, se reinicia.
  if(!ns.autoplay)return;
  var tocando=false,ult=null,vig=null,ver=false;
  c.addEventListener("pointerdown",function(){tocando=true},{passive:true});
  addEventListener("pointerup",function(){tocando=false},{passive:true});addEventListener("pointercancel",function(){tocando=false},{passive:true});
  function revivir(){try{ns.autoplay.stop();ns.animating=false;ns.autoplay.paused=false;ns.setTransition(0);ns.slideTo(ns.activeIndex,0,false);ns.autoplay.start()}catch(x){}}
  function mirar(){if(!ver||tocando||document.hidden){ult=null;return}var t=Math.round(ns.getTranslate());if(ult!==null&&t===ult)revivir();ult=t}
  if("IntersectionObserver"in window)new IntersectionObserver(function(e){ver=e[0].isIntersecting;ult=null;
    if(ver){revivir();if(!vig)vig=setInterval(mirar,2000)}else{try{ns.autoplay.stop()}catch(x){}clearInterval(vig);vig=null}}).observe(c);
  else setInterval(function(){ver=true;mirar()},2000);
}
function tapa(){
  var w=q(".wa-fl");if(!w)return;var si=false;
  if(innerWidth<768&&(/^\/productos\/[^\/]+/.test(location.pathname)||/^\/comprar/.test(location.pathname))){
    var W=58,right=innerWidth-18,left=right-W,b=innerHeight-(parseFloat(getComputedStyle(w).bottom)||18),t=b-W;
    si=qa('#product_form .js-addtocart,.js-product-detail h1,h1.js-product-name,.nf-p,.nf-o>strong,.ad-o,.om,[name="go_to_checkout"],form:not(.js-ajax-cart-panel) .js-shipping-method + *,form:not(.js-ajax-cart-panel) .nc-en,.nc .nc-r,.nc .nc-h').some(function(e){
      var r=e.getBoundingClientRect();return r.height&&r.width&&r.bottom>t-6&&r.top<b+6&&r.right>left-4&&r.left<right});
  }
  w.classList.toggle("wa-tapa",si);
}
function medida(){
  if(q(".om"))return;var f=q("#product_form"),v=f&&q(".js-product-variants",f),m=q(".md");if(!v||!m)return;
  var p=d.createElement("button");p.type="button";p.className="om";p.innerHTML="<span><b>¿Necesitás otra medida?</b> Calculá el precio</span><i>›</i>";
  v.insertAdjacentElement("afterend",p);
  p.addEventListener("click",function(){
    var bt=q(".md-tg"),pn=q(".md-pm");if(m.tagName==="DETAILS")m.open=true;else if(bt&&pn&&pn.hidden)bt.click();
    try{window.ixTrack&&ixTrack("ficha_otra_medida",{})}catch(e){}
    setTimeout(function(){var y=(q(".pm")||m).getBoundingClientRect().top+scrollY-90;scrollTo({top:m.tagName==="DETAILS"?m.getBoundingClientRect().top+scrollY-90:y,behavior:"smooth"})},60);
  });
}
function todo(){[menu,resenas,medida,tapa].forEach(function(g){try{g()}catch(e){}})}
todo();var k=0,iv=setInterval(function(){todo();if(++k>60)clearInterval(iv)},400);
var pend=0;function sc(){if(pend)return;pend=1;requestAnimationFrame(function(){pend=0;try{tapa()}catch(e){}})}
addEventListener("scroll",sc,{passive:true});addEventListener("resize",sc);
})();

// 15/12/2026, pedido por Astor: en las tarjetas de producto, "o 3 cuotas de $X" sin centavos
(function(){
function pasar(){
  document.querySelectorAll(".item-description .js-max-installments").forEach(function(c){
    if(c.getAttribute("data-tj"))return;
    var v=c.querySelector(".js-installment-price"),n=c.querySelector(".js-installment-amount");if(!v||!n)return;
    var x=+v.textContent.replace(/[^\d,]/g,"").replace(",",".");if(!x)return;
    c.setAttribute("data-tj","1");
    c.textContent="o "+n.textContent.trim()+" cuotas de $"+Math.round(x).toLocaleString("es-AR");
  });
}
ixVigilar(pasar,{cada:1000});
})();

/* ===== mejoras-1612.js ===== */
// 16/12/2026, pedido por Astor: portada con 2 muebles que pasan solos + 4 tarjetas grandes en lugar de los banners (los banners viejos quedan escondidos)
(function(){
if(!document.body.classList.contains("template-home"))return;
var sec=document.querySelector('[data-store="home-banner-promotional"]');if(!sec||document.querySelector(".hx"))return;
// ---- lo que se cambia por campaña ----
// Portada: 2 muebles que pasan solos cada 6 segundos (se frena si el cliente la toca).
var F="https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@c1b35a7/pt/";
var PORTADA=[
 // Muebles en stock: hoy no hay (30/12/2026). Cuando haya, sacar las barras del renglón de abajo y sumar el mueble en STOCK (mejoras-1712.js).
 // Sin stock tiene que quedar comentado: si no, la foto se ve un momento al entrar.
 // {stock:1,nombre:"Muebles en stock, a precio especial",etiqueta:"Stock · Oferta única",baja:1,cel:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@b464c6a11661/pt/stock-cel2.jpg",pc:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@20438e2c488b/pt/stock-pc2.jpg"},
 {slug:"modulo-moderno-2-40",nombre:"Módulo para TV Moderno 2.40m",etiqueta:"#1 más vendido",cel:F+"modulo-cel.jpg",pc:F+"modulo-pc.jpg"},
 {slug:"comoda-9-cajones-grande",nombre:"Cómoda 9 Cajones 1.80m",etiqueta:"#2 más vendido",cel:F+"comoda-cel.jpg",pc:F+"comoda-pc.jpg"},
];
// Banner del aumento (Astor, 31/12/2026): del 1 al 10/1/2027 va primero; se prende y se apaga solo. Va último en la lista para no correr el encuadre por foto de los otros (data-i).
var AH=Date.now(),LOC=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if(LOC||(AH>=Date.parse("2027-01-01T00:00:00-03:00")&&AH<Date.parse("2027-01-11T00:00:00-03:00")))
 PORTADA.push({aviso:1,link:"/linea-habitacion/",nombre:"Congelá el precio de tus muebles",etiqueta:"Hasta el 10 de enero",texto:"Señá hoy. El 11 de enero habrá aumentos.",cel:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@fddbf29/amb/habitacion.webp",pc:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@fddbf29/amb/habitacion.webp"});
var ORDEN=PORTADA.map(function(p,i){return i}).sort(function(a,b){return(PORTADA[b].aviso||0)-(PORTADA[a].aviso||0)||a-b});
var TARJ=[
 {t:"Combos de dormitorio",d:"Cómoda + mesas de luz · ahorrás $30.000",l:"/combos-ltm0n/",f:"https://acdn-us.mitiendanube.com/stores/005/222/383/products/combo-portada-384285679-2-0ab8087ff4b559380717959061793402-640-0.webp"},
 {t:"Así quedaron en casa",d:"Fotos reales de clientes",l:"#resenas",f:"https://acdn-us.mitiendanube.com/stores/005/222/383/products/comoda-9-cajones-grande-real-2-f8f5eb21892c19157e17960618470078-640-0.webp"},
 {t:"¿No sabés cuál elegir?",d:"Respondé 4 preguntas y te recomendamos",l:"/?abrir=test#test",abre:"test",f:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@fddbf29/amb/living.webp"},
 {t:"Diseñá tu ambiente en 3D",d:"Probá colores y medidas antes de pedir",l:"/?abrir=3d#ambiente-3d",abre:"3d",f:"https://cdn.jsdelivr.net/gh/carballoluchetti/inefable-tienda@fddbf29/amb/estudio.webp"}
];
// --------------------------------------
var de=document.documentElement;de.classList.add("hx-on");
var $=function(s,r){return(r||document).querySelector(s)};
var num=function(t){return +String(t||"").replace(/[^\d,]/g,"").replace(",",".")||0};
var pe=function(n){return "$"+Math.round(n).toLocaleString("es-AR")};
var big=function(img){var s=img&&(img.getAttribute("data-srcset")||img.getAttribute("srcset"))||"";var m=s.match(/\/\/[^\s,]+-640-0\.\w+/)||s.match(/\/\/[^\s,]+/);return m?"https:"+m[0]:""};
var pagina=function(u){return fetch(u).then(function(r){return r.text()}).then(function(t){return new DOMParser().parseFromString(t,"text/html")})};
// los banners viejos se esconden (CSS)

sec.insertAdjacentHTML("beforebegin",
 '<section class="hx"><div class="hx-r">'+ORDEN.map(function(i,pos){var p=PORTADA[i],ir=p.link?p.link:p.stock?'#en-stock':'/productos/'+p.slug+'/';return '<div class="hx-s'+(p.baja?' hx-baja':'')+(p.stock?' hx-stk':'')+(p.aviso?' hx-av':'')+'" data-i="'+i+'"><a class="hx-f" href="'+ir+'" tabindex="-1"><picture><source media="(min-width:768px)" srcset="'+p.pc+'"><img src="'+p.cel+'" alt=""'+(pos?' loading="lazy"':' fetchpriority="high"')+'></picture></a>'+
 '<div class="hx-x"><span class="hx-k">'+p.etiqueta+'</span><h2 class="hx-n">'+(p.nombre||"&nbsp;")+'</h2>'+
 '<p class="hx-p">'+(p.aviso?'<span>'+p.texto+'</span>':(p.stock?'<span>Desde</span> ':'')+'<b class="hx-ef">&nbsp;</b> <span>en efectivo</span><span class="hx-a"></span>')+'</p>'+
 '<div class="hx-bs"><a class="b1" href="'+ir+'">'+(p.stock||p.link?'VER MUEBLES':'VER EL MUEBLE')+'</a><a class="b2" href="/productos/">VER TODOS</a></div></div></div>'}).join("")+
 '</div>'+(PORTADA.length>1?'<div class="hx-dots">'+PORTADA.map(function(p,i){return '<button type="button" aria-label="Mueble '+(i+1)+'"'+(i?"":' class="on"')+'></button>'}).join("")+'</div>':"")+'</section>'+
 '<section class="tjc"><div class="tjc-r">'+TARJ.map(function(c,i){return '<a data-i="'+i+'" href="'+c.l+'" style="background-image:url('+c.f+')"><div><b>'+c.t+'</b><span>'+c.d+'</span><i>Ver →</i></div></a>'}).join("")+'</div></section>');

// portada: nombre y precio desde la ficha de cada mueble
// 22/12/2026: si el mueble ya está en "Más vendidos" (en esta misma página) se lee de ahí y no se baja su ficha entera (~160 KB cada una).
function enInicio(slug){var a=$('.js-item-product a[href*="/productos/'+slug+'/"]'),c=a&&a.closest(".js-item-product");return c&&num(($(".js-payment-discount-price-product",c)||{}).textContent)&&$(".js-item-name",c)?Promise.resolve(c):pagina("/productos/"+slug+"/")}
PORTADA.forEach(function(p,i){if(p.stock||p.aviso)return;var sl=$('.hx-s[data-i="'+i+'"]');enInicio(p.slug).then(function(d){
  var n=($('[data-store^="product-name-"],.js-item-name',d)||{}).textContent,ef=num(($(".js-payment-discount-price-product",d)||{}).textContent),li=num(($(".js-price-display",d)||{}).textContent);
  if(n&&!p.antes)$(".hx-n",sl).textContent=n.trim();if(ef){$(".hx-ef",sl).textContent=pe(ef);if(p.antes)$(".hx-a",sl).innerHTML="Antes <s>"+pe(p.antes)+"</s>";else if(li>ef)$(".hx-a",sl).textContent="Ahorrás "+pe(li-ef)}}).catch(function(){})});
var rr=$(".hx-r"),dots=$(".hx-dots");
if(dots){rr.addEventListener("scroll",function(){var k=Math.round(rr.scrollLeft/rr.clientWidth);[].forEach.call(dots.children,function(b,j){b.classList.toggle("on",j===k)})},{passive:true});
  [].forEach.call(dots.children,function(b,j){b.onclick=function(){rr.scrollTo({left:j*rr.clientWidth,behavior:"smooth"})}})}
// pasan solos; se frenan si el cliente toca, si no se ve o si pidió menos movimiento
if(dots&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var parado=0,vis=1,k=0;
  rr.addEventListener("pointerdown",function(){parado=1});rr.addEventListener("touchstart",function(){parado=1},{passive:true});
  new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(rr);
  setInterval(function(){if(parado||!vis||document.hidden)return;k=(Math.round(rr.scrollLeft/rr.clientWidth)+1)%rr.children.length;rr.scrollTo({left:k*rr.clientWidth,behavior:"smooth"})},6000)}
// el zoom lento de las fotos se frena cuando la portada no está en pantalla (16/12/2026)
var hxr=document.querySelector(".hx");if(hxr&&"IntersectionObserver"in window)new IntersectionObserver(function(e){hxr.classList.toggle("hx-quieto",!e[0].isIntersecting)}).observe(hxr);
// tarjetas: el test y el 3D se abren en la misma página; "Así quedaron en casa" baja a las reseñas
[].forEach.call(document.querySelectorAll(".tjc-r a"),function(el){var c=TARJ[+el.getAttribute("data-i")];el.addEventListener("click",function(e){
  if(c.abre==="test"&&typeof window.ixQuiz==="function"){e.preventDefault();window.ixQuiz();return}
  if(c.abre==="3d"&&typeof window.ixAmb3d==="function"){e.preventDefault();window.ixAmb3d();return}
  if(c.l==="#resenas"){var s=$('[data-store="home-banner-news"]')||$(".ig2");e.preventDefault();if(s){var hh=($("header")||{}).offsetHeight||0;scrollTo({top:s.getBoundingClientRect().top+scrollY-hh-8,behavior:"smooth"})}}})});
// contadores (+5.000, 25% OFF…): el panel los anima al cargar, cuando todavía estaban arriba; se reinician para que se animen al llegar a la franja
(function(){var n=0,iv=setInterval(function(){var ts=[].slice.call(document.querySelectorAll("[data-cu]"));if(!ts.length&&++n<40)return;clearInterval(iv);if(!ts.length||!("IntersectionObserver"in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var fmt=function(v,d){return d?v.toLocaleString("es-AR",{minimumFractionDigits:d,maximumFractionDigits:d}):Math.round(v).toLocaleString("es-AR")};
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;io.unobserve(x.target);var t=x.target,v=parseFloat(t.getAttribute("data-cu")),d=+(t.getAttribute("data-d")||0),pre=t.getAttribute("data-pre")||"",suf=t.getAttribute("data-suf")||"",c0=0;
    t.setAttribute("data-cu-done","1");t.__ixs=Date.now()+1000;(function paso(m){c0||(c0=m);var o=Math.min(1,(m-c0)/1600),s=1-Math.pow(1-o,3);t.textContent=pre+fmt(v*s,d)+suf;if(o<1)requestAnimationFrame(paso)})(performance.now())})},{threshold:.4});
  ts.forEach(function(t){var r=t.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)return;t.removeAttribute("data-cu-done");t.__ixs=0;t.textContent=(t.getAttribute("data-pre")||"")+"0"+(t.getAttribute("data-suf")||"");io.observe(t)})},250)})();
// si cambia el tamaño de la ventana, la portada se acomoda en el mueble que estaba
addEventListener("resize",function(){var k=Math.round(rr.scrollLeft/rr.clientWidth);rr.scrollTo({left:k*rr.clientWidth})});
// menú transparente sobre la portada
var hd=$("header");function med(){if(scrollY<30&&hd.offsetHeight)de.style.setProperty("--hxh",hd.offsetHeight+"px")}med();
if("ResizeObserver"in window)new ResizeObserver(med).observe(hd);addEventListener("load",med);addEventListener("resize",med);setTimeout(med,1500);
var pend=0;function paso(){pend=0;de.classList.toggle("hx-top",scrollY<30)}
paso();addEventListener("scroll",function(){if(!pend){pend=1;requestAnimationFrame(paso)}},{passive:true});
})();

/* ===== fiestas.js ===== */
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

/* ===== cajones.js ===== */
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

/* ===== mejoras-1712.js ===== */
// 17/12/2026, pedido por Astor: en el inicio el menú de arriba es transparente desde que abre la página.
// Se pinta solo cuando la persona baja (clase hx-sc en <html>).
(function(){
if(!document.body||!document.body.classList.contains("template-home"))return;
var de=document.documentElement,pend=0;
function paso(){pend=0;de.classList.toggle("hx-sc",scrollY>=30)}
paso();addEventListener("scroll",function(){if(!pend){pend=1;requestAnimationFrame(paso)}},{passive:true});
})();

// Muebles en stock (1 unidad de cada uno), pedido por Astor el 17/12 y el 21/12/2026:
//  - inicio: sección "En stock, a precio especial" debajo de la portada
//  - en su ficha: punto rojo "¡Último!" y botón de WhatsApp
//  - en las fichas de muebles parecidos ("en"): aviso con el precio
// El precio se lee de Tiendanube. Si un mueble queda sin stock o se oculta, se saca solo de la sección y de los avisos.
// Si se vende por WhatsApp: ponerle stock 0 en Tiendanube. Para sumar otro, agregar una línea.
// El banner "Muebles en stock" de la portada (mejoras-1612.js) usa el precio más bajo de esta lista.
(function(){
var FO="https://acdn-us.mitiendanube.com/stores/005/222/383/products/";
// Vendidos (30/12/2026: no queda ninguno). Para volver a poner uno, pasarlo adentro de la lista:
// {slug:"comoda-6-cajones-1-20m-en-stock-ledxx",n:"Cómoda 6 Cajones 1.20m",c:"Kendall con frente blanco",antes:311800,en:/c[oó]moda/i,f:FO+"comoda-6-cajones-kendall-frente-blanco-r2-e1d12dde0a6ade3b1117950120963904-640-0.webp"},
// {slug:"comoda-8-cajones-1-60m-en-stock-1oovj",n:"Cómoda 8 Cajones 1.60m",c:"Blanco",antes:417100,en:/c[oó]moda/i,f:FO+"comoda-8-cajones-blanca-r0-f741821389c36137b817950120775708-640-0.webp"},
// {slug:"placard-oxford-en-stock-pcqr8",n:"Placard Oxford",c:"Kendall con frente blanco",antes:384600,en:/placard/i,f:FO+"placard-oxford-kendall-frente-blanco-0bcd16f8167574e35e17960875328415-640-0.webp"}
var STOCK=[];
if(!STOCK.length)return;
var P=location.pathname,pe=function(n){return "$"+Math.round(n).toLocaleString("es-AR")};
// lee la ficha: devuelve el precio en efectivo, o 0 si ya no está a la venta
function mirar(x){return fetch("/productos/"+x.slug+"/").then(function(r){return r.ok?r.text():""}).then(function(t){
 var m=t.match(/data-variants="([^"]*)"/);if(!m)return 0;
 var v=JSON.parse(m[1].replace(/&quot;/g,'"').replace(/&amp;/g,"&"))[0];
 if(!v||!v.available||v.stock===0)return 0;
 return Math.round(+String(v.price_with_payment_discount_short||"").replace(/[^\d,]/g,"").replace(",","."))||0}).catch(function(){return 0})}
// 22/12/2026: los precios salen de una sola página (el buscador de la tienda con "en stock", ~77 KB) en vez de una ficha entera por mueble (~140 KB
// cada una), y se recuerdan 10 minutos. Por eso el nombre en Tiendanube tiene que decir "En stock". Si el buscador no trae ninguno, se miran las fichas.
var KS="ixstk1";
function buscar(){
 try{var g=JSON.parse(localStorage.getItem(KS)||"null");if(g&&Date.now()-g.t<6e5)return Promise.resolve(g.m)}catch(e){}
 return fetch("/search/?q=en+stock").then(function(r){return r.ok?r.text():""}).then(function(t){
  var doc=new DOMParser().parseFromString(t,"text/html"),m={},hubo=0;
  [].forEach.call(doc.querySelectorAll(".js-item-product"),function(c){
   var a=c.querySelector('a[href*="/productos/"]'),s=a&&(a.getAttribute("href").match(/\/productos\/([^\/?#]+)/)||[])[1],
       p=c.querySelector(".js-payment-discount-price-product"),n=p?Math.round(+p.textContent.replace(/[^\d,]/g,"").replace(",","."))||0:0;
   if(s&&n&&!/schema\.org\/OutOfStock/.test(c.innerHTML)&&STOCK.some(function(x){return x.slug===s})){m[s]=n;hubo=1}});
  if(!hubo)return null;
  try{localStorage.setItem(KS,JSON.stringify({t:Date.now(),m:m}))}catch(e){}
  return m}).catch(function(){return null})}
function hay(l){return buscar().then(function(m){return m?l.map(function(x){return m[x.slug]||0}):Promise.all(l.map(mirar))}).then(function(ps){return l.map(function(x,i){return {x:x,p:ps[i]}}).filter(function(o){return o.p>0})})}

// inicio
if(document.body&&document.body.classList.contains("template-home")){
 hay(STOCK).then(function(l){var hx=document.querySelector("section.hx"),b=document.querySelector(".hx-stk");
  if(b){if(l.length)b.querySelector(".hx-ef").textContent=pe(Math.min.apply(null,l.map(function(o){return o.p})));else{var d=document.querySelector(".hx-dots");if(d)d.lastChild.remove();b.remove()}}
  if(!hx||!l.length||document.querySelector(".stk"))return;
  var s=document.createElement("section");s.className="stk";s.id="en-stock";
  s.innerHTML="<h2>En stock, a precio especial</h2><p>"+(l.length>1?"Queda una sola unidad de cada uno, en este color y esta medida.":"Queda una sola unidad, en este color y esta medida.")+"</p><div class='stk-r'>"+l.map(function(o){return "<a class='stk-c' href='/productos/"+o.x.slug+"/'><span class='f'><img src='"+o.x.f+"' alt='"+o.x.n+" "+o.x.c+"' loading='lazy'></span><b>"+o.x.n+"</b><small>"+o.x.c+"</small><span class='p'>"+pe(o.p)+" <i>en efectivo</i></span>"+(o.x.antes>o.p?"<s>Antes "+pe(o.x.antes)+"</s>":"")+"<span class='u'>Queda 1 unidad</span></a>"}).join("")+"</div>";
  hx.after(s)});
 return}

if(P.indexOf("/productos/")!==0)return;
var yo=STOCK.filter(function(x){return P.indexOf("/productos/"+x.slug)===0})[0];
function ficha(){
 var h=document.querySelector("h1.js-product-name");if(!h)return;
 if(!document.querySelector(".ixof-ult")){var u=document.createElement("p");u.className="ixof-ult";u.innerHTML="<i></i>¡Último! Queda 1 sola unidad en stock";h.after(u)}
 if(!document.querySelector(".ixof-wa")){var ref=document.querySelector(".price-container .nf-a")||document.querySelector(".price-container");if(!ref)return;
  var a=document.createElement("a");a.className="ixof-wa";a.target="_blank";a.rel="noopener";
  a.href="https://wa.me/5491124684500?text="+encodeURIComponent("Hola! Me interesa "+(/^C/.test(yo.n)?"la ":"el ")+yo.n+" en stock ("+yo.c+"). ¿Sigue disponible?");
  a.innerHTML="<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.6 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.1.1-1.8-.1a16 16 0 0 1-1.6-.6 12.6 12.6 0 0 1-4.8-4.3c-.4-.5-1-1.5-1-2.8 0-1.3.7-2 1-2.3.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.2.5.1.6 0l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.3z\"/></svg>Consultá por WhatsApp";
  if(ref.classList.contains("nf-a"))ref.after(a);else ref.appendChild(a)}
}
// ya se vendió (stock 0 en Tiendanube): sin "¡Último!" ni botón de WhatsApp
function vendido(){var e=document.querySelector("[data-variants]");if(!e)return false;try{var v=JSON.parse(e.getAttribute("data-variants"))[0];return !!v&&(!v.available||v.stock===0)}catch(x){return false}}
// esta unidad ya está hecha: sin "pedilo a medida" (CSS) y el paso 3 no dice "en los colores que elegiste"
function pasos(){[].forEach.call(document.querySelectorAll(".ix-steps li span"),function(s){var b=s.querySelector("b");if(b&&b.textContent==="Lo fabricamos"){b.textContent="Lo preparamos";if(b.nextSibling)b.nextSibling.textContent="En 8 a 10 días hábiles"}})}
if(yo){document.documentElement.classList.add("ix-stock");var ficha0=ficha;ficha=function(){if(vendido()){[].forEach.call(document.querySelectorAll(".ixof-ult,.ixof-wa"),function(e){e.remove()});return}ficha0();pasos()};ficha();var n=0,iv=setInterval(function(){ficha();if(++n>30)clearInterval(iv)},500);return}
var t=(document.querySelector("h1")||{}).textContent||"";if(/combo/i.test(t))return;
var l0=STOCK.filter(function(x){return x.en.test(t)});if(!l0.length)return;
ixCerca(document.querySelector(".js-product-form"),function(){hay(l0).then(function(l){if(!l.length)return;var k=0;(function poner(){
 var ref=document.querySelector(".js-product-form");if(!ref){if(++k<30)setTimeout(poner,500);return}
 l.forEach(function(o){var a=document.createElement("a");a.className="ixofa";a.href="/productos/"+o.x.slug+"/";
 a.innerHTML="<i style=\"background-image:url("+o.x.f+")\"></i><div><b>"+o.x.n+" en stock · Oferta única</b><span class=\"pr\"><em></em>"+pe(o.p)+" <small>en efectivo</small></span>"+o.x.c+" · 1 sola unidad <u>Ver oferta →</u></div>";
 ref.parentNode.insertBefore(a,ref)})})()})},250);
})();

// 17/12/2026 Combos del inicio (.cbh, lo arma ix-base.js): filtros por tipo, precio "separados" tachado y flechas en compu.
(function(){
if(!document.body||!document.body.classList.contains("template-home"))return;
var pe=function(n){return "$"+Math.round(n).toLocaleString("es-AR")};
var num=function(t){return +String(t||"").replace(/[^\d]/g,"")||0};
function tipo(h){return /par-de-mesas/.test(h)?"m":/cama/.test(h)?"c":/living|rack/.test(h)?"l":"d"}
var FOTO={panel:"50% 12%"};function tipoFoto(h){return /combo-living-panel-9090/.test(h)?"panel":""}
var NOM={d:"Cómoda + mesas de luz",c:"Cama + mesas de luz",l:"Living",m:"Mesas de luz"};
function armar(){
 var s=document.querySelector("section.cbh");if(!s||s.getAttribute("data-ix"))return !!s;
 var row=s.querySelector(".cbh-row"),cs=[].slice.call(s.querySelectorAll(".cbh-c"));if(!row||!cs.length)return false;
 s.setAttribute("data-ix","1");
 var h2=s.querySelector("h2"),p=s.querySelector(".cbh-hd p:not(.cbh-eb)");
 if(h2)h2.innerHTML="Armá tu combo y <span>ahorrá hasta $30.000</span>";
 if(p)p.textContent="Mismos colores en todo el combo y elegís los modelos. El descuento es pagando en efectivo.";
 var cuenta={};
 cs.forEach(function(c){var t=tipo(c.getAttribute("href")||"");c.setAttribute("data-t",t);cuenta[t]=(cuenta[t]||0)+1;
  var ah=num((c.querySelector(".cbh-im em")||{}).textContent),pr=c.querySelector(".cbh-p"),ef=num(pr&&pr.firstChild&&pr.firstChild.textContent);
  var hr=c.getAttribute("href")||"";
  var im=c.querySelector(".cbh-im img");if(im&&FOTO[tipoFoto(hr)])im.style.objectPosition=FOTO[tipoFoto(hr)];
  var tl=c.querySelector(".cbh-l"),li=num(tl&&tl.textContent);if(tl&&li&&!/cuotas/.test(tl.textContent))tl.textContent="o 3 cuotas de "+pe(li/3);
  if(ah&&ef&&pr&&!c.querySelector(".cbh-s")){var x=document.createElement("span");x.className="cbh-s";x.innerHTML="Separados <s>"+pe(ef+ah)+"</s>";pr.before(x)}});
 var ch=document.createElement("div");ch.className="cbh-ch";
 ch.innerHTML='<button type="button" class="on" data-t="">Todos <i>'+cs.length+'</i></button>'+["d","c","l","m"].filter(function(t){return cuenta[t]}).map(function(t){return '<button type="button" data-t="'+t+'">'+NOM[t]+' <i>'+cuenta[t]+'</i></button>'}).join("");
 row.before(ch);
 ch.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var t=b.getAttribute("data-t");
  [].forEach.call(ch.children,function(x){x.classList.toggle("on",x===b)});
  cs.forEach(function(c){c.style.display=!t||c.getAttribute("data-t")===t?"":"none"});row.scrollLeft=0;flechas()});
 var w=document.createElement("div");w.className="cbh-w";row.before(w);w.appendChild(row);
 w.insertAdjacentHTML("beforeend",'<button type="button" class="cbh-fl cbh-fl-i" aria-label="Anteriores">‹</button><button type="button" class="cbh-fl cbh-fl-d" aria-label="Siguientes">›</button>');
 var fi=w.querySelector(".cbh-fl-i"),fd=w.querySelector(".cbh-fl-d");
 function flechas(){fi.hidden=row.scrollLeft<8;fd.hidden=row.scrollLeft+row.clientWidth>=row.scrollWidth-8}
 fi.onclick=function(){row.scrollBy({left:-row.clientWidth*.9,behavior:"smooth"})};fd.onclick=function(){row.scrollBy({left:row.clientWidth*.9,behavior:"smooth"})};
 row.addEventListener("scroll",flechas,{passive:true});addEventListener("resize",flechas);flechas();
 return true}
ixVigilar(armar,{cada:500,seg:8});/* los combos ahora llegan cuando la persona baja: se espera a que aparezcan */
})();

/* ===== mejoras-2212.js ===== */
// 22/12/2026, pedido por Astor: Módulo Moderno. Desde el 30/12/2026 también el Rack 34.
// 1) Botones de medida arriba de los colores: cada medida es un producto propio y al cambiar se conservan los colores y la forma de colocarlo.
//    (No puede ser una variante: Tiendanube deja 3 opciones por producto y ya están las 3 usadas.)
// 2) "Así quedan en casas reales" y "Opiniones de clientes" más arriba: en celular antes de las preguntas, en compu antes de "Productos similares".
// 3) Oferta especial del 1,60 m: $253.900 en efectivo (lo habitual por WhatsApp era $270.200). Para terminarla: subir el precio en Tiendanube,
//    cambiarlo en ix-base.js (Ka) y borrar OF.
(function(){
var d=document,h=(location.pathname.match(/\/productos\/([^\/]+)/)||[])[1];
var OF={h:"modulo-moderno-1-60",a:16300};
function ofertas(){
  [].forEach.call(d.querySelectorAll('.js-item-product a[href*="/productos/'+OF.h+'"]'),function(a){
    var im=a.closest(".js-item-product").querySelector(".product-item-image-container,.item-image");
    if(im&&!im.querySelector(".of-c"))im.insertAdjacentHTML("beforeend",'<span class="of-c">Oferta especial</span>')});
  var p=h===OF.h&&d.querySelector("#single-product .price-container");
  if(p&&!d.querySelector(".of-f"))p.insertAdjacentHTML("beforebegin",'<div class="of-f"><b>Oferta especial</b><span>$'+OF.a.toLocaleString("es-AR")+" menos que su precio habitual</span></div>");
}
ixVigilar(ofertas,{cada:600,seg:12});
// Para sumar una medida: crear el producto en Tiendanube y agregarlo acá.
var FAM=[
  ["ixmoderno",[["1,60 m","modulo-moderno-1-60"],["1,80 m","modulo-moderno-chico"],["2 m","modulo-moderno-2-00"],["2,40 m","modulo-moderno-2-40"]]],
  ["ixrack34",[["1,60 m","rack-34-1-60"],["1,80 m","rack-34"],["2 m","rack-34-2-00"],["2,20 m","rack-34-2-20"]]]
].filter(function(f){return f[1].some(function(m){return m[1]===h})})[0];
if(!FAM)return;
var K=FAM[0],MED=FAM[1];
function q(s,r){return(r||d).querySelector(s)}
function sel(){return[].slice.call(d.querySelectorAll("#product_form select.js-variation-option"))}
function botones(){
  var v=q("#product_form .js-product-variants");if(!v||q(".mdm"))return;
  var c=d.createElement("div");c.className="mdm";
  c.innerHTML='<div class="mdm-l">Medida: <b>'+MED.filter(function(m){return m[1]===h})[0][0]+'</b></div><div class="mdm-b">'+MED.map(function(m){
    return m[1]===h?'<span class="on" aria-current="true">'+m[0]+"</span>":'<a href="/productos/'+m[1]+'/">'+m[0]+(m[1]===OF.h?"<i>Oferta</i>":"")+"</a>"}).join("")+'<button type="button">Otra</button></div>';
  v.parentNode.insertBefore(c,v);
  c.addEventListener("click",function(e){
    var a=e.target.closest("a");
    if(a){try{sessionStorage[K]=JSON.stringify(sel().map(function(s){return s.value}))}catch(x){}}
    else if(e.target.closest("button")){var o=q(".om");o&&o.click();return}
    else return;
    try{window.ixTrack&&ixTrack("ficha_medida",{medida:a.firstChild.textContent})}catch(x){}
  });
}
// Al llegar desde otra medida: mismos colores y misma forma de colocarlo
var pedido=null;try{pedido=JSON.parse(sessionStorage[K]||"null");sessionStorage.removeItem(K)}catch(x){}
function conservar(){
  var s=sel();if(!pedido||s.length<pedido.length||!q("#product_form .sw-wrap"))return;
  var p=pedido;pedido=null;
  setTimeout(function(){s.forEach(function(x,i){
    if(x.value===p[i]||![].some.call(x.options,function(o){return o.value===p[i]}))return;
    var g=x.closest(".js-product-variants-group"),b=g&&[].filter.call(g.querySelectorAll(".sw-wrap [data-v]"),function(y){return y.getAttribute("data-v")===p[i]})[0];
    if(b)b.click();else{x.value=p[i];if(window.jQuery)jQuery(x).trigger("change");else x.dispatchEvent(new Event("change",{bubbles:true}))}
  })},700);
}
function subir(){
  var f=q("#single-product .fq"),rel=q("#related-products"),cel=innerWidth<768&&f,ref=cel?f:rel;if(!ref)return;
  [".csr",".prv"].forEach(function(s){var x=q("section"+s);if(!x||x.getAttribute("data-sub"))return;
    x.setAttribute("data-sub","1");x.classList.toggle("sub-cel",!!cel);
    var o=s===".csr"&&q("section.prv[data-sub]");ref.parentNode.insertBefore(x,o||ref)});
}
ixVigilar(function(){botones();conservar();subir()},{cada:400,seg:12});
})();

/* ===== mejoras-2312.js ===== */
// 23/12/2026: en iPhone los botones solo reaccionan al apretarlos si la página escucha los toques.
document.addEventListener("touchstart",function(){},{passive:true});

/* ===== anio-nuevo.js ===== */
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

/* ===== aviso-aumento.js ===== */
;(function(){
// Aviso de aumento: del 1 al 10/1/2027 (hora de Argentina), se prende y se apaga solo. Decidido por Astor y Ailin el 28/12/2026.
// Renglón en la ficha y en el carrito. Sin franja arriba (Astor, 31/12/2026: tapa la estética del inicio).
// No sale en los muebles que no aumentan ni en los "en stock" (tienen precio de oferta).
var ahora=Date.now(),local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if(!local&&(ahora<Date.parse("2027-01-01T00:00:00-03:00")||ahora>=Date.parse("2027-01-11T00:00:00-03:00")))return;
var d=document;
function q(s,r){return(r||d).querySelector(s)}
function slug(u){return(String(u||"").match(/\/productos\/([^\/?#]+)/)||[])[1]||""}
function sube(h){return!!h&&!/^(rack-|panel-|modulo-|mesa-ratona|estante-flotante|combo-living|instalaci|soporte)|en-stock|^ahorro/.test(h)}
var aca=slug(location.pathname);
function ficha(){
  var b=q(".price-container .nf");if(!b||!sube(aca)||q(".av-p",b))return;
  var p=d.createElement("p");p.className="av-p";
  p.innerHTML="<b>El 11 de enero habrá aumentos.</b> Congelá el valor señando hoy.";
  var a=q(".nf-a",b);a?a.insertAdjacentElement("afterend",p):b.appendChild(p);
}
function carrito(){
  [].forEach.call(d.querySelectorAll('#modal-cart form,form[data-store="cart-form"]'),function(r){
    var n=q(".nc",r),hay=[].some.call(r.querySelectorAll(".js-cart-item"),function(x){
      var a=q('a[href*="/productos/"]',x),t=((q(".cart-item-name",x)||{}).textContent||"").trim();
      return a&&sube(slug(a.getAttribute("href")))&&!/^(ahorro por|instalaci|soporte fijo)/i.test(t)}),c=q(".av-c",r);
    if(!n||!hay||n.style.display==="none"){if(c)c.remove();return}
    if(!c){c=d.createElement("p");c.className="av-p av-c";c.innerHTML="<b>El 11/1 aumentan los precios.</b> Congelá el valor señando hoy.";n.parentNode.insertBefore(c,n)}
  });
}
function todo(){ficha();carrito()}
if(window.ixVigilar)ixVigilar(todo);else todo();
})();
