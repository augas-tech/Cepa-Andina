# Verificación del contenedor (smoke test)

El pipeline ya construía la imagen con `docker build`, pero un build exitoso no
garantiza que el contenedor arranque ni que Nginx sirva la landing. Este aporte
agrega una prueba de humo que se ejecuta sobre la imagen recién construida.

## Qué verifica

`scripts/smoke-test.sh` levanta la imagen en un contenedor temporal y comprueba:

1. **Arranque y salud:** `/healthz` responde HTTP 200 dentro de 30 segundos.
2. **Versión inyectada:** `/version.json` contiene exactamente `APP_VERSION`.
3. **Contenido:** la página principal responde y contiene “Cepa Andina”.
4. **Usuario no root:** el contenedor declara `USER=101` (o `101:101`), tal como
   exige la buena práctica del Dockerfile.

Si algo falla, el script muestra los logs del contenedor y termina con código 1,
por lo que el check de GitHub Actions queda en rojo y bloquea el merge.

## Dónde corre

| Workflow | Momento | Efecto |
| --- | --- | --- |
| `.github/workflows/ci.yml` | Después de `docker build` en cada PR | Impide mergear una imagen que no arranca o no sirve la landing. |
| `.github/workflows/deploy.yml` | Después de `docker build`, antes del deploy hook | Evita disparar Render con una imagen rota. |

El escaneo con Trivy sigue siendo opcional y no bloqueante; el smoke test sí
bloquea porque valida el comportamiento real del contenedor.

## Cómo ejecutarlo localmente

Primero construir la imagen local:

```bash
docker build -t cepa-andina-landing:local .
```

Luego ejecutar el smoke test:

```bash
npm run verify:image
```

O directamente, indicando imagen, versión y puerto:

```bash
sh scripts/smoke-test.sh cepa-andina-landing:local local 8080
```

El contenedor se elimina automáticamente al terminar, incluso si la prueba falla.

## Relación con la pauta

- **C2 (Docker):** comprueba en ejecución el usuario no root y que la imagen
  liviana efectivamente sirve la landing.
- **C3 (CI):** agrega una etapa de verificación real al pipeline, no solo build.
- **C4 (CD):** el deploy se dispara únicamente si la imagen pasa el smoke test.
- **C7 (defensa individual):** permite explicar qué hace cada etapa del
  pipeline y por qué un build verde no basta.
