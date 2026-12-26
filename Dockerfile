FROM node:24-bookworm-slim AS build
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -r /var/lib/apt/lists/*
COPY package*.json ./
RUN npm ci --ignore-scripts
COPY . .
RUN npm run api:build

FROM build AS migrate
USER node
CMD ["npm","run","db:migrate"]

FROM build AS runtime-deps
RUN npm prune --omit=dev --ignore-scripts

FROM node:24-bookworm-slim AS api
WORKDIR /app
COPY --from=runtime-deps /app/node_modules ./node_modules
COPY --from=build /app/build ./build
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3100
USER node
CMD ["node","build/api.mjs"]

FROM build AS frontend
RUN npm run build

FROM caddy:2-alpine AS web
COPY --from=frontend /app/dist /srv
COPY Caddyfile /etc/caddy/Caddyfile

# Single-service hosts build the last stage. Keep Prisma CLI for startup migrations.
FROM migrate AS render
ENV NODE_ENV=production HOST=0.0.0.0
CMD ["sh", "-c", "npm run db:migrate && exec node build/api.mjs"]
