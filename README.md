<p align="center">
  <img src="public/og-image.png" width="100%" alt="Mohamed Elhouni — Portfolio" />
</p>

# Portfolio

My personal portfolio website. It shows who I am, the projects I've built and how to reach me, in **English and Arabic**. It also has a small admin panel so I can add and edit projects without touching the code.

---

## Features

**Public site**

- Home page with hero, about, selected work, facts, work principles, services and contact sections
- Project pages with the full story of each project: problem, my role, challenge, result and stack
- English / Arabic switch with full right-to-left support
- Smooth scrolling and animations (GSAP + Lenis)
- Light and dark sections, responsive on every screen size

**Admin panel** (`/admin/projects`)

- Create, edit, reorder and delete projects
- Upload project screenshots (local disk or S3)
- English and Arabic fields for every project
- Single admin account: public registration is disabled
- Two-factor authentication and passkeys for the admin login

---

## Tech Stack

| Layer    | Tools                                              |
| -------- | -------------------------------------------------- |
| Backend  | Laravel 13, PHP 8.4, Fortify (auth)                |
| Frontend | React 19, Inertia 3, TypeScript, Tailwind CSS 4    |
| UI       | Radix UI, Lucide icons, GSAP, Lenis                |
| Database | MySQL / PostgreSQL (SQLite for local development)  |
| Tooling  | Vite, Pint, Larastan, PHPUnit, GitHub Actions      |

---

## Project Structure

```
app/
├── Http/Controllers/
│   ├── PortfolioController.php      # public home and project pages
│   └── Admin/ProjectController.php  # admin CRUD for projects
└── Models/Project.php

resources/js/
├── pages/
│   ├── public/                      # home.tsx, project.tsx
│   ├── admin/projects/              # admin screens
│   ├── auth/                        # login, 2FA, password reset
│   └── settings/                    # profile, security, appearance
└── components/
    ├── portfolio/                   # everything used by the public site
    │   ├── editorial-home.tsx       # the home page
    │   ├── data.ts                  # tech stack and career timeline
    │   └── i18n.ts                  # English / Arabic text
    └── ui/                          # shared UI components

database/
├── migrations/
└── seeders/                         # admin account + default projects
```

---

## Getting Started

**Requirements:** PHP 8.3+, Composer, Node.js 20+

```bash
git clone https://github.com/moelhouni/Portfolio.git
cd Portfolio

composer setup     # installs packages, creates .env, generates the key, runs migrations, builds assets
php artisan db:seed
composer dev       # starts the server and Vite
```

Then open http://localhost:8000.

To sign in to the admin panel, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` **before** running `db:seed`, then go to `/login`.

---

## Useful Commands

| Command            | What it does                                     |
| ------------------ | ------------------------------------------------ |
| `composer dev`     | Run the app locally                              |
| `composer test`    | Lint, type-check and run the test suite          |
| `composer lint`    | Format PHP code with Pint                        |
| `npm run check:fix`| Lint and format the frontend                     |
| `npm run build`    | Build the frontend for production                |

---

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for environment variables, build commands and a step-by-step Laravel Cloud guide.

---

## Contact

**Mohamed Elhouni (Detchh)**: [LinkedIn](https://www.linkedin.com/in/moelhouni) · [GitHub](https://github.com/moelhouni)
