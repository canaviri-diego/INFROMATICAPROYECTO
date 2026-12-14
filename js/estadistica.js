/* Calculadora estadística del dashboard: 8 módulos sobre la encuesta.
   Lee los datos filtrados de window.DASH (app.js). Las distribuciones (χ², t, normal, binomial) están programadas a mano. */
window.EST = (function () {
  "use strict";
  var UNIS = ["UMSA", "UPEA", "UNIFRANZ"], NEON = ["#00e5ff", "#fbbf24", "#c4a5ff", "#34d399", "#ec4899", "#f59e0b"], G = "rgba(255,255,255,.07)";
  var PREG = {}, R = [], cx = {}, ligado = false;
  var st = { mod: "desc", v: "edad", ra: "uni", rb: "P6", x: "P4", y: "P7", a: "P6", ca: "Sí", b: "P12", cb: "Sí", vv: "P7",
             ba: "P6", bca: "Sí", bn: 10, bk: 5, nv: "edad", na: "", nb: "", conf: "1.96", err: 10, pp: 50, ma: "P6", mca: "Sí", dv: "edad" };
  var MODS = [["desc", "📊", "Análisis descriptivo", "Media, mediana, moda y dispersión"], ["dist", "📉", "Tablas y gráficos", "Barras, sectores, histograma y ojiva"],
    ["prob", "🎲", "Probabilidad", "Usar IA y pedirla en el plan"], ["va", "🧮", "Variable aleatoria", "Esperanza y varianza"], ["mue", "👥", "Población y muestra", "Tamaño, error e intervalos"]];

  // ---------- Matemática ----------
  function lg(x) { var c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5], y = x, t = x + 5.5, s = 1.000000000190015;
    t -= (x + .5) * Math.log(t); for (var j = 0; j < 6; j++) s += c[j] / ++y; return -t + Math.log(2.5066282746310005 * s / x); }
  function gp(a, x) { // gamma incompleta regularizada P(a, x)
    if (x <= 0) return 0;
    if (x < a + 1) { var ap = a, s = 1 / a, d = s; for (var n = 0; n < 300; n++) { ap++; d *= x / ap; s += d; if (Math.abs(d) < Math.abs(s) * 1e-13) break; } return s * Math.exp(-x + a * Math.log(x) - lg(a)); }
    var b = x + 1 - a, c = 1e300, dd = 1 / b, h = dd;
    for (var i = 1; i < 300; i++) { var an = -i * (i - a); b += 2; dd = an * dd + b; if (Math.abs(dd) < 1e-300) dd = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; dd = 1 / dd; var del = dd * c; h *= del; if (Math.abs(del - 1) < 1e-13) break; }
    return 1 - Math.exp(-x + a * Math.log(x) - lg(a)) * h; }
  function bcf(a, b, x) { var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; var h = d;
    for (var m = 1; m <= 300; m++) { var m2 = 2 * m, aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; var del = d * c; h *= del; if (Math.abs(del - 1) < 1e-13) break; }
    return h; }
  function bi(a, b, x) { if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(lg(a + b) - lg(a) - lg(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * bcf(a, b, x) / a : 1 - bt * bcf(b, a, 1 - x) / b; }
  function Phi(z) { var p = gp(.5, z * z / 2); return z >= 0 ? .5 + .5 * p : .5 - .5 * p; }
  function chi2sf(x, k) { return x <= 0 ? 1 : 1 - gp(k / 2, x / 2); }
  function pt2(t, df) { return bi(df / 2, .5, df / (df + t * t)); }           // p bilateral de t
  function tcrit(df) { var lo = 0, hi = 100; for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (pt2(m, df) > 0.05) lo = m; else hi = m; } return (lo + hi) / 2; }
  function binom(n, k, p) { if (p <= 0) return k === 0 ? 1 : 0; if (p >= 1) return k === n ? 1 : 0; return Math.exp(lg(n + 1) - lg(k + 1) - lg(n - k + 1) + k * Math.log(p) + (n - k) * Math.log(1 - p)); }

  // ---------- Utilidades ----------
  function $(i) { return document.getElementById(i); }
  function f(x, d) { return x == null || !isFinite(x) ? "—" : Number(x).toFixed(d == null ? 2 : d).replace(".", ","); }
  function pv(p) { return p < 0.001 ? "< 0,001" : f(p, 4); }
  function suma(a) { return a.reduce(function (s, v) { return s + v; }, 0); }
  function media(a) { return suma(a) / a.length; }
  function varm(a) { var m = media(a); return suma(a.map(function (v) { return (v - m) * (v - m); })) / (a.length - 1); }
  function cuant(a, q) { var s = a.slice().sort(function (x, y) { return x - y; }), p = (s.length - 1) * q, b = Math.floor(p); return s[b] + (s[Math.min(b + 1, s.length - 1)] - s[b]) * (p - b); }
  function moda(a) { var c = {}, best = null, mx = 0; a.forEach(function (v) { c[v] = (c[v] || 0) + 1; if (c[v] > mx) { mx = c[v]; best = v; } }); return best; }
  function corto(t) { return t.length > 40 ? t.slice(0, 38) + "…" : t; }
  function vacio(v) { return v == null || v === ""; }

  // Variables numéricas (las ordinales se codifican) y categóricas
  function idx(q, v) { return PREG[q].opciones.indexOf(v); }
  var NUMS = {
    edad: ["Edad (años)", function (r) { return r.edad; }],
    P4: ["Semestre (1 a 5)", function (r) { var i = idx("P4", r.P4); return i < 0 ? null : i + 1; }],
    P7: ["Frecuencia de uso de IA (0 = Nunca … 3 = Siempre)", function (r) { var i = idx("P7", r.P7); return i < 0 ? null : 3 - i; }],
    P9: ["Mejora del rendimiento (0 = empeoró … 3 = notablemente)", function (r) { var i = idx("P9", r.P9); return i < 0 ? null : 3 - i; }]
  };
  function vals(rs, k) { return rs.map(NUMS[k][1]).filter(function (v) { return v != null; }); }
  function cats() { var l = [["uni", "Universidad"]]; Object.keys(PREG).forEach(function (k) { l.push([k, k + " · " + corto(PREG[k].titulo)]); }); return l; }
  function opc(id) { return id === "uni" ? UNIS : PREG[id].opciones; }
  function cv(r, id) { return id === "uni" ? r.uni : r[id]; }

  // ---------- Controles y bloques HTML ----------
  function sel(k, lista, rot) { return "<label>" + rot + '<select data-k="' + k + '">' + lista.map(function (o) { return '<option value="' + o[0] + '"' + (String(st[k]) === String(o[0]) ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>"; }
  function selNum(k, rot, sinEdad) { return sel(k, Object.keys(NUMS).filter(function (q) { return !(sinEdad && q === "edad"); }).map(function (q) { return [q, NUMS[q][0]]; }), rot); }
  function selCat(k, rot, conEdad) { return sel(k, (conEdad ? [["edad", "Edad (años, por clases)"]] : []).concat(cats()), rot); }
  function selVC(kv, kc, rot) { var o = opc(st[kv]); if (o.indexOf(st[kc]) < 0) st[kc] = o[0]; return sel(kv, cats(), rot) + sel(kc, o.map(function (x) { return [x, x]; }), "Categoría"); }
  function num(k, rot, mn, mx) { return "<label>" + rot + '<input type="number" data-k="' + k + '" value="' + st[k] + '" min="' + mn + '" max="' + mx + '" step="any" placeholder="auto"></label>'; }
  function aviso(t) { return '<p class="vacio">' + t + "</p>"; }
  function interp(t) { return '<p class="interp"><b>Interpretación:</b> ' + t + "</p>"; }
  function grid(items) { return '<div class="stats">' + items.map(function (i) { return '<div class="stat"><b>' + i[1] + "</b><span>" + i[0] + "</span></div>"; }).join("") + "</div>"; }
  function tabla(head, rows, foot) { return '<div class="tw"><table class="t"><thead><tr><th>' + head.join("</th><th>") + "</th></tr></thead><tbody>" +
    rows.map(function (r) { return "<tr><td>" + r.join("</td><td>") + "</td></tr>"; }).join("") + "</tbody>" + (foot ? "<tfoot><tr><td>" + foot.join("</td><td>") + "</td></tr></tfoot>" : "") + "</table></div>"; }
  function canvas(id) { return '<div class="chart"><canvas id="e_' + id + '"></canvas></div>'; }
  function ch(id, cfg) { if (cx[id]) cx[id].destroy(); cfg.options = cfg.options || {}; cfg.options.maintainAspectRatio = false; cfg.options.animation = false; cx[id] = new Chart($("e_" + id).getContext("2d"), cfg); }
  function ejes(xt, yt) { return { x: { grid: { color: G }, title: { display: !!xt, text: xt || "" } }, y: { grid: { color: G }, beginAtZero: true, title: { display: !!yt, text: yt || "" } } }; }

  // ---------- 1. Análisis descriptivo ----------
  function mDesc() {
    var ctl = selNum("v", "Variable"), x = vals(R, st.v), n = x.length;
    if (n < 3) return { ctl: ctl, out: aviso("Muestra insuficiente (n < 3) con este filtro.") };
    var m = media(x), s = Math.sqrt(varm(x)), q1 = cuant(x, .25), q3 = cuant(x, .75), ric = q3 - q1, cvp = m ? 100 * s / m : 0;
    var mo = function (k) { return suma(x.map(function (v) { return Math.pow(v - m, k); })) / n; }, m2 = mo(2), g1 = m2 ? mo(3) / Math.pow(m2, 1.5) : 0, g2 = m2 ? mo(4) / (m2 * m2) - 3 : 0;
    var at = x.filter(function (v) { return v < q1 - 1.5 * ric || v > q3 + 1.5 * ric; }), me = tcrit(n - 1) * s / Math.sqrt(n);
    var mn = Math.min.apply(null, x), mx = Math.max.apply(null, x);
    var out = "<h4>Frecuencia de cada valor</h4>" + canvas("desc") + grid([["n", n], ["Media", f(m)], ["Mediana", f(cuant(x, .5))], ["Moda", f(moda(x), 0)], ["Varianza", f(varm(x))], ["Desv. estándar", f(s)], ["Coef. variación", f(cvp, 1) + " %"],
      ["Mínimo", f(mn, 0)], ["Máximo", f(mx, 0)], ["Rango", f(mx - mn, 0)], ["Q1", f(q1)], ["Q3", f(q3)], ["RIC (Q3−Q1)", f(ric)], ["Asimetría g₁", f(g1)], ["Curtosis (exceso)", f(g2)],
      ["Atípicos (1,5·RIC)", at.length ? at.length + " (" + at.join(", ") + ")" : "0"], ["IC 95 % de la media", f(m - me) + " – " + f(m + me)]]);
    var T = window.DASH.todos(), fil = UNIS.map(function (u) { var y = vals(T.filter(function (r) { return r.uni === u; }), st.v);
      return [u, y.length, f(media(y)), f(cuant(y, .5)), f(Math.sqrt(varm(y))), f(100 * Math.sqrt(varm(y)) / media(y), 1) + " %"]; });
    out += "<h4>Por universidad (toda la muestra)</h4>" + tabla(["Universidad", "n", "Media", "Mediana", "s", "CV"], fil);
    out += interp("La distribución es " + (Math.abs(g1) < .5 ? "aproximadamente simétrica" : g1 > 0 ? "asimétrica positiva (cola hacia valores altos)" : "asimétrica negativa (cola hacia valores bajos)") +
      "; el coeficiente de variación de " + f(cvp, 1) + " % indica " + (cvp < 15 ? "datos homogéneos" : cvp < 30 ? "dispersión moderada" : "alta dispersión") +
      (at.length ? ", y hay " + at.length + " valor(es) atípico(s) que desplazan la media respecto de la mediana." : "."));
    return { ctl: ctl, out: out, fin: function () {
      var u = x.filter(function (v, i) { return x.indexOf(v) === i; }).sort(function (p, q) { return p - q; });
      ch("desc", { type: "bar", data: { labels: u, datasets: [{ data: u.map(function (v) { return x.filter(function (y) { return y === v; }).length; }), backgroundColor: "#00e5ffcc" }] }, options: { plugins: { legend: { display: false } }, scales: ejes(NUMS[st.v][0], "Frecuencia") } });
    } };
  }

  // ---------- 4. Probabilidad ----------
  function mProb() {
    var ctl = '<p class="sub">A: conoce o usa IA para programar (P6 = Sí) · B: pide la IA en el plan de estudios (P12 = Sí)</p>', N = 0, nA = 0, nB = 0, nAB = 0;
    R.forEach(function (r) { var va = cv(r, st.a), vb = cv(r, st.b); if (vacio(va) || vacio(vb)) return; N++; var ea = va === st.ca, eb = vb === st.cb; if (ea) nA++; if (eb) nB++; if (ea && eb) nAB++; });
    if (!N) return { ctl: ctl, out: aviso("Sin datos válidos para estos eventos.") };
    var pA = nA / N, pB = nB / N, pAB = nAB / N, pU = pA + pB - pAB, pAgB = nB ? nAB / nB : null, pBgA = nA ? nAB / nA : null, ind = pA * pB;
    var out = canvas("prob") + grid([["N válidos", N], ["P(A)", f(pA, 4)], ["P(B)", f(pB, 4)], ["P(A ∩ B)", f(pAB, 4)], ["P(A ∪ B)", f(pU, 4)], ["P(A | B)", f(pAgB, 4)], ["P(B | A)", f(pBgA, 4)], ["P(A)·P(B)", f(ind, 4)]]);
    out += '<p class="formula">Bayes: P(A|B) = P(B|A)·P(A) / P(B) = ' + f(pBgA, 3) + " · " + f(pA, 3) + " / " + f(pB, 3) + " = " + f(pB && pBgA != null ? pBgA * pA / pB : null, 3) + "</p>";
    out += interp("Si A y B fueran independientes se esperaría P(A∩B) = P(A)·P(B) = " + f(ind, 4) + " y se observa " + f(pAB, 4) + ": " + (Math.abs(pAB - ind) < .02 ? "los eventos son prácticamente independientes." : pAB > ind ? "A y B ocurren juntos más de lo esperado (asociación positiva)." : "A y B ocurren juntos menos de lo esperado (asociación negativa)."));
    return { ctl: ctl, out: out, fin: function () {
      ch("prob", { type: "doughnut", data: { labels: ["A ∩ B", "A ∩ no B", "no A ∩ B", "no A ∩ no B"], datasets: [{ data: [nAB, nA - nAB, nB - nAB, N - nA - nB + nAB], backgroundColor: NEON, borderColor: "#10398a", borderWidth: 3 }] },
        options: { cutout: "55%", plugins: { legend: { position: "right" } } } });
    } };
  }

  // ---------- 5. Variable aleatoria discreta ----------
  function mVa() {
    var ctl = selNum("vv", "Variable aleatoria X", true), x = vals(R, st.vv), n = x.length;
    if (n < 2) return { ctl: ctl, out: aviso("Datos insuficientes con este filtro.") };
    var xs = Object.keys(x.reduce(function (o, v) { o[v] = 1; return o; }, {})).map(Number).sort(function (a, b) { return a - b; }), fr = xs.map(function (v) { return x.filter(function (y) { return y === v; }).length; });
    var p = fr.map(function (v) { return v / n; }), E = suma(xs.map(function (v, i) { return v * p[i]; })), E2 = suma(xs.map(function (v, i) { return v * v * p[i]; })), V = E2 - E * E, ac = 0;
    var filas = xs.map(function (v, i) { ac += p[i]; return [v, fr[i], f(p[i], 4), f(ac, 4), f(v * p[i], 4), f(v * v * p[i], 4)]; });
    var out = canvas("va") + tabla(["x", "f", "P(X = x)", "F(x)", "x·P(x)", "x²·P(x)"], filas, ["Σ", n, "1,0000", "—", f(E, 4), f(E2, 4)]) + grid([["E(X) = μ", f(E, 4)], ["E(X²)", f(E2, 4)], ["Var(X) = E(X²) − μ²", f(V, 4)], ["σ", f(Math.sqrt(V), 4)]]);
    out += interp("El valor esperado de " + NUMS[st.vv][0].split(" (")[0].toLowerCase() + " es " + f(E, 2) + " con desviación típica " + f(Math.sqrt(V), 2) + "; el valor más probable es " + xs[p.indexOf(Math.max.apply(null, p))] + " (P = " + f(Math.max.apply(null, p), 3) + ").");
    return { ctl: ctl, out: out, fin: function () {
      var Fa = 0; ch("va", { type: "bar", data: { labels: xs, datasets: [{ label: "P(X = x)", data: p, backgroundColor: "#c4a5ffcc", borderColor: "#c4a5ff", borderWidth: 2, borderRadius: 6 },
        { type: "line", label: "F(x)", data: p.map(function (v) { Fa += v; return Fa; }), borderColor: "#34d399", backgroundColor: "#34d399", stepped: true, borderWidth: 3, pointRadius: 3 }] }, options: { scales: ejes("x", "Probabilidad") } });
    } };
  }

  // ---------- 7. Muestreo ----------
  function mMue() {
    var ctl = sel("conf", [["1.645", "90 %"], ["1.96", "95 %"], ["2.576", "99 %"]], "Confianza") + num("err", "Error máx. e (%)", 1, 30) + num("pp", "p esperado (%)", 1, 99) + selVC("ma", "mca", "Indicador para el IC");
    var z = parseFloat(st.conf), e = (parseFloat(st.err) || 10) / 100, pe = (parseFloat(st.pp) || 50) / 100, pq = pe * (1 - pe), T = window.DASH.todos(), U = window.UNIVERSIDADES;
    var tot = { N: 0, nf: 0, n6: 0, nr: 0 }, wp = 0, wv = 0, filas = [], dat = [];
    UNIS.forEach(function (u) {
      var N = U[u].poblacion, nf = Math.ceil(N * z * z * pq / (e * e * (N - 1) + z * z * pq)), n6 = U[u].muestra, rs = T.filter(function (r) { return r.uni === u; }), nr = rs.length;
      var er = z * Math.sqrt(pq / nr * (N - nr) / (N - 1)), v = rs.filter(function (r) { return !vacio(cv(r, st.ma)); }), m = v.length, ph = m ? v.filter(function (r) { return cv(r, st.ma) === st.mca; }).length / m : 0;
      var s2 = m > 1 ? (1 - m / N) * ph * (1 - ph) / (m - 1) : 0, se = Math.sqrt(s2);
      tot.N += N; tot.nf += nf; tot.n6 += n6; tot.nr += nr; wp += N * ph; wv += N * N * s2; dat.push([u, nf, n6, nr]);
      filas.push([u, N, nf, n6, nr, "± " + f(100 * er, 1) + " %", f(100 * ph, 1) + " %", f(100 * Math.max(0, ph - z * se), 1) + " – " + f(100 * Math.min(1, ph + z * se), 1) + " %"]);
    });
    var pst = wp / tot.N, sest = Math.sqrt(wv) / tot.N;
    filas.push(["<b>Estratificado</b>", tot.N, tot.nf, tot.n6, tot.nr, "—", f(100 * pst, 1) + " %", f(100 * Math.max(0, pst - z * sest), 1) + " – " + f(100 * Math.min(1, pst + z * sest), 1) + " %"]);
    var out = canvas("mue") + tabla(["Universidad", "N", "n (fórmula)", "n (6 %)", "n real", "Error real", "p̂ indicador", "IC"], filas) +
      '<p class="formula">n = N·z²·p·q / [e²·(N−1) + z²·p·q] &nbsp;·&nbsp; e = z·√(p·q/n · (N−n)/(N−1)) &nbsp;·&nbsp; IC = p̂ ± z·√((1−n/N)·p̂·q̂/(n−1))</p>';
    out += interp("Con " + f(100 * (z === 1.645 ? .9 : z === 1.96 ? .95 : .99), 0) + " % de confianza y e = " + f(100 * e, 0) + " %, la fórmula pide " + tot.nf + " encuestas en total y el criterio del 6 % pide " + tot.n6 + "; se obtuvieron " + tot.nr +
      ". El estimador estratificado del indicador es " + f(100 * pst, 1) + " % (ponderado por el tamaño de cada universidad).");
    return { ctl: ctl, out: out, fin: function () {
      ch("mue", { type: "bar", data: { labels: UNIS, datasets: [["n (fórmula)", 1, "#00e5ff"], ["n (6 %)", 2, "#c4a5ff"], ["n real", 3, "#34d399"]].map(function (d) { return { label: d[0], data: dat.map(function (r) { return r[d[1]]; }), backgroundColor: d[2] + "cc", borderColor: d[2], borderWidth: 2, borderRadius: 6 }; }) }, options: { scales: ejes("", "Estudiantes") } });
    } };
  }

  // ---------- 8. Distribución de frecuencias ----------
  function mDist() {
    var ctl = selCat("dv", "Variable", true), lab, fr;
    if (st.dv === "edad") {
      var e = vals(R, "edad"); if (e.length < 2) return { ctl: ctl, out: aviso("Datos insuficientes con este filtro.") };
      var mn = Math.min.apply(null, e), mx = Math.max.apply(null, e), k = Math.round(1 + 3.322 * Math.log10(e.length)), amp = Math.ceil((mx - mn) / k) || 1; lab = []; fr = [];
      for (var i = 0; i < k; i++) { var a = mn + i * amp, b = a + amp - 1; lab.push(a + "–" + b); fr.push(e.filter(function (v) { return v >= a && v <= b; }).length); }
    } else { lab = opc(st.dv); fr = lab.map(function (o) { return R.filter(function (r) { return cv(r, st.dv) === o; }).length; }); }
    var n = suma(fr), ac = 0;
    if (!n) return { ctl: ctl, out: aviso("Sin datos válidos con este filtro.") };
    var num = st.dv === "edad";
    var out = "<h4>" + (num ? "Histograma y polígono de frecuencias" : "Gráfico de barras") + "</h4>" + canvas("dist") +
      (num ? "" : "<h4>Gráfico de sectores</h4>" + canvas("sec")) + "<h4>Ojiva (porcentaje acumulado)</h4>" + canvas("ojiva") + window.DASH.tabla(lab, fr, n) + (num ? '<p class="n">Clases por la regla de Sturges: k = 1 + 3,322·log₁₀(n).</p>' : "");
    var mayor = fr.indexOf(Math.max.apply(null, fr));
    out += interp("La categoría más frecuente es «" + lab[mayor] + "» con " + fr[mayor] + " casos (" + f(100 * fr[mayor] / n, 1) + " %).");
    return { ctl: ctl, out: out, fin: function () {
      var sin = { legend: { display: false } }, ds = [{ label: "Frecuencia nᵢ", data: fr, backgroundColor: num ? "#00e5ffcc" : lab.map(function (_, i) { return NEON[i % NEON.length]; }), categoryPercentage: num ? 1 : .8, barPercentage: num ? 1 : .9, borderColor: "#fff", borderWidth: 1 }];
      if (num) ds.push({ type: "line", label: "Polígono", data: fr, borderColor: "#fbbf24", borderWidth: 3 });
      ch("dist", { type: "bar", data: { labels: lab.map(corto), datasets: ds }, options: { plugins: sin, scales: ejes(num ? "Edad (años)" : "", "Frecuencia") } });
      if (!num) ch("sec", { type: "pie", data: { labels: lab.map(corto), datasets: [{ data: fr, backgroundColor: NEON }] }, options: { plugins: { legend: { position: "bottom" } } } });
      ch("ojiva", { type: "line", data: { labels: lab.map(corto), datasets: [{ label: "Fᵢ %", data: fr.map(function (v) { ac += v; return 100 * ac / n; }), borderColor: "#ff9be6", backgroundColor: "#ff9be6", borderWidth: 3, pointRadius: 4 }] }, options: { plugins: sin, scales: ejes("", "Fᵢ %") } });
    } };
  }

  var FN = { desc: mDesc, prob: mProb, va: mVa, mue: mMue, dist: mDist };

  // ---------- Panel ----------
  function tarjetas() {
    $("mods").innerHTML = MODS.map(function (m, i) {
      return '<button type="button" class="mod' + (st.mod === m[0] ? " on" : "") + '" data-m="' + m[0] + '" style="--c:' + NEON[i % NEON.length] + '"><span class="mod__i">' + m[1] + "</span><b>" + m[2] + "</b><small>" + m[3] + "</small></button>";
    }).join("");
  }
  function dibujar() {
    var ae = document.activeElement, foco = ae && ae.getAttribute && ae.closest && ae.closest("#panel") ? ae.getAttribute("data-k") : null;
    Object.keys(cx).forEach(function (k) { try { cx[k].destroy(); } catch (e) {} }); cx = {};
    var tit = MODS.filter(function (m) { return m[0] === st.mod; })[0], r;
    try { r = FN[st.mod](); }
    catch (e) { console.error(e); r = { ctl: "", out: aviso("No se pudo calcular con esta combinación. Cambia la variable o el filtro.") }; }
    $("panel").innerHTML = '<div class="panel__top"><h3>' + tit[1] + " " + tit[2] + '</h3><span class="tag">n = ' + R.length + " · " + window.DASH.uni() + '</span></div><div class="ctl">' + r.ctl + '</div><div class="res">' + r.out + "</div>";
    pend = r.fin || null;
    pintar();
    if (foco) { var e2 = document.querySelector('#panel [data-k="' + foco + '"]'); if (e2) { e2.focus(); } }
  }
  // Los gráficos solo se crean cuando la sección es visible (si no, Chart.js los dibuja en 0×0 y quedan en blanco).
  var pend = null;
  function pintar() {
    var p = $("panel");
    if (!pend || !p || !p.getClientRects().length) return;
    var fin = pend; pend = null;
    try { fin(); } catch (e) { console.error(e); }
  }
  function reajustar() {
    var p = $("panel"); if (!p || !p.getClientRects().length) return;
    pintar();
    var roto = Object.keys(cx).some(function (k) { return cx[k].width < 10 || cx[k].height < 10; });
    if (roto) { dibujar(); return; }
  }
  function ligar() {
    ligado = true;
    $("mods").addEventListener("click", function (ev) { var b = ev.target.closest(".mod"); if (b) { st.mod = b.getAttribute("data-m"); tarjetas(); dibujar(); } });
    $("panel").addEventListener("change", function (ev) { var k = ev.target.getAttribute("data-k"); if (!k) return; st[k] = ev.target.value; if (k === "nv") { st.na = ""; st.nb = ""; } dibujar(); });
  }
  function actualizar() {
    window.PREGUNTAS.forEach(function (p) { PREG[p.id] = p; });
    R = window.DASH.regs();
    if (!ligado) ligar();
    tarjetas(); dibujar();
  }
  return { actualizar: actualizar, reajustar: reajustar, _m: { Phi: Phi, chi2sf: chi2sf, pt2: pt2, tcrit: tcrit, binom: binom } };
})();
