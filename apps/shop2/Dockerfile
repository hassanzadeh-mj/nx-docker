# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

COPY . .

RUN pnpm install

RUN pnpm nx sync

# Optional: override API URL at build (e.g. VITE_API_URL=https://api.example.com/api)
ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}

RUN pnpm nx build @org/shop2 --skip-nx-cache

# Run stage: nginx
FROM nginx:alpine AS runner

RUN addgroup --system --gid 1001 app
RUN adduser --system --uid 1001 app

COPY --from=builder /app/apps/shop2/dist /usr/share/nginx/html
COPY --from=builder /app/apps/shop2/nginx.conf /etc/nginx/conf.d/default.conf

RUN chown -R app:app /usr/share/nginx/html /var/cache/nginx /var/log/nginx /etc/nginx/conf.d
RUN touch /var/run/nginx.pid && chown app:app /var/run/nginx.pid

USER app

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
