# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

COPY . .

# pnpm needs workspace definition; Nx in Docker runs without daemon
ENV NX_DAEMON=false

# Lockfile may be out of sync with workspace packages; allow install to resolve
RUN pnpm install

RUN pnpm nx sync

RUN pnpm nx build @org/api --skip-nx-cache

# Run stage
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3333

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 apiuser

COPY --from=builder --chown=apiuser:nodejs /app/apps/api/dist ./dist

USER apiuser

EXPOSE 3333

CMD ["node", "dist/main.js"]
