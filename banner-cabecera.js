/* Banner "Calendario de igualás y ensayos" en la cabecera de vamolosnota.es
   Se carga desde "Código personalizado en el head" de IONOS. */
// Envío gratis a partir de este importe (€). Se usa en la cinta de arriba, la página de inicio y las fichas de producto
var ENVIO_GRATIS_DESDE = 50;
// Hasta el 30 de noviembre de 2026 el envío es gratis en todo; desde el 1 de diciembre, solo a partir de ENVIO_GRATIS_DESDE €
var ENVIO_GRATIS_TODO = new Date() < new Date("2026-12-01T00:00:00+01:00");
var TXT_ENVIO_GRATIS = ENVIO_GRATIS_TODO ? "hasta el 30 de noviembre" : "en pedidos a partir de " + ENVIO_GRATIS_DESDE + " €";
(function () {
  var URL_CAL = "https://www.vamolosnota.es/calendario-de-igualas-y-ensayos/";
  var URL_COSTAL = "https://www.vamolosnota.es/tienda-costales/Costal-Personalizado-a-Medida-en-Sevilla-p718578854/";
  // En la propia página del calendario, en vez del enlace al calendario sale el del Costal Personalizado a Medida
  var EN_CAL = location.pathname.indexOf("/calendario-de-igualas-y-ensayos") === 0;
  // En la tienda, en el móvil: sin banner del calendario y logo más pequeño, para que el costal y el botón de comprar salgan antes
  function enTienda() { return location.pathname.indexOf("/tienda-costales") === 0; }
  var CSS_TIENDA_MOVIL = "@media (max-width:999px){header .logo-image-container{width:84px!important;padding-bottom:84px!important;margin:0 auto 0 0!important}header .logo-image{width:84px!important;height:84px!important;max-height:84px!important}}";

  var CSS =
    "#vln-cab{display:flex;align-items:center;gap:14px;box-sizing:border-box;background:#4A2818;border:2px solid #d4a574;border-radius:14px;padding:12px 16px;text-decoration:none!important;color:#faf3e7!important;font-family:Georgia,'Times New Roman',serif;box-shadow:0 6px 18px rgba(40,20,10,.35);transition:transform .15s ease,box-shadow .15s ease}" +
    "#vln-cab:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(40,20,10,.45)}" +
    "#vln-cab:focus-visible{outline:3px solid #faf3e7;outline-offset:2px}" +
    "#vln-cab svg{flex:0 0 50px}" +
    "#vln-cab .t{flex:1 1 auto;min-width:0}" +
    "#vln-cab .e{display:block;font:700 11px Arial,sans-serif;letter-spacing:2px;color:#d4a574!important}" +
    "#vln-cab .h{display:block;font-size:21px;font-weight:700;line-height:1.15;margin:2px 0;color:#faf3e7!important}" +
    "#vln-cab .s{display:block;font:13px Arial,sans-serif;color:#faf3e7!important;opacity:.9}" +
    "#vln-cab .b{flex:0 0 auto;background:#d4a574;color:#4A2818!important;font:700 14px Arial,sans-serif;padding:9px 13px;border-radius:10px;white-space:nowrap}" +
    "#vln-cab.wa .b{background:#25D366;color:#0b3d1f!important}" +
    // Pantallas de 1000 a 1250 px (portátil pequeño, tablet tumbada): los dos banners tapaban el carrito; ahí van más bajitos (1/1/2027, Web)
    "@media (min-width:1000px) and (max-width:1250px){#vln-cab.abs,#vln-cab2.abs{padding-top:8px;padding-bottom:8px}#vln-cab.abs .e,#vln-cab2.abs .e{display:none}#vln-cab.abs .h,#vln-cab2.abs .h{font-size:16px}#vln-cab.abs svg,#vln-cab2.abs svg{flex-basis:34px;width:34px;height:34px}}" +
    // En el calendario, este banner lleva dos líneas de título: más bajito, para que no pise «Mi cesta»
    (EN_CAL ? "@media (min-width:1251px){#vln-cab.abs{padding-top:7px;padding-bottom:7px}#vln-cab.abs .h{font-size:19px;margin:1px 0}}" : "") +
    "#vln-cab.abs{position:absolute;z-index:50;width:620px;max-width:calc(100% - 32px)}" +
    "#vln-cab.mov{margin:10px 12px;padding:10px 12px;gap:10px;border-radius:12px}" +
    "#vln-cab.mov svg{flex-basis:40px;width:40px;height:40px}" +
    "#vln-cab.mov .h{font-size:17px}#vln-cab.mov .s,#vln-cab.mov .e{display:none}#vln-cab.mov .b{padding:8px 10px;font-size:13px}" +
    "@media (prefers-reduced-motion:reduce){#vln-cab{transition:none}#vln-cab:hover{transform:none}}" +
    "#vln-cab2{display:flex;align-items:center;gap:12px;box-sizing:border-box;background:#1c0e02;border:2px solid #e8a832;border-radius:14px;padding:12px 14px;text-decoration:none!important;color:#faf3e7!important;font-family:Georgia,'Times New Roman',serif;box-shadow:0 6px 18px rgba(40,20,10,.35);transition:transform .15s ease,box-shadow .15s ease}" +
    "#vln-cab2:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(40,20,10,.45)}" +
    "#vln-cab2:focus-visible{outline:3px solid #faf3e7;outline-offset:2px}" +
    "#vln-cab2 svg{flex:0 0 46px}#vln-cab2 .t{flex:1 1 auto;min-width:0}" +
    "#vln-cab2 .e{display:block;font:700 11px Arial,sans-serif;letter-spacing:2px;color:#e8a832!important}" +
    "#vln-cab2 .h{display:block;font-size:19px;font-weight:700;line-height:1.15;margin:2px 0;color:#faf3e7!important}" +
    "#vln-cab2 .s{display:block;font:13px Arial,sans-serif;color:#faf3e7!important;opacity:.9}" +
    "#vln-cab2 .b{flex:0 0 auto;background:#e8a832;color:#1c0e02!important;font:700 14px Arial,sans-serif;padding:9px 12px;border-radius:10px;white-space:nowrap}" +
    "#vln-cab2.abs{position:absolute;z-index:50}" +
    "#vln-cab2 .h,#vln-cab2 .e{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    "#vln-cab2.estrecho .s,#vln-cab.estrecho .s,#vln-cab2.sin-s .s{display:none}#vln-cab2.sin-b .b{display:none}" +
    "#vln-cab2.estrecho .b .l{display:none}#vln-cab2 .b .c{display:none}#vln-cab2.estrecho .b .c{display:inline}" +
    "#vln-cab2.mov{margin:0 12px 10px;padding:10px 12px;gap:10px;border-radius:12px}" +
    "#vln-cab2.mov svg{flex-basis:40px;width:40px;height:40px}" +
    "#vln-cab2.mov .h{font-size:16px;white-space:normal}#vln-cab2.mov .s,#vln-cab2.mov .e{display:none}#vln-cab2.mov .b{padding:8px 10px;font-size:13px}" +
    "@media (prefers-reduced-motion:reduce){#vln-cab2{transition:none}#vln-cab2:hover{transform:none}}" +
    "@media print{#vln-cab,#vln-cab2{display:none!important}}";
  // Banner "Cuadrillas y hermandades" (a la derecha del calendario en ordenador, debajo en el móvil)
  var URL_CUAD = "https://www.vamolosnota.es/costales-para-cuadrillas/";
  var EN_CUAD = location.pathname.indexOf("/costales-para-cuadrillas") === 0;
  var ICONO_CUAD = '<svg width="46" height="46" viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="27" fill="#e8a832"/><g fill="#1c0e02"><circle cx="17" cy="22" r="5"/><circle cx="29" cy="20" r="5.5"/><circle cx="41" cy="22" r="5"/><path d="M9 42c0-6 4-10 8-10s8 4 8 10z"/><path d="M33 42c0-6 4-10 8-10s8 4 8 10z"/><path d="M20 44c0-7 4-12 9-12s9 5 9 12z"/></g></svg>';
  function crear2() {
    var a = document.createElement("a");
    a.id = "vln-cab2"; a.href = URL_CUAD;
    a.setAttribute("aria-label", "Costales para cuadrillas y hermandades: pide presupuesto");
    a.innerHTML = ICONO_CUAD + '<span class="t"><span class="e">NUEVO · HERMANDADES</span><span class="h">Costales para cuadrillas</span></span><span class="b"><span class="l">Pedir presupuesto ›</span><span class="c">Presupuesto ›</span></span>';
    a.addEventListener("click", function () { try { if (window.gtag) window.gtag("event", "click_banner_cuadrillas", { pagina: location.pathname }); } catch (e) {} });
    return a;
  }

  var ICONO = '<svg width="50" height="50" viewBox="0 0 58 58" aria-hidden="true"><rect x="3" y="8" width="52" height="47" rx="7" fill="#faf3e7"/><rect x="3" y="8" width="52" height="14" rx="7" fill="#6b2c1a"/><rect x="3" y="16" width="52" height="6" fill="#6b2c1a"/><rect x="15" y="3" width="5" height="11" rx="2.5" fill="#d4a574"/><rect x="38" y="3" width="5" height="11" rx="2.5" fill="#d4a574"/><circle cx="16" cy="33" r="5" fill="#c0392b"/><circle cx="29" cy="33" r="5" fill="#1f5fa8"/><circle cx="42" cy="33" r="5" fill="#2e8b57"/><circle cx="16" cy="46" r="5" fill="#7b3fa0"/><circle cx="29" cy="46" r="5" fill="#e6d9c4"/><circle cx="42" cy="46" r="5" fill="#c0392b"/></svg>';

  var ICONO_TIENDA = '<svg width="50" height="50" viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="26" fill="#d4a574"/><path d="M19 24h20l-2 20a3 3 0 0 1-3 3H24a3 3 0 0 1-3-3z" fill="#faf3e7"/><path d="M23 25v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#4A2818" stroke-width="2.6" stroke-linecap="round"/><path d="M24 33h10M24 38h10" stroke="#6b2c1a" stroke-width="2.4" stroke-linecap="round"/></svg>';

  function crear() {
    var a = document.createElement("a");
    a.id = "vln-cab";
    if (EN_CAL) {
      a.href = URL_COSTAL;
      a.setAttribute("aria-label", "Costal Personalizado a Medida en Sevilla, desde 43 euros");
      a.innerHTML = ICONO_TIENDA + '<span class="t"><span class="e">COSTAL A MEDIDA · DESDE 43€</span><span class="h">¿Vas a alguna igualá este año? Hazte tu costal personalizado</span><span class="s">Hecho a mano en Sevilla · tú eliges la saca y la tela</span></span><span class="b">Ver costal ›</span>';
    } else {
      a.href = URL_CAL;
      a.setAttribute("aria-label", "Calendario de igualás y ensayos 2026-2027");
      a.innerHTML = ICONO + '<span class="t"><span class="e">TEMPORADA 2026 · 2027</span><span class="h">Calendario de igualás y ensayos</span><span class="s">Andalucía, Madrid, Castilla y Cataluña · se actualiza cada día</span></span><span class="b">Ver fechas ›</span>';
    }
    return a;
  }

  function colocar() {
    var h = document.querySelector("header");
    if (!h) return;
    var a = document.getElementById("vln-cab") || crear();
    var ancho = document.documentElement.clientWidth;
    if (ancho >= 1000) {
      // Ordenador: dentro de la cabecera, en el hueco bajo el menú
      a.className = "abs";
      if (getComputedStyle(h).position === "static") h.style.position = "relative";
      if (a.parentNode !== h) h.appendChild(a);
      var hr = h.getBoundingClientRect();
      var links = [].slice.call(h.querySelectorAll("nav a, a")).filter(function (x) {
        var r = x.getBoundingClientRect(); return x.offsetParent && !x.querySelector("img,svg,picture") && (x.textContent || "").trim().length > 2 && r.width > 30 && r.height > 20 && r.top > hr.top && r.top < hr.top + hr.height * 0.6 && x.id !== "vln-cab" && !x.closest("#vln-cab");
      });
      var izq = Infinity, abajo = -Infinity; // -Infinity: si la página carga ya bajada, los enlaces quedan por encima de 0
      links.forEach(function (x) { var r = x.getBoundingClientRect(); izq = Math.min(izq, r.left); abajo = Math.max(abajo, r.bottom); });
      if (!isFinite(izq) || !isFinite(abajo)) { izq = hr.left + hr.width * 0.3; abajo = hr.top + hr.height * 0.4; }
      var top = abajo - hr.top + 18;
      var hueco = hr.height - top - 12;
      var b = EN_CUAD ? null : (document.getElementById("vln-cab2") || crear2());
      var x0 = Math.round(izq - hr.left), total = Math.round(hr.width - x0 - 80);
      a.style.width = a.style.height = ""; a.classList.remove("estrecho");
      if (b) {
        b.className = "abs";
        if (b.parentNode !== h) h.appendChild(b);
        // Los dos banners con el mismo ancho y la misma altura
        var wCal = Math.min(620, Math.floor((total - 14) / 2)), wCua = wCal;
        if (wCal < 600) a.classList.add("estrecho");
        if (wCua < 470) b.classList.add("estrecho");
        if (wCua < 430) b.classList.add("sin-b");
        a.style.width = wCal + "px"; b.style.width = wCua + "px";
      }
      a.style.left = x0 + "px";
      var yTop = Math.round(top + Math.max(0, (hueco - a.offsetHeight) / 2));
      a.style.top = yTop + "px";
      // Nunca encima del carrito: si llegan hasta él, suben lo justo
      var car = h.querySelector(".shopping-cart-navigation-link"), alto = Math.max(a.offsetHeight, b ? b.offsetHeight : 0);
      if (car && car.offsetWidth) yTop = Math.max(Math.round(abajo - hr.top + 4), Math.min(yTop, Math.floor(car.getBoundingClientRect().top - hr.top - alto - 5)));
      a.style.top = yTop + "px";
      if (b) { b.style.height = ""; var hh = Math.max(a.offsetHeight, b.offsetHeight); a.style.height = b.style.height = hh + "px"; b.style.left = (x0 + a.offsetWidth + 14) + "px"; b.style.top = yTop + "px"; }
    } else {
      // Móvil/tablet en la tienda: no se pone el banner y se achica el logo
      if (enTienda()) {
        if (a.parentNode) a.parentNode.removeChild(a);
        var bx = document.getElementById("vln-cab2"); if (bx && bx.parentNode) bx.parentNode.removeChild(bx);
        if (!document.getElementById("vln-tienda-css")) {
          var st2 = document.createElement("style"); st2.id = "vln-tienda-css"; st2.textContent = CSS_TIENDA_MOVIL; document.head.appendChild(st2);
        }
        return;
      }
      var st3 = document.getElementById("vln-tienda-css"); if (st3) st3.parentNode.removeChild(st3);
      // Móvil/tablet: tira compacta justo debajo de la cabecera
      a.className = "mov"; a.style.left = a.style.top = "";
      if (a.previousElementSibling !== h) h.parentNode.insertBefore(a, h.nextSibling);
      a.style.width = a.style.height = ""; a.classList.remove("estrecho");
      if (!EN_CUAD) {
        var b2 = document.getElementById("vln-cab2") || crear2();
        b2.className = "mov"; b2.style.left = b2.style.top = b2.style.width = b2.style.height = "";
        if (b2.previousElementSibling !== a) a.parentNode.insertBefore(b2, a.nextSibling);
      }
    }
  }

  // Las animaciones de entrada de IONOS meten los bloques 50px por la derecha antes de aparecer
  // y eso hace la página más ancha que el móvil (se mueve de lado). Se recorta lo que sobresale.
  if (!document.getElementById("vln-anchura-css")) {
    var sa = document.createElement("style"); sa.id = "vln-anchura-css";
    sa.textContent = "html,body{overflow-x:clip!important}@supports not (overflow-x:clip){body{overflow-x:hidden!important}}";
    (document.head || document.documentElement).appendChild(sa);
  }

  function iniciar() {
    if (!document.getElementById("vln-cab-css")) {
      var st = document.createElement("style"); st.id = "vln-cab-css"; st.textContent = CSS; document.head.appendChild(st);
    }
    colocar();
    setTimeout(colocar, 800); setTimeout(colocar, 2500); // por si la cabecera termina de cargar tarde
    var t; window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(colocar, 150); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();

  // En las fichas de la tienda: enlace "Ver telas y referencias" justo debajo de la casilla donde se escribe la tela
  var URL_TELAS = "https://www.vamolosnota.es/telas/";
  function enlaceTelas() {
    if (!enTienda()) return;
    var cajas = document.querySelectorAll(".details-product-option--textfield");
    for (var i = 0; i < cajas.length; i++) {
      var c = cajas[i];
      var tit = c.querySelector(".details-product-option__title");
      if (!tit || !/^\s*Tela\b/i.test(tit.textContent || "")) continue;
      if (c.querySelector(".vln-telas")) continue;
      var a = document.createElement("a");
      a.className = "vln-telas"; a.href = URL_TELAS; a.target = "_blank"; a.rel = "noopener";
      a.textContent = "Ver telas y sus referencias ›";
      a.style.cssText = "display:inline-block;margin-top:8px;padding:8px 12px;border-radius:8px;background:#d4a574;color:#4A2818;font:700 14px Arial,sans-serif;text-decoration:none";
      var ayuda = document.createElement("div");
      ayuda.className = "vln-telas-ayuda";
      ayuda.textContent = "Elige tu tela y escribe aquí su referencia (por ejemplo STOCK_0056) o el color si es lisa. Si no lo tienes claro, déjalo en blanco: te escribimos para elegirla contigo.";
      ayuda.style.cssText = "margin-top:6px;font:13px Arial,sans-serif;opacity:.85";
      c.appendChild(ayuda); c.appendChild(a);
    }
    try { selectorTela(); } catch (e) { /* si falla, queda la casilla de texto normal */ }
  }

  // Costal Personalizado a Medida: desplegable con las telas de stock (como el de Tela Lisa del Costal Clásico).
  // La primera opción es "Otra tela", que abre la casilla para escribirla. Lo elegido se guarda en la casilla
  // de texto original de la tienda, que es la que llega al pedido.
  // La lista se actualiza sola desde /telas/; REFS_STOCK solo se usa mientras carga o si /telas/ falla.
  var RE_FICHA_TELA = /-p718578854(\/|$)/, OTRA_TELA = "Otra tela", telaElegida = "", telasPedidas = false;
  var REFS_STOCK = (function () {
    var r = [], n;
    function p(x) { return "STOCK_" + ("000" + x).slice(-4); }
    for (n = 51; n <= 87; n++) r.push(p(n));
    for (n = 88; n <= 97; n++) r.push(p(n) + "K");
    for (n = 98; n <= 102; n++) r.push(p(n) + "M");
    for (n = 103; n <= 105; n++) r.push(p(n) + "K");
    return r;
  })();
  function ponerValorTela(inp, v) {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(inp, v);
    inp.dispatchEvent(new Event("input", { bubbles: true }));
    inp.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function llenarSelectTela(sel, val) {
    sel.innerHTML = "";
    ["", OTRA_TELA].concat(REFS_STOCK).forEach(function (r) {
      var o = document.createElement("option");
      o.value = r; o.textContent = r || "Por favor, seleccione";
      sel.appendChild(o);
    });
    sel.value = val || "";
  }
  function pedirTelas() {
    if (telasPedidas || !window.fetch) return;
    telasPedidas = true;
    fetch("/telas/").then(function (r) { return r.ok ? r.text() : ""; }).then(function (h) {
      var m = h.replace(/por ejemplo\s+STOCK_\d+/gi, "").match(/STOCK_\d{4}[A-Z]?/g) || [], vistas = {}, l = [];
      m.forEach(function (x) { if (!vistas[x]) { vistas[x] = 1; l.push(x); } });
      if (l.length < 20) return;
      leerFotosTela(h);
      REFS_STOCK = l.sort();
      var w = document.querySelector(".vln-sel-tela select");
      if (!w) return;
      var v = w.value;
      if (v && v !== OTRA_TELA && !vistas[v]) { v = ""; w.dispatchEvent(new Event("vln-reset")); }
      llenarSelectTela(w, v);
      avisarFotosTela();
    }).catch(function () {});
  }
  // Galería de telas con foto dentro de la ficha: las fotos salen de la página /telas/ (título de la imagen = referencia).
  var FOTOS_TELA = {}, hayFotosTela = false;
  function leerFotosTela(h) {
    var imgs = h.match(/<img\b[^>]*>/gi) || [], f = {}, n = 0;
    imgs.forEach(function (t) {
      var ref = (t.match(/\btitle="(STOCK_\d{4}[A-Z]?)"/) || [])[1];
      var src = (t.match(/\bsrc="([^"]+)"/) || [])[1];
      if (!ref || !src || f[ref]) return;
      var alt = (t.match(/\balt="([^"]*)"/) || [])[1] || "";
      var nom = alt.replace(/&amp;/g, "&").replace(/\s*para costal.*$/i, "").replace(/^Tela\s+(de\s+)?/i, "");
      nom = nom ? nom.charAt(0).toUpperCase() + nom.slice(1) : "";
      f[ref] = { src: src.replace(/image-\d+x\d+\./, "image-273x273."), nom: nom };
      n++;
    });
    if (n >= 10) { FOTOS_TELA = f; hayFotosTela = true; }
  }
  function avisarFotosTela() {
    var w = document.querySelector(".vln-sel-tela");
    if (w) w.dispatchEvent(new Event("vln-fotos"));
  }
  function cssGaleriaTela() {
    if (document.getElementById("vln-gal-css")) return;
    var st = document.createElement("style"); st.id = "vln-gal-css";
    st.textContent =
      ".vln-sel-tela .vln-gal-btn{display:block;width:100%!important;box-sizing:border-box;margin:10px 0 0!important;padding:13px 14px!important;border:0!important;border-radius:8px!important;background:#d4a574!important;color:#4A2818!important;font:700 15px Arial,sans-serif!important;text-align:center!important;cursor:pointer;height:auto!important;line-height:1.2!important;text-transform:none!important;letter-spacing:0!important}" +
      ".vln-gal-btn:focus-visible{outline:3px solid #4A2818;outline-offset:2px}" +
      ".vln-tela-mini{display:flex;align-items:center;gap:10px;margin-top:10px;font:14px Arial,sans-serif}" +
      ".vln-tela-mini img{width:72px;height:72px;object-fit:cover;border-radius:8px;border:1px solid #d9cdb8;flex:none}" +
      "#vln-gal{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483600;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center}" +
      "#vln-gal .p{background:#fff;width:100%;max-width:760px;max-height:92%;border-radius:14px 14px 0 0;display:flex;flex-direction:column;overflow:hidden;color:#222;font:14px Arial,sans-serif}" +
      "#vln-gal .h{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-bottom:1px solid #eee;flex:none}" +
      "#vln-gal .h b{font:700 17px Arial,sans-serif;color:#4A2818}" +
      "#vln-gal .x{border:0;background:#f1ece2;color:#4A2818;border-radius:999px;width:40px;height:40px;font:700 20px Arial,sans-serif;cursor:pointer;flex:none}" +
      "#vln-gal .g{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px;display:grid;grid-template-columns:repeat(2,1fr);grid-auto-rows:max-content;align-content:start;gap:10px;flex:1 1 auto;min-height:0}" +
      "#vln-gal .t{display:flex;flex-direction:column;justify-content:flex-start;border:2px solid #e6ddcb;border-radius:10px;background:#fff;padding:0;margin:0;overflow:hidden;cursor:pointer;text-align:left;font:13px Arial,sans-serif;color:#222}" +
      "#vln-gal .t.on{border-color:#8A1C2B;box-shadow:0 0 0 2px #8A1C2B inset}" +
      "#vln-gal .t img{display:block;width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;background:#f1ece2;max-width:none}" +
      "#vln-gal .t span{display:block;padding:6px 8px 2px;font-weight:700;color:#4A2818}" +
      "#vln-gal .t small{display:block;padding:0 8px 8px;font-size:12px;line-height:1.25;color:#555}" +
      "#vln-gal .o{grid-column:1/-1;border:1px dashed #b9a98a;border-radius:10px;background:#faf3e7;padding:12px;font:700 14px Arial,sans-serif;color:#4A2818;cursor:pointer;text-align:center}" +
      "@media (min-width:600px){#vln-gal{align-items:center}#vln-gal .p{border-radius:14px}#vln-gal .g{grid-template-columns:repeat(3,1fr)}}" +
      "@media (min-width:900px){#vln-gal .g{grid-template-columns:repeat(4,1fr)}}";
    document.head.appendChild(st);
  }
  function abrirGaleriaTela(sel) {
    if (document.getElementById("vln-gal")) return;
    cssGaleriaTela();
    var fondo = document.createElement("div"); fondo.id = "vln-gal";
    fondo.setAttribute("role", "dialog"); fondo.setAttribute("aria-modal", "true"); fondo.setAttribute("aria-label", "Elige tu tela");
    var p = document.createElement("div"); p.className = "p";
    var h = document.createElement("div"); h.className = "h";
    var tt = document.createElement("b"); tt.textContent = "Toca la tela que quieres";
    var x = document.createElement("button"); x.type = "button"; x.className = "x"; x.setAttribute("aria-label", "Cerrar"); x.textContent = "\u00d7";
    h.appendChild(tt); h.appendChild(x);
    var g = document.createElement("div"); g.className = "g";
    var prevOv = document.documentElement.style.overflow;
    function cerrar() {
      document.documentElement.style.overflow = prevOv;
      document.removeEventListener("keydown", tecla);
      if (fondo.parentNode) fondo.parentNode.removeChild(fondo);
    }
    function tecla(e) { if (e.key === "Escape") cerrar(); }
    function elegir(v) {
      sel.value = v;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
      try { if (window.gtag) window.gtag("event", "elige_tela_foto", { tela: v, pagina: location.pathname }); } catch (e) {}
      cerrar();
    }
    REFS_STOCK.forEach(function (ref) {
      var d = FOTOS_TELA[ref]; if (!d) return;
      var b = document.createElement("button"); b.type = "button"; b.className = "t" + (sel.value === ref ? " on" : "");
      var im = document.createElement("img"); im.loading = "lazy"; im.decoding = "async"; im.src = d.src; im.alt = d.nom || ref; im.width = 273; im.height = 273;
      var s1 = document.createElement("span"); s1.textContent = ref;
      var s2 = document.createElement("small"); s2.textContent = d.nom;
      b.appendChild(im); b.appendChild(s1); b.appendChild(s2);
      b.addEventListener("click", function () { elegir(ref); });
      g.appendChild(b);
    });
    var o = document.createElement("button"); o.type = "button"; o.className = "o";
    o.textContent = "Quiero otra tela (lisa o distinta): la escribo yo";
    o.addEventListener("click", function () { elegir(OTRA_TELA); });
    g.appendChild(o);
    p.appendChild(h); p.appendChild(g); fondo.appendChild(p);
    x.addEventListener("click", cerrar);
    fondo.addEventListener("click", function (e) { if (e.target === fondo) cerrar(); });
    document.addEventListener("keydown", tecla);
    document.documentElement.style.overflow = "hidden";
    document.body.appendChild(fondo);
    try { if (window.gtag) window.gtag("event", "abre_galeria_telas", { pagina: location.pathname }); } catch (e) {}
    x.focus();
  }
  function selectorTela() {
    if (!RE_FICHA_TELA.test(location.pathname)) { telaElegida = ""; return; }
    var c = document.querySelector('.details-product-option--textfield[class*="details-product-option--Tela"]');
    if (!c || c.querySelector(".vln-sel-tela")) return;
    var modelo = document.querySelector(".details-product-option--select .form-control--select");
    var caja = c.querySelector(".product-details-module__content");
    var inp = caja && caja.querySelector("input");
    var tit = c.querySelector(".details-product-option__title");
    if (!modelo || !inp || !tit) return;

    var ctl = modelo.cloneNode(true);
    ctl.removeAttribute("id");
    ctl.className = "form-control form-control--flexible form-control--empty form-control--select";
    var vis = ctl.querySelector("input"), sel = ctl.querySelector("select");
    vis.removeAttribute("name"); vis.value = ""; vis.setAttribute("aria-label", "Selecciona tela");
    sel.setAttribute("aria-label", "Selecciona tela");
    var w = document.createElement("div");
    w.className = "vln-sel-tela";
    w.appendChild(ctl);
    c.insertBefore(w, caja);
    // Botón "ver telas con foto" y miniatura de la tela elegida (solo cuando las fotos de /telas/ han cargado)
    var mini = document.createElement("div"); mini.className = "vln-tela-mini"; mini.style.display = "none";
    var btn = document.createElement("button"); btn.type = "button"; btn.className = "vln-gal-btn"; btn.style.display = "none";
    btn.textContent = "Ver las telas con foto y elegir aqu\u00ed";
    btn.addEventListener("click", function () { abrirGaleriaTela(sel); });
    w.appendChild(btn); w.appendChild(mini);
    function pintarFoto() {
      cssGaleriaTela();
      btn.style.display = hayFotosTela ? "" : "none";
      var enl = c.querySelector(".vln-telas"); if (enl) enl.style.display = hayFotosTela ? "none" : "";
      var d = hayFotosTela && FOTOS_TELA[sel.value];
      mini.innerHTML = "";
      if (!d) { mini.style.display = "none"; btn.textContent = "Ver las telas con foto y elegir aqu\u00ed"; return; }
      var im = document.createElement("img"); im.src = d.src; im.alt = d.nom || sel.value; im.width = 72; im.height = 72;
      var tx = document.createElement("div");
      var b1 = document.createElement("b"); b1.textContent = "Tu tela: " + sel.value;
      var b2 = document.createElement("div"); b2.textContent = d.nom; b2.style.opacity = ".8";
      tx.appendChild(b1); tx.appendChild(b2);
      mini.appendChild(im); mini.appendChild(tx); mini.style.display = "";
      btn.textContent = "Cambiar de tela (ver fotos)";
    }
    w.addEventListener("vln-fotos", pintarFoto);
    sel.addEventListener("change", function () { setTimeout(pintarFoto, 0); });
    sel.addEventListener("vln-reset", function () { setTimeout(pintarFoto, 0); });

    function pintar(v) {
      vis.value = v;
      ctl.classList.toggle("form-control--empty", !v);
      var otra = v === OTRA_TELA;
      caja.style.display = otra ? "" : "none";
      caja.style.marginTop = otra ? "8px" : "";
    }
    var actual = inp.value || "", ini = "";
    if (REFS_STOCK.indexOf(actual) >= 0) ini = actual;
    else if (actual || telaElegida === OTRA_TELA) ini = OTRA_TELA;
    llenarSelectTela(sel, ini);
    pintar(ini);
    sel.addEventListener("change", function () {
      var v = sel.value;
      telaElegida = v;
      pintar(v);
      ponerValorTela(inp, v === OTRA_TELA ? "" : v);
      if (v === OTRA_TELA) inp.focus();
    });
    sel.addEventListener("vln-reset", function () { telaElegida = ""; pintar(""); ponerValorTela(inp, ""); });

    var ph = caja.querySelector(".form-control__placeholder-inner");
    if (ph) ph.textContent = "Escribe referencia o color";
    for (var n = tit.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && /\S/.test(n.nodeValue)) { n.nodeValue = "Selecciona tela"; break; }
    }
    var ayuda = c.querySelector(".vln-telas-ayuda");
    if (ayuda) ayuda.textContent = "Elige la referencia de tu tela. Si quieres una lisa u otra distinta, pulsa «Otra tela» y escríbela. Si no lo tienes claro, déjalo sin elegir: te escribimos para elegirla contigo.";
    pintarFoto();
    pedirTelas();
  }
  var pend;
  function vigilar() {
    enlaceTelas();
    if (!window.MutationObserver) return;
    new MutationObserver(function () { clearTimeout(pend); pend = setTimeout(enlaceTelas, 300); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", vigilar); else vigilar();

  // Botón flotante de WhatsApp en todas las páginas (abajo a la derecha)
  var WA_TEL = "34692942182";
  function textoWA() {
    var t = "Hola, quiero información sobre un costal";
    if (enTienda()) {
      var h1 = document.querySelector("h1");
      var nom = h1 && (h1.textContent || "").trim();
      if (nom && nom.length < 90) t = "Hola, tengo una duda sobre el " + nom;
    }
    return t;
  }
  function urlWA() { return "https://wa.me/" + WA_TEL + "?text=" + encodeURIComponent(textoWA()); }
  function marcarClic(donde) {
    try { if (window.gtag) window.gtag("event", "click_whatsapp", { lugar: donde, pagina: location.pathname }); } catch (e) {}
    try { if (window.gtag && (donde === "flotante" || donde === "tela" || donde === "inicio-presupuesto")) window.gtag("event", "conversion", { send_to: "AW-18540202409/pmbbCJyPyskdEKmT1IhF" }); } catch (e) {}
  }
  var ICONO_WA = '<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="#fff" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.3.6 4.5 1.8 6.4L3 29l7-1.8c1.8 1 3.9 1.5 6 1.5 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.2 1.1 1.1-4-.3-.4c-1.1-1.7-1.6-3.6-1.6-5.6C5.2 9.9 10 5.2 16 5.2s10.8 4.7 10.8 10.6S22 26.4 16 26.4zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';
  function botonWA() {
    if (document.getElementById("vln-wa")) return;
    var st = document.createElement("style"); st.id = "vln-wa-css";
    st.textContent =
      "#vln-wa{position:fixed;right:16px;bottom:18px;z-index:2147483000;display:flex;align-items:center;gap:8px;background:#25D366;color:#fff!important;text-decoration:none!important;border-radius:999px;padding:12px 16px 12px 13px;font:700 15px Arial,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.28);transition:transform .15s ease}" +
      "#vln-wa:hover{transform:scale(1.05)}#vln-wa:focus-visible{outline:3px solid #4A2818;outline-offset:2px}" +
      "@media (max-width:600px){#vln-wa{right:12px;bottom:14px;padding:0;width:54px;height:54px;justify-content:center;gap:0}#vln-wa span{display:none}}" +
      "@media print{#vln-wa{display:none}}";
    document.head.appendChild(st);
    var a = document.createElement("a");
    a.id = "vln-wa"; a.target = "_blank"; a.rel = "noopener";
    a.setAttribute("aria-label", "Escríbenos por WhatsApp");
    a.innerHTML = ICONO_WA + "<span>¿Dudas? WhatsApp</span>";
    a.href = urlWA();
    a.addEventListener("click", function () { a.href = urlWA(); marcarClic("flotante"); });
    document.body.appendChild(a);
    ocultarConCookies();
    var n = 0, iv = setInterval(function () { ocultarConCookies(); if (++n > 300) clearInterval(iv); }, 1000);
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", ocultarConCookies);
      window.visualViewport.addEventListener("scroll", ocultarConCookies);
    }
    window.addEventListener("resize", ocultarConCookies);
    window.addEventListener("scroll", ocultarConCookies, { passive: true });
  }
  // Coloca el botón en la esquina de lo que se VE en pantalla (aunque la página sea más ancha que el móvil)
  // y, si está el aviso de cookies abajo, lo sube encima para no taparlo
  function ocultarConCookies() {
    var a = document.getElementById("vln-wa"); if (!a) return;
    var vv = window.visualViewport;
    var vLeft = vv ? vv.offsetLeft : 0, vTop = vv ? vv.offsetTop : 0;
    var vW = vv ? vv.width : document.documentElement.clientWidth, vH = vv ? vv.height : window.innerHeight;
    var margen = vW <= 600 ? 12 : 16;
    var limite = vTop + vH;
    var c = document.querySelector(".consent-banner-root");
    if (c) {
      var cs = getComputedStyle(c), r = c.getBoundingClientRect();
      if (cs.display !== "none" && cs.visibility !== "hidden" && r.height > 0 && r.top < limite) limite = r.top;
    }
    a.style.right = "auto"; a.style.bottom = "auto";
    a.style.left = Math.round(vLeft + vW - a.offsetWidth - margen) + "px";
    a.style.top = Math.round(limite - a.offsetHeight - margen) + "px";
  }
  // En las fichas: aviso de WhatsApp junto a la casilla de la tela
  function ayudaTelaWA() {
    if (!enTienda()) return;
    var enl = document.querySelectorAll(".vln-telas");
    for (var i = 0; i < enl.length; i++) {
      var c = enl[i].parentNode;
      if (c.querySelector(".vln-tela-wa")) continue;
      var w = document.createElement("a");
      w.className = "vln-tela-wa"; w.target = "_blank"; w.rel = "noopener";
      w.textContent = "¿No lo tienes claro? Te ayudamos a elegir por WhatsApp ›";
      w.href = urlWA();
      w.addEventListener("click", function (ev) { ev.currentTarget.href = urlWA(); marcarClic("tela"); });
      w.style.cssText = "display:block;margin-top:8px;color:#25D366;font:700 14px Arial,sans-serif;text-decoration:underline";
      c.appendChild(w);
    }
  }
  function iniciarWA() {
    botonWA(); ayudaTelaWA();
    if (window.MutationObserver) {
      var p2;
      new MutationObserver(function () { clearTimeout(p2); p2 = setTimeout(function () { ayudaTelaWA(); ocultarConCookies(); }, 300); })
        .observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciarWA); else iniciarWA();

  // En las fichas de producto: valoración de Google justo debajo del precio (solo ahí, para no saturar)
  // RESEÑAS DE GOOGLE: este es el ÚNICO sitio donde hay que cambiar el número (lo revisa una tarea automática cada mes).
  // Se aplica solo en toda la web: valoración de las fichas, recuadros "Opiniones en Google" y datos para Google (JSON-LD).
  var RESENAS = { nota: "5,0", total: 109, url: "https://maps.app.goo.gl/heTVCES96z8JMJCPA", revisado: "2027-01-01" };
  window.VLN_RESENAS = RESENAS;
  function resenasFicha() {
    if (!enTienda()) return;
    if (!document.querySelector(".ec-store__product-page")) return;
    var precio = document.querySelector(".product-details__product-price");
    if (!precio || document.querySelector(".vln-resenas")) return;
    var a = document.createElement("a");
    a.className = "vln-resenas"; a.href = RESENAS.url; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = '<span style="color:#f5b301;letter-spacing:1px" aria-hidden="true">★★★★★</span> ' +
      '<b>' + RESENAS.nota + '</b> en Google · ' + RESENAS.total + ' reseñas ›';
    a.setAttribute("aria-label", "Valoración " + RESENAS.nota + " en Google con " + RESENAS.total + " reseñas");
    a.style.cssText = "display:inline-block;margin:6px 0 4px;font:14px Arial,sans-serif;color:inherit;text-decoration:none;opacity:.95";
    a.addEventListener("click", function () { marcarClic("resenas-ficha"); });
    precio.parentNode.insertBefore(a, precio.nextSibling);
  }
  // En las fichas: cuánto tarda en llegar, debajo del precio (no en la tarjeta regalo)
  function plazoFicha() {
    if (!enTienda() || !document.querySelector(".ec-store__product-page")) return;
    var precio = document.querySelector(".product-details__product-price");
    if (!precio) return;
    var ya = precio.parentNode.querySelector(".vln-plazo"), h1 = document.querySelector("h1");
    // Tarjetas regalo: sin plazo. Al pasar de un costal a la tarjeta sin recargar, el aviso del costal se quedaba puesto (31/12/2026)
    if (fichaDigital() || location.pathname.indexOf(TR_SOBRE) > 0 || (h1 && /tarjeta regalo/i.test(h1.textContent || ""))) {
      if (ya) ya.parentNode.removeChild(ya);
      return;
    }
    if (ya) return;
    var d = document.createElement("div");
    d.className = "vln-plazo";
    // (29/12/2026) Orden de Manuel: hasta Reyes no se dan fechas de entrega; el envío sale cuando el costal está listo en el taller. El 6/1/2027 vuelve solo el texto normal.
    d.innerHTML = (new Date() < new Date("2027-01-06T00:00:00+01:00")
      ? "Hecho a mano · <b>Sale en cuanto está listo en el taller</b><br>Desde que sale: 48/72 h (envío de 6 €) o 24/48 h (envío de 10 €). ¿Para cuándo lo quieres? <b>Pregúntanos</b>"
      : "Hecho a mano · <b>En tu casa en 3-4 días</b>") + "<br>🚚 <b>Envío GRATIS</b> " + TXT_ENVIO_GRATIS;
    d.style.cssText = "margin:4px 0 6px;font:14px Arial,sans-serif;opacity:.95";
    var tras = precio.parentNode.querySelector(".vln-resenas") || precio;
    tras.parentNode.insertBefore(d, tras.nextSibling);
  }
  // AVISO DE REYES (pedido por Manuel el 23/12/2026): en las fichas y en la cesta, antes de pagar.
  // Solo es una advertencia: no frena la compra. Se quita solo el 6 de enero de 2027.
  var REYES_ACTIVO = new Date() < new Date("2027-01-06T00:00:00+01:00");
  var TXT_REYES = '🎁 <b>Reyes:</b> los <b>envíos ya no llegan</b> antes del 6 de enero. ' +
    'Para Reyes, solo <b>recogida en Sevilla</b> con cita, hasta la tarde del 5 de enero.';
  // (30/12/2026) La tarjeta digital sí llega: enlace en el mismo aviso. En la cesta no sale si ya hay una tarjeta regalo.
  // Se quita el 5/1 a las 21:00, igual que el texto de la portada.
  var TXT_REYES_DIG = new Date() >= new Date("2027-01-05T21:00:00+01:00") ? "" : '<span class="vln-reyes-dig"><br>🎁 ¿Lo quieres para Reyes? La <a href="https://www.vamolosnota.es/tienda-costales/Tarjeta-Regalo-Digital-VamoLosNota-por-email-p885234100" ' +
    'style="color:#8A1C2B;font-weight:700;text-decoration:underline">Tarjeta Regalo Digital</a> <b>sí llega</b>: a tu correo en una hora más o menos, de 8 a 23 h.</span>';
  function hayTarjeta(cesta) {
    var t = cesta.querySelectorAll(".ec-cart-item__title");
    for (var i = 0; i < t.length; i++) if (/tarjeta regalo/i.test(t[i].textContent || "")) return true;
    return false;
  }
  var CSS_REYES = "margin:8px 0 10px;padding:9px 12px;font:14px/1.35 Arial,sans-serif;color:#3a1a12;background:#fbf1dc;border:1px solid #e2c46e;border-left:5px solid #8A1C2B;border-radius:8px;max-width:560px";
  // ¿DE QUÉ REY MAGO ERES? (pedido por Manuel el 29/12/2026): pregunta OPCIONAL en la cesta. La respuesta viaja en el pedido (extraFields.rey_mago),
  // pasa al TPV y el correo al cliente sale con ese rey. Nunca frena la compra. Se quita sola el 5 de enero de 2027 a las 20:00.
  function preguntaRey() {
    if (!enTienda() || new Date() >= new Date("2027-01-05T20:00:00+01:00")) return;
    var n = 0, t = setInterval(function () {
      if (++n > 100) return clearInterval(t);
      if (!(window.Ecwid && Ecwid.OnAPILoaded)) return;
      clearInterval(t);
      Ecwid.OnAPILoaded.add(function () {
        try {
          window.ec = window.ec || {}; ec.order = ec.order || {}; ec.order.extraFields = ec.order.extraFields || {};
          if (ec.order.extraFields.rey_mago) return;
          ec.order.extraFields.rey_mago = {
            title: "\uD83D\uDC51 ¿De qué Rey Mago eres?", type: "toggleButtonGroup",
            options: [{ title: "Melchor" }, { title: "Gaspar" }, { title: "Baltasar" }],
            required: false, checkoutDisplaySection: "email", orderDetailsDisplaySection: "order_comments", showInNotifications: false
          };
          Ecwid.refreshConfig();
        } catch (e) {}
      });
    }, 300);
  }
  preguntaRey();
  // TARJETA REGALO: elegir cómo se recibe (pedido por Manuel el 30/12/2026). Son dos productos de la tienda: la digital (por email, sin envío)
  // y la de sobrecito (recogida en Sevilla o Correos, se elige al pagar). Estos botones llevan de uno a otro.
  var TR_DIGITAL = "p885234100", TR_SOBRE = "p792895171", TR_BASE = "https://www.vamolosnota.es/tienda-costales/";
  function fichaDigital() { return location.pathname.indexOf(TR_DIGITAL) > 0; }
  function entregaTarjeta() {
    if (!enTienda()) return;
    var dig = fichaDigital(), sobre = location.pathname.indexOf(TR_SOBRE) > 0, viejo = document.querySelector(".vln-entrega");
    if (viejo && viejo.getAttribute("data-t") !== (dig ? "d" : sobre ? "s" : "")) { viejo.parentNode.removeChild(viejo); viejo = null; }
    if ((!dig && !sobre) || viejo || !document.querySelector(".ec-store__product-page")) return;
    var precio = document.querySelector(".product-details__product-price");
    if (!precio) return;
    var op = function (act, url, ico, t, sub) {
      var css = "display:flex;align-items:center;gap:10px;box-sizing:border-box;min-height:52px;padding:8px 12px;border-radius:10px;text-decoration:none!important;font:14px/1.3 Arial,sans-serif;";
      var dentro = '<span style="font-size:22px" aria-hidden="true">' + ico + '</span><span><b style="font-size:15px">' + t + '</b><br>' + sub + '</span>' + (act ? '<span style="margin-left:auto;font-size:18px;font-weight:700" aria-hidden="true">✓</span>' : '<span style="margin-left:auto;font-size:18px" aria-hidden="true">›</span>');
      return act ? '<div aria-current="true" style="' + css + 'background:#fbf1dc;color:#3a1a12;border:2px solid #e2c46e">' + dentro + '</div>'
        : '<a href="' + TR_BASE + url + '" style="' + css + 'background:rgba(255,255,255,.08);color:#faf3e7;border:1px solid rgba(250,243,231,.45)">' + dentro + '</a>';
    };
    var d = document.createElement("div");
    d.className = "vln-entrega"; d.setAttribute("data-t", dig ? "d" : "s");
    d.style.cssText = "display:grid;gap:8px;margin:10px 0 12px;max-width:560px";
    d.innerHTML = '<div style="font:700 15px Arial,sans-serif">¿Cómo la quieres?</div>' +
      op(dig, "Tarjeta-Regalo-Digital-VamoLosNota-por-email-" + TR_DIGITAL, "📧", "Por email", "Sin gastos de envío y lista para imprimir") +
      op(sobre, "Tarjeta-Regalo-VamoLosNota-" + TR_SOBRE, "✉️", "En su sobrecito", "Recogida en Sevilla o envío por Correos: lo eliges al pagar") +
      (dig ? '<div style="font:14px/1.35 Arial,sans-serif">📌 Al pagar, <b>escribe bien tu email</b>: ahí te mandamos la tarjeta.</div>' : "");
    var tras = precio.parentNode.querySelector(".vln-resenas") || precio;
    tras.parentNode.insertBefore(d, tras.nextSibling);
  }
  // ¿En la cesta solo hay Tarjeta Regalo Digital? (si no se puede saber, dice que no y el aviso se queda)
  function soloDigital(cesta) {
    var t = cesta.querySelectorAll(".ec-cart-item__title");
    if (!t.length) return false;
    for (var i = 0; i < t.length; i++) if (!/tarjeta regalo digital/i.test(t[i].textContent || "")) return false;
    return true;
  }
  function reyesFicha() {
    if (!REYES_ACTIVO || !enTienda()) return;
    if (fichaDigital()) {   // por email no hay envío: el aviso de Reyes sobra
      var sobra = document.querySelector(".ec-store__product-page .vln-reyes");
      if (sobra) sobra.parentNode.removeChild(sobra);
    } else if (document.querySelector(".ec-store__product-page")) {
      var precio = document.querySelector(".product-details__product-price");
      if (precio && !precio.parentNode.querySelector(".vln-reyes")) {
        var d = document.createElement("div");
        d.className = "vln-reyes"; d.innerHTML = TXT_REYES + (location.pathname.indexOf(TR_SOBRE) > 0 ? "" : TXT_REYES_DIG); d.style.cssText = CSS_REYES;
        var tras = precio.parentNode.querySelector(".vln-entrega") || precio.parentNode.querySelector(".vln-plazo") || precio.parentNode.querySelector(".vln-resenas") || precio;
        tras.parentNode.insertBefore(d, tras.nextSibling);
      }
    }
    // En la cesta el aviso va ENCIMA de la cesta, no dentro: dentro, en ordenador, se metía como una columna más
    // y dejaba el pedido estrecho (arreglo del 28/12/2026).
    var cesta = document.querySelector(".ec-cart");
    var viejos = document.querySelectorAll(".vln-reyes-cesta");
    for (var v = 0; v < viejos.length; v++) {
      if (!cesta || viejos[v].nextElementSibling !== cesta) viejos[v].parentNode.removeChild(viejos[v]);
    }
    if (cesta && soloDigital(cesta)) {   // tarjeta por email y nada más: no hay envío que avisar
      var av = document.querySelectorAll(".vln-reyes-cesta");
      for (var w = 0; w < av.length; w++) av[w].parentNode.removeChild(av[w]);
    } else if (cesta) {
      var dentro = cesta.querySelector(".vln-reyes");
      if (dentro) dentro.parentNode.removeChild(dentro);
      var antes = cesta.previousElementSibling;
      if (!(antes && /\bvln-reyes-cesta\b/.test(antes.className || ""))) {
        var c = document.createElement("div");
        c.className = "vln-reyes vln-reyes-cesta"; c.innerHTML = TXT_REYES + TXT_REYES_DIG;
        // En ordenador, el circulito de Angelman pisaba el borde del aviso: se baja un poco
        c.style.cssText = CSS_REYES + ";max-width:none;box-sizing:border-box;width:100%;flex:0 0 100%" + (document.documentElement.clientWidth >= 1000 ? ";margin-top:34px" : "");
        cesta.parentNode.insertBefore(c, cesta);
      }
      var dg = cesta.previousElementSibling.querySelector(".vln-reyes-dig");
      if (dg) { var ver = hayTarjeta(cesta) ? "none" : ""; if (dg.style.display !== ver) dg.style.display = ver; }
    }
  }
  // En las fichas: si la tienda no tiene reseñas propias, se oculta el bloque "Aún no hay reseñas"
  function ocultarResenasVacias() {
    if (!enTienda()) return;
    var bl = document.querySelectorAll(".review-block");
    for (var i = 0; i < bl.length; i++) {
      if (/Aún no hay reseñas/i.test(bl[i].textContent || "")) bl[i].style.display = "none";
    }
  }
  // En las galerías de productos (página de inicio): quitar el código " | 00002" del final del nombre
  function quitarCodigos() {
    var t = document.querySelectorAll(".product-gallery-text-detail");
    for (var i = 0; i < t.length; i++) {
      var e = t[i];
      if (e.children.length) continue;
      var s = e.textContent || "";
      var n = s.replace(/\s*\|\s*\d{4,6}\s*$/, "");
      if (n !== s && n.trim()) e.textContent = n;
    }
  }
  // En la cesta: casilla de "Estoy de acuerdo con Términos" más grande en el móvil (es muy pequeña para el dedo)
  var CSS_CHECK = "@media (max-width:999px){.ec-store .form-control--checkbox .form-control__checkbox-wrap{transform:scale(1.35);transform-origin:left center;margin-right:6px}}";
  function iniciarFichas() {
    if (!document.getElementById("vln-check-css")) {
      var sc = document.createElement("style"); sc.id = "vln-check-css"; sc.textContent = CSS_CHECK; document.head.appendChild(sc);
    }
    var todo = function () { resenasFicha(); plazoFicha(); entregaTarjeta(); reyesFicha(); ocultarResenasVacias(); quitarCodigos(); };
    todo();
    if (window.MutationObserver) {
      var p3;
      new MutationObserver(function () { clearTimeout(p3); p3 = setTimeout(todo, 300); })
        .observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciarFichas); else iniciarFichas();

  // Cabecera más baja en el móvil (todas las páginas): logo más pequeño y carrito a la altura del menú
  var CSS_CAB_MOVIL = "@media (max-width:999px){" +
    "header .logo-image-container{width:84px!important;padding-bottom:84px!important;margin:0 auto 0 0!important}" +
    "header .logo-image{width:84px!important;height:84px!important;max-height:84px!important}" +
    "header .grid-row-top-level>.grid-row-root>.grid-column-root{padding-top:8px!important;padding-bottom:8px!important}" +
    "header .grid-row-top-level>.grid-row-root:nth-child(2){margin-top:-72px!important;pointer-events:none}" +
    "header .grid-row-top-level>.grid-row-root:nth-child(2)>.grid-column-root{padding-right:64px!important}" +
    "header .grid-row-top-level>.grid-row-root:nth-child(2) a,header .grid-row-top-level>.grid-row-root:nth-child(2) button{pointer-events:auto}}";
  (function () {
    if (document.getElementById("vln-cabmovil-css")) return;
    var s = document.createElement("style"); s.id = "vln-cabmovil-css"; s.textContent = CSS_CAB_MOVIL;
    (document.head || document.documentElement).appendChild(s);
  })();

  // Página de inicio: dos botones grandes justo debajo del título (Comprar / Presupuesto por WhatsApp)
  var CSS_CTA =
    "#vln-cta{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:8px auto 24px;max-width:620px;padding:0 12px;box-sizing:border-box}" +
    "#vln-cta a{flex:1 1 240px;display:flex;align-items:center;justify-content:center;gap:8px;min-height:54px;padding:14px 18px;border-radius:12px;font:700 17px Arial,sans-serif;text-decoration:none!important;box-sizing:border-box;box-shadow:0 6px 16px rgba(0,0,0,.25);transition:transform .15s ease}" +
    "#vln-cta a:hover{transform:translateY(-2px)}#vln-cta a:focus-visible{outline:3px solid #faf3e7;outline-offset:2px}" +
    "#vln-cta .c{background:#d4a574;color:#4A2818!important}" +
    "#vln-cta .w{background:#25D366;color:#fff!important}" +
    // Hueco de la Tarjeta Regalo Digital (campaña de Manuel, 30/12/2026)
    "#vln-tarjeta{display:flex;align-items:center;gap:18px;max-width:596px;margin:0 auto 28px;padding:14px;box-sizing:border-box;border-radius:14px;background:#8A1C2B;color:#faf3e7!important;text-decoration:none!important;box-shadow:0 6px 16px rgba(0,0,0,.35)}" +
    "#vln-tarjeta:focus-visible{outline:3px solid #faf3e7;outline-offset:2px}" +
    "#vln-tarjeta img{flex:0 0 46%;width:46%;height:auto;aspect-ratio:1004/650;border-radius:8px;display:block}" +
    "#vln-tarjeta .t{display:flex;flex-direction:column;align-items:flex-start;gap:6px;font:15px/1.35 Arial,sans-serif}" +
    "#vln-tarjeta .t1{font:700 21px/1.2 Georgia,'Times New Roman',serif}" +
    "#vln-tarjeta .t3{margin-top:4px;padding:10px 16px;border-radius:9px;background:#faf3e7;color:#8A1C2B;font-weight:700}" +
    "@media (max-width:600px){#vln-tarjeta{flex-direction:column;align-items:stretch;gap:12px;margin:0 0 24px}#vln-tarjeta img{flex:none;width:100%}#vln-tarjeta .t{align-items:stretch;text-align:center}}" +
    "@media (prefers-reduced-motion:reduce){#vln-cta a{transition:none}#vln-cta a:hover{transform:none}}";
  function botonesInicio() {
    if (location.pathname !== "/" || document.getElementById("vln-cta")) return;
    var sub = [].slice.call(document.querySelectorAll("main p, main h2, main div")).filter(function (e) {
      return /^Hechos a mano y a medida/.test((e.textContent || "").trim()) && e.children.length < 4;
    }).pop();
    var mod = sub && sub.closest(".module-container-root");
    if (!mod) return;
    if (!document.getElementById("vln-cta-css")) {
      var st = document.createElement("style"); st.id = "vln-cta-css"; st.textContent = CSS_CTA; document.head.appendChild(st);
    }
    var d = document.createElement("div"); d.id = "vln-cta";
    var c = document.createElement("a");
    c.className = "c"; c.href = "https://www.vamolosnota.es/tienda-costales/"; c.textContent = "Comprar mi costal ›";
    c.addEventListener("click", function () { marcarClic("inicio-comprar"); });
    var w = document.createElement("a");
    w.className = "w"; w.target = "_blank"; w.rel = "noopener";
    w.href = "https://wa.me/" + WA_TEL + "?text=" + encodeURIComponent("Hola, quiero pedir presupuesto para un costal");
    w.innerHTML = ICONO_WA.replace('width="30" height="30"', 'width="24" height="24"') + "<span>Pedir presupuesto por WhatsApp</span>";
    w.addEventListener("click", function () { marcarClic("inicio-presupuesto"); });
    d.appendChild(c); d.appendChild(w);
    mod.parentNode.insertBefore(d, mod.nextSibling);
    var g = document.createElement("a"); g.id = "vln-tarjeta";
    g.href = "https://www.vamolosnota.es/tienda-costales/Tarjeta-Regalo-Digital-VamoLosNota-por-email-p885234100";
    g.innerHTML = '<img src="https://cdn.jsdelivr.net/gh/vamolosnotas-afk/calendario-costaleros@main/campana-tarjeta-regalo/tarjeta-regalo.jpg" width="1004" height="650" alt="Tarjeta Regalo VamoLosNota: vale por un costal y su morcilla">' +
      '<span class="t"><span class="t1">' + (new Date() < new Date("2027-01-05T21:00:00+01:00") ? "¿Reyes sin regalo? Esta tarjeta sí llega" : "¿Tienes un familiar costalero?") + '</span><span>Regálale un costal a medida con su morcilla. Tú compras la tarjeta y él decide saco, tela y medidas. <b>Te llega por email, sin gastos de envío.</b></span><span class="t3">Regalar por 45 € ›</span></span>';
    g.addEventListener("click", function () { marcarClic("inicio-tarjeta-regalo"); });
    d.parentNode.insertBefore(g, d.nextSibling);
  }
  // Página de inicio: textos que se quedan viejos
  // - número de reseñas de Google: sale de RESENAS.total (el mismo de las fichas), así solo se cambia en un sitio
  // - "por 6 €": pone el envío gratis a partir de ENVIO_GRATIS_DESDE (el mismo importe de la cinta de arriba)
  function textosInicio() {
    if (location.pathname !== "/") return;
    var els = document.querySelectorAll("main strong, main div");
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.children.length) continue;
      var t = e.textContent || "";
      if (/^\s*\d+ opiniones\s*$/.test(t) && e.parentNode && /Basado en/.test(e.parentNode.textContent || "")) {
        e.textContent = RESENAS.total + " opiniones";
      } else if (/en 48\/72h por 6 €/.test(t)) {
        e.textContent = t.replace("en 48/72h por 6 €", ENVIO_GRATIS_TODO ? "en 48/72h con envío GRATIS" : "en 48/72h, con envío GRATIS " + TXT_ENVIO_GRATIS);
      }
    }
  }
  // Hasta Reyes no se dan plazos de entrega (orden de Manuel, 29/12/2026) y el envío de 6 € es el de 48/72 h. Portada y categoría COSTALES.
  function plazosTexto() {
    var ini = location.pathname === "/";
    var art = /^\/blog-1\/[^\/]+/.test(location.pathname);   // artículos del blog (30/12/2026)
    if (!ini && !art && location.pathname.indexOf("/tienda-costales/COSTALES") !== 0) return;
    if (art && !REYES_ACTIVO) return;
    var els = document.querySelectorAll(art ? "main .post-content-wrapper *" : ini ? "main span,main strong,main p" : ".ec-store p,.ec-store span");
    for (var i = 0; i < els.length; i++) for (var n = els[i].firstChild; n; n = n.nextSibling) {
      if (n.nodeType !== 3) continue;
      var t = n.nodeValue, u = t;
      if (REYES_ACTIVO) u = u.replace("De taller a tu casa: envíos 24/48 horas", "Envíos a toda España: pregúntanos el plazo");
      // El código de IONOS «VLN plazo Navidad» pone 24/48 en los artículos, y ese plazo es el del envío de 10 €: el normal es 48/72
      if (art) u = u.replace(/(de taller a tu casa[:,] envíos )24\/48 horas/gi, function (m, a) { return a + "48/72 horas"; });
      u = u.replace("en 24/48 horas desde que sale del taller", "en 48/72 horas desde que sale del taller");
      if (u !== t) n.nodeValue = u;
    }
  }
  (function () { var n = 0, iv = setInterval(function () { plazosTexto(); if (++n > 40) clearInterval(iv); }, 500); })();
  // Artículos en el móvil: las fotos puestas al lado del texto lo dejaban en una columna estrechísima; en pantalla pequeña van a lo ancho
  (function () {
    var s = document.createElement("style"); s.id = "vln-fotos-blog-css";
    s.textContent = "@media (max-width:600px){main figure.alignright,main figure.alignleft{float:none!important;width:auto!important;max-width:100%!important;margin:16px 0!important}main figure.alignright img,main figure.alignleft img{width:100%!important;height:auto!important}}";
    (document.head || document.documentElement).appendChild(s);
  })();
  // PORTADA (30/12/2026): nombres de los costales enteros, «Ver toda la tienda» legible y la tarjeta del listado a la ficha digital.
  // En el móvil, además, los costales con su precio suben justo debajo de la tarjeta regalo; el texto va detrás y se quitan
  // la foto borrosa y el botón repetido «Ver la tienda». En ordenador el orden no cambia.
  var URL_DIGITAL = "https://www.vamolosnota.es/tienda-costales/Tarjeta-Regalo-Digital-VamoLosNota-por-email-p885234100";
  function portadaCostales() {
    if (location.pathname !== "/") return;
    var sec = document.getElementById("Elige-tu-costal"), rej = sec && sec.querySelector(".product-gallery-grid");
    if (rej) {
      if (!document.getElementById("vln-port-css")) {
        var st = document.createElement("style"); st.id = "vln-port-css";
        st.textContent = ".product-gallery-grid .product-gallery-text-detail{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;-webkit-line-clamp:none!important;height:auto!important;max-height:none!important}" +
          ".vln-vertoda{color:#faf3e7!important;border-color:#d4a574!important;border-width:2px!important;font-weight:700!important}";
        document.head.appendChild(st);
      }
      [].forEach.call(rej.querySelectorAll('a[href*="-p792895171"]'), function (a) { a.href = URL_DIGITAL; });
      [].forEach.call(sec.querySelectorAll("a.button-button"), function (a) { if (/ver toda la tienda/i.test(a.textContent || "")) a.classList.add("vln-vertoda"); });
    }
    var tar = document.getElementById("vln-tarjeta");
    if (!rej || !tar || document.documentElement.clientWidth >= 768 || document.getElementById("vln-subidos")) return;
    var col = rej.closest(".grid-column-root"), izq = tar.closest(".grid-column-root");
    if (!col || !izq || col === izq) return;
    var caja = document.createElement("div"); caja.id = "vln-subidos";
    while (col.firstChild) caja.appendChild(col.firstChild);
    tar.parentNode.insertBefore(caja, tar.nextSibling);
    sec.style.display = "none";
    [].forEach.call(izq.querySelectorAll("a.button-button"), function (a) {
      if (/^\s*ver la tienda\s*$/i.test(a.textContent || "")) { var m = a.closest(".module-container-root"); if (m) m.style.display = "none"; }
    });
    var foto = izq.nextElementSibling;
    if (foto && !(foto.textContent || "").trim()) foto.style.display = "none";
  }
  // Al final de cada artículo del blog y del calendario: la Tarjeta Regalo Digital y un botón a los costales (30/12/2026)
  function cierreArticulo() {
    if (document.getElementById("vln-cierre")) return;
    var tras = /^\/blog-1\/[^\/]+/.test(location.pathname) ? document.querySelector("main .post-content-wrapper") : EN_CAL ? document.getElementById("vln-cal") : null;
    if (!tras) return;
    if (!document.getElementById("vln-cta-css")) {
      var st = document.createElement("style"); st.id = "vln-cta-css"; st.textContent = CSS_CTA; document.head.appendChild(st);
    }
    var d = document.createElement("div"); d.id = "vln-cierre"; d.style.cssText = "margin:32px auto 24px;max-width:596px";
    var g = document.createElement("a"); g.id = "vln-tarjeta"; g.href = URL_DIGITAL; g.style.margin = "0 0 14px";
    g.innerHTML = '<img loading="lazy" src="https://cdn.jsdelivr.net/gh/vamolosnotas-afk/calendario-costaleros@main/campana-tarjeta-regalo/tarjeta-regalo.jpg" width="1004" height="650" alt="Tarjeta Regalo VamoLosNota: vale por un costal y su morcilla">' +
      '<span class="t"><span class="t1">¿Tienes un familiar costalero?</span><span>Regálale un costal a medida con su morcilla. <b>Te llega por email, sin gastos de envío.</b></span><span class="t3">Regalar por 45 € ›</span></span>';
    g.addEventListener("click", function () { marcarClic("cierre-tarjeta-regalo"); });
    var b = document.createElement("a"); b.href = "https://www.vamolosnota.es/tienda-costales/COSTALES-c175925231/"; b.textContent = "Ver los costales y sus precios ›";
    b.style.cssText = "display:flex;align-items:center;justify-content:center;min-height:54px;padding:12px 18px;box-sizing:border-box;border-radius:12px;background:#d4a574;color:#4A2818!important;font:700 17px Arial,sans-serif;text-decoration:none;text-align:center";
    b.addEventListener("click", function () { marcarClic("cierre-costales"); });
    d.appendChild(g); d.appendChild(b);
    // En los artículos va DENTRO del texto: fuera, en ordenador, se metía en la columna de la derecha
    if (EN_CAL) tras.parentNode.insertBefore(d, tras.nextSibling);
    else { d.style.clear = "both"; tras.appendChild(d); }
  }
  function iniciarInicio() {
    var todo = function () { botonesInicio(); textosInicio(); portadaCostales(); cierreArticulo(); };
    todo(); setTimeout(todo, 1000); setTimeout(todo, 3000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciarInicio); else iniciarInicio();
})();

// Página de presupuesto: debajo del banner "Pide tu presupuesto", otro para cuadrillas
(function () {
  if (location.pathname.indexOf("/pidenos-presupuesto") !== 0) return;
  var CSS_PC =
    "#vln-pres-cuad{display:block;box-sizing:border-box;margin:16px 0 0;background:#1c0e02;color:#f5e6c8!important;text-decoration:none!important;overflow:hidden;font-family:Georgia,'Times New Roman',serif;transition:transform .15s ease,box-shadow .15s ease}" +
    "#vln-pres-cuad::before{content:'';display:block;height:4px;background:repeating-linear-gradient(90deg,#c8860a 0 20px,#8b5c00 20px 40px)}" +
    "#vln-pres-cuad:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(40,20,10,.35)}" +
    "#vln-pres-cuad .in{display:flex;align-items:center;gap:18px;padding:22px 48px}" +
    "#vln-pres-cuad .bd{display:inline-block;font:700 10px Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#c8860a;border:1px solid rgba(200,134,10,.4);padding:3px 10px;border-radius:3px;margin-bottom:10px}" +
    "#vln-pres-cuad .tt{display:block;font-size:24px;line-height:1.25;color:#f5e6c8}#vln-pres-cuad .tt em{color:#e8a832}" +
    "#vln-pres-cuad .sb{display:block;font:13px/1.5 Arial,sans-serif;color:#9a7a50;margin-top:6px}" +
    "#vln-pres-cuad .tx{flex:1 1 auto;min-width:0}" +
    "#vln-pres-cuad .bt{flex:0 0 auto;background:#e8a832;color:#1c0e02!important;font:700 14px Arial,sans-serif;padding:13px 16px;border-radius:10px;white-space:nowrap}" +
    "@media (max-width:640px){#vln-pres-cuad .in{flex-direction:column;align-items:flex-start;padding:20px 22px}#vln-pres-cuad .tt{font-size:21px}#vln-pres-cuad .bt{align-self:stretch;text-align:center}}" +
    "@media (prefers-reduced-motion:reduce){#vln-pres-cuad{transition:none}#vln-pres-cuad:hover{transform:none}}";
  function poner() {
    var ban = document.querySelector(".html-code-module-root .banner");
    if (!ban || document.getElementById("vln-pres-cuad")) return !!ban;
    if (!document.getElementById("vln-pres-cuad-css")) { var s = document.createElement("style"); s.id = "vln-pres-cuad-css"; s.textContent = CSS_PC; document.head.appendChild(s); }
    var a = document.createElement("a");
    a.id = "vln-pres-cuad"; a.href = "https://www.vamolosnota.es/costales-para-cuadrillas/";
    a.innerHTML = '<span class="in"><span class="tx"><span class="bd">Cuadrillas · Hermandades</span>' +
      '<span class="tt">¿Sois una cuadrilla? Pide tu presupuesto <em>sin compromiso</em></span>' +
      '<span class="sb">Costales iguales para toda la cuadrilla, a medida de cada costalero. Te llamamos por teléfono.</span></span>' +
      '<span class="bt">Presupuesto para cuadrillas ›</span></span>';
    a.addEventListener("click", function () { try { if (window.gtag) window.gtag("event", "click_banner_cuadrillas", { pagina: location.pathname, lugar: "presupuesto" }); } catch (e) {} });
    try { var ft = ban.querySelector(".banner-title"); if (ft) a.querySelector(".tt").style.fontFamily = getComputedStyle(ft).fontFamily; } catch (e) {}
    ban.parentNode.insertBefore(a, ban.nextSibling);
    return true;
  }
  function iniciar() { if (poner()) return; var n = 0, iv = setInterval(function () { if (poner() || ++n > 40) clearInterval(iv); }, 250); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();


// Recuadros "Opiniones en Google" (Basado en N opiniones / 5,0) y datos estructurados: se ponen al día con RESENAS
(function () {
  var NOTA = "5,0", TOTAL = 103; // se sobreescribe abajo con RESENAS si existe
  function valores() {
    var t = (window.VLN_RESENAS && window.VLN_RESENAS.total) || TOTAL, n = (window.VLN_RESENAS && window.VLN_RESENAS.nota) || NOTA;
    return { t: t, n: n };
  }
  function actualizar() {
    var v = valores();
    // 1) Texto visible: "Basado en <strong>97 opiniones</strong>" y la nota grande
    var cajas = document.querySelectorAll(".html-code-module-root div");
    for (var i = 0; i < cajas.length; i++) {
      var c = cajas[i];
      if (c.children.length > 3) continue;
      var tx = c.textContent || "";
      if (/^\s*Basado en\s+\d+\s+opiniones/i.test(tx)) {
        var st = c.querySelector("strong");
        if (st && /^\d+\s+opiniones$/i.test(st.textContent.trim())) { if (st.textContent !== v.t + " opiniones") st.textContent = v.t + " opiniones"; }
        else c.textContent = tx.replace(/\d+(\s+opiniones)/i, v.t + "$1");
      }
    }
    var spans = document.querySelectorAll(".html-code-module-root span");
    for (var j = 0; j < spans.length; j++) {
      var s = spans[j], p = s.parentNode && s.parentNode.parentNode;
      if (/^\d,\d$/.test((s.textContent || "").trim()) && p && /opiniones en google/i.test(p.textContent || "") && s.textContent.trim() !== v.n) s.textContent = v.n;
    }
    // 2) Datos para Google (JSON-LD): reviewCount / ratingCount
    var ld = document.querySelectorAll('script[type="application/ld+json"]');
    for (var k = 0; k < ld.length; k++) {
      var src = ld[k].textContent || "";
      if (!/aggregateRating/.test(src)) continue;
      var nuevo = src.replace(/("reviewCount"\s*:\s*)"?\d+"?/g, '$1"' + v.t + '"').replace(/("ratingCount"\s*:\s*)"?\d+"?/g, '$1"' + v.t + '"');
      if (nuevo !== src) ld[k].textContent = nuevo;
    }
  }
  function iniciar() {
    actualizar();
    var n = 0, iv = setInterval(function () { actualizar(); if (++n > 20) clearInterval(iv); }, 500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();

// El banner antiguo "Calendario de igualás y ensayos" metido como módulo HTML en las páginas sobra:
// ya está el de la cabecera. Se quita (el módulo sigue en IONOS, solo no se muestra).
(function () {
  function quitar() {
    var ms = document.querySelectorAll(".html-code-module-root");
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i];
      if (m.closest("header") || m.querySelector("#vln-cab,#vln-cab2,#vln-cal")) continue;
      if (m.querySelector('a[href*="calendario-de-igualas"]') && /TEMPORADA\s+2026/i.test(m.textContent || "")) {
        var c = m.closest(".module-container-root") || m;
        c.style.display = "none";
      }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", quitar); else quitar();
  setTimeout(quitar, 1000);
})();

// Colaboración con la Asociación Andaluza Síndrome de Angelman (1 € por pedido): solo su logo redondo,
// sin cinta, en todas las páginas, centrado sobre el borde de abajo de la cabecera. Al pinchar: su Instagram.
(function () {
  var URL_ANG = "https://www.instagram.com/asansa.angelman/";
  var LOGO_ANG = "https://cdn.jsdelivr.net/gh/vamolosnotas-afk/calendario-costaleros@main/colaboraciones/logo-angelman.webp";
  var CSS_ANG =
    "#vln-ang{position:relative;z-index:40;display:flex;align-items:center;justify-content:center;box-sizing:border-box;height:0;margin:0;padding:0;background:none;text-decoration:none!important;font-family:Arial,Helvetica,sans-serif}" +
    "#vln-ang .o{position:relative;flex:0 0 76px;width:76px;height:76px;border-radius:50%;background:#fff;border:4px solid #084FA9;box-sizing:border-box;overflow:hidden;box-shadow:0 3px 12px rgba(0,0,0,.45);transition:transform .15s ease}" +
    "#vln-ang .o img{display:block;width:100%;height:100%;object-fit:cover}" +
    "#vln-ang .tip{display:none;position:absolute;left:50%;top:48px;width:340px;margin-left:-170px;box-sizing:border-box;background:#fff;color:#1c1c1c!important;border:2px solid #084FA9;border-radius:12px;padding:11px 14px;font-size:14px;line-height:1.4;text-align:left;font-weight:400;letter-spacing:0;box-shadow:0 8px 22px rgba(8,79,169,.35)}" +
    "#vln-ang .tip strong{color:#084FA9}#vln-ang .tip small{display:block;margin-top:2px;font-size:12px;color:#555}" +
    "#vln-ang:hover .o{transform:scale(1.08)}#vln-ang:hover .tip,#vln-ang:focus-visible .tip{display:block}" +
    "#vln-ang:focus-visible{outline:none}#vln-ang:focus-visible .o{outline:3px solid #faf3e7;outline-offset:2px}" +
    "@media (max-width:999px){#vln-ang .o{flex-basis:58px;width:58px;height:58px}#vln-ang .tip{display:none!important}}" +
    "@media (prefers-reduced-motion:reduce){#vln-ang .o{transition:none}#vln-ang:hover .o{transform:none}}" +
    "@media print{#vln-ang{display:none!important}}";

  function crear() {
    var a = document.createElement("a");
    a.id = "vln-ang"; a.href = URL_ANG; a.target = "_blank"; a.rel = "noopener";
    a.setAttribute("aria-label", "Colabora con la Asociación Andaluza Síndrome de Angelman: por cada pedido donamos 1 euro. Ver su Instagram");
    a.innerHTML = '<span class="o"><img src="' + LOGO_ANG + '" alt="" width="76" height="76" loading="lazy"></span>' +
      '<span class="tip"><strong>Con cada pedido ayudas con 1 €</strong> a la Asociación Andaluza Síndrome de Angelman.<small>Pincha y conócelos en Instagram (@asansa.angelman) ›</small></span>';
    a.addEventListener("click", function () { try { if (window.gtag) window.gtag("event", "click_banner_angelman", { pagina: location.pathname }); } catch (e) {} });
    return a;
  }
  function colocar() {
    var h = document.querySelector("header");
    if (!h || !h.parentNode) return;
    var a = document.getElementById("vln-ang") || crear();
    // Detrás de la cabecera y de los banners que en el móvil van justo debajo de ella
    var ref = h;
    while (ref.nextElementSibling && /^vln-cab2?$/.test(ref.nextElementSibling.id)) ref = ref.nextElementSibling;
    if (a.previousElementSibling !== ref) ref.parentNode.insertBefore(a, ref.nextSibling);
    // El logo de VamoLosNota sobresale un poco por debajo de la cabecera: que no lo corte el contenido de la página (se ve en el móvil, en la tienda)
    var lg = h.querySelector(".logo-image-container"), caja = lg && lg.closest(".module-container-root");
    if (caja && caja.style.zIndex !== "2") caja.style.zIndex = "2";
  }
  function iniciar() {
    if (!document.getElementById("vln-ang-css")) {
      var st = document.createElement("style"); st.id = "vln-ang-css"; st.textContent = CSS_ANG; document.head.appendChild(st);
    }
    colocar(); setTimeout(colocar, 900); setTimeout(colocar, 2700);
    var t; window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(colocar, 300); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();

// Cinta de arriba que va pasando, en todas las páginas: hasta el 30/11 envío gratis en todo; desde el 1/12, a partir de ENVIO_GRATIS_DESDE €.
// Sustituye a la cinta antigua ("hasta el 30 de noviembre · sin códigos") si sigue pegada en IONOS
(function () {
  // Black Friday 2026: hasta el 30/11 la cinta va en modo Black Friday y enlaza a WhatsApp. El 1/12 vuelve sola a la cinta normal de envío gratis.
  var BF_ACTIVO = new Date() < new Date("2026-12-01T00:00:00+01:00");
  var WA_BF = "https://wa.me/34692942182?text=" + encodeURIComponent("Hola, quiero aprovechar el Black Friday (2ª unidad al 50%). ¿Me informáis?");
  var TEXTO = BF_ACTIVO
    ? 'Black Friday · 2ª unidad a <b>mitad de precio</b> &nbsp;✦&nbsp; 🚚 <b>Envío GRATIS</b> ' + TXT_ENVIO_GRATIS + ' &nbsp;✦&nbsp; Black Friday · segunda unidad al <b>50%</b> &nbsp;✦&nbsp; Hecho a mano en Sevilla · 48/72h &nbsp;✦&nbsp; '
    : '🚚 <b>ENVÍO GRATIS</b> ' + (ENVIO_GRATIS_TODO ? 'en tu costal ' : '') + TXT_ENVIO_GRATIS + ' &nbsp;✦&nbsp; Hecho a mano en Sevilla &nbsp;✦&nbsp; ' + (new Date() < new Date("2027-01-06T00:00:00+01:00") ? 'Envíos a toda España · pregúntanos el plazo' : 'En tu casa en 3-4 días · toda España') + ' &nbsp;✦&nbsp; ';
  var ENLACE = BF_ACTIVO ? WA_BF : "https://www.vamolosnota.es/tienda-costales/";
  var CSS_CINTA =
    "#vln-cinta{position:absolute;top:0;left:0;width:100%;height:40px;overflow:hidden;z-index:9999;background:#6b2c1a;border-bottom:2px solid #d4a574;font:700 " + (BF_ACTIVO ? "19px" : "17px") + "/40px Georgia,serif;letter-spacing:.5px" + (BF_ACTIVO ? ";text-transform:uppercase" : "") + "}" +
    "body{padding-top:40px!important}" +
    "#vln-cinta a{color:#faf3e7;text-decoration:none;display:block;height:40px}" +
    "#vln-cinta b{color:#f6c27a}" +
    "#vln-cinta .vln-pista{display:inline-flex;white-space:nowrap;animation:vlnPasa " + (BF_ACTIVO ? "200s" : "110s") + " linear infinite}" +
    "#vln-cinta:hover .vln-pista{animation-play-state:paused}" +
    "@keyframes vlnPasa{from{transform:translateX(0)}to{transform:translateX(-50%)}}" +
    "@media (max-width:767px){#vln-cinta{height:34px;font-size:" + (BF_ACTIVO ? "16px" : "15px") + ";line-height:34px}#vln-cinta a{height:34px}body{padding-top:34px!important}}" +
    // (23/12/2026) Manuel quiere que la cinta pase SIEMPRE, también en equipos con las animaciones del sistema apagadas: no se para con prefers-reduced-motion
    // Reyes Magos (25/12/2026): Manuel no quiere la burbuja arriba (quedaba mal y tapaba el menú). Ahora es un botón abajo a la IZQUIERDA,
    // a juego con el de WhatsApp de la derecha, que lleva a la Tarjeta Regalo. No tapa ni empuja nada de la cabecera.
    "#vln-reyes-cinta{position:fixed;left:16px;bottom:18px;z-index:2147482990;display:flex;align-items:center;gap:10px;box-sizing:border-box;height:54px;padding:5px 18px 5px 6px;border-radius:999px;text-decoration:none!important;background:linear-gradient(135deg,#7a2f1c,#4a1c10);border:2px solid #d4a574;box-shadow:0 6px 18px rgba(0,0,0,.32);transition:transform .15s ease}" +
    "#vln-reyes-cinta:hover{transform:scale(1.04)}#vln-reyes-cinta:focus-visible{outline:3px solid #f6c27a;outline-offset:2px}" +
    "#vln-reyes-cinta .vr-dib{flex:none;display:flex;align-items:center;justify-content:center;width:90px;height:40px;border-radius:999px;background:#2b0f08}" +
    "#vln-reyes-cinta svg{width:76px;height:auto;display:block}" +
    "#vln-reyes-cinta .vr-txt{display:flex;flex-direction:column;line-height:1.12;white-space:nowrap}" +
    "#vln-reyes-cinta .vr-1{font:700 11px Arial,sans-serif;letter-spacing:1.4px;color:#f6c27a;text-transform:uppercase}" +
    "#vln-reyes-cinta .vr-2{font:700 17px Georgia,'Times New Roman',serif;color:#faf3e7}" +
    "@media (max-width:600px){#vln-reyes-cinta{left:12px;bottom:14px;height:54px;gap:8px;padding:5px 14px 5px 6px}#vln-reyes-cinta .vr-dib{width:70px;height:38px}#vln-reyes-cinta svg{width:60px}#vln-reyes-cinta .vr-2{font-size:14px}}" +
    // (29/12/2026) Manuel: «que no tape nada». Si pisa un botón, un enlace o un texto se queda solo el dibujo y, si aun así pisa algo, se esconde hasta que haya hueco.
    "#vln-reyes-cinta.vr-corto{padding:5px 6px}#vln-reyes-cinta.vr-corto .vr-txt{display:none}" +
    "#vln-reyes-cinta.vr-fuera{opacity:0;visibility:hidden;pointer-events:none}" +
    "@media print{#vln-reyes-cinta{display:none!important}}" +
    "@media print{#vln-cinta{display:none!important}body{padding-top:0!important}}";
  // Botón de los Reyes Magos (dibujo de los tres Reyes con la estrella + «Regalo de Reyes · Tarjeta Regalo»), abajo a la izquierda. Se quita solo el 7 de enero de 2027.
  var REYES_CINTA = new Date() < new Date("2027-01-07T00:00:00+01:00");
  function rey(x, tunica, capa, piel, barba) {
    return '<g transform="translate(' + x + ' 0)">' +
      '<path d="M3 40 L6.5 21 Q13 16.5 19.5 21 L23 40 Z" fill="' + capa + '"/>' +
      '<path d="M9 40 L10.5 22 H15.5 L17 40 Z" fill="' + tunica + '"/>' +
      '<rect x="10.3" y="26.5" width="5.4" height="1.6" fill="#f6c27a"/>' +
      '<circle cx="13" cy="15.5" r="5.6" fill="' + piel + '"/>' +
      (barba ? '<path d="M7.8 16.5 Q13 28 18.2 16.5 Q13 20 7.8 16.5 Z" fill="' + barba + '"/>' : '') +
      '<path d="M6.6 11.6 L6.6 4.2 L9.8 8 L13 3 L16.2 8 L19.4 4.2 L19.4 11.6 Z" fill="#f6c27a" stroke="#b8862c" stroke-width=".6" stroke-linejoin="round"/>' +
      '<circle cx="13" cy="9.3" r="1.05" fill="#c0392b"/>' +
      '</g>';
  }
  var SVG_REYES = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 104 40" role="img" aria-label="Los Reyes Magos">' +
    '<path d="M11 2 L13.2 8.3 L19.8 8.5 L14.6 12.5 L16.5 18.9 L11 15.1 L5.5 18.9 L7.4 12.5 L2.2 8.5 L8.8 8.3 Z" fill="#ffe08a" stroke="#f6c27a" stroke-width=".6"/>' +
    '<path d="M3 21 L9.5 16.5 M1.5 26 L8 19.5" stroke="#ffe08a" stroke-width="1.1" stroke-linecap="round" opacity=".8"/>' +
    rey(22, "#f4ecd8", "#b3202e", "#f1c9a5", "#ffffff") +
    rey(48, "#f4ecd8", "#1f6fb5", "#e0ac7e", "#8a5a2b") +
    rey(74, "#f6c27a", "#2e8b57", "#7a4a2a", "") +
    '</svg>';
  // (30/12/2026) Campaña de Manuel: todo lleva a la Tarjeta Regalo Digital
  var URL_REGALO = "https://www.vamolosnota.es/tienda-costales/Tarjeta-Regalo-Digital-VamoLosNota-por-email-p885234100";
  // Lo deja en la esquina de abajo a la izquierda de lo que se ve y, si está el aviso de cookies, encima de él (igual que el botón de WhatsApp)
  function colocarReyes() {
    var r = document.getElementById("vln-reyes-cinta"); if (!r) return;
    var vv = window.visualViewport;
    var vLeft = vv ? vv.offsetLeft : 0, vTop = vv ? vv.offsetTop : 0;
    var vW = vv ? vv.width : document.documentElement.clientWidth, vH = vv ? vv.height : window.innerHeight;
    var margen = vW <= 600 ? 12 : 16;
    var limite = vTop + vH;
    r.classList.remove("vr-corto");
    var c = document.querySelector(".consent-banner-root");
    if (c) {
      var cs = getComputedStyle(c), b = c.getBoundingClientRect();
      if (cs.display !== "none" && cs.visibility !== "hidden" && b.height > 0 && b.top < limite) limite = b.top;
    }
    r.style.bottom = "auto";
    // La galleta de las cookies está en esa misma esquina: el botón va a su derecha
    var gal = document.querySelector(".privacy-settings-button"), gx = 0;
    if (gal) { var gb = gal.getBoundingClientRect(), gs = getComputedStyle(gal); if (gb.width > 0 && gb.width < 120 && gs.display !== "none" && gs.visibility !== "hidden" && gb.left < vW / 2) gx = gb.right - vLeft - margen + 10; }
    r.style.left = Math.round(vLeft + margen + Math.max(0, gx)) + "px";
    r.style.top = Math.round(limite - r.offsetHeight - margen) + "px";
    var tapa = pisaAlgo(r);
    if (tapa) { r.classList.add("vr-corto"); tapa = pisaAlgo(r); }
    r.classList.toggle("vr-fuera", tapa);
  }
  // ¿Hay debajo del botón algo que se lea o se pulse?
  function pisaAlgo(r) {
    var b = r.getBoundingClientRect(), x0 = b.left - 4, x1 = b.left + r.offsetWidth + 4, y0 = b.top - 4, y1 = b.top + r.offsetHeight + 4;
    var vistos = [];
    for (var i = 0; i <= 12; i++) for (var j = 0; j <= 6; j++) {
      var els = document.elementsFromPoint(x0 + (x1 - x0) * i / 12, y0 + (y1 - y0) * j / 6), e = null;
      for (var k = 0; k < els.length; k++) if (els[k] !== r && !r.contains(els[k])) { e = els[k]; break; }
      if (!e || vistos.indexOf(e) >= 0) continue;
      vistos.push(e);
      if (e.closest && e.closest("a,button,input,select,textarea,label,[role=button]")) return true;
      for (var n = e.firstChild; n; n = n.nextSibling) {
        if (n.nodeType !== 3 || !n.nodeValue.trim()) continue;
        var g = document.createRange(); g.selectNodeContents(n);
        var q = g.getClientRects();
        for (var m = 0; m < q.length; m++) if (q[m].left < x1 && q[m].right > x0 && q[m].top < y1 && q[m].bottom > y0) return true;
      }
    }
    return false;
  }
  var reyesEscucha = false;
  function ponerReyes(c) {
    var r = document.getElementById("vln-reyes-cinta");
    if (!REYES_CINTA) { if (r) r.parentNode.removeChild(r); return; }
    if (r && r.parentNode === document.body && r.tagName === "A") { colocarReyes(); return; }
    if (r) r.parentNode.removeChild(r);
    r = document.createElement("a"); r.id = "vln-reyes-cinta"; r.href = URL_REGALO;
    r.setAttribute("aria-label", "Regalo de Reyes: Tarjeta Regalo VamoLosNota, te llega por email");
    r.innerHTML = '<span class="vr-dib">' + SVG_REYES + '</span><span class="vr-txt"><span class="vr-1">Te llega por email</span><span class="vr-2">Tarjeta Regalo ›</span></span>';
    document.body.appendChild(r);
    colocarReyes();
    if (!reyesEscucha) {
      reyesEscucha = true;
      var n = 0, iv = setInterval(function () { colocarReyes(); if (++n > 300) clearInterval(iv); }, 1000);
      if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", colocarReyes);
        window.visualViewport.addEventListener("scroll", colocarReyes);
      }
      window.addEventListener("resize", colocarReyes);
      window.addEventListener("scroll", colocarReyes, { passive: true });
    }
  }
  function poner() {
    if (!document.body) return;
    if (!document.getElementById("vln-cinta-css")) {
      var st = document.createElement("style"); st.id = "vln-cinta-css"; st.textContent = CSS_CINTA; document.head.appendChild(st);
    }
    var c = document.getElementById("vln-cinta");
    if (c && c.getAttribute("data-envio") === ((BF_ACTIVO ? "bf-" : "") + TXT_ENVIO_GRATIS)) { ponerReyes(c); return; }
    if (!c) { c = document.createElement("div"); c.id = "vln-cinta"; document.body.insertBefore(c, document.body.firstChild); }
    c.setAttribute("data-envio", (BF_ACTIVO ? "bf-" : "") + TXT_ENVIO_GRATIS);
    var bloque = ""; for (var i = 0; i < 4; i++) bloque += "<span>" + TEXTO + "</span>";
    c.innerHTML = '<a href="' + ENLACE + '"><div class="vln-pista">' + bloque + bloque + "</div></a>";
    ponerReyes(c);
  }
  function iniciar() { poner(); setTimeout(poner, 800); setTimeout(poner, 2500); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();

// Sello "BLACK FRIDAY -50% 2ª unidad" a la derecha del logo (no lo tapa), parpadeando, en todas las páginas.
// Clic -> WhatsApp. Se apaga solo el 1 de diciembre de 2026.
(function () {
  var BF_ACTIVO = new Date() < new Date("2026-12-01T00:00:00+01:00");
  if (!BF_ACTIVO) return;
  var WA_BF = "https://wa.me/34692942182?text=" + encodeURIComponent("Hola, quiero aprovechar el Black Friday (2a unidad al 50%). Me informais?");
  var CSS_BF2 =
    "#vln-bf2{position:absolute;z-index:70;display:block;text-decoration:none!important;text-align:center;background:linear-gradient(135deg,#450c13,#140103);border:2px solid #e2c46e;border-radius:13px;padding:7px 13px;box-shadow:0 5px 16px rgba(0,0,0,.45);transform:rotate(-3deg);animation:vlnBF2 1.1s ease-in-out infinite}" +
    "#vln-bf2 .t1{display:block;font:800 12px Georgia,'Times New Roman',serif;color:#e2c46e;letter-spacing:1.5px;text-transform:uppercase;line-height:1.15}" +
    "#vln-bf2 .t2{display:block;font:900 22px Georgia,'Times New Roman',serif;color:#ff5b5b;line-height:1;text-shadow:0 1px 2px rgba(0,0,0,.5)}" +
    "#vln-bf2 .t3{display:block;font:700 10px Arial,sans-serif;color:#faf3e7;letter-spacing:1px;text-transform:uppercase}" +
    "#vln-bf2:hover{animation-play-state:paused}" +
    "@keyframes vlnBF2{0%{opacity:1;box-shadow:0 0 0 0 rgba(226,196,110,.6),0 5px 16px rgba(0,0,0,.45)}50%{opacity:.5;box-shadow:0 0 0 10px rgba(226,196,110,0),0 5px 16px rgba(0,0,0,.45)}100%{opacity:1;box-shadow:0 0 0 0 rgba(226,196,110,0),0 5px 16px rgba(0,0,0,.45)}}" +
    "@media (max-width:767px){#vln-bf2{padding:5px 10px}#vln-bf2 .t1{font-size:10px;letter-spacing:1px}#vln-bf2 .t2{font-size:18px}#vln-bf2 .t3{font-size:9px}}" +
    "@media (prefers-reduced-motion:reduce){#vln-bf2{animation:none}}" +
    "@media print{#vln-bf2{display:none!important}}";
  function crear() {
    var a = document.createElement("a");
    a.id = "vln-bf2"; a.href = WA_BF; a.target = "_blank"; a.rel = "noopener";
    a.setAttribute("aria-label", "Black Friday: segunda unidad al 50 por ciento. Preguntanos por WhatsApp");
    a.innerHTML = '<span class="t1">Black Friday</span><span class="t2">-50%</span><span class="t3">2a unidad</span>';
    a.addEventListener("click", function () { try { if (window.gtag) window.gtag("event", "click_sello_blackfriday", { pagina: location.pathname }); } catch (e) {} });
    return a;
  }
  function logoEl(h) {
    return h.querySelector(".logo-image-container") || h.querySelector(".logo-image") ||
           h.querySelector('[class*="logo"] img') || h.querySelector('[class*="logo"]') || h.querySelector("img");
  }
  function colocar() {
    var h = document.querySelector("header");
    if (!h) return;
    if (getComputedStyle(h).position === "static") h.style.position = "relative";
    var b = document.getElementById("vln-bf2") || crear();
    if (b.parentNode !== h) h.appendChild(b);
    var hr = h.getBoundingClientRect(), bw = b.offsetWidth, bh = b.offsetHeight;
    var L = logoEl(h);
    if (L) {
      var lr = L.getBoundingClientRect();
      var left = lr.right - hr.left + 14;
      var top = lr.top - hr.top + (lr.height - bh) / 2;
      if (left + bw > hr.width - 6) {           // no cabe a la derecha: debajo del logo, centrado
        left = Math.max(6, (hr.width - bw) / 2);
        top = lr.bottom - hr.top + 10;
      }
      b.style.left = Math.round(Math.max(6, left)) + "px";
      b.style.top = Math.round(Math.max(6, top)) + "px";
      b.style.right = "";
    } else {
      b.style.right = "14px"; b.style.left = ""; b.style.top = "12px";
    }
  }
  function iniciar() {
    if (!document.getElementById("vln-bf2-css")) {
      var st = document.createElement("style"); st.id = "vln-bf2-css"; st.textContent = CSS_BF2; document.head.appendChild(st);
    }
    colocar(); setTimeout(colocar, 900); setTimeout(colocar, 2700);
    var t; window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(colocar, 200); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();

// Página /enlaces/ (la que se abre desde el perfil de Instagram) (30/12/2026): Manuel pidió rehacerla más profesional.
// Sustituye el contenido antiguo de IONOS (que sigue ahí, oculto: si este código falla, se ve el de siempre).
// Los dos banners de debajo de la cabecera no salen aquí porque ya van como enlaces dentro de la página.
(function () {
  if (!/^\/enlaces\/?$/.test(location.pathname)) return;
  var W = "https://www.vamolosnota.es", T = W + "/tienda-costales/", IMG = "https://d2j6dbq0eux0bg.cloudfront.net/images/111365357/products/";
  var WA = "https://wa.me/34692942182?text=" + encodeURIComponent("Hola, os escribo desde Instagram. Quiero información sobre un costal");
  var CSS_ENL =
    "#vln-cab,#vln-cab2,#vln-wa,#vln-reyes-cinta{display:none!important}" +
    "main.vln-enl-ok>*:not(#vln-enl){display:none!important}" +
    ".privacy-settings-button{transform:scale(.65);transform-origin:0 100%}" +
    "#vln-enl{background:#faf3e7;color:#3a2015;padding:52px 16px 40px;font:16px/1.4 Arial,Helvetica,sans-serif;text-align:left}" +
    "#vln-enl *{box-sizing:border-box}" +
    "#vln-enl .in{max-width:520px;margin:0 auto}" +
    "#vln-enl h1,#vln-enl h2{font-family:CormorantGaramond,'Cormorant Garamond',Georgia,'Times New Roman',serif;font-weight:700;color:#3a2015;margin:0;letter-spacing:0;text-transform:none}" +
    "#vln-enl h1{font-size:37px;line-height:1.05;text-align:center;text-wrap:balance}" +
    "#vln-enl h2{font-size:27px;line-height:1.2;margin:30px 0 12px}" +
    "#vln-enl a{color:inherit;text-decoration:none}" +
    "#vln-enl a:focus-visible{outline:3px solid #8A1C2B;outline-offset:3px}" +
    "#vln-enl .op{display:block;width:max-content;max-width:100%;margin:8px auto 18px;padding:6px 4px;font-size:15px;text-align:center}" +
    "#vln-enl .op i{font-style:normal;color:#b8740a;letter-spacing:1px}#vln-enl .op u{text-underline-offset:3px}" +
    "#vln-enl .bt{display:flex;align-items:center;justify-content:center;gap:10px;min-height:58px;padding:10px 16px;border-radius:12px;font-size:18px;font-weight:700;text-align:center;margin-bottom:12px}" +
    "#vln-enl .bt.c{background:#8A1C2B;color:#fff}#vln-enl .bt.w{background:#25D366;color:#08301a;margin-bottom:0}" +
    "#vln-enl .bt svg{flex:none}" +
    "#vln-enl .mo{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}" +
    "#vln-enl .mo a{display:flex;flex-direction:column;background:#fff;border:1px solid #e3d3b8;border-radius:12px;overflow:hidden}" +
    "#vln-enl .mo img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;background:#e3d3b8}" +
    "#vln-enl .mo span{padding:9px 7px 0;font-size:min(14px,3.5vw);font-weight:700;line-height:1.2}#vln-enl .mo b{padding:3px 7px 10px;font-size:14px;color:#8A1C2B}" +
    "#vln-enl ul{list-style:none;margin:0;padding:0;background:#fff;border:1px solid #e3d3b8;border-radius:12px;overflow:hidden}" +
    "#vln-enl li{margin:0;padding:0}#vln-enl li+li{border-top:1px solid #eee2cd}" +
    "#vln-enl li a{display:flex;align-items:center;gap:12px;min-height:60px;padding:10px 16px}" +
    "#vln-enl li a>span{flex:1 1 auto;min-width:0}#vln-enl li strong{display:block;font-size:16px}#vln-enl li small{display:block;font-size:14px;color:#6d5140}" +
    "#vln-enl li a::after{content:'';flex:none;width:9px;height:9px;border:solid #8A1C2B;border-width:2px 2px 0 0;transform:rotate(45deg)}" +
    "#vln-enl .pie{margin:16px 0 0;font-size:14px;text-align:center;color:#6d5140}" +
    "@media (hover:hover){#vln-enl .bt.c:hover{background:#6f1522}#vln-enl .bt.w:hover{background:#1fc05b}#vln-enl li a:hover{background:#fdf9f1}#vln-enl .mo a:hover{border-color:#8A1C2B}}" +
    "@media (min-width:1000px){#vln-enl{padding-top:64px}#vln-enl .in{max-width:620px}#vln-enl h1{font-size:44px}#vln-enl .mo span,#vln-enl .mo b{font-size:16px}}";
  var ICO_WA = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 20l1.2-4A8.5 8.5 0 1 1 8.3 19z"/><path fill="currentColor" d="M9.3 7.6c.5-.3 1 0 1.200.5l.5 1.200c.1.300 0 .6-.6 1.200.6 1.200 1.500 2 2.700 2.600.6-.7.8-.8 1.200-.6l1.200.6c.5.200.6.7.4 1.200-.5 1-1.500 1.400-2.600 1.100-2.700-.8-4.600-2.700-5.300-5.200-.200-1.100.300-2.100 1.300-2.600z"/></svg>';
  function modelo(href, foto, nombre, precio, clave) {
    return '<a href="' + T + href + '" data-c="' + clave + '"><img src="' + IMG + foto + '" width="200" height="200" alt="Costal ' + nombre + ' de VamoLosNota"><span>' + nombre + '</span><b>Desde ' + precio + ' €</b></a>';
  }
  function fila(href, titulo, texto, clave) {
    return '<li><a href="' + href + '" data-c="' + clave + '"><span><strong>' + titulo + '</strong><small>' + texto + '</small></span></a></li>';
  }
  function html() {
    var R = window.VLN_RESENAS || { nota: "5,0", total: 109, url: "https://maps.app.goo.gl/heTVCES96z8JMJCPA" };
    return '<div class="in"><h1>Tu costal a medida, hecho a mano en Sevilla</h1>' +
      '<a class="op" href="' + R.url + '" target="_blank" rel="noopener" data-c="opiniones"><i aria-hidden="true">★★★★★</i> <b>' + R.nota + '</b> · <u>' + R.total + ' reseñas en Google</u></a>' +
      '<a class="bt c" href="' + T + '" data-c="comprar">Comprar mi costal</a>' +
      '<a class="bt w" href="' + WA + '" target="_blank" rel="noopener" data-c="whatsapp">' + ICO_WA + '<span>Pregúntanos por WhatsApp</span></a>' +
      '<h2>Elige tu costal</h2><div class="mo">' +
      modelo("Costal-Clasico-de-Saco-y-Tela-Lisa-a-Medida-p718578805", "718578805/4716800486.jpg", "Clásico", 39, "clasico") +
      modelo("Costal-Personalizado-a-Medida-en-Sevilla-p718578854", "718578854/4790647698.jpg", "Personalizado", 43, "personalizado") +
      modelo("Costal-Saco-Especial-VamoLosNota-Exclusivo-p718576855", "718576855/4716810138.jpg", "Especial", 50, "especial") + '</div>' +
      '<h2>Antes de pedirlo</h2><ul>' +
      fila(W + "/telas/", "Telas disponibles", "Rayas, estampadas y lisas, con su referencia", "telas") +
      fila(W + "/sacos/", "Tipos de saco", "Mira cada saco antes de elegir", "sacos") +
      fila(W + "/cuanto-cuesta-un-costal/", "Precios", "Qué incluye cada costal", "precios") +
      fila(T + "Tarjeta-Regalo-Digital-VamoLosNota-por-email-p885234100", "Tarjeta regalo · 45 €", "Costal y morcilla. Te llega por email", "tarjeta-regalo") + '</ul>' +
      '<h2>Para costaleros</h2><ul>' +
      fila(W + "/calendario-de-igualas-y-ensayos/", "Calendario de igualás y ensayos", "Fechas por hermandad y localidad", "calendario") +
      fila(W + "/costales-para-cuadrillas/", "Costales para cuadrillas", "Pide presupuesto para tu hermandad", "cuadrillas") +
      fila(W + "/blog-1/", "Blog", "Consejos y actualidad costalera", "blog") + '</ul>' +
      '<h2>Contacto</h2><ul>' +
      fila("tel:+34692942182", "692 942 182", "Llámanos", "telefono") +
      fila("mailto:info@vamolosnota.es", "info@vamolosnota.es", "Escríbenos un correo", "email") + '</ul>' +
      '<p class="pie">Envíos a toda España. Recogida en Sevilla con cita previa.</p></div>';
  }
  if (!document.getElementById("vln-enl-css")) {
    var s = document.createElement("style"); s.id = "vln-enl-css"; s.textContent = CSS_ENL;
    (document.head || document.documentElement).appendChild(s);
  }
  function poner() {
    var m = document.querySelector("main");
    if (!m || document.getElementById("vln-enl")) return;
    var d = document.createElement("div"); d.id = "vln-enl"; d.innerHTML = html();
    d.addEventListener("click", function (e) {
      var a = e.target.closest("a[data-c]"); if (!a) return;
      try { if (window.gtag) window.gtag("event", "click_enlaces", { boton: a.getAttribute("data-c"), pagina: location.pathname }); } catch (x) {}
    });
    m.insertBefore(d, m.firstChild); m.classList.add("vln-enl-ok");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", poner); else poner();
  setTimeout(poner, 800); setTimeout(poner, 2500);
})();

// Fichas en el móvil mientras está el aviso de cookies (30/12/2026, pedido por Manuel): tapaba el nombre y el precio.
// La letra del aviso baja a 12 px (mismo texto y mismos botones) y la foto se acorta. Al contestar, todo vuelve a su tamaño.
(function () {
  if (location.pathname.indexOf("/tienda-costales") !== 0) return;
  var CSS_CK = "@media (max-width:600px){" +
    "html.vln-ck .consent-banner-root .consent-banner-message,html.vln-ck .consent-banner-root .consent-banner-message p,html.vln-ck .consent-banner-root .consent-banner-message a{font-size:12px!important;line-height:1.3!important}" +
    "html.vln-ck .consent-banner-root .consent-banner-message p{margin-top:6px!important;margin-bottom:2px!important}" +
    "html.vln-ck .consent-banner-root .consent-banner-button{margin-top:2px!important;margin-bottom:6px!important}" +
    "html.vln-ck .product-details .details-gallery__wrap{height:150px!important;overflow:hidden!important;display:flex!important;align-items:center!important}" +
    "html.vln-ck .product-details .details-gallery__wrap-inner{flex:0 0 100%!important}}" +
    // Móviles bajitos, o con las barras del navegador a la vista: un poco menos de foto para que quepa el precio
    "@media (max-width:600px) and (max-height:720px){html.vln-ck .product-details .details-gallery__wrap{height:105px!important}}";
  var st = document.createElement("style"); st.id = "vln-ck-css"; st.textContent = CSS_CK;
  (document.head || document.documentElement).appendChild(st);
  function mirar() {
    var c = document.querySelector(".consent-banner-root"), si = false;
    if (c) { var e = getComputedStyle(c); si = e.display !== "none" && e.visibility !== "hidden" && c.getBoundingClientRect().height > 0; }
    document.documentElement.classList.toggle("vln-ck", si && !!document.querySelector(".ec-store__product-page"));
  }
  setInterval(mirar, 400);
  document.addEventListener("click", function () { setTimeout(mirar, 60); }, true);
})();

// Pie de página y nombres de los sacos (31/12/2026, Web). (a) En el ordenador el botón de WhatsApp tapaba los iconos de X, correo y teléfono:
// suben un poco. (b) En el móvil los iconos salían encima del nombre VamoLosNota y los tapaban la galleta y WhatsApp: van debajo y más juntos.
// (c) En /sacos/, en el móvil, los nombres largos salían cortados («SACO_04 · Honduras …»): ahora en dos líneas.
(function () {
  if (document.getElementById("vln-pie-css")) return;
  var css = "@media (min-width:1000px){#footer .social-media-container{position:relative;top:-32px}}" +
    "@media (max-width:999px){#footer .section-inner{background-size:auto 150px!important;background-position:50% 0!important;background-repeat:repeat!important}" +
    "#footer .section-content{padding-top:80px;box-sizing:border-box;height:172px;overflow:hidden}" +
    "#footer .social-media-container{display:flex!important;justify-content:center!important;gap:7px!important;flex-wrap:nowrap!important}" +
    "#footer .social-media-container a{margin:0!important;width:32px!important;height:32px!important}#footer .social-media-container a>*{width:32px!important;height:32px!important}}";
  if (location.pathname.indexOf("/sacos") === 0) css += "@media (max-width:999px){.image-gallery-title span{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;line-height:1.25!important}}";
  var s = document.createElement("style"); s.id = "vln-pie-css"; s.textContent = css;
  (document.head || document.documentElement).appendChild(s);
})();

// TE FALTA ELEGIR (pedido por Manuel el 01/01/2027, Tienda): si al tocar «Añadir a la cesta» falta una opción obligatoria,
// la pantalla sube sola a la primera que falta, se lo dice en rojo y, al rellenarla, pasa a la siguiente. No cambia la compra ni los precios.
(function () {
  if (window.__vlnFalta) return; window.__vlnFalta = true;
  var activo = false, t;
  var css = ".vln-falta-msg{display:block;margin:0 0 8px!important;padding:8px 12px!important;border-radius:8px;background:#fff!important;border:2px solid #C4122F!important;color:#C4122F!important;font:700 15px/1.35 Arial,sans-serif}" +
    ".vln-falta-caja{outline:3px solid #ff4b5f!important;outline-offset:3px;border-radius:4px}";
  function ficha() { return location.pathname.indexOf("/tienda-costales") === 0 && document.querySelector(".product-details"); }
  function opciones() { return [].slice.call(ficha() ? ficha().querySelectorAll(".product-details-module.details-product-option") : []); }
  function nombre(o) { var n = o.querySelector(".details-product-option__title"); return n ? n.textContent.replace(/\s+/g, " ").trim() : ""; }
  function bonito(n) {
    if (/^referencia de tela/i.test(n)) return "tela (referencia o color liso)";
    if (/^talla faja/i.test(n)) return "talla de la faja elástica";
    return n.replace(/^selecciona\s+/i, "").replace(/\s*\(.*\)$/, "").toLowerCase();
  }
  function obligatoria(o) { return !!o.querySelector(".marker-required"); }
  function vacia(o) {
    var s = o.querySelector("select"), r = o.querySelectorAll("input[type=radio],input[type=checkbox]"), x = o.querySelector("input[type=text],textarea,input:not([type])");
    if (s) return s.selectedIndex < 0 || /^(por favor|$)/i.test((s.options[s.selectedIndex].text || "").trim());
    if (r.length) return ![].some.call(r, function (i) { return i.checked; });
    return x ? !x.value.trim() : false;
  }
  function faltan() { return opciones().filter(function (o) { return obligatoria(o) && vacia(o); }); }
  function limpiar() {
    [].forEach.call(document.querySelectorAll(".vln-falta-msg"), function (e) { e.parentNode.removeChild(e); });
    [].forEach.call(document.querySelectorAll(".vln-falta-caja"), function (e) { e.classList.remove("vln-falta-caja"); });
  }
  function subir(e) {
    var y = e.getBoundingClientRect().top + window.pageYOffset - Math.round(window.innerHeight * .3);
    try { window.scrollTo({ top: Math.max(0, y), behavior: "smooth" }); } catch (err) { window.scrollTo(0, Math.max(0, y)); }
  }
  function boton() { return [].filter.call(ficha() ? ficha().querySelectorAll("button") : [], function (b) { return /añadir a la cesta/i.test(b.textContent); })[0]; }
  function marcar(mover) {
    limpiar();
    var f = faltan();
    if (!f.length) { activo = false; return 0; }
    var m = document.createElement("span"); m.className = "vln-falta-msg"; m.setAttribute("role", "alert");
    var l = f.map(function (o) { return bonito(nombre(o)); });
    m.textContent = "Te falta elegir: " + (l.length > 1 ? l.slice(0, -1).join(", ") + " y " + l[l.length - 1] : l[0]);
    f[0].insertBefore(m, f[0].firstChild);
    var c = f[0].querySelector(".form-control"); if (c) c.classList.add("vln-falta-caja");
    if (mover) subir(m);
    return f.length;
  }
  var st = document.createElement("style"); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!b || !ficha() || b !== boton()) return;
    if (!faltan().length) { activo = false; limpiar(); return; }
    activo = true; clearTimeout(t); t = setTimeout(function () { marcar(true); }, 250);
  }, true);
  document.addEventListener("change", function (e) {
    if (!activo || !ficha() || !ficha().contains(e.target)) return;
    clearTimeout(t); t = setTimeout(function () { if (!marcar(true)) { var b = boton(); if (b) subir(b); } }, 350);
  }, true);
})();

// Portada, letra que se lee mejor (01/01/2027, Web; sí de Manuel): las opiniones y su título, de blanco fino sobre marrón claro
// a marrón oscuro; los títulos grises sobre marrón («Expertos en Costura Artesanal»...), a crema. Solo color y grosor: no mueve nada.
(function () {
  if (location.pathname !== "/" || document.getElementById("vln-letra-css")) return;
  var s = document.createElement("style"); s.id = "vln-letra-css";
  s.textContent = ".vln-opi h2,.vln-opi h2 *,.vln-opi h3,.vln-opi h3 *,.vln-opi p,.vln-opi p *{color:#2b1a0e!important}.vln-opi p{font-weight:600!important}" +
    ".vln-tit,.vln-tit *{color:#f6e7c8!important}";
  (document.head || document.documentElement).appendChild(s);
  function marcar() {
    [].forEach.call(document.querySelectorAll("h2,h3"), function (h) {
      var t = h.textContent.replace(/\u00ad/g, "").trim();
      if (/^(Expertos en Costura Artesanal|Tu costal es nuestra pasión|Confeccionamos Costales|Materiales de Alta Calidad)/.test(t)) h.classList.add("vln-tit");
      if (/^Lo que dicen los costaleros/.test(t) && h.parentNode) h.parentNode.classList.add("vln-opi");
    });
    [].forEach.call(document.querySelectorAll("a,button"), function (b) {
      if (!/^\s*Leer en Google\s*$/.test(b.textContent)) return;
      var c = b.parentElement;
      while (c && c !== document.body && !c.querySelector("h3")) c = c.parentElement;
      if (c && c !== document.body && c.querySelectorAll("h3").length === 1) c.classList.add("vln-opi");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", marcar); else marcar();
  window.addEventListener("load", marcar);
})();

// Descripción propia para Google en los artículos más vistos (01 y 02/01/2027, Web): el editor del blog pone a todos la misma.
// No se ve en la página. Máximo 140 letras cada una.
(function () {
  var D = {
    "/blog-1/que-es-un-costal-de-costalero-guia-completa/": "Qué es un costal de costalero, de qué saco y tela se hace y qué medida llevas: de 105 a 115 cm de ancho y 70 de largo.",
    "/blog-1/la-iguala-que-es-como-funciona-y-que-llevar-a-tu-primera-vez/": "Qué es la igualá, cómo te mide el capataz, qué piden para entrar en la cuadrilla y qué llevar el primer día. Con calendario de fechas.",
    "/blog-1/costales-en-sevilla-donde-comprar-y-que-mirar-antes-de-elegir/": "Cinco cosas que mirar antes de comprar un costal en Sevilla: saco, medida, tela y quién lo cose. A medida y hechos a mano, desde 39 €.",
    "/blog-1/costales-para-costaleros-de-jerez-modelos-precios-y-envio-a-la-ciudad/": "Costales a medida para costaleros de Jerez: modelos desde 39 €, cómo se hacen y cómo pedirlos a Sevilla con envío a casa.",
    "/blog-1/costal-para-ninos-como-elegirlo-edades-y-precio/": "Costal para niños hasta los 8 años, hecho a mano y a su medida por 34 €. Qué lleva, cómo elegirlo y qué dato nos tienes que dar.",
    "/blog-1/comprar-tu-primer-costal-cual-elegir-y-cuanto-cuesta/": "Clásico por 39 €, Personalizado desde 43 € o Saco Especial por 50 €: cuál elegir para tu primer costal y cómo acertar con la medida.",
    "/blog-1/igualas-de-enero-de-2027-fechas-del-arranque-del-8-al-10/": "Igualás de enero de 2027: qué días hay más, fechas de Sevilla y Córdoba y cómo buscar la de tu hermandad. Arrancan del 8 al 10.",
    "/blog-1/costales-para-costaleros-de-cordoba-igualas-precios-y-envio/": "Igualás de Córdoba en enero de 2027 y costales a medida desde 39 € con envío a casa. Qué costal elegir y cuánto cuesta.",
    "/blog-1/costales-personalizados-en-sevilla-como-elegir-el-tuyo/": "Cómo elegir un costal personalizado en Sevilla: saco, tela, medidas y acabado. Hecho a mano para ti, desde 43 €.",
    "/blog-1/costales-para-cuadrillas-y-hermandades/": "Toda la cuadrilla con el mismo costal: qué saco, tela y bordado elegir y cómo pedir presupuesto. Te llamamos por teléfono.",
    "/blog-1/costaleros-en-huelva-la-esencia-de-la-semana-santa-onubense/": "Cómo se vive el oficio de costalero en Huelva, sus hermandades y la primera igualá de 2027. Y tu costal a medida, desde 39 €."
  };
  var t = Object.prototype.hasOwnProperty.call(D, location.pathname) && D[location.pathname];
  if (!t) return;
  function poner() {
    var m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement("meta"); m.name = "description"; document.head.appendChild(m); }
    m.content = t;
  }
  poner();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", poner);
})();

// Artículo «La igualá»: las próximas igualás del calendario, al principio (Web; sí de Manuel, 01/01/2027).
// Los datos salen de eventos.json y se escriben siempre como texto, nunca como código.
(function () {
  if (location.pathname !== "/blog-1/la-iguala-que-es-como-funciona-y-que-llevar-a-tu-primera-vez/") return;
  var PROV = { sevilla: "Sevilla", huelva: "Huelva", cordoba: "Córdoba", granada: "Granada", jerez: "Jerez", cadiz: "Cádiz", jaen: "Jaén", almeria: "Almería", madrid: "Madrid", "ciudad-real": "Ciudad Real", ciudadreal: "Ciudad Real", toledo: "Toledo", salamanca: "Salamanca", barcelona: "Barcelona", tarragona: "Tarragona", badajoz: "Badajoz", alicante: "Alicante", malaga: "Málaga" };
  var MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  function el(t, css, txt) { var e = document.createElement(t); e.style.cssText = css; if (txt) e.textContent = txt; return e; }
  function ahora() { // fecha y hora de España, «2027-01-02T16:30»
    return new Date().toLocaleString("sv-SE", { timeZone: "Europe/Madrid" }).replace(" ", "T").slice(0, 16);
  }
  function pintar(d) {
    if (document.getElementById("vln-prox-igualas")) return;
    var ya = ahora(), l = ((d && d.eventos) || []).filter(function (e) {
      return e && e.tipo === "igualá" && /^\d{4}-\d\d-\d\d$/.test(e.fecha) && (e.fecha + "T" + (e.hora || "23:59")) >= ya;
    }).sort(function (a, b) { return (a.fecha + (a.hora || "99")) < (b.fecha + (b.hora || "99")) ? -1 : 1; });
    var tit = [].filter.call(document.querySelectorAll("main .post-content-wrapper p, main .post-content-wrapper h2, main .post-content-wrapper strong, main p, main h2"), function (x) {
      return /^\s*¿Qué es la igualá\?\s*$/.test(x.textContent); })[0];
    if (!l.length || !tit) return;
    while (tit.parentElement && tit.parentElement.textContent.trim() === tit.textContent.trim()) tit = tit.parentElement;
    var c = el("div", "box-sizing:border-box;margin:18px 0 26px;padding:16px 18px;background:#faf3e6;border-left:5px solid #8A1C2B;border-radius:10px;color:#2b1a0e;font-family:Arial,sans-serif;font-size:15px;line-height:1.45;text-align:left");
    c.id = "vln-prox-igualas";
    c.appendChild(el("div", "font-weight:700;font-size:18px;margin-bottom:8px;color:#8A1C2B", "Próximas igualás"));
    l.slice(0, 5).forEach(function (e) {
      var f = e.fecha.split("-"), r = el("div", "display:flex;gap:12px;padding:7px 0;border-top:1px solid #e6d6ba");
      r.appendChild(el("span", "flex:0 0 54px;font-weight:700", Number(f[2]) + " " + MES[f[1] - 1]));
      r.appendChild(el("span", "flex:1", e.hermandad + " · " + (PROV[e.provincia] || e.localidad || "") + (e.hora ? " · " + e.hora + " h" : "")));
      c.appendChild(r);
    });
    var a = el("a", "display:block;margin-top:12px;padding:12px;background:#8A1C2B;color:#fff;border-radius:8px;text-align:center;font-weight:700;text-decoration:none", "Buscar la de mi hermandad ›");
    a.href = "https://www.vamolosnota.es/calendario-de-igualas-y-ensayos/";
    c.appendChild(a);
    c.appendChild(el("div", "margin-top:8px;font-size:12.5px;color:#6b5138", "Las fechas pueden cambiar: confírmalas con tu hermandad."));
    tit.parentNode.insertBefore(c, tit);
  }
  function ir() {
    fetch("https://raw.githubusercontent.com/vamolosnotas-afk/calendario-costaleros/main/eventos.json").then(function (r) { return r.ok ? r.json() : null; }).then(pintar).catch(function () {});
  }
  if (document.readyState === "complete") ir(); else window.addEventListener("load", ir);
})();

// Títulos para Google y la pestaña (Web; sí de Manuel, 01/01/2027), mientras se cambian en IONOS. Cuando estén allí, quitar este bloque.
(function () {
  // «Igualá», siempre como palabra del oficio, nunca como nombre propio al empezar un título (Manuel, 01/01/2027).
  var T = {
    "/blog-1/que-es-un-costal-de-costalero-guia-completa/": "Qué es un costal de costalero: medidas, sacos y precios",
    "/blog-1/la-iguala-que-es-como-funciona-y-que-llevar-a-tu-primera-vez/": "Igualá de costaleros: qué es, qué llevar y fechas de 2027",
    "/costales/": "Costales a medida en Sevilla desde 39 € | VamoLosNota",
    "/blog-1/costales-para-costaleros-de-jerez-modelos-precios-y-envio-a-la-ciudad/": "Costales para costaleros de Jerez: modelos, precios y envío" // tenía 71 letras
  };
  var t = Object.prototype.hasOwnProperty.call(T, location.pathname) && T[location.pathname];
  if (!t) return;
  function poner() { if (document.title !== t) document.title = t; }
  poner();
  document.addEventListener("DOMContentLoaded", poner);
  window.addEventListener("load", poner);
})();

// Página /costales/ (31/12/2026, Web): los cuatro modelos con precio y enlace a su ficha, debajo del título (sí de Manuel, 01/01/2027). Antes la página no llevaba a comprar.
(function () {
  if (!/^\/costales\/?$/.test(location.pathname)) return;
  var T = "https://www.vamolosnota.es/tienda-costales/", IMG = "https://d2j6dbq0eux0bg.cloudfront.net/images/111365357/products/";
  var M = [
    ["Costal-Clasico-de-Saco-y-Tela-Lisa-a-Medida-p718578805/", "718578805/4716800486.jpg", "Clásico", "Saco simple y tela lisa", "39 €", "clasico"],
    ["Costal-Personalizado-a-Medida-en-Sevilla-p718578854/", "718578854/4790647698.jpg", "Personalizado", "Eliges saco y tela", "Desde 43 €", "personalizado"],
    ["Costal-Saco-Especial-VamoLosNota-Exclusivo-p718576855/", "718576855/4716810138.jpg", "Saco Especial", "Exclusivo VamoLosNota", "50 €", "especial"],
    ["Costal-para-Ninos-a-medida-p736337576/", "736337576/6338009949.jpg", "Para niños", "Hasta 8 años", "34 €", "ninos"]];
  var css = "#vln-mod{box-sizing:border-box;max-width:1100px;margin:0 auto;padding:4px 16px 28px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px;font-family:Arial,sans-serif}" +
    "#vln-mod a{display:flex;flex-direction:column;background:#faf3e7;border-radius:12px;overflow:hidden;color:#2a1509!important;text-decoration:none!important;box-shadow:0 4px 12px rgba(0,0,0,.35)}" +
    "#vln-mod img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover}" +
    "#vln-mod strong{padding:10px 12px 0;font-size:17px;line-height:1.2}#vln-mod small{padding:3px 12px 0;font-size:14px;line-height:1.3;color:#5d4333}" +
    "#vln-mod b{padding:6px 12px 10px;font-size:18px;color:#8A1C2B}#vln-mod i{margin:auto 10px 12px;padding:11px 6px;border-radius:8px;background:#8A1C2B;color:#fff;font:700 15px Arial,sans-serif;text-align:center}" +
    "#vln-mod a:focus-visible{outline:3px solid #e8a832;outline-offset:2px}@media (hover:hover){#vln-mod a:hover i{background:#6f1522}}" +
    "@media (max-width:999px){#vln-mod{grid-template-columns:1fr 1fr;gap:12px}#vln-mod strong{font-size:16px}}";
  function poner() {
    if (document.getElementById("vln-mod")) return;
    var h = [].filter.call(document.querySelectorAll("main h1,main h2"), function (x) { return /Nuestros\s+Costales/i.test(x.textContent); })[0];
    var fila = h && h.closest(".grid-row-has-columns"); if (!fila) return;
    var s = document.createElement("style"); s.id = "vln-mod-css"; s.textContent = css; (document.head || document.documentElement).appendChild(s);
    var d = document.createElement("div"); d.id = "vln-mod";
    d.innerHTML = M.map(function (m) {
      return '<a href="' + T + m[0] + '" data-c="' + m[5] + '"><img src="' + IMG + m[1] + '" width="400" height="300" alt="Costal ' + m[2].toLowerCase() + ' de VamoLosNota"><strong>' + m[2] + '</strong><small>' + m[3] + '</small><b>' + m[4] + '</b><i>Comprar ›</i></a>';
    }).join("");
    d.addEventListener("click", function (e) {
      var a = e.target.closest("a[data-c]"); if (!a) return;
      try { if (window.gtag) window.gtag("event", "click_costales_modelo", { modelo: a.getAttribute("data-c"), pagina: location.pathname }); } catch (x) {}
    });
    fila.parentNode.insertBefore(d, fila.nextSibling);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", poner); else poner();
  setTimeout(poner, 800); setTimeout(poner, 2500);
})();

// Tienda en el móvil (02/01/2027, Web): el circulito de Angelman mordía la «S» de «Tienda / COSTALES». El contenido baja 8 px, solo ahí.
(function () {
  if (location.pathname.indexOf("/tienda-costales") !== 0 || document.getElementById("vln-miga-css")) return;
  var s = document.createElement("style"); s.id = "vln-miga-css"; s.textContent = "@media (max-width:999px){.ec-store{padding-top:8px!important}}";
  (document.head || document.documentElement).appendChild(s);
})();

// Pasados los Reyes (02/01/2027, Web): desde el 6/1/2027 a las 0:00, tres artículos dejan de decir «para Reyes, solo recogida».
// Solo textos fijos. Cuando esas frases estén cambiadas en IONOS, quitar este bloque.
(function () {
  if (location.pathname.indexOf("/blog-1/") !== 0 || new Date() < new Date("2027-01-06T00:00:00+01:00")) return;
  var F = [
    [" Para Reyes ya no llegan los envíos: solo recogida en Sevilla.", ""],
    [" Para Reyes, solo recogida en Sevilla.", ""],
    ["; para Reyes, solo recogida.", "."],
    ["Para Reyes, los envíos ya no llegan: solo recogida en Sevilla, hasta la tarde del 5 de enero.", "Puedes recogerlo en Sevilla, con cita previa."]];
  function poner() {
    var els = document.querySelectorAll("main .post-content-wrapper p,main .post-content-wrapper strong");
    for (var i = 0; i < els.length; i++) for (var n = els[i].firstChild; n; n = n.nextSibling) {
      if (n.nodeType !== 3 || n.nodeValue.indexOf("Reyes") < 0) continue;
      var t = n.nodeValue;
      F.forEach(function (f) { t = t.replace(f[0], f[1]); });
      if (t !== n.nodeValue) n.nodeValue = t;
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", poner); else poner();
  setTimeout(poner, 1000); setTimeout(poner, 3000);
})();

// TELÉFONO BIEN VISIBLE EN TODA LA WEB (orden de Manuel, 02/01/2027: «que se vea nuestro teléfono por todos lados»;
// la gente llama para recoger un costal sin encargo previo). Botón fijo encima del de WhatsApp, cinta de arriba, portada y fichas.
// No se promete que haya costales hechos: se invita a llamar y preguntar. Recogida en Sevilla, siempre con cita.
(function () {
  if (window.__vlnTelefono) return; window.__vlnTelefono = true;
  var NUM = "692 942 182", TEL = "tel:+34692942182";
  var ICO = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8c1.400 2.800 3.800 5.100 6.600 6.600l2.200-2.200c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.600 21 3 13.400 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.200.2 2.400.6 3.600.1.300 0 .7-.2 1z"/></svg>';
  var CSS =
    "#vln-tel{position:fixed;right:16px;bottom:82px;z-index:2147482995;display:flex;align-items:center;gap:8px;box-sizing:border-box;height:48px;padding:0 18px 0 14px;border-radius:999px;background:#8A1C2B;color:#fff!important;border:2px solid #f6c27a;font:700 17px Arial,sans-serif;white-space:nowrap;text-decoration:none!important;box-shadow:0 6px 18px rgba(0,0,0,.3)}" +
    "#vln-tel:hover{background:#6e1522}#vln-tel:focus-visible{outline:3px solid #faf3e7;outline-offset:2px}" +
    "@media (max-width:600px){#vln-tel{height:46px;padding:0 9px 0 8px;font-size:15px;gap:4px;border-width:1px}#vln-tel svg{width:17px;height:17px}#vln-tel .l{display:none}}" +
    "#vln-tel.fuera{visibility:hidden;pointer-events:none}" +
    "#vln-cinta .vln-tel-c{cursor:pointer}#vln-cinta .vln-bl>.vln-tel-c{padding-right:30px}#vln-cinta .vln-tel-c svg{vertical-align:-3px;color:#f6c27a}" +
    "#vln-cta .t{background:#8A1C2B;color:#fff!important;white-space:nowrap}@media (max-width:600px){#vln-cta .t{font-size:16px;padding:14px 8px}}" +
    ".ec-store a.vln-tel-ficha{display:block!important;margin:8px 0 12px!important;padding:12px 14px!important;font:15px/1.4 Arial,sans-serif!important;color:#fff!important;background:#8A1C2B!important;border:2px solid #f6c27a!important;border-radius:8px;max-width:560px;box-sizing:border-box;text-decoration:none!important}" +
    ".ec-store a.vln-tel-ficha b{display:flex;align-items:center;gap:8px;font:700 21px/1.2 Arial,sans-serif!important;margin-top:6px;color:#f6c27a!important}" +
    "@media print{#vln-tel,.vln-tel-ficha{display:none!important}}";
  function marcar(lugar) { try { if (window.gtag) window.gtag("event", "click_telefono", { lugar: lugar, pagina: location.pathname }); } catch (e) {} }
  function enlace(clase, lugar, dentro) {
    var a = document.createElement("a"); a.href = TEL; a.className = clase; a.innerHTML = dentro;
    a.setAttribute("aria-label", "Llámanos al " + NUM);
    a.addEventListener("click", function () { marcar(lugar); });
    return a;
  }
  // En ordenador, encima del botón de WhatsApp; en el móvil, a su izquierda, para no comerse otra fila de pantalla.
  // Si ya se ve otro botón grande con el teléfono justo debajo, este se quita de en medio.
  function colocar() {
    var t = document.getElementById("vln-tel"), w = document.getElementById("vln-wa");
    if (!t || !w || !w.style.top) return;
    t.style.right = "auto"; t.style.bottom = "auto";
    var x = parseFloat(w.style.left), y = parseFloat(w.style.top), movil = w.offsetWidth < 80;
    t.style.left = Math.round(movil ? x - t.offsetWidth - 6 : x + w.offsetWidth - t.offsetWidth) + "px";
    t.style.top = Math.round(movil ? y + (w.offsetHeight - t.offsetHeight) / 2 : y - t.offsetHeight - 10) + "px";
    // Nunca encima de «Añadir a la cesta», «Pagar» ni «Seguir»: si coinciden, sube y se queda justo por encima de ese botón
    var compra = document.querySelectorAll(".ec-store .form-control--primary button"), b = t.getBoundingClientRect();
    for (var k = 0; k < compra.length; k++) {
      var q = compra[k].getBoundingClientRect();
      if (q.width && q.left < b.right && q.right > b.left && q.top < b.bottom + 8 && q.bottom > b.top) { t.style.top = Math.round(parseFloat(t.style.top) + q.top - 8 - b.bottom) + "px"; break; }
    }
    b = t.getBoundingClientRect(); var otros = document.querySelectorAll("#vln-cta .t,.vln-tel-ficha"), pisa = false;
    for (var i = 0; i < otros.length; i++) {
      var o = otros[i].getBoundingClientRect();
      if (o.width && o.left < b.right && o.right > b.left && o.top < b.bottom && o.bottom > b.top) pisa = true;
    }
    t.classList.toggle("fuera", pisa);
  }
  function cinta() {
    var c = document.getElementById("vln-cinta"); if (!c) return;
    var p = c.querySelector(".vln-pista"); if (!p || p.querySelector(".vln-tel-c")) return;
    var reyes = !!c.querySelector(".vln-bl");
    // Hasta el 6 de enero la cinta de Reyes sustituye a la normal un instante después: se espera a ella
    if (!reyes && new Date() < new Date("2027-01-06T00:00:00+01:00")) return;
    for (var i = 0; i < p.children.length; i++) {
      var s = document.createElement("span"); s.className = "vln-tel-c";
      s.innerHTML = reyes ? ICO + " LLÁMANOS <b>" + NUM + "</b>" : ICO + " Llámanos <b>" + NUM + "</b> &nbsp;✦&nbsp; ";
      p.children[i].appendChild(s);
    }
    p.style.animationDuration = "150s";   // más texto: se alarga el tiempo para que siga pasando despacio
  }
  function portada() {
    var d = document.getElementById("vln-cta");
    if (d && !d.querySelector(".t")) d.appendChild(enlace("t", "inicio", ICO + "<span>Llámanos · " + NUM + "</span>"));
  }
  function ficha() {
    var pag = document.querySelector(".ec-store__product-page");
    if (!pag || pag.querySelector(".vln-tel-ficha") || !/\/Costal-|\/Pack-/.test(location.pathname)) return;
    var junto = pag.querySelector(".vln-reyes") || pag.querySelector(".product-details__product-price");
    if (!junto || !junto.parentNode) return;
    junto.parentNode.insertBefore(enlace("vln-tel-ficha", "ficha",
      "¿Lo necesitas ya? Llámanos y te decimos qué costales hay para recoger en Sevilla, con cita.<b>" + ICO + NUM + "</b>"), junto.nextSibling);
  }
  function todo() { cinta(); portada(); ficha(); colocar(); }
  function iniciar() {
    if (location.pathname.indexOf("/enlaces") === 0) return;   // esa página ya lleva el teléfono y va sin botones flotantes
    var st = document.createElement("style"); st.id = "vln-tel-css"; st.textContent = CSS; document.head.appendChild(st);
    var b = enlace("", "flotante", ICO + '<span><span class="l">Llámanos · </span>' + NUM + "</span>"); b.id = "vln-tel";
    document.body.appendChild(b);
    // La cinta entera lleva a la tienda; si se pulsa el teléfono, se llama
    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".vln-tel-c")) return;
      e.preventDefault(); e.stopPropagation(); marcar("cinta"); location.href = TEL;
    }, true);
    todo(); setInterval(todo, 1000);
    ["scroll", "resize"].forEach(function (ev) {
      window.addEventListener(ev, colocar, { passive: true });
      if (window.visualViewport) window.visualViewport.addEventListener(ev, colocar);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();

// Contacta (02/01/2027, Web): erratas del formulario de IONOS, «Send» y «Telefono para Whatsapp». Solo el texto que se ve. Cuando se cambie en IONOS, quitar este bloque.
(function () {
  if (!/^\/contacta\/?$/.test(location.pathname)) return;
  var C = { "Send": "Enviar", "Telefono para Whatsapp": "Teléfono para WhatsApp" };
  function poner() {
    document.querySelectorAll("form button[type=submit],form label.form-label").forEach(function (e) {
      var t = e.textContent.trim();
      if (!e.children.length && Object.prototype.hasOwnProperty.call(C, t)) e.textContent = C[t];
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", poner); else poner();
  setTimeout(poner, 1000); setTimeout(poner, 3000);
})();

// Contacta (Web, 02/01/2027; PENDIENTE del sí de Manuel): el teléfono grande debajo del título, antes del formulario.
(function () {
  if (!/^\/contacta\/?$/.test(location.pathname)) return;
  function poner() {
    var h = document.querySelector("main h1"); if (!h || document.getElementById("vln-tel-contacta")) return;
    var a = document.createElement("a"), b = document.createElement("b"); a.id = "vln-tel-contacta"; a.href = "tel:+34692942182";
    a.style.cssText = "display:block;box-sizing:border-box;max-width:520px;margin:18px 0 0;padding:14px 16px;background:#8A1C2B;color:#fff;border:2px solid #f6c27a;border-radius:10px;font:16px/1.4 Arial,sans-serif;text-decoration:none;text-align:center";
    b.style.cssText = "display:block;font-size:25px;color:#f6c27a;margin-top:4px"; b.textContent = "692 942 182";
    a.textContent = "¿Lo necesitas ya? Llámanos"; a.appendChild(b); h.parentNode.insertBefore(a, h.nextSibling);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", poner); else poner();
  setTimeout(poner, 1500);
})();
