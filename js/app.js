/* Dashboard: impacto de la IA en el aprendizaje de programación
   Datos: js/data.js (UNIVERSIDADES, PREGUNTAS, ENCUESTAS). Gráficos: Chart.js (lib/chart.umd.js). */
(function () {
  "use strict";

  // ---------------- Configuración ----------------
  var CONFIG = {
    USAR_API: false, // true = intenta leer los datos en vivo desde Google Apps Script
    API_URL: "https://script.google.com/macros/s/AKfycbxMSGuVGeiPD1IB8D5-lOLcri1OFNHs0gTtJ_LT_UrKaW5KySvEOFwa0xSoqJwVVPyWmA/exec"
  };
  // Archivos de la carpeta media/ que se muestran en la galería (agregue los suyos)
  var MEDIA = [
    { tipo: "video", src: "media/trabajo_de_campo.mp4", poster: "media/video_poster.jpg", texto: "Aplicación de la encuesta en campo" },
    { tipo: "img", src: "media/campo1.jpg", texto: "Encuestado respondiendo el formulario desde su celular" },
    { tipo: "img", src: "media/campo2.jpg", texto: "Estudiante completando la encuesta en campo" },
    { tipo: "img", src: "media/campo3.jpg", texto: "Formulario de Google: «Evaluación del impacto de la IA en el aprendizaje de programación»" }
  ];

  var COLORES = { UMSA: "#00e5ff", UPEA: "#c4a5ff", UNIFRANZ: "#34d399", Todas: "#fbbf24" };
  var NEON = ["#00e5ff", "#fbbf24", "#c4a5ff", "#34d399", "#ec4899", "#f59e0b"];
  var UNIS = ["UMSA", "UPEA", "UNIFRANZ"];
  var DICOT = ["P1", "P3", "P5", "P6", "P11", "P12", "P15"]; // se dibujan como dona

  var datos = window.ENCUESTAS.slice(), propios = false;
  try { var g = JSON.parse(localStorage.getItem("encuestas_ia")); if (g && g.length) { datos = g; propios = true; } } catch (e) {}
  var estado = { uni: "Todas" };
  var charts = {};

  // ---------------- Utilidades ----------------
  function coma(x, d) { return Number(x).toFixed(d == null ? 1 : d).replace(".", ","); }
  function $(id) { return document.getElementById(id); }
  function filtrar() {
    return estado.uni === "Todas" ? datos : datos.filter(function (r) { return r.uni === estado.uni; });
  }
  function contar(regs, campo, opciones) {
    var f = opciones.map(function () { return 0; }), n = 0;
    regs.forEach(function (r) {
      var i = opciones.indexOf(r[campo]);
      if (i >= 0) { f[i]++; n++; }
    });
    return { f: f, n: n };
  }
  function pct(f, n) { return n ? (100 * f / n) : 0; }
  function mediana(a) {
    var s = a.slice().sort(function (x, y) { return x - y; }), m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  function cuantil(a, q) {
    var s = a.slice().sort(function (x, y) { return x - y; }), p = (s.length - 1) * q, b = Math.floor(p);
    return s[b] + (s[Math.min(b + 1, s.length - 1)] - s[b]) * (p - b);
  }
  function moda(a) {
    var c = {}, best = null, mx = 0;
    a.forEach(function (v) { c[v] = (c[v] || 0) + 1; if (c[v] > mx) { mx = c[v]; best = v; } });
    return best;
  }
  function desv(a) {
    var m = a.reduce(function (s, v) { return s + v; }, 0) / a.length;
    return Math.sqrt(a.reduce(function (s, v) { return s + (v - m) * (v - m); }, 0) / (a.length - 1));
  }

  // Acceso de solo lectura para js/estadistica.js y js/auditoria.js
  window.DASH = { redibujar: function () { render(); }, regs: filtrar, todos: function () { return datos; }, filtroCsv: function () { exportar(); }, propios: function () { return propios; },
    poner: function (l) {
      datos = l || window.ENCUESTAS.slice(); propios = !!l; estado.uni = "Todas";
      try { if (l) localStorage.setItem("encuestas_ia", JSON.stringify(l)); else localStorage.removeItem("encuestas_ia"); } catch (e) {}
      render();
    }, uni: function () { return estado.uni; }, tabla: function (e, f, n) { return tablaFrec(e, f, n); } };

  // ---------------- Estilo global de gráficos ----------------
  Chart.defaults.color = "#ffffff";
  Chart.defaults.font.family = '"Segoe UI",system-ui,Arial,sans-serif';
  Chart.defaults.animation = false; // sin animación: evita gráficos a medio dibujar al cambiar rápido de opción
  function ejes() {
    return {
      x: { grid: { color: "rgba(255,255,255,.07)" }, ticks: { color: "#a9b4c2" } },
      y: { grid: { display: false }, ticks: { color: "#cfd8e3" } }
    };
  }
  function etiqueta(t) { return t.length > 46 ? t.slice(0, 44) + "…" : t; }

  function dibujar(id, config) {
    if (charts[id]) { try { charts[id].destroy(); } catch (e) {} }
    var cv = $("c_" + id); if (!cv) return;
    config.options = config.options || {}; config.options.responsive = true;
    charts[id] = new Chart(cv.getContext("2d"), config);
  }
  function chartDona(id, etiquetas, valores) {
    dibujar(id, {
      type: "doughnut",
      data: { labels: etiquetas, datasets: [{ data: valores, backgroundColor: NEON, borderColor: "#10398a", borderWidth: 3, hoverOffset: 10 }] },
      options: { maintainAspectRatio: false, cutout: "58%",
        plugins: { legend: { position: "bottom" },
          tooltip: { callbacks: { label: function (c) { return " " + c.label + ": " + c.raw + " (" + coma(pct(c.raw, valores.reduce(function (a, b) { return a + b; }, 0))) + " %)"; } } } } }
    });
  }
  function chartBarras(id, etiquetas, valores, horizontal) {
    var total = valores.reduce(function (a, b) { return a + b; }, 0);
    dibujar(id, {
      type: "bar",
      data: { labels: etiquetas.map(etiqueta), datasets: [{ data: valores.map(function (v) { return pct(v, total); }),
        backgroundColor: etiquetas.map(function (_, i) { return NEON[i % NEON.length] + "cc"; }),
        borderColor: etiquetas.map(function (_, i) { return NEON[i % NEON.length]; }), borderWidth: 2, borderRadius: 8 }] },
      options: { indexAxis: horizontal ? "y" : "x", maintainAspectRatio: false, scales: ejes(),
        plugins: { legend: { display: false },
          tooltip: { callbacks: { label: function (c) { return " " + coma(c.raw) + " % (n = " + valores[c.dataIndex] + ")"; } } } } }
    });
  }
  // ---------------- KPIs ----------------
  function kpis(regs) {
    var u = contar(regs, "P6", ["Sí", "No"]), m = contar(regs, "P9", window.PREGUNTAS.filter(function (p) { return p.id === "P9"; })[0].opciones),
        p12 = contar(regs, "P12", ["Sí", "No"]);
    var mejora = pct(m.f[0] + m.f[1], m.n);
    var items = [
      { v: regs.length, t: "Estudiantes encuestados", c: "#00e5ff", suf: "" },
      { v: pct(u.f[0], u.n), t: "Conoce o usa IA para programar", c: "#39ff88", suf: " %" },
      { v: mejora, t: "Percibe mejora en su rendimiento", c: "#c4a5ff", suf: " %" },
      { v: pct(p12.f[0], p12.n), t: "Pide la IA en el plan de estudios", c: "#ff4fd8", suf: " %" }
    ];
    $("kpis").innerHTML = items.map(function (k, i) {
      return '<div class="kpi" style="--c:' + k.c + '"><div class="kpi__v" data-v="' + k.v + '" data-s="' + k.suf + '" data-i="' + (i === 0 ? 0 : 1) + '">0</div><div class="kpi__t">' + k.t + "</div></div>";
    }).join("");
    Array.prototype.forEach.call(document.querySelectorAll(".kpi__v"), function (el) {
      var fin = parseFloat(el.getAttribute("data-v")), suf = el.getAttribute("data-s"), dec = +el.getAttribute("data-i"), t0 = null;
      function paso(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / 1000, 1), e = 1 - Math.pow(1 - p, 3);
        el.textContent = coma(fin * e, dec) + suf;
        if (p < 1) requestAnimationFrame(paso);
      }
      requestAnimationFrame(paso);
    });
  }

  // ---------------- Botones e información ----------------
  function botones() {
    var cont = $("botones"); cont.innerHTML = "";
    ["Todas"].concat(UNIS).forEach(function (u) {
      var n = u === "Todas" ? datos.length : datos.filter(function (r) { return r.uni === u; }).length;
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip" + (estado.uni === u ? " on" : "");
      b.style.setProperty("--c", COLORES[u]);
      b.innerHTML = (u === "Todas" ? "Todas" : u) + "<small>" + n + " encuestados</small>";
      b.addEventListener("click", function () { estado.uni = u; render(); });
      cont.appendChild(b);
    });
  }
  function info() {
    var el = $("info"), u = estado.uni;
    el.style.setProperty("--c", COLORES[u]);
    if (u === "Todas") {
      var pob = 0, mu = 0;
      UNIS.forEach(function (x) { pob += window.UNIVERSIDADES[x].poblacion; mu += window.UNIVERSIDADES[x].muestra; });
      el.innerHTML = "<h3>Las tres universidades</h3><dl>" +
        "<div><dt>Población anual</dt><dd>" + pob + "</dd></div>" +
        "<div><dt>Muestra (6 %)</dt><dd>" + mu + "</dd></div>" +
        "<div><dt>Encuestados</dt><dd>" + datos.length + "</dd></div></dl>" +
        '<p class="nota">Suma de UMSA, UPEA y UNIFRANZ. Las poblaciones de UPEA y UNIFRANZ son estimaciones.</p>';
    } else {
      var i = window.UNIVERSIDADES[u];
      el.innerHTML = "<h3>" + i.nombre + " (" + u + ")</h3><p>" + i.carrera + "</p><dl>" +
        "<div><dt>Población anual</dt><dd>" + i.poblacion + "</dd></div>" +
        "<div><dt>Muestra (6 %)</dt><dd>" + i.muestra + "</dd></div>" +
        "<div><dt>Encuestados</dt><dd>" + datos.filter(function (r) { return r.uni === u; }).length + "</dd></div></dl>" +
        '<p class="nota">' + i.dato + "</p>";
    }
  }

  // ---------------- Tarjetas de preguntas ----------------
  function tarjeta(id, titulo, ancho) {
    return '<article class="card' + (ancho ? " ancho" : "") + '" style="animation-delay:' + (Math.random() * 0.35).toFixed(2) + 's">' +
      '<h3><span>' + id + "</span>" + titulo + '</h3><div class="chart"><canvas id="c_' + id + '"></canvas></div>' +
      '<div id="x_' + id + '"></div></article>';
  }
  // Reparte 1000 unidades (0,001 ó 0,1 %) por el método del mayor resto: fi y fi % suman exactamente 1,000 y 100,0 %
  function unidades(fr, n) {
    var ex = fr.map(function (v) { return n ? v * 1000 / n : 0; }), u = ex.map(Math.floor), falta = n ? 1000 - u.reduce(function (a, b) { return a + b; }, 0) : 0;
    ex.map(function (v, i) { return [v - u[i], i]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, falta).forEach(function (q) { u[q[1]]++; });
    return u;
  }
  function tablaFrec(opciones, f, n) {
    var u = unidades(f, n), Ni = 0, Fu = 0;
    var filas = opciones.map(function (o, i) {
      Ni += f[i]; Fu += u[i];
      return "<tr><td>" + o + "</td><td>" + f[i] + "</td><td>" + coma(u[i] / 1000, 3) + "</td><td><b>" + coma(u[i] / 10) + " %</b></td><td>" + Ni + "</td><td>" + coma(Fu / 1000, 3) + "</td><td><b>" + coma(Fu / 10) + " %</b></td></tr>";
    }).join("");
    return '<div class="tw"><table class="t"><thead><tr><th>Categoría</th><th>n<sub>i</sub></th><th>f<sub>i</sub></th><th>f<sub>i</sub> %</th><th>N<sub>i</sub></th><th>F<sub>i</sub></th><th>F<sub>i</sub> %</th></tr></thead><tbody>' + filas +
      "</tbody><tfoot><tr><td>Total (Σ)</td><td>" + n + "</td><td>1,000</td><td>100,0 %</td><td>—</td><td>—</td><td>—</td></tr></tfoot></table></div>";
  }
  function comentarios(regs, campo, titulo) {
    var lst = regs.filter(function (r) { return r[campo]; });
    if (!lst.length) return "";
    return '<details class="coment"><summary>' + titulo + " (" + lst.length + ")</summary><ul>" +
      lst.map(function (r) { return "<li><b>" + r.uni + ":</b> " + r[campo].replace(/</g, "&lt;") + "</li>"; }).join("") + "</ul></details>";
  }

  function render() {
    var regs = filtrar();
    botones(); info(); kpis(regs); comparacion();
    if (window.EST) { EST.actualizar(); }
    base();
    var cont = $("preguntas");
    var html = "";
    var pregs = {}; window.PREGUNTAS.forEach(function (p) { pregs[p.id] = p; });
    var orden = ["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9", "P10", "P11", "P12", "P13", "P14", "P15"];
    orden.forEach(function (id) {
      if (id === "P2") html += tarjeta("P2", "Edad (años)", false);
      else if (id === "P3") html += tarjeta("P3", "Universidad a la que pertenece", false);
      else html += tarjeta(id, pregs[id].titulo, false);
    });
    Object.keys(charts).forEach(function (k) { try { charts[k].destroy(); } catch (e) {} }); charts = {};
    cont.innerHTML = html;

    orden.forEach(function (id) {
      var x = $("x_" + id);
      if (id === "P2") { edad(regs, x); return; }
      if (id === "P3") {
        var f3 = UNIS.map(function (u) { return regs.filter(function (r) { return r.uni === u; }).length; });
        chartDona("P3", UNIS, f3);
        x.innerHTML = tablaFrec(UNIS, f3, regs.length) + '<p class="n">n = ' + regs.length + "</p>";
        return;
      }
      var p = pregs[id], c = contar(regs, id, p.opciones);
      if (DICOT.indexOf(id) >= 0) chartDona(id, p.opciones, c.f); else chartBarras(id, p.opciones, c.f, true);
      var extra = id === "P11" ? comentarios(regs, "P11txt", "Ver comentarios de docentes que lo permiten")
                : id === "P15" ? comentarios(regs, "P15txt", "Ver comentarios y herramientas recomendadas") : "";
      x.innerHTML = tablaFrec(p.opciones, c.f, c.n) + '<p class="n">n = ' + c.n + " respuestas válidas</p>" + extra;
    });
  }

  function edad(regs, x) {
    var e = regs.map(function (r) { return r.edad; }).filter(function (v) { return v != null; });
    var min = Math.min.apply(null, e), max = Math.max.apply(null, e);
    var k = Math.round(1 + 3.322 * Math.log10(e.length)), amp = Math.ceil((max - min) / k) || 1;
    var et = [], f = [];
    for (var i = 0; i < k; i++) {
      var a = min + i * amp, b = a + amp - 1;
      et.push(a + "–" + b);
      f.push(e.filter(function (v) { return v >= a && v <= b; }).length);
    }
    dibujar("P2", {
      type: "bar",
      data: { labels: et, datasets: [{ data: f, backgroundColor: "#00e5ffcc", borderColor: "#00e5ff", borderWidth: 2, borderRadius: 6, categoryPercentage: 1, barPercentage: .95 }] },
      options: { maintainAspectRatio: false, scales: { x: { grid: { display: false } , title: { display: true, text: "Edad (años)" } },
        y: { grid: { color: "rgba(255,255,255,.07)" }, title: { display: true, text: "Frecuencia" }, ticks: { precision: 0 } } },
        plugins: { legend: { display: false } } }
    });
    var med = e.reduce(function (s, v) { return s + v; }, 0) / e.length;
    var st = [["Media", coma(med, 2)], ["Mediana", coma(mediana(e), 1)], ["Moda", moda(e)], ["Desv. est.", coma(desv(e), 2)],
              ["Mín.", min], ["Máx.", max], ["Q1", coma(cuantil(e, .25), 1)], ["Q3", coma(cuantil(e, .75), 1)]];
    x.innerHTML = '<div class="stats">' + st.map(function (s) { return '<div class="stat"><b>' + s[1] + "</b><span>" + s[0] + "</span></div>"; }).join("") +
      '</div><p class="n">n = ' + e.length + " · " + k + " clases de amplitud " + amp + " (regla de Sturges)</p>";
  }

  // ---------------- Comparación entre universidades ----------------
  var INDICADORES = [
    ["P6", ["Sí"], "Conoce o usa IA"],
    ["P9", ["Sí, notablemente", "Sí, un poco"], "Percibe mejora del rendimiento"],
    ["P10", ["Sí, mucho", "Sí, un poco"], "Percibe riesgo por uso excesivo"],
    ["P11", ["Sí"], "Docentes permiten o incentivan la IA"],
    ["P12", ["Sí"], "Pide la IA en el plan de estudios"],
    ["P15", ["Sí"], "Recomienda la IA"]
  ];
  function indicador(regs, campo, validas) {
    var r = regs.filter(function (x) { return x[campo]; });
    var si = r.filter(function (x) { return validas.indexOf(x[campo]) >= 0; }).length;
    return coma(pct(si, r.length)) + " % (" + si + "/" + r.length + ")";
  }
  function comparacion() {
    var filas = INDICADORES.map(function (ind) {
      return "<tr><td>" + ind[2] + " (" + ind[0] + ")</td>" + UNIS.map(function (u) {
        return "<td>" + indicador(datos.filter(function (r) { return r.uni === u; }), ind[0], ind[1]) + "</td>";
      }).join("") + "</tr>";
    }).join("");
    $("comparacion").innerHTML = '<table class="t"><thead><tr><th>Indicador</th><th>' +
      UNIS.join("</th><th>") + "</th></tr></thead><tbody>" + filas + "</tbody></table>";
  }

  // ---------------- Exportación CSV ----------------
  function exportar() {
    var regs = filtrar(), campos = Object.keys(regs[0]);
    function celda(v) {
      var t = v == null ? "" : String(v);
      if (/^[=+\-@]/.test(t)) t = "'" + t; // evita que Excel lo lea como fórmula
      return '"' + t.replace(/"/g, '""') + '"';
    }
    var lineas = [campos.join(",")].concat(regs.map(function (r) {
      return campos.map(function (c) { return celda(r[c]); }).join(",");
    }));
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + lineas.join("\r\n")], { type: "text/csv;charset=utf-8" }));
    a.download = "encuestas_" + estado.uni + ".csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  // ---------------- Galería ----------------
  function galeria() {
    var g = $("galeria"), v = MEDIA.filter(function (m) { return m.tipo === "video"; }), fo = MEDIA.filter(function (m) { return m.tipo !== "video"; });
    if (!MEDIA.length) { g.innerHTML = '<div class="vacio">Aún no hay evidencias cargadas.</div>'; return; }
    g.className = "gal";
    g.innerHTML = (v.length ? '<figure class="gal__video"><video src="' + v[0].src + '" poster="' + (v[0].poster || "") + '" controls preload="metadata" playsinline></video><figcaption><b>Video</b> · ' + v[0].texto + "</figcaption></figure>" : "") +
      '<div class="gal__fotos">' + fo.map(function (m, i) { return '<figure><img src="' + m.src + '" alt="' + m.texto + '" loading="lazy"><figcaption><b>Evidencia ' + (i + 1) + "</b> · " + m.texto + "</figcaption></figure>"; }).join("") + "</div>";
    Array.prototype.forEach.call(g.querySelectorAll(".gal__fotos img"), function (im) {
      im.addEventListener("click", function () {
        var o = document.createElement("div"); o.className = "lb"; o.innerHTML = '<img src="' + im.src + '" alt="' + im.alt + '">';
        o.addEventListener("click", function () { o.remove(); }); document.body.appendChild(o);
      });
    });
  }

  // ---------------- Base de datos (tabla con búsqueda) ----------------
  var COLS_BD = ["n", "uni", "edad", "P1", "P4", "P5", "P6", "P7", "P8", "P9", "P10", "P11", "P12", "P13", "P14", "P15"];
  function base() {
    var q = ($("dbBuscar").value || "").toLowerCase(), regs = filtrar().filter(function (r) {
      return !q || Object.keys(r).some(function (k) { return String(r[k] == null ? "" : r[k]).toLowerCase().indexOf(q) >= 0; });
    });
    var tit = {}; window.PREGUNTAS.forEach(function (p) { tit[p.id] = p.titulo; });
    $("dbTabla").innerHTML = "<thead><tr>" + COLS_BD.map(function (c) { return '<th title="' + (tit[c] || (c === "uni" ? "Universidad (P3)" : c === "edad" ? "Edad en años (P2)" : "Número de encuesta")) + '">' + (c === "n" ? "N.º" : c === "uni" ? "Univ." : c === "edad" ? "Edad" : c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      regs.map(function (r) { return "<tr>" + COLS_BD.map(function (c) { var v = r[c] == null ? "" : String(r[c]).replace(/</g, "&lt;"); return '<td title="' + v + '">' + v + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody>";
    $("dbCuenta").textContent = regs.length + " de " + datos.length + " registros";
    $("dicc").innerHTML = '<ul class="dic">' + window.PREGUNTAS.map(function (p) { return "<li><b>" + p.id + "</b> " + p.titulo + "<br><small>" + p.opciones.join(" · ") + "</small></li>"; }).join("") + "</ul>";
  }

  $("dbBuscar").addEventListener("input", base);
  render(); galeria();
})();
