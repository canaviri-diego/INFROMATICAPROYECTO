/* Auditoría: depuración 98 → 96 y comparación de la base con los conteos de las tablas del informe
   (conteos tomados del archivo dashboard_oficial.html de la compañera). */
window.AUDITORIA = (function () {
  "use strict";
  var REF = {
    UMSA: { P1: [31, 11], P4: [22, 8, 6, 4, 2], P5: [37, 5], P6: [38, 4], P7: [6, 0, 34, 2], P8: [21, 11, 8, 1, 1], P9: [14, 24, 2, 2], P10: [17, 16, 3, 6], P11: [16, 25], P12: [33, 8], P13: [28, 8, 2, 2, 2], P14: [14, 15, 10, 3], P15: [29, 12] },
    UPEA: { P1: [33, 12], P4: [20, 7, 8, 6, 4], P5: [38, 7], P6: [38, 7], P7: [14, 0, 24, 7], P8: [12, 10, 6, 10, 7], P9: [21, 16, 7, 1], P10: [17, 18, 2, 8], P11: [7, 38], P12: [39, 6], P13: [13, 15, 16, 1, 0], P14: [16, 12, 16, 1], P15: [36, 9] },
    UNIFRANZ: { P1: [6, 3], P4: [4, 2, 1, 1, 1], P5: [8, 1], P6: [6, 3], P7: [0, 0, 7, 2], P8: [3, 2, 2, 0, 2], P9: [2, 4, 3, 0], P10: [3, 4, 1, 1], P11: [1, 8], P12: [7, 2], P13: [4, 3, 1, 0, 1], P14: [4, 4, 0, 1], P15: [5, 4] }
  };
  var DEP = [
    ["Encuesta N.º 20", "Estudiante de otra institución (TBS)", "Excluida de la muestra (N = 96)"],
    ["Encuesta N.º 35", "Campo Universidad (P3) en blanco", "Excluida de la muestra (N = 96)"],
    ["Cuestionario N.º 18 (UMSA)", "Respuesta de broma en P11 y P15 (edad declarada: 67 años)", "Excluido en P11 y P15 (N = 95 válidas); edad conservada como atípico"],
    ["1 registro de UMSA (P12)", "Pregunta cerrada P12 sin respuesta", "Excluido en P12 (N = 95 válidas)"],
    ["Meta UMSA (44 vs 42)", "6 % de 723 = 43,38 → 44; 42 válidas = 95,5 % de cobertura", "Sin imputación ni duplicación"]
  ];
  function render(el, datos) {
    var tot = 0, ok = 0, dif = [];
    Object.keys(REF).forEach(function (u) {
      var rs = datos.filter(function (r) { return r.uni === u; });
      window.PREGUNTAS.forEach(function (p) {
        if (!REF[u][p.id]) return;
        var mia = p.opciones.map(function (o) { return rs.filter(function (r) { return r[p.id] === o; }).length; });
        tot++; if (mia.join() === REF[u][p.id].join()) ok++; else dif.push([u, p.id, REF[u][p.id].join(" · "), mia.join(" · ")]);
      });
    });
    el.innerHTML = '<div class="tw"><table class="t"><thead><tr><th>Registro auditado</th><th>Detalle</th><th>Acción</th></tr></thead><tbody>' +
      DEP.map(function (d) { return "<tr><td>" + d.join("</td><td>") + "</td></tr>"; }).join("") + "</tbody></table></div>" +
      '<h3 class="sub2">Verificación de la base contra los conteos del informe</h3><p class="n">' + ok + " de " + tot + " distribuciones (universidad × pregunta) coinciden." +
      (dif.length ? " Las " + dif.length + " siguientes difieren y hay que confirmarlas con las tablas del informe o con el Excel original:" : " Todo coincide.") + "</p>" +
      (dif.length ? '<div class="tw"><table class="t"><thead><tr><th>Universidad</th><th>Pregunta</th><th>Informe</th><th>Base del dashboard</th></tr></thead><tbody>' +
        dif.map(function (d) { return "<tr><td>" + d.join("</td><td>") + "</td></tr>"; }).join("") + "</tbody></table></div>" : "");
  }
  return { render: render };
})();
