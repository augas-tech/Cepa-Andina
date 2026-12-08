## Qué cambia este PR

<!-- Explica el cambio en 1–3 líneas. -->

## Checklist

> **No necesitas instalar Docker ni Node.** El CI ejecuta `npm ci`, lint, las 14 pruebas, `npm audit` y `docker build`. Marca solo lo que corresponda; el CI es la evidencia.

- [ ] El cambio está en una rama `feature/*` o `develop`, no en `main`.
- [ ] `npm run lint` pasa (local o en el CI).
- [ ] `npm test` pasa (14 pruebas; local o en el CI).
- [ ] `npm audit --audit-level=high` no reporta vulnerabilidades altas/críticas.
- [ ] El build de la imagen Docker pasa en el CI. **No necesitas Docker instalado localmente.**
- [ ] Actualicé la documentación si corresponde.
- [ ] No incluí secretos, tokens ni archivos `.env`.

## Evidencia

<!-- Captura del CI en verde, salida de pruebas o enlace al deploy, si aplica. -->
