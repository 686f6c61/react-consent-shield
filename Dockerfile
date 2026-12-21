FROM node:22-alpine AS build
WORKDIR /app

# Build-time secrets / public identifiers (DSN de GlitchTip, etc.).
# Se reciben desde Coolify como build args y se exportan al entorno
# para que Vite los inline en el bundle estatico del demo.
ARG VITE_GLITCHTIP_DSN
ENV VITE_GLITCHTIP_DSN=$VITE_GLITCHTIP_DSN

COPY . .
RUN npm install
RUN npm run build
WORKDIR /app/examples/vite-demo
RUN npm install
RUN npm run build

FROM nginxinc/nginx-unprivileged:alpine

# The unprivileged image runs as uid 101. Copy as root so ownership and
# read bits can be set explicitly for the nginx user.
USER root
COPY --from=build --chown=101:101 /app/examples/vite-demo/dist /usr/share/nginx/html
COPY --chown=101:101 nginx/default.conf /etc/nginx/conf.d/default.conf
RUN chmod -R a+rX /usr/share/nginx/html \
 && chmod a+r /etc/nginx/conf.d/default.conf
USER 101

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
