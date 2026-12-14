# -*- coding: utf-8 -*-
"""Recalcula las cifras de edad (P2) y de comparación a partir de js/data.js.
No necesita el Excel original. Uso: python scripts/verificar.py (requiere numpy y matplotlib)."""
import json, os
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
texto = open(os.path.join(BASE, "js", "data.js"), encoding="utf-8").read()
datos = json.loads(texto[texto.index("window.ENCUESTAS = ") + 19:].strip().rstrip(";"))
UNIS = ["UMSA", "UPEA", "UNIFRANZ"]

def resumen(nombre, x):
    x = np.array(x, float)
    q1, q2, q3 = np.quantile(x, [.25, .5, .75])
    ri = q3 - q1
    atipicos = sorted(x[(x < q1 - 1.5 * ri) | (x > q3 + 1.5 * ri)])
    print(f"{nombre:10s} n={len(x)} media={x.mean():.2f} mediana={q2:.1f} s={x.std(ddof=1):.2f} "
          f"Q1={q1:.1f} Q3={q3:.1f} atípicos={[int(v) for v in atipicos]}")

edades = [r["edad"] for r in datos]
resumen("Total", edades)
for u in UNIS:
    resumen(u, [r["edad"] for r in datos if r["uni"] == u])
resumen("Sin 67", [e for e in edades if e != 67])

fig, ax = plt.subplots(figsize=(7.4, 3.0), dpi=200)
grupos = [[r["edad"] for r in datos if r["uni"] == u] for u in UNIS]
ax.boxplot(grupos[::-1] + [edades], vert=False, widths=.55)
ax.set_yticks([1, 2, 3, 4], UNIS[::-1] + ["Total"])
ax.set_xlabel("Edad (años)")
ax.grid(axis="x", color="#e3e6ea"); ax.set_axisbelow(True)
for s in ("top", "right"):
    ax.spines[s].set_visible(False)
fig.tight_layout()
os.makedirs(os.path.join(BASE, "scripts", "graficos"), exist_ok=True)
fig.savefig(os.path.join(BASE, "scripts", "graficos", "f_edad_caja.png"))
