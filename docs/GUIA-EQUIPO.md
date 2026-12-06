# Guía rápida para el equipo — Cepa Andina

> **Evaluación 2 · INFO8002 — Computación en la Nube (UTEM)**
> Entrega: **martes 9 de diciembre de 2026, 23:59** · Demo: **miércoles 10 de diciembre**.

Este documento explica exactamente qué hacer para que cada integrante tenga su commit/PR propio, sin instalar nada.

---

## 1. Lo primero: no necesitas instalar Docker ni Node

El CI de GitHub Actions ejecuta automáticamente:

- `npm ci`
- ESLint
- las 14 pruebas
- `npm audit`
- `docker build`
- escaneo Trivy

Tú solo editas un archivo desde el navegador y abres un PR. **No marques el checkbox de Docker si no lo ejecutaste**: el CI lo valida.

---

## 2. Las ramas

| Rama | Uso | ¿Push directo? |
| --- | --- | --- |
| `main` | Producción. Protegida | ❌ Nunca |
| `develop` | Integración del equipo | ❌ No (se llega por PR) |
| `feature/*` | Tu rama personal | ✅ Sí |

`main` exige **1 aprobación de otro integrante** y el check **CI** en verde. Cada merge a `main` dispara el deploy a producción.

---

## 3. Tu tarea exacta

| Integrante | Rama | Archivo | Cambio |
| --- | --- | --- | --- |
| **Agustín Ugas** | ya integrado | — | — |
| **Ariel Rios Tapia** | `feature/readme-arielrios` (ya existe) | `README.md` | Fila 2: `Nombre 2` → `Ariel Rios Tapia`. Además, devolver la fila 3 a `Nombre 3` (hoy dice `Ariel Rios`) |
| **Martín Caamaño Jofre** | `feature/martin-readme-equipo` (ya existe) | `README.md` | Fila 3: `MartinnCJ` → `Martín Caamaño Jofre`. Sacar la fila del profesor de la tabla |
| **Diego Pérez** | `feature/readme-diego` (crear) | `README.md` | Fila 4: `Nombre 4` → `Diego Pérez` |

> ⚠️ **Ariel y Martín editaron la misma fila (Nombre 3).** Sigue las instrucciones al pie de la letra para que no haya conflicto.

No toques las demás filas. La fila 5 y la nota "Antes de entregar" las limpia Agustín al final.

---

## 4. Cómo debe quedar el README

La tabla de integrantes debe terminar así:

```markdown
| Integrante | Rol principal | Commits / PR esperados |
| --- | --- | --- |
| Agustín Ugas | Infraestructura, Docker y Render | Dockerfile, `render.yaml`, deploy |
| Ariel Rios Tapia | Frontend y contenido | `src/app.js`, `src/styles.css`, `src/data.js` |
| Martín Caamaño Jofre | Calidad y CI | workflows, pruebas, ESLint |
| Diego Pérez | Documentación y demo | README, `docs/DEMO.md`, guion |
```

Y debajo de la tabla, fuera de ella:

```markdown
**Profesor:** Héctor Eduardo Cifuentes Mella
```

---

## 5. Paso a paso desde el navegador

### Ariel y Martín: ya tienen rama

1. Entra a <https://github.com/augas-tech/Cepa-Andina>
2. En el selector de rama (arriba a la izquierda), elige **tu rama**.
3. Abre `README.md` y pulsa el **lápiz**.
4. Haz el cambio exacto de la sección 3.
5. Pulsa **Commit changes**.
6. Elige **Commit directly to the `<tu-rama>` branch**.
7. Abre el PR con el enlace de la sección 6.

### Diego: aún no tiene rama

1. Entra al repo y selecciona la rama **`develop`**.
2. Abre `README.md` → lápiz.
3. Cambia la fila 4.
4. **Commit changes** → **Create a new branch for this commit and start a pull request**.
5. Nombre: `feature/readme-diego`.
6. En el PR, cambia la base a **`develop`**.

---

## 6. Abrir el PR (base: `develop`)

Enlaces directos:

- **Ariel:** <https://github.com/augas-tech/Cepa-Andina/compare/develop...feature/readme-arielrios?expand=1>
- **Martín:** <https://github.com/augas-tech/Cepa-Andina/compare/develop...feature/martin-readme-equipo?expand=1>
- **Diego:** después de crear su rama, GitHub le mostrará **Compare & pull request**.

Verifica siempre:

- **base:** `develop`
- **compare:** tu rama `feature/...`
- Título claro, por ejemplo: `docs: agrega a Ariel Rios al equipo`

> No abras el PR hacia `main`. Los PRs del equipo van a `develop`.

---

## 7. Qué pasa después

1. El **CI** corre solo en tu PR.
2. Agustín revisa y mergea a `develop`.
3. Al final se abre un único PR `develop` → `main`.
4. Ese PR lo aprueba **otro integrante** (no Agustín, que es el autor).
5. El merge dispara el **Deploy** y actualiza producción.

---

## 8. Reglas

- ❌ No hagas push a `main`.
- ❌ No hagas push a `develop`.
- ❌ No crees tu rama desde otra rama `feature/*`.
- ❌ No subas `node_modules/`, `dist/` ni `.env`.
- ✅ Un PR por persona.
- ✅ Si no alcanzas, avisa hoy.

---

## 9. Enlaces útiles

- Repositorio: <https://github.com/augas-tech/Cepa-Andina>
- Pull requests: <https://github.com/augas-tech/Cepa-Andina/pulls>
- Actions (CI/CD): <https://github.com/augas-tech/Cepa-Andina/actions>
- Producción: <https://cepa-andina-landing.onrender.com>
- Guion de demo: `docs/DEMO.md`
- Checklist de la pauta: `docs/CHECKLIST.md`

---

## 10. Ayuda rápida

| Problema | Solución |
| --- | --- |
| `docker: no se reconoce` | No instales nada. El CI hace el build. |
| No sé en qué rama estoy | Mira el selector arriba a la izquierda en GitHub. |
| Mi PR dice base `main` | Cámbiala a `develop` antes de crearlo. |
| El CI falla | Revisa el detalle en la pestaña **Checks**; avisa a Agustín. |
