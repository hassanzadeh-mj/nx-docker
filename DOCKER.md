# اجرای پروژه با Docker

## خلاصهٔ وضعیت

| سرویس | پورت host | آدرس دسترسی | توضیح |
|--------|-----------|-------------|--------|
| API    | 3333      | http://localhost:3333 | Express؛ healthcheck دارد |
| Shop   | 4200      | http://localhost:4200 | Vite build + nginx روی 80 → مپ به 4200 |
| Shop2  | 4201      | http://localhost:4201 | همان الگو، پورت 4201 |

فرانت‌ها از **مرورگر (روی host)** به `http://localhost:3333/api` درخواست می‌زنند. با مپ شدن پورت 3333 برای سرویس api، همین آدرس بدون تغییر کار می‌کند.

## دستورات

```bash
# ساخت و بالا آوردن همه سرویس‌ها
docker compose up --build

# فقط ساخت ایمیج‌ها
docker compose build

# اجرا در پس‌زمینه
docker compose up -d --build

# توقف
docker compose down
```

ترتیب بالا آوردن: ابتدا **api** (با healthcheck)، پس از سالم بودن api، **shop** و **shop2** به‌صورت موازی بالا می‌آیند (`depends_on: api, condition: service_healthy`).

## ساختار Docker

- **api**: `apps/api/Dockerfile` — multi-stage، خروجی در `node:22-alpine` با کاربر غیر root.
- **shop** / **shop2**: هر کدام یک Dockerfile در `apps/shop/Dockerfile` و `apps/shop2/Dockerfile` — مرحلهٔ build با `pnpm nx build`، مرحلهٔ run با **nginx** روی پورت 80 داخل کانتینر؛ در compose پورت کانتینر (80) به 4200 و 4201 روی host مپ شده است.

## متغیر محیط API (اختیاری)

مقدار پیش‌فرض در کد: `http://localhost:3333/api` (در `libs/shop/data` از `API_URL` / `VITE_API_URL` استفاده می‌شود). برای لوکال با همین compose نیازی به تغییر نیست.

برای محیط‌های دیگر (staging/production) می‌توانی در زمان build آدرس API را عوض کنی:

```bash
VITE_API_URL=https://api.example.com/api docker compose build shop shop2
# یا در .env:
# VITE_API_URL=https://api.example.com/api
```

در `docker-compose.yml` برای سرویس‌های shop و shop2 از `args: VITE_API_URL: ${VITE_API_URL:-}` استفاده شده و در هر دو Dockerfile فرانت، `ARG VITE_API_URL` و `ENV VITE_API_URL` قبل از `pnpm nx build` قرار دارد.

## امنیت و بهینه

- **.dockerignore**: `node_modules`، `.nx/cache`، `.pnpm-store`، `dist`، فایل‌های تست و لاگ نادیده گرفته شده‌اند تا build سبک و سریع باشد.
- کانتینرها با کاربر غیر root اجرا می‌شوند: api با `apiuser`، فرانت‌ها با کاربر `app`.
- **healthcheck** فقط برای api تعریف شده تا وابستگی `depends_on` معنی‌دار باشد؛ در صورت تمایل می‌توان برای nginx هم healthcheck اضافه کرد.
