# Multi-stage build: install packages, build Next.js (standalone), run a small image.

FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS build
WORKDIR /app
# The /api/* rewrite target is baked into the build (see next.config.ts).
ARG API_INTERNAL_URL=http://backend:8000
ENV API_INTERNAL_URL=$API_INTERNAL_URL \
    NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
# KEEP_ALIVE_TIMEOUT (ms, read by server.js): Node closes an idle connection
# after about 5 seconds, and a request sent at that moment fails with
# ECONNRESET. The same 65 seconds as Uvicorn in backend/start.sh (#222, #396).
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    KEEP_ALIVE_TIMEOUT=65000 \
    HOSTNAME=0.0.0.0 \
    PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
