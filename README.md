<img src=".github/hero.png" width="100%" alt="Mohamed Elhouni portfolio" />

# Portfolio v2

My personal website, with a small admin panel to manage projects.

**Stack:** Laravel 13 · React 19 · Inertia 3 · TypeScript · Tailwind CSS 4

## What's inside

**Public site**

- One page home: hero, selected work, services, journey, GitHub activity, stack and contact.
- Hero: a black and white photo with the name over it. The name changes colour with what is behind it and opens to the sides on scroll.
- Selected work as a moving corridor of project covers. Hover shows a preview, click opens a case sheet with the problem, role, challenge and result.
- GitHub contributions drawn as a skyline, pulled from the GitHub API.
- English and Arabic, with full right to left layout.
- Smooth scrolling with Lenis, scroll animations with GSAP and ScrollTrigger.
- Works on phones and tablets.
- Every project also has its own page, loaded from the database.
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

Set these in `.env` before seeding:

| Key                                 | What it is for                                                     |
| ----------------------------------- | ------------------------------------------------------------------ |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`     | The admin account, to log in at `/login`                           |
| `GITHUB_USERNAME`, `GITHUB_TOKEN`   | The contributions skyline (optional, the section hides without it) |
| `CONTACT_EMAIL`, `CONTACT_WHATSAPP` | The contact buttons                                                |

The opening intro animation is off. Set `SHOW_INTRO` to `true` in `resources/js/components/portfolio/studio-home.tsx` to bring it back.

## Checks

```bash
composer ci:check
```

Runs formatting, lint, types, Pint, PHPStan and the tests, the same as CI.

## Deploy

See [DEPLOYMENT.md](DEPLOYMENT.md) for the environment variables, deploy commands and security headers.

## License

© 2026 Mohamed Elhouni. All rights reserved. See [LICENSE](LICENSE).
