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
        '.js-home-sections-container>*:not(:first-child),.js-item-product,.tm-ph,.tm-tx,.ivr>p,.cb,.pm,.product-description,[data-store="product-description"]',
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
