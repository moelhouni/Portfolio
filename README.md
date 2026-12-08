<img src=".github/screenshot.png" width="100%" alt="Mohamed Elhouni portfolio" />

# Portfolio

My personal website, in English and Arabic, with a small admin panel to manage projects.

**Stack:** Laravel 13 · React 19 · Inertia 3 · TypeScript · Tailwind CSS 4

## Run locally

```bash
composer setup
php artisan db:seed
composer dev
```

Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` before seeding to log in at `/login`.

## Checks

```bash
composer ci:check
```

Runs formatting, lint, types, Pint, PHPStan and the tests, the same as CI.

## Deploy

See [DEPLOYMENT.md](DEPLOYMENT.md) for the environment variables, deploy commands and security headers.

## License

© 2026 Mohamed Elhouni. All rights reserved. See [LICENSE](LICENSE).
