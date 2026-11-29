<img src="public/og-image.png" width="100%" alt="Mohamed Elhouni" />

# Portfolio

My personal website, in English and Arabic, with a small admin panel to manage projects.

**Stack:** Laravel 13 · React 19 · Inertia 3 · TypeScript · Tailwind CSS 4

## Run locally

```bash
composer setup
php artisan db:seed
composer dev
```

Open http://localhost:8000. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` before seeding to log in at `/login`.

## Deploy

See [DEPLOYMENT.md](DEPLOYMENT.md).
