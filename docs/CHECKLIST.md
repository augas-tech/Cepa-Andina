# Checklist de la pauta — Evaluación 2

Puntaje total: 100 puntos (85 grupales C1–C6 + 15 individuales C7). Este documento mapea cada criterio con la evidencia del repositorio y lo que falta hacer fuera de él (GitHub/Render).

## C1. Repositorio y flujo de ramas — 10 pts

| Nivel | Evidencia |
| --- | --- |
| Excelente (100 %) | `main` protegida con PR obligatorio, 1 aprobación y checks requeridos; rama `develop`/`feature/*`; README completo con ejecución, diagrama y URL; commits de todos. |

- [x] README con cómo ejecutar, diagrama Mermaid del pipeline y URLs.
- [x] Plantilla de pull request (`.github/pull_request_template.md`).
- [x] Estructura de proyecto y flujo de ramas documentados.
- [ ] Configurar la protección de `main` en GitHub (Settings → Branches/Rulesets).
- [ ] Agregar al profesor como colaborador de lectura.
- [ ] Asegurar commits o PR de cada integrante.
- [x] Repositorio publicado en <https://github.com/augas-tech/Cepa-Andina>.
- [ ] Confirmar la URL de producción en el README y en `PRODUCTION_URL`.

## C2. Contenedor Docker — 15 pts

| Nivel | Evidencia |
| --- | --- |
| Excelente (100 %) | Multi-stage, usuario no root, `.dockerignore`, imagen liviana; levanta con un comando. |

- [x] `Dockerfile` con etapa `build` (Node 22 Alpine) y etapa `runtime` (Nginx Alpine).
- [x] `USER 101` y base `nginx-unprivileged` (sin root).
- [x] `.dockerignore` excluye `node_modules`, tests, docs y archivos de Git.
- [x] `docker compose up --build` levanta en <http://localhost:8080>.
- [x] Healthcheck `/healthz`.
- [ ] Probar `docker compose up --build` en el computador de la demo (Docker Desktop).

## C3. Integración continua — 20 pts

| Nivel | Evidencia |
| --- | --- |
| Excelente (100 %) | Linter, al menos 3 pruebas, auditoría y build en cada PR; un check en rojo bloquea el merge. |

- [x] `.github/workflows/ci.yml` corre en cada PR a `main`.
- [x] ESLint (`npm run lint`).
- [x] 14 pruebas con Vitest (`npm test`).
- [x] `npm audit --audit-level=high`.
- [x] `docker build`.
- [x] Escaneo opcional con Trivy.
- [ ] Marcar el check de CI como **required** en la protección de `main`.
- [ ] Verificar que un PR con un error de lint o una prueba roja no permita mergear.

## C4. Despliegue continuo — 20 pts

| Nivel | Evidencia |
| --- | --- |
| Excelente (100 %) | Deploy automático al merge, URL pública con HTTPS, versión visible, secretos en GitHub Secrets y verificación posterior. |

- [x] `.github/workflows/deploy.yml` se dispara con push a `main`.
- [x] Deploy hook de Render (no pasos manuales).
- [x] URL pública HTTPS de `onrender.com`.
- [x] Versión visible en el pie (`version.json` + `RENDER_GIT_COMMIT`).
- [x] `RENDER_DEPLOY_HOOK_URL` en GitHub Secrets; `PRODUCTION_URL` como variable.
- [x] Verificación posterior con `scripts/verify-deploy.mjs`.
- [ ] Crear el servicio en Render y configurar el secret/variable.
- [ ] Confirmar que no haya secretos en el historial del repositorio.

## C5. Demostración en vivo — 15 pts

| Nivel | Evidencia |
| --- | --- |
| Excelente (100 %) | PR, CI en verde, aprobación, merge y deploy en vivo; el cambio se ve en producción dentro de los 10 minutos. |

- [x] Guion minuto a minuto en [`docs/DEMO.md`](DEMO.md).
- [x] Feature dummy de una línea en `src/data.js`.
- [x] Plan B documentado por si Render falla.
- [ ] Ensayar el flujo completo al menos una vez con el grupo.
- [ ] Abrir la URL antes de la demo para despertar el servicio Free.
- [ ] Confirmar quién aprueba el PR y quién expone cada bloque.

## C6. Coherencia con la Evaluación 1 — 5 pts

| Nivel | Evidencia |
| --- | --- |
| Excelente (100 %) | Explica cómo se relaciona con la arquitectura propuesta y justifica las diferencias. |

- [x] Sección “Relación con la Evaluación 1” en el README.
- [x] Tabla capa por capa (S3/CloudFront → contenedor Render; API/Lambda/DynamoDB fuera de alcance; región; SLA).
- [x] Justificación por costo, tiempo y alcance, y ruta de migración a ECS Fargate/App Runner.
- [x] Misma empresa, mismo contenido y misma separación frontend/backend.

## C7. Defensa individual — 15 pts

| Nivel | Evidencia |
| --- | --- |
| Excelente (100 %) | Explica con dominio el pipeline, el Dockerfile y su aporte; responde cualquier pregunta. |

- [x] Preguntas probables y respuestas en [`docs/DEMO.md`](DEMO.md).
- [x] Cada integrante tiene un rol y un archivo/etapa asignada.
- [ ] Cada integrante debe poder ejecutar el pipeline y explicar:
  - qué hace cada etapa de CI y qué bloquea el merge,
  - por qué el Dockerfile es multi-stage y por qué no corre como root,
  - cómo viaja el commit desde el PR hasta `version.json`,
  - dónde están los secretos y por qué no se versionan.

## Reglas de entrega

- [ ] Enlaces de repositorio y URL publicados en la plataforma del curso antes del **miércoles 9 de diciembre de 2026, 23:59 h**.
- [ ] No modificar `main` después de esa hora hasta la demostración.
- [ ] Declaración de uso de IA en el README (incluida).
- [ ] Asistencia de todo el grupo; la ausencia injustificada se califica con 1,0 individual.
- [ ] Si se usara AWS, configurar alarma de presupuesto y borrar recursos. En esta entrega no se usan recursos AWS.
