# Cepa Andina — Landing en producción

Proyecto de la **Evaluación 2** de **INFO8002 · Computación en la Nube** (UTEM). Lleva a producción la landing de **Cepa Andina**, la empresa trabajada en la Evaluación 1, con un contenedor Docker y un pipeline de CI/CD en GitHub Actions que incluye linter, pruebas, auditoría de dependencias, build y despliegue verificado.

| Dato | Valor |
| --- | --- |
| Empresa | Cepa Andina — e-commerce de vinos chilenos |
| Repositorio | `https://github.com/augas-tech/Cepa-Andina` |
| URL de producción | `https://cepa-andina-landing.onrender.com` |
| Plataforma | Render (contenedor Docker, plan Free) + GitHub Actions |
| Integrantes | Agustín Ugas, Ariel Rios Tapia, Martín Caamaño Jofre y Diego Pérez |
| Profesor | Héctor Eduardo Cifuentes Mella |

## Integrantes y aportes

| Integrante | Rol principal | Aporte principal |
| --- | --- | --- |
| Agustín Ugas | Infraestructura, Docker y CD | `Dockerfile`, `render.yaml`, `docker/` y workflows de CI/CD |
| Ariel Rios Tapia | Verificación y documentación | Documentación del smoke test y revisión de PRs |
| Martín Caamaño Jofre | Documentación del proyecto | `README.md` (equipo y profesor) |
| Diego Pérez | Calidad y CI | `scripts/smoke-test.sh`, `docs/VERIFICACION.md` y pasos en CI/Deploy |

## Qué incluye

- Landing responsive de Cepa Andina: propuesta de valor, vinos, servicios, club, historia, contacto y versión desplegada en el pie.
- `Dockerfile` multi-stage: build con Node 22 Alpine y runtime con Nginx sin privilegios (UID 101), imagen liviana.
- `.dockerignore`, healthcheck, cabeceras de seguridad y `docker compose` para levantar con un comando.
- CI en cada pull request: `npm ci`, ESLint, 14 pruebas con Vitest, `npm audit --audit-level=high`, build de la imagen, smoke test del contenedor y escaneo opcional con Trivy.
- CD al mergear en `main`: smoke test del contenedor, deploy hook de Render y verificación de HTTPS, contenido y versión (`/version.json`) contra el commit desplegado.
- Smoke test reproducible en local (`npm run verify:image`) y en CI/Deploy, documentado en `docs/VERIFICACION.md`.
- Versión visible en el pie: Render inyecta `RENDER_GIT_COMMIT`, el entrypoint genera `version.json` y la landing lo muestra como `Versión v<commit>`.
- Documentación de flujo de ramas, protección de `main`, secretos, costos, relación con la Evaluación 1 y guion de la demo.

## Inicio rápido

### Opción A — Docker (la que se muestra en la demo)

Requisitos: Docker Desktop con Docker Compose.

```bash
docker compose up --build
```

Abrir <http://localhost:8080>. La landing se levanta con **un solo comando** y muestra `Versión vlocal` en el pie.

Para detener:

```bash
docker compose down
```

También se puede construir y ejecutar sin Compose:

```bash
docker build -t cepa-andina-landing .
docker run --rm -p 8080:8080 -e APP_VERSION=local cepa-andina-landing
```

### Opción B — Node.js (desarrollo)

Requisitos: Node.js 20 o superior.

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # genera dist/
npm run preview    # sirve dist/ en http://localhost:4173
```

### Calidad

```bash
npm run lint       # ESLint
npm test           # Vitest, 14 pruebas
npm audit --audit-level=high
```

### Verificación de imagen Docker (Smoke Test)

El proyecto incorpora un smoke test para comprobar que la imagen Docker no solo se construya correctamente, sino que también pueda ejecutarse y servir la landing.

#### Requisitos

- Docker Desktop instalado y en ejecución.
- Node.js 20 o superior.
- npm y `curl`.
- Una terminal que disponga de `sh` (por ejemplo, Git Bash en Windows).

#### Cómo ejecutar el smoke test

Desde la raíz del repositorio, ejecutar los siguientes comandos:

```bash
# Instalar dependencias
npm ci

# Construir la imagen Docker
docker build -t cepa-andina-landing:local .

# Ejecutar el smoke test
npm run verify:image
```

#### ¿Qué verifica?

El script `scripts/smoke-test.sh` comprueba:

1. **Disponibilidad:** el contenedor inicia correctamente y `/healthz` responde HTTP 200.
2. **Versión:** `/version.json` contiene la versión esperada (`local`).
3. **Contenido:** la página principal responde y contiene el texto "Cepa Andina".
4. **Seguridad:** el contenedor utiliza el usuario 101, evitando ejecutar Nginx como root.

Si todas las comprobaciones son exitosas, se muestra un mensaje indicando que el smoke test terminó correctamente.

El contenedor temporal se elimina automáticamente al finalizar la prueba.

Para más detalles sobre la verificación, consultar [docs/VERIFICACION.md](docs/VERIFICACION.md).



## Estructura del repositorio

```text
.
├── .github/
│   ├── workflows/
│   │   ├── ci.yml              # CI en cada pull request
│   │   └── deploy.yml          # CD al mergear en main
│   └── pull_request_template.md
├── docker/
│   ├── entrypoint.sh           # genera version.json con el commit
│   └── nginx.conf              # Nginx sin root, CSP, healthcheck
├── docs/
│   ├── DEMO.md                 # guion de la demostración de 10 minutos
│   ├── CHECKLIST.md            # mapeo contra la pauta C1–C7
│   └── VERIFICACION.md         # smoke test del contenedor
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── version.json            # valor "dev"; el contenedor lo reemplaza
├── scripts/
│   ├── verify-deploy.mjs       # verificación posterior al deploy
│   └── smoke-test.sh           # smoke test del contenedor
├── src/
│   ├── app.js                  # render de la landing e interacciones
│   ├── data.js                 # contenido de Cepa Andina
│   ├── main.js                 # punto de entrada
│   ├── styles.css              # diseño responsive
│   ├── validation.js           # validación pura del formulario
│   └── version.js              # lectura y formato de la versión
├── tests/                      # pruebas de app, validación y versión
├── Dockerfile
├── docker-compose.yml
├── eslint.config.js
├── index.html
├── package.json
├── render.yaml
├── vite.config.js
└── vitest.config.js
```

## Pipeline de CI/CD

```mermaid
flowchart LR
  subgraph PR["Pull request hacia main o develop"]
    A[Checkout] --> B[npm ci]
    B --> C[ESLint]
    C --> D[Vitest · 14 pruebas]
    D --> E[npm audit --audit-level=high]
    E --> F[docker build]
    F --> G[Smoke test del contenedor]
    G --> H[Trivy · opcional]
  end

  PR -->|"checks verdes + 1 aprobación"| I[Merge a main]
  I --> J[GitHub Actions · Deploy]
  J --> K[Smoke test del contenedor]
  K --> L[Deploy hook de Render]
  L --> M[Build Docker y arranque Nginx]
  M --> N["verify-deploy.mjs: HTTPS + HTML + /version.json == commit"]
```

### CI — `.github/workflows/ci.yml`

Se ejecuta en cada `pull_request` hacia `main` o `develop` (y manualmente con `workflow_dispatch`). Corre, en orden:

1. `npm ci` para una instalación reproducible.
2. `npm run lint` con ESLint; cualquier error rompe el check.
3. `npm test` con Vitest; 14 pruebas en 3 archivos.
4. `npm audit --audit-level=high`; una vulnerabilidad alta o crítica rompe el check.
5. `docker build` para comprobar que el Dockerfile funciona.
6. `scripts/smoke-test.sh` sobre la imagen: healthcheck, versión, contenido y usuario no root.
7. Escaneo opcional con Trivy (`continue-on-error: true`, no bloquea la nota).

Un check en rojo **impide el merge** porque `main` exige el check de CI y una aprobación. Ver [Protección de `main`](#protección-de-main).

### CD — `.github/workflows/deploy.yml`

Se ejecuta en cada push a `main` (es decir, después de un merge). Vuelve a correr lint, pruebas, auditoría, build y smoke test como defensa, dispara el **deploy hook** de Render y espera hasta 10 minutos a que:

- `https://<url>/version.json` responda con el commit que disparó el pipeline.
- La página principal responda HTTP 200 y contenga “Cepa Andina”.

Si la verificación falla, el workflow queda en rojo. El deploy de Render ya se habrá ejecutado, pero el equipo se entera de inmediato.

### Versión visible (C4)

`docker/entrypoint.sh` se ejecuta al arrancar el contenedor:

```sh
version="${APP_VERSION:-${RENDER_GIT_COMMIT:-dev}}"
printf '{"version":"%s"}\n' "$version" > /usr/share/nginx/html/version.json
```

- En Render, `RENDER_GIT_COMMIT` es el SHA del commit desplegado.
- En local, `APP_VERSION=local` (definido en `docker-compose.yml`).
- El pie muestra `Versión v<primeros 7 caracteres>` y el `title` guarda el SHA completo.
- `version.json` se sirve con `Cache-Control: no-store`, para que la verificación no lea una versión antigua.

## Flujo de ramas y protección de `main`

Regla del curso: **nada de push directo a `main`**. El trabajo se hace en `develop` o en ramas `feature/*`.

```text
main        ●────────●────────●────────●   (solo merges de PR)
             \      /        /        /
develop       ●────●────●───●────●───●
               \  /      \ /
feature/*       ●─●        ●
```

Flujo recomendado:

```bash
git switch main
git pull origin main
git switch -c develop      # una sola vez
git switch -c feature/nueva-seccion
# ... cambios ...
git add .
git commit -m "feat: agrega sección de catas"
git push -u origin feature/nueva-seccion
# Abrir PR feature/nueva-seccion -> develop (o develop -> main para entregar)
```

### Protección de `main` (GitHub)

En **Settings → Branches → Add branch protection rule** (o **Rulesets**):

- Branch name pattern: `main`.
- ✅ Require a pull request before merging.
- ✅ Require approvals: **1**.
- ✅ Dismiss stale approvals when new commits are pushed (recomendado).
- ✅ Require status checks to pass before merging.
- ✅ Require branches to be up to date before merging.
- Seleccionar el check del workflow **CI**, job `Lint, tests, audit y build` (puede aparecer como `CI / Lint, tests, audit y build`).
- ✅ Do not allow bypassing the above settings (si la cuenta lo permite).
- ❌ Allow force pushes y ❌ Allow deletions.

Además, en **Settings → Collaborators**, agregar al profesor con acceso de **lectura**.

## Repositorio en GitHub

El proyecto ya está publicado en <https://github.com/augas-tech/Cepa-Andina> (rama `main`). Para trabajar desde otro computador:

```bash
git clone https://github.com/augas-tech/Cepa-Andina.git
cd Cepa-Andina
npm ci
```

Para crear la rama de desarrollo y empezar a trabajar:

```bash
git switch -c develop
git push -u origin develop
```

Luego:

1. Configurar la protección de `main` (sección siguiente).
2. Agregar al profesor como colaborador de **lectura**.
3. Crear el servicio en Render y configurar los secretos.
4. Confirmar la URL de Render en este README.
5. Hacer que cada integrante trabaje en su propia rama `feature/*` y abra PR.

## Puesta en producción en Render

El repo incluye `render.yaml` (Blueprint). La cuenta gratuita de Render permite un web service Docker con HTTPS y URL pública.

### 1. Crear el servicio

**Opción blueprint (recomendada):**

1. Render Dashboard → **New → Blueprint**.
2. Conectar el repositorio de GitHub.
3. Render lee `render.yaml` y crea `cepa-andina-landing` en la región Oregon, plan Free, con `autoDeploy: false` y healthcheck `/healthz`.
4. Confirmar el deploy inicial.

**Opción manual:**

1. **New → Web Service** → conectar el repo.
2. Runtime **Docker**, branch `main`, Dockerfile `./Dockerfile`, región Oregon, plan **Free**.
3. Health Check Path: `/healthz`.
4. **Auto-Deploy: No** (el CD lo maneja GitHub Actions).
5. Variable de entorno `PORT=8080` (Nginx escucha en ese puerto; Render usa 10000 por defecto).
6. Crear el servicio.

### 2. Conectar GitHub Actions con Render

En Render → servicio → **Settings → Deploy Hook**: copiar la URL.

En GitHub → repo → **Settings → Secrets and variables → Actions**:

- **Secret** `RENDER_DEPLOY_HOOK_URL`: URL del deploy hook. Nunca se escribe en el repositorio.
- **Variable** `PRODUCTION_URL`: URL pública, por ejemplo `https://cepa-andina-landing.onrender.com`.

El workflow falla con un mensaje claro si falta cualquiera de los dos.

### 3. Primer deploy

Hacer merge de un PR a `main` (o ejecutar **Actions → Deploy → Run workflow**). El workflow:

1. valida calidad,
2. dispara Render,
3. espera a que `version.json` coincida con el commit,
4. confirma que la landing responde.

### 4. Verificación manual

```bash
curl -i https://cepa-andina-landing.onrender.com/healthz
curl -s https://cepa-andina-landing.onrender.com/version.json
```

El `version` debe coincidir con el SHA del último commit en `main`.

> **Nota sobre el plan Free:** el servicio se suspende tras un periodo de inactividad y la primera petición puede tardar ~50 segundos. Antes de la demo, abrir la URL para “despertarlo”. Si Render está caído por causas externas, la pauta permite mostrar el registro de una ejecución anterior exitosa (C5 máximo Bueno).

## Relación con la Evaluación 1 (C6)

En la Evaluación 1 se propuso para Cepa Andina una arquitectura **serverless en AWS sa-east-1**:

- Frontend estático en **Amazon S3 + CloudFront**.
- API en **API Gateway + Lambda**.
- Datos en **DynamoDB On-demand**.
- Pagos con **Webpay/Transbank** y correos con **Amazon SES**.

La Evaluación 2 solo pide publicar la **landing** con un contenedor y CI/CD. Por eso:

| Capa de la Evaluación 1 | En la Evaluación 2 | Justificación |
| --- | --- | --- |
| Frontend S3 + CloudFront | Contenedor Nginx en Render | Permite cumplir el requisito explícito de contenedor y usar una capa gratuita con HTTPS sin abrir una cuenta AWS ni configurar certificados y distribución. |
| API + Lambda + DynamoDB | No implementadas | La pauta de la Evaluación 2 pide una landing simple (nombre, propuesta de valor, servicios y contacto), no el checkout completo. Se mantiene el mismo contenido y la misma separación frontend/backend. |
| Región sa-east-1 | Región Oregon de Render | Render no tiene región en Sudamérica. Para una landing académica la latencia es aceptable; la arquitectura completa seguiría en AWS. |
| Alta disponibilidad multi-AZ y SLA 99,9 % | Plan Free de Render, sin SLA | Se prioriza costo cero y tiempo de implementación para la evaluación. Es una diferencia consciente, documentada y acotada al alcance de esta entrega. |

**Si hubiera que llevar esta landing a AWS** respetando la arquitectura original, el paso natural sería mover el mismo contenedor a **ECS Fargate** detrás de un **Application Load Balancer** y **CloudFront**, o a **App Runner**, manteniendo S3 para assets y la API serverless. El `Dockerfile` es portable y no depende de Render, por lo que la migración no exige reescribir la aplicación.

## Costos (capas gratuitas)

| Recurso | Costo mensual |
| --- | --- |
| Render Web Service (Docker, plan Free) | USD 0 |
| GitHub Actions (repo público) | USD 0 |
| GitHub Secrets / variables | USD 0 |
| Dominio `*.onrender.com` con HTTPS | USD 0 |
| **Total** | **USD 0** |

No se crean recursos AWS, por lo que no se requiere alarma de presupuesto de AWS. Si el repo fuera privado, GitHub incluye 2.000 minutos de Actions al mes; cada ejecución de este pipeline tarda pocos minutos. La cuenta Free de Render no genera cobros automáticos.

## Seguridad

- **Secretos:** solo en GitHub Secrets (`RENDER_DEPLOY_HOOK_URL`) y en Render. No hay tokens, claves ni `.env` en el repositorio.
- **Contenedor:** usuario no root (UID 101), imagen `nginx-unprivileged`, solo se copia `dist/` a la imagen final, `.dockerignore` reduce el contexto.
- **Cabeceras:** CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` y `Permissions-Policy`.
- **Dependencias:** `npm ci` reproducible y `npm audit --audit-level=high` en cada PR.
- **Datos:** la landing no procesa pagos ni almacena datos personales; el formulario es una demostración de validación en el cliente. En producción real se conectaría a la API de la Evaluación 1 y se aplicaría la Ley 21.719.
- **Rama principal:** protegida, con PR, aprobación y checks obligatorios.

## Demostración en vivo

El guion minuto a minuto está en [`docs/DEMO.md`](docs/DEMO.md). Resumen:

1. Mostrar la landing y la versión en el pie.
2. Crear una rama `feature/banner-demo`, cambiar el aviso en `src/data.js`.
3. Commit, push y abrir PR hacia `main`.
4. Mostrar CI en verde (lint, 14 pruebas, auditoría, build y smoke test).
5. Pedir aprobación a otro integrante y mergear.
6. Mostrar el workflow **Deploy** y la versión nueva en producción.
7. Cerrar con costos y mejoras.

## Uso de IA

Se utilizó inteligencia artificial como apoyo para estructurar el proyecto, generar el código base de la landing y redactar documentación. Cada integrante debe poder explicar el Dockerfile, el pipeline y su aporte individual; el código y las decisiones fueron revisados por el grupo.

## Solución de problemas

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| El primer acceso tarda ~50 s | Render Free suspendió el servicio | Abrir la URL antes de la demo; es comportamiento esperado del plan gratuito. |
| Render dice que el nombre ya está tomado | El subdominio `cepa-andina-landing` no está disponible | Cambiar `name` en `render.yaml` o el nombre del servicio manual, y actualizar `PRODUCTION_URL` y este README. |
| Deploy falla con “Falta RENDER_DEPLOY_HOOK_URL” | Secret no configurado | Agregar el secret en GitHub → Settings → Secrets and variables → Actions. |
| Deploy falla con “Falta PRODUCTION_URL” | Variable no configurada | Crear la variable de repositorio con la URL pública. |
| `version.json` no coincide | Render aún está construyendo o el hook apuntó a otro commit | Revisar el log de Render y volver a ejecutar el workflow. |
| `docker compose up` falla en Windows por CRLF | Script con saltos de línea Windows | El Dockerfile ejecuta `sed` para normalizar; verificar que `.gitattributes` esté versionado. |
| El puerto 8080 está ocupado | Otro proceso local | Cambiar `ports` en `docker-compose.yml` o detener el proceso. |

## Enlaces y pendientes de entrega

- [x] Publicar el repositorio en <https://github.com/augas-tech/Cepa-Andina>.
- [x] Confirmar la URL de producción en Render.
- [x] Integrantes con commits/PR propios y tabla actualizada.
- [x] Proteger `main` con PR, 1 aprobación y checks obligatorios.
- [x] Repositorio público: el profesor accede sin invitación.
- [x] Configurar `RENDER_DEPLOY_HOOK_URL` y `PRODUCTION_URL`.
- [x] Verificar el deploy completo y la versión en producción.
- [ ] Ensayar la demo completa antes del 10 de diciembre.
- [ ] Publicar el repositorio y la URL en la plataforma del curso antes del miércoles 9 de diciembre de 2026, 23:59 h.

## Referencias

- Evaluación 2, INFO8002 · Computación en la Nube, UTEM, 2026.
- [Docker — multi-stage builds](https://docs.docker.com/build/building/multi-stage/)
- [nginx-unprivileged](https://github.com/nginxinc/docker-nginx-unprivileged)
- [GitHub Actions — workflow syntax](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions)
- [Render — Docker deploys](https://render.com/docs/docker) y [deploy hooks](https://render.com/docs/deploy-hooks)
- [Vitest](https://vitest.dev/) y [ESLint](https://eslint.org/)
