<img src=".github/screenshot-v2.png" width="100%" alt="Mohamed Elhouni portfolio" />

# Portfolio v2

My personal website, with a small admin panel to manage projects.

**Stack:** Laravel 13 · React 19 · Inertia 3 · TypeScript · Tailwind CSS 4

## What's inside

**Public site**

- One page home: hero, selected work as an open book that turns its pages, services, journey, stack and contact.
- Every project has its own page, loaded from the database.
- Smooth scrolling with Lenis, scroll and page turn animations with GSAP and ScrollTrigger.
- Works on phones: the book turns into a swipeable deck of cards.
- Error pages (404, 500 and the rest) in the same style as the site.

**Admin**

- Login with Fortify: two factor auth and passkeys. Registration is closed.
- Add, edit and order projects from `/admin/projects`.

**Under the hood**

- Inertia connects Laravel and React, so there's no separate API.
- Wayfinder generates typed routes for the frontend.
- Security headers on every response (CSP, HSTS, frame and referrer rules).
- Brand icons from simple-icons, UI icons from lucide-react.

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
