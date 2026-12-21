FROM node:26-alpine@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33 AS build
WORKDIR /app

COPY . .
RUN npm ci
WORKDIR /app/examples/vite-demo
RUN npm ci
RUN npm run build

FROM nginx/nginx-unprivileged:alpine@sha256:7ed6972cf804e680256d3dabe6e60e74eb47ea5ca385e9bb82e49d534cc9d6c5
COPY --from=build /app/examples/vite-demo/dist /usr/share/nginx/html
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
USER 101
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
