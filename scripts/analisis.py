# -*- coding: utf-8 -*-
"""
Procesamiento estadístico de la encuesta sobre uso de IA en estudiantes de programación.
Solo se consideran las universidades UMSA, UPEA y UNIFRANZ.

Salidas:
  js/data.js -> datos que lee el dashboard (sin nombres ni teléfonos)
  scripts/res.json -> tablas y estadígrafos para el informe
  scripts/graficos/ -> gráficos PNG para el informe
Uso: python scripts/analisis.py (requiere pandas, openpyxl, numpy y matplotlib)
"""
import json, os, textwrap
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
XLSX = os.path.join(BASE, "data", "Base_de_datos_98_encuestas_CORREGIDA.xlsx")
OUT_G = os.path.join(BASE, "scripts", "graficos")
os.makedirs(OUT_G, exist_ok=True)

UNIS = ["UMSA", "UPEA", "UNIFRANZ"]
COLOR = {"UMSA": "#2F6DB5", "UPEA": "#7B4FBF", "UNIFRANZ": "#1FA67A"}

# ------------------------------------------------------------------ lectura
xl = pd.ExcelFile(XLSX)
d = xl.parse("Base de datos")
cod = xl.parse("Codificación")
cod.columns = ["var", "cod", "op"]

def mapa(p):
    s = cod[cod["var"].str.startswith(p + " ")]
    return dict(zip(s["cod"], s["op"]))

# P3: solo las tres universidades (a, b, c)
d["uni"] = d["P3 Universidad"].map(mapa("P3"))
d = d[d["uni"].isin(UNIS)].copy()

def clasifica(t):
    """P11 y P15 (semiabiertas) -> Sí / No. Sin contenido -> NaN."""
    if pd.isna(t) or not str(t).strip():
        return "No"
    s = str(t).strip().lower()
    if not any(c.isalpha() for c in s):
        return np.nan
    if s.startswith(("b)", "no")) or s == "b":
        return "No"
    return "Sí"

d["P11"] = d["P11 Docentes permiten/incentivan (texto)"].apply(clasifica)
d["P15"] = d["P15 Recomienda IA (texto)"].apply(clasifica)
d.loc[d["N.º"] == 18, ["P11", "P15"]] = np.nan # respuesta de broma, se excluye

CAMPOS = { # id: (columna, prefijo de codificación o None)
    "P1": ("P1 Género", "P1"), "P4": ("P4 Semestre", "P4"),
    "P5": ("P5 Dispositivo", "P5"), "P6": ("P6 Conoce/ha usado IA", "P6"),
    "P7": ("P7 Frecuencia de uso", "P7"), "P8": ("P8 Etapa en que ayuda", "P8"),
    "P9": ("P9 Rendimiento académico", "P9"), "P10": ("P10 Riesgo de uso excesivo", "P10"),
    "P11": ("P11", None), "P12": ("P12 IA en plan de estudios", "P12"),
    "P13": ("P13 Riesgo principal", "P13"), "P14": ("P14 Apoyo universitario", "P14"),
    "P15": ("P15", None),
}
OPCIONES = {}
for q, (col, p) in CAMPOS.items():
    if p:
        d[q] = d[col].map(mapa(p))
        OPCIONES[q] = list(mapa(p).values())
    else:
        OPCIONES[q] = ["Sí", "No"]
d["edad"] = d["P2 Edad"]

# ------------------------------------------------------------------ tablas
def tabla(serie, opciones):
    s = serie.dropna()
    f = s.value_counts().reindex(opciones, fill_value=0)
    n = int(f.sum())
    t = pd.DataFrame({"f": f, "fr": f / n, "pct": 100 * f / n})
    t["F"] = t["f"].cumsum(); t["Fr"] = t["F"] / n
    return t, n

res = {"N": int(len(d)), "unis": {u: int((d.uni == u).sum()) for u in UNIS}}
for q in CAMPOS:
    t, n = tabla(d[q], OPCIONES[q])
    por_uni = {}
    for u in UNIS:
        tu, nu = tabla(d.loc[d.uni == u, q], OPCIONES[q])
        por_uni[u] = {"n": nu, "f": [int(x) for x in tu["f"]], "pct": [float(x) for x in tu["pct"]]}
    res[q] = {"n": n, "op": OPCIONES[q],
              "filas": [[i, int(r.f), r.fr, r.pct, int(r.F), r.Fr] for i, r in t.iterrows()],
              "uni": por_uni}

def est_edad(e):
    e = e.dropna().astype(float)
    return {"n": int(len(e)), "media": e.mean(), "mediana": e.median(), "moda": float(e.mode().iloc[0]),
            "min": e.min(), "max": e.max(), "rango": e.max() - e.min(), "q1": e.quantile(.25),
            "q3": e.quantile(.75), "var": e.var(ddof=1), "sd": e.std(ddof=1),
            "cv": 100 * e.std(ddof=1) / e.mean()}
edad = d["edad"].dropna().astype(float)
k = int(round(1 + 3.322 * np.log10(len(edad)))) # regla de Sturges
amp = int(np.ceil((edad.max() - edad.min()) / k)); li = int(edad.min())
clases, acum = [], 0
for i in range(k):
    a, b = li + i * amp, li + (i + 1) * amp - 1
    f = int(((edad >= a) & (edad <= b)).sum()); acum += f
    clases.append({"clase": f"{a} – {b}", "x": (a + b) / 2, "f": f, "fr": f / len(edad),
                   "pct": 100 * f / len(edad), "F": acum, "Fr": acum / len(edad)})
res["edad"] = {"k": k, "amp": amp, "clases": clases, "est": est_edad(edad),
               "uni": {u: est_edad(d.loc[d.uni == u, "edad"]) for u in UNIS}}

# ------------------------------------------------------------------ data.js
def lim(t):
    return None if pd.isna(t) else str(t).strip()
regs = []
for _, r in d.iterrows():
    reg = {"n": int(r["N.º"]), "uni": r["uni"], "edad": None if pd.isna(r["edad"]) else int(r["edad"])}
    for q in CAMPOS:
        reg[q] = None if pd.isna(r[q]) else r[q]
    reg["P11txt"] = lim(r["P11 Docentes permiten/incentivan (texto)"]) if r["P11"] == "Sí" else None
    reg["P15txt"] = lim(r["P15 Recomienda IA (texto)"]) if r["P15"] == "Sí" else None
    regs.append(reg)
TIT = {
 "P1": "Género", "P4": "Semestre / año que cursa actualmente",
 "P5": "¿Cuenta con un dispositivo (Laptop/PC) para programar?",
 "P6": "¿Conoces o has utilizado alguna herramienta de IA para programar?",
 "P7": "¿Con qué frecuencia usas la IA en tus tareas de programación?",
 "P8": "¿En qué etapa del aprendizaje la IA te ayuda más?",
 "P9": "¿El uso de la IA ha mejorado tu rendimiento académico?",
 "P10": "¿El uso excesivo de IA puede afectar tu capacidad de resolver problemas por ti mismo?",
 "P11": "¿Tus docentes te permiten o incentivan el uso de IA en tus trabajos prácticos?",
 "P12": "¿La IA debería ser una herramienta formal en el plan de estudios de Informática?",
 "P13": "¿Cuál es el principal riesgo del uso de IA en el aprendizaje de programación?",
 "P14": "¿Qué tipo de apoyo te gustaría recibir de tu universidad respecto a la IA?",
 "P15": "¿Recomendarías el uso de IA a otros estudiantes de programación?"}
preg = [{"id": q, "titulo": TIT[q], "opciones": OPCIONES[q]} for q in CAMPOS]
INFO = { # población, muestra objetivo (6 %) y encuestados
 "UMSA": {"nombre": "Universidad Mayor de San Andrés", "carrera": "Informática", "poblacion": 723,
          "muestra": 44, "dato": "490 (I/2026) + 233 (II/2026), según el Director de Carrera"},
 "UPEA": {"nombre": "Universidad Pública de El Alto", "carrera": "Ingeniería de Sistemas", "poblacion": 750,
          "muestra": 45, "dato": "Estimación: 3 000 ingresantes proyectados en 4 años"},
 "UNIFRANZ": {"nombre": "Universidad Privada Franz Tamayo", "carrera": "Ingeniería de Sistemas e Innovación Digital",
          "poblacion": 150, "muestra": 9, "dato": "Estimación (sin acceso al Kardex)"}}
for u in UNIS:
    INFO[u]["encuestados"] = res["unis"][u]
with open(os.path.join(BASE, "js", "data.js"), "w", encoding="utf-8") as fh:
    fh.write("// Generado por scripts/analisis.py: no contiene nombres ni teléfonos.\n")
    fh.write("window.UNIVERSIDADES = " + json.dumps(INFO, ensure_ascii=False, indent=1) + ";\n")
    fh.write("window.PREGUNTAS = " + json.dumps(preg, ensure_ascii=False, indent=1) + ";\n")
    fh.write("window.ENCUESTAS = " + json.dumps(regs, ensure_ascii=False) + ";\n")

# ------------------------------------------------------------------ gráficos
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 10, "axes.edgecolor": "#444"})
def coma(x, dec=1):
    return f"{x:.{dec}f}".replace(".", ",")
def limpia(ax, grid="x"):
    for s in ("top", "right"):
        ax.spines[s].set_visible(False)
    ax.grid(axis=grid, color="#e3e6ea", lw=.8); ax.set_axisbelow(True)

def barras(q, nombre, ordenar=False):
    filas = res[q]["filas"][:]
    if ordenar:
        filas.sort(key=lambda r: -r[1])
    et = ["\n".join(textwrap.wrap(r[0], 30)) for r in filas]
    pc = [r[3] for r in filas]; fs = [r[1] for r in filas]
    fig, ax = plt.subplots(figsize=(7.4, 3.5), dpi=200)
    mx = max(pc); cols = ["#1d4f91" if v == mx else "#6f9bd1" for v in pc]
    y = np.arange(len(et))[::-1]
    ax.barh(y, pc, color=cols, height=.66)
    for yi, v, f in zip(y, pc, fs):
        ax.text(v + mx * .02, yi, f"{coma(v)} % (n = {f})", va="center", fontsize=9)
    ax.set_yticks(y); ax.set_yticklabels(et); ax.set_xlim(0, mx * 1.32)
    ax.set_xlabel("Porcentaje de encuestados (%)"); limpia(ax)
    fig.tight_layout(); fig.savefig(os.path.join(OUT_G, nombre)); plt.close(fig)

def columnas(q, nombre):
    filas = res[q]["filas"]
    fig, ax = plt.subplots(figsize=(7.4, 3.3), dpi=200)
    pc = [r[3] for r in filas]; mx = max(pc)
    ax.bar(range(len(filas)), pc, color=["#1d4f91" if v == mx else "#6f9bd1" for v in pc], width=.6)
    for i, r in enumerate(filas):
        ax.text(i, r[3] + mx * .02, f"{coma(r[3])} %\n(n = {r[1]})", ha="center", fontsize=9)
    ax.set_xticks(range(len(filas))); ax.set_xticklabels([r[0] for r in filas])
    ax.set_ylim(0, mx * 1.3); ax.set_ylabel("Porcentaje (%)"); limpia(ax, "y")
    fig.tight_layout(); fig.savefig(os.path.join(OUT_G, nombre)); plt.close(fig)

fig, ax = plt.subplots(figsize=(7.4, 3.0), dpi=200)
vals = [res["unis"][u] for u in UNIS]; tot = sum(vals)
ax.barh(UNIS[::-1], vals[::-1], color=[COLOR[u] for u in UNIS[::-1]], height=.55)
for i, (u, v) in enumerate(zip(UNIS[::-1], vals[::-1])):
    ax.text(v + 0.8, i, f"{v} encuestados ({coma(100 * v / tot)} %)", va="center", fontsize=9)
ax.set_xlim(0, max(vals) * 1.55); ax.set_xlabel("Número de encuestados"); limpia(ax)
fig.tight_layout(); fig.savefig(os.path.join(OUT_G, "f_univ.png")); plt.close(fig)

barras("P4", "f_semestre.png"); columnas("P7", "f_frec.png")
barras("P8", "f_etapa.png", ordenar=True); barras("P9", "f_rend.png")
barras("P10", "f_p10.png"); barras("P13", "f_riesgo.png", ordenar=True)
barras("P14", "f_apoyo.png", ordenar=True)

fig, ax = plt.subplots(figsize=(7.4, 3.3), dpi=200)
ax.bar(range(k), [c["f"] for c in clases], width=.92, color="#6f9bd1", edgecolor="#1d4f91")
for i, c in enumerate(clases):
    if c["f"]:
        ax.text(i, c["f"] + 1, str(c["f"]), ha="center", fontsize=9)
ax.set_xticks(range(k)); ax.set_xticklabels([c["clase"] for c in clases], fontsize=8.5)
ax.set_xlabel("Edad (años)"); ax.set_ylabel("Frecuencia absoluta"); limpia(ax, "y")
fig.tight_layout(); fig.savefig(os.path.join(OUT_G, "f_edad.png")); plt.close(fig)

# indicadores clave por universidad (porcentaje de respuestas afirmativas)
IND = [("P6", "Sí", "Conoce/usa IA (P6)"), ("P9", ["Sí, notablemente", "Sí, un poco"], "Mejoró su rendimiento (P9)"),
       ("P10", ["Sí, mucho", "Sí, un poco"], "Ve riesgo por uso excesivo (P10)"), ("P11", "Sí", "Docentes la permiten (P11)"),
       ("P12", "Sí", "IA en plan de estudios (P12)"), ("P15", "Sí", "Recomienda la IA (P15)")]
def pct_sel(q, sel, u=None):
    s = d[q] if u is None else d.loc[d.uni == u, q]
    s = s.dropna(); sel = [sel] if isinstance(sel, str) else sel
    return 100 * s.isin(sel).mean(), int(len(s))
res["indicadores"] = [{"q": q, "nombre": nom, "todas": pct_sel(q, sel)[0],
                       **{u: pct_sel(q, sel, u)[0] for u in UNIS}} for q, sel, nom in IND]
json.dump(res, open(os.path.join(BASE, "scripts", "res.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=1, default=float)
fig, ax = plt.subplots(figsize=(7.4, 4.2), dpi=200)
x = np.arange(len(IND)); w = .26
for j, u in enumerate(UNIS):
    v = [r[u] for r in res["indicadores"]]
    ax.bar(x + (j - 1) * w, v, w, label=f"{u} (n = {res['unis'][u]})", color=COLOR[u])
    for xi, vi in zip(x + (j - 1) * w, v):
        ax.text(xi, vi + 1.2, f"{vi:.0f}", ha="center", fontsize=7.5)
ax.set_xticks(x); ax.set_xticklabels(["\n".join(textwrap.wrap(n, 16)) for _, _, n in IND], fontsize=8)
ax.set_ylim(0, 112); ax.set_ylabel("Respuestas afirmativas (%)")
ax.legend(frameon=False, fontsize=8, ncol=3, loc="upper center")
limpia(ax, "y"); fig.tight_layout(); fig.savefig(os.path.join(OUT_G, "f_indicadores.png")); plt.close(fig)

def apiladas(q, nombre, colores):
    ops = OPCIONES[q]
    fig, ax = plt.subplots(figsize=(7.4, 3.0), dpi=200)
    izq = np.zeros(len(UNIS))
    for o, c in zip(ops, colores):
        v = np.array([res[q]["uni"][u]["pct"][ops.index(o)] for u in UNIS])
        ax.barh(UNIS[::-1], v[::-1], left=izq[::-1], color=c, label="\n".join(textwrap.wrap(o, 28)), height=.55)
        for yi, (vi, li_) in enumerate(zip(v[::-1], izq[::-1])):
            if vi >= 7:
                ax.text(li_ + vi / 2, yi, f"{vi:.0f}", ha="center", va="center", color="white", fontsize=8, fontweight="bold")
        izq = izq + v
    ax.set_xlim(0, 100); ax.set_xlabel("Porcentaje dentro de cada universidad (%)")
    ax.legend(frameon=False, fontsize=7, ncol=2 if len(ops) > 4 else 4, loc="upper center", bbox_to_anchor=(.5, -.28))
    limpia(ax); fig.tight_layout(); fig.savefig(os.path.join(OUT_G, nombre), bbox_inches="tight"); plt.close(fig)
apiladas("P7", "f_frec_uni.png", ["#1d4f91", "#6f9bd1", "#9aa4b1", "#d0d5db"])
apiladas("P13", "f_riesgo_uni.png", ["#1d4f91", "#6f9bd1", "#e4a53b", "#9aa4b1", "#d0d5db"])
print("OK", res["N"], res["unis"])
