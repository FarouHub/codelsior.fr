FROM node:24-alpine AS build
WORKDIR /app
RUN corepack enable
# pnpm-workspace.yaml porte les overrides de sécurité et les scripts autorisés.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM nginx:alpine AS web
# Correctifs de sécurité Alpine publiés depuis la sortie de l'image nginx.
RUN apk upgrade --no-cache
COPY --from=build /app/dist /usr/share/nginx/html
