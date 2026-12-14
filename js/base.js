/* Pestañas, registro de encuestas, carga y descarga de la base de datos */
(function () {
  "use strict";
  var D = window.DASH, P = window.PREGUNTAS, UNIS = ["UMSA", "UPEA", "UNIFRANZ"];
  function $(i) { return document.getElementById(i); }
  function msg(t) { $("estado").textContent = t; $("btnOriginal").hidden = !D.propios(); }

  // ---- Cada botón muestra solo su sección ----
  var tabs = document.querySelectorAll(".nav button");
  function ver(t) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-tab]"), function (el) { if (el.closest("main")) el.classList.toggle("oculto", el.getAttribute("data-tab") !== t); });
    Array.prototype.forEach.call(tabs, function (b) { if (b.getAttribute("data-t") === t) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
    reajustar();
  }
  // Chart.js dibuja en 0×0 si el lienzo estaba oculto: al mostrar la sección se comprueba cada gráfico y, si falta, se vuelve a crear.
  function visible(el) { return !!el && el.getClientRects().length > 0 && el.getBoundingClientRect().width > 0; }
  var tmr = null;
  function reajustar() {
    clearTimeout(tmr);
    tmr = setTimeout(function () {
      var rotos = false;
      if (window.EST && window.EST.reajustar) window.EST.reajustar();
      if (window.Chart && Chart.instances) Object.keys(Chart.instances).forEach(function (k) {
        var c = Chart.instances[k]; if (!c || !c.canvas || !visible(c.canvas)) return;
        if (c.width < 10 || c.height < 10) rotos = true; 
      });
      if (rotos && D.redibujar) D.redibujar();
      // segunda comprobación por si el navegador aún no terminó de calcular el diseño
      setTimeout(function () {
        var aun = false;
        if (window.Chart && Chart.instances) Object.keys(Chart.instances).forEach(function (k) { var c = Chart.instances[k]; if (c && c.canvas && visible(c.canvas) && (c.width < 10 || c.height < 10)) aun = true; });
        if (aun && D.redibujar) D.redibujar();
      }, 250);
    }, 60);
  }
  if (window.ResizeObserver) { var ro = new ResizeObserver(reajustar); ["panel", "preguntas"].forEach(function (i) { if ($(i)) ro.observe($(i)); }); }
  window.addEventListener("resize", reajustar);
  Array.prototype.forEach.call(tabs, function (b) { b.addEventListener("click", function () { ver(b.getAttribute("data-t")); }); });
  ver("resumen");

  // ---- Columnas de la base ----
  var COLS = ["n", "uni", "edad"].concat(P.map(function (p) { return p.id; }).filter(function (i) { return i !== "P2" && i !== "P3"; }), ["P11txt", "P15txt"]);
  function clave(h) {
    h = String(h || "").trim();
    var m = h.match(/^P(\d+)/i);
    if (m) { if (m[1] === "2") return "edad"; if (m[1] === "3") return "uni"; return "P" + m[1] + (/coment|txt/i.test(h) ? "txt" : ""); }
    if (/^(uni|universidad)$/i.test(h)) return "uni";
    if (/^edad/i.test(h)) return "edad";
    return /^(n|n\.º|nº)$/i.test(h) ? "n" : null;
  }
  function convertir(filas) {
    var cab = (filas[0] || []).map(clave);
    if (cab.indexOf("uni") < 0 || cab.indexOf("P6") < 0) throw new Error("faltan las columnas Universidad y P1 a P15. Use como modelo el Excel que descarga esta página.");
    var out = [], fuera = 0;
    filas.slice(1).forEach(function (f) {
      var r = {};
      COLS.forEach(function (c) { r[c] = ""; });
      cab.forEach(function (c, i) { if (c) r[c] = f[i] == null ? "" : String(f[i]).trim(); });
      if (!f.some(function (v) { return v != null && v !== ""; })) return;
      r.uni = r.uni.toUpperCase();
      if (UNIS.indexOf(r.uni) < 0) { fuera++; return; }
      r.edad = r.edad === "" || isNaN(+r.edad) ? null : +r.edad;
      r.n = out.length + 1; out.push(r);
    });
    if (!out.length) throw new Error("no hay filas de UMSA, UPEA o UNIFRANZ.");
    return { datos: out, fuera: fuera };
  }
  function leerCsv(t) {
    t = t.replace(/^\ufeff/, "");
    var sep = t.split("\n")[0].split(";").length > t.split("\n")[0].split(",").length ? ";" : ",", filas = [], f = [], v = "", q = false;
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { v += '"'; i++; } else q = false; } else v += c; }
      else if (c === '"') q = true;
      else if (c === sep) { f.push(v); v = ""; }
      else if (c === "\n") { f.push(v.replace(/\r$/, "")); filas.push(f); f = []; v = ""; }
      else v += c;
    }
    if (v || f.length) { f.push(v); filas.push(f); }
    return filas;
  }
  function leerXlsx(buf) {
    var wb = new ExcelJS.Workbook();
    return wb.xlsx.load(buf).then(function () {
      var filas = [];
      wb.worksheets[0].eachRow(function (row) { var f = []; for (var i = 1; i <= row.cellCount; i++) f.push(row.getCell(i).text); filas.push(f); });
      return filas;
    });
  }

  // ---- Subir, descargar ----
  $("btnSubir").addEventListener("click", function () { $("archivo").click(); });
  $("archivo").addEventListener("change", function () {
    var a = this.files[0]; this.value = "";
    if (!a) return;
    var lectura = /\.csv$/i.test(a.name) ? a.text().then(leerCsv) : a.arrayBuffer().then(leerXlsx);
    lectura.then(function (filas) {
      var r = convertir(filas); D.poner(r.datos);
      msg("Base cargada: " + r.datos.length + " encuestas de " + a.name + (r.fuera ? " (" + r.fuera + " filas de otra universidad omitidas)." : "."));
    }).catch(function (e) { msg("No se pudo cargar el archivo: " + e.message); });
  });
  $("btnDescargar").addEventListener("click", function () {
    var wb = new ExcelJS.Workbook(), h = wb.addWorksheet("Base de datos");
    h.addRow(COLS);
    D.todos().forEach(function (r) { h.addRow(COLS.map(function (c) { return r[c] == null ? "" : r[c]; })); });
    h.getRow(1).font = { bold: true };
    h.columns.forEach(function (c) { c.width = 18; });
    wb.xlsx.writeBuffer().then(function (b) {
      var l = document.createElement("a"); l.href = URL.createObjectURL(new Blob([b])); l.download = "base_de_datos_encuestas.xlsx"; l.click();
      setTimeout(function () { URL.revokeObjectURL(l.href); }, 1000);
    });
  });
  $("btnCsv").addEventListener("click", D.filtroCsv);
  $("btnOriginal").addEventListener("click", function () { D.poner(null); msg("Se restauraron los datos originales."); });

  // ---- Registrar una encuesta ----
  function campo(id, t, ops) { return "<label>" + t + '<select name="' + id + '" required><option value="">Elegir…</option>' + ops.map(function (o) { return "<option>" + o + "</option>"; }).join("") + "</select></label>"; }
  $("campos").innerHTML = campo("uni", "Universidad", UNIS) + '<label>Edad<input name="edad" type="number" min="15" max="80" required></label>' +
    P.filter(function (p) { return p.id !== "P2" && p.id !== "P3"; }).map(function (p) { return campo(p.id, p.id + " · " + p.titulo, p.opciones); }).join("");
  $("btnNueva").addEventListener("click", function () { $("fNueva").reset(); $("dlg").returnValue = ""; $("dlg").showModal(); });
  $("dlg").addEventListener("close", function () {
    if ($("dlg").returnValue !== "ok") return;
    var fd = new FormData($("fNueva")), r = {};
    COLS.forEach(function (c) { r[c] = fd.get(c) || ""; });
    r.edad = +r.edad; r.n = D.todos().length + 1;
    D.poner(D.todos().concat([r]));
    msg("Encuesta N.º " + r.n + " guardada en este navegador.");
  });
  msg(D.propios() ? "Está viendo su base guardada: " + D.todos().length + " encuestas." : "");
})();
