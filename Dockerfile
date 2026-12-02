# syntax=docker/dockerfile:1

# ---------- Etapa 1: build de la landing con Node ----------
FROM node:22-alpine AS build

WORKDIR /app

# Copiar primero los manifiestos para aprovechar la caché de capas.
COPY package.json package-lock.json ./
RUN npm ci

COPY index.html vite.config.js ./
COPY public ./public
COPY src ./src

RUN npm run build


# ---------- Etapa 2: runtime liviano con Nginx sin privilegios ----------
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime

LABEL org.opencontainers.image.title="cepa-andina-landing" \
      org.opencontainers.image.description="Landing de Cepa Andina servida por Nginx" \
      org.opencontainers.image.source="https://github.com/augas-tech/Cepa-Andina"

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build --chown=101:101 /app/dist /usr/share/nginx/html
COPY --chown=101:101 docker/entrypoint.sh /usr/local/bin/entrypoint.sh

# Ajustes de permisos en build; el proceso final corre como UID 101 (no root).
USER root
RUN sed -i 's/\r$//' /usr/local/bin/entrypoint.sh \
    && chmod 0555 /usr/local/bin/entrypoint.sh \
    && chown -R 101:101 /usr/share/nginx/html

# La imagen nginx-unprivileged corre con UID/GID 101 (no root).
USER 101

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz >/dev/null || exit 1

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
