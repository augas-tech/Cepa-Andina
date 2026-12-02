# Guion de la demostración en vivo — 10 minutos

> Evaluación: jueves 10 de diciembre de 2026. Máximo 10 minutos; al minuto 11 se detiene.
> Antes de empezar: abrir la URL de producción para despertar el servicio Free de Render, tener GitHub y la landing en pestañas separadas, y confirmar que `main` está protegida.

## Preparación (antes de la evaluación)

1. Verificar que el último deploy está en verde y que el pie muestra la versión del commit de `main`.
2. Abrir en pestañas:
   - Landing de producción.
   - Repositorio en GitHub → **Actions**.
   - Repositorio → **Pull requests**.
   - `Dockerfile` y `.github/workflows/ci.yml` para explicar.
3. Tener a mano otro integrante con permisos para aprobar el PR (no puede aprobar el autor).
4. Confirmar que el feature dummy es visible: cambiar el texto del aviso superior en `src/data.js`.

## Cambio dummy sugerido

En `src/data.js`, cambiar:

```js
export const announcement =
  'CyberDay Cepa Andina: envío gratis en compras sobre $50.000 y 15% de descuento con el código ANDINA15.';
```

por:

```js
export const announcement =
  'Demo en vivo · Envío gratis en tu primera compra con el código BIENVENIDO.';
```

Es un cambio pequeño, visible y de una sola línea: ideal para demostrar el flujo completo sin riesgo.

## Minuto a minuto

| Min | Bloque | Qué hacer / qué decir |
| --- | --- | --- |
| 0:00–1:00 | Contexto | Presentar Cepa Andina, la URL de producción y el diagrama del pipeline. Mencionar que la Evaluación 2 convierte la landing de la Evaluación 1 en un contenedor con CI/CD. |
| 1:00–2:30 | Repositorio | Mostrar `main` protegida, la rama `develop`/`feature/*`, la estructura del proyecto, el `Dockerfile` multi-stage y el usuario no root. Explicar `.dockerignore` y la imagen final con Nginx. |
| 2:30–4:00 | Cambio y PR | Crear la rama, editar `src/data.js`, commit y push. Abrir el PR hacia `main` y mostrar la plantilla completada. |
| 4:00–6:00 | CI en vivo | Mostrar cómo corre GitHub Actions: `npm ci` → ESLint → 14 pruebas → `npm audit` → `docker build`. Explicar qué bloquea el merge y leer el resultado de cada etapa. |
| 6:00–7:00 | Aprobación y merge | Pedir a otro integrante que revise y apruebe. Mostrar que el botón de merge se habilita solo con checks verdes y aprobación. Mergear. |
| 7:00–9:00 | Despliegue | Abrir **Actions → Deploy**: build, deploy hook de Render, verificación de `version.json` contra el commit. Refrescar la landing y mostrar el aviso nuevo y la versión nueva en el pie. |
| 9:00–10:00 | Cierre | Costo (USD 0 en capas gratuitas), relación con la arquitectura AWS de la Evaluación 1 y una mejora futura (por ejemplo, mover el contenedor a ECS Fargate + CloudFront o conectar el formulario a la API). |

## Comandos de la demo

```bash
git switch main
git pull origin main
git switch -c feature/banner-demo

# Editar src/data.js con el nuevo announcement

npm run lint
npm test
git add src/data.js
git commit -m "feat: agrega banner de demostración en vivo"
git push -u origin feature/banner-demo
```

Luego, en GitHub: **Compare & pull request** → completar la plantilla → **Create pull request**.

Después de la aprobación y el merge, el workflow **Deploy** se ejecuta solo. La verificación consulta:

```bash
curl -s https://cepa-andina-landing.onrender.com/version.json
```

El valor debe coincidir con el SHA del commit mergeado. En el pie se ve `Versión v<7 caracteres>`.

## Plan B si Render falla

La pauta permite evaluar C5 como máximo en **Bueno** si la plataforma falla por causas externas. En ese caso:

1. Mostrar el registro de una ejecución anterior exitosa del workflow **Deploy** (Actions → run en verde).
2. Mostrar el `version.json` y la landing ya desplegada con la versión anterior.
3. Explicar el mecanismo de deploy hook y la verificación automática.
4. No improvisar cambios en `main` ni desactivar la protección.

## Preguntas probables del profesor

- **¿Por qué Render y no AWS?** Porque la Evaluación 2 exige un contenedor y una capa gratuita con HTTPS; Render Free permite cumplirlo sin abrir cuenta AWS ni pagar un ALB. La relación con la arquitectura original está justificada en el README (C6). El Dockerfile es portable a ECS Fargate o App Runner.
- **¿Qué pasa si un check está en rojo?** La protección de `main` exige el check de CI y una aprobación; el merge queda bloqueado.
- **¿Dónde están los secretos?** Solo en GitHub Secrets (`RENDER_DEPLOY_HOOK_URL`) y en Render. El repo no contiene tokens ni `.env`.
- **¿Cómo se ve la versión desplegada?** El entrypoint escribe `version.json` con `RENDER_GIT_COMMIT`; la landing lo lee y lo muestra en el pie, y el workflow verifica que coincida con el commit.
- **¿El contenedor corre como root?** No: la imagen `nginx-unprivileged` usa UID 101 y el `Dockerfile` declara `USER 101`.
- **¿Qué prueba el pipeline?** 14 pruebas: render de la landing, formulario, menú móvil, validación, formato de versión y fallback si `version.json` falla.
- **¿Cuánto cuesta?** USD 0 en Render Free, GitHub Actions y HTTPS de `onrender.com`. No hay recursos AWS.
