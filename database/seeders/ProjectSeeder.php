<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            [
                'title' => 'O3 Employee Portal',
                'type' => 'Work',
                'color' => '#7c6cff',
                'featured' => true,
                'stack' => ['Laravel 13', 'React 19', 'Inertia', 'TypeScript', 'Microsoft SSO'],
                'summary' => 'Employee self-service portal — leave, attendance, payslips, documents, projects and cafeteria orders in one place.',
                'problem' => 'Employees had to go through HR, email or paper for everyday requests: checking leave balances, correcting attendance, getting payslips or finding company documents. Each request meant waiting on someone else.',
                'role' => 'Full-stack development of the portal: Microsoft (Entra ID) single sign-on, the self-service pages, project directory, notifications and the internal cafeteria ordering module.',
                'challenge' => 'Connecting the portal to the HR system so leave balances, attendance and salary data stay consistent, while each employee only ever sees their own records. Solved with SSO-based identity, strict per-user authorization and a shared data layer with the HR module.',
                'result' => 'One entry point where employees sign in with their company Microsoft account and handle leave requests, attendance corrections, payslips, documents and cafeteria orders themselves — without going through HR for routine tasks.',
            ],
            [
                'title' => 'Internal Ticketing System',
                'type' => 'Work',
                'color' => '#ff4d8d',
                'featured' => true,
                'stack' => ['Laravel 13', 'React 19', 'Inertia', 'TypeScript', 'MySQL'],
                'summary' => 'IT helpdesk with SLA tracking, auto-assignment, a knowledge base and role-based workflows for every department.',
                'problem' => 'Support requests arrived by phone and email, with no clear owner, priority or history. Nobody could tell how long issues took or which ones were being forgotten.',
                'role' => 'Full-stack contribution: ticket lifecycle and history, role-based interfaces for employees, technicians, department managers and admins, plus supporting modules.',
                'challenge' => 'Designing rules that route each ticket to the right technician automatically and track SLA deadlines per category and priority, while keeping a full audit trail of every change.',
                'result' => 'Every request now has an owner, a priority, an SLA and a timeline. Includes auto-assignment rules, canned responses, internal notes and tasks, satisfaction ratings, announcements, a knowledge base and a secure credentials vault for the IT team.',
            ],
            [
                'title' => 'HR Management System',
                'type' => 'Work',
                'color' => '#2fd3a8',
                'featured' => true,
                'stack' => ['Laravel 13', 'React 19', 'Inertia', 'TypeScript'],
                'summary' => 'Attendance, leave approvals, payroll slips, probation reviews and onboarding checklists for the HR team.',
                'problem' => 'HR processes ran on spreadsheets and paper forms: attendance had to be reconciled by hand, leave approvals were chased by phone, and onboarding steps were easy to miss.',
                'role' => 'Full-stack development of HR modules: employee records, attendance, leave and approval chains, salary slips and checklists.',
                'challenge' => 'Turning raw attendance events into reliable work-hour records, and building multi-level leave approvals that update balances correctly — including public holidays, absences and correction requests.',
                'result' => 'A single HR system covering employees and departments, attendance days and correction requests, leave types, balances and approvals, salary slips, probation evaluations, insurance details and onboarding/offboarding checklists.',
            ],
            [
                'title' => 'O3 Suppliers',
                'type' => 'Work',
                'color' => '#0151ff',
                'featured' => false,
                'stack' => ['Laravel 13', 'React 19', 'Inertia', 'TypeScript', 'PostgreSQL', 'Microsoft SSO'],
                'summary' => 'Supplier registry for Supply Chain and Legal, with document review and a two-level legal approval, in a glassy dashboard.',
                'problem' => 'Supplier files lived in folders and email threads. Supply Chain could not see what Legal was waiting for, and Legal had no single record to review documents against or to defend a decision later.',
                'role' => 'Full-stack development and interface design: the supplier record, document uploads and versions, the review and approval workflow, roles and permissions, and the glass dashboard UI in English and Arabic.',
                'challenge' => 'Modelling a legal workflow — draft, legal review, final approval, returned, rejected — where every decision keeps its reason, replaced files become superseded versions and nothing is ever deleted, while each role only sees the actions meant for it.',
                'result' => 'One trustworthy record per supplier: Supply Chain registers suppliers and uploads documents, suppliers can fill their own form from a secure expiring link, and Legal accepts or rejects each document and approves in two levels — all in a light glassy dashboard that works fully in English and Arabic.',
            ],
            [
                'title' => 'Employee & Visitor ID Cards',
                'type' => 'Work',
                'color' => '#4dc3ff',
                'featured' => false,
                'stack' => ['Laravel 13', 'React 19', 'Inertia', 'TypeScript'],
                'summary' => 'Design and print ID cards for employees, visitors and suppliers, with QR codes and scan tracking.',
                'problem' => 'ID cards were designed one by one in graphic tools, and there was no record of visitors or who entered the building.',
                'role' => 'Full-stack contribution and card design: card layouts and customization, QR code features and print-ready output.',
                'challenge' => 'Producing pixel-accurate, print-ready card layouts generated directly from data, so what is designed on screen matches what comes out of the card printer.',
                'result' => 'Cards for employees, visitors and suppliers generated from the system with QR codes; scans and visits are recorded, giving a clear log of who came in and when.',
            ],
            [
                'title' => 'IT Asset Management',
                'type' => 'Work',
                'color' => '#ffb84d',
                'featured' => false,
                'stack' => ['Laravel', 'React', 'Inertia'],
                'summary' => 'Track company devices, who holds them, and their history.',
                'problem' => 'There was no reliable record of which laptops and devices the company owned or which employee had each one.',
                'role' => 'Front-end contribution: pages and usability improvements for managing and browsing assets.',
                'challenge' => 'Making large inventories easy to search and update quickly for the IT team.',
                'result' => 'A central inventory of company IT assets and their assignments.',
            ],
            [
                'title' => 'Community Staff Portal',
                'type' => 'Personal',
                'color' => '#c77dff',
                'featured' => false,
                'stack' => ['Laravel 13', 'React 19', 'Inertia', 'Reverb', 'Tailwind'],
                'summary' => 'Internal social hub: staff directory, announcements, real-time messaging, calendar, polls and documents — in English and Arabic.',
                'problem' => 'In large organizations staff struggle to find colleagues, miss important circulars, and scatter conversations across personal apps.',
                'role' => 'Designed and built the whole product, from data model to UI.',
                'challenge' => 'Real-time messaging with company-wide and per-department channels that stay in sync with the org structure, plus read receipts so managers know who actually read an announcement.',
                'result' => 'Employee directory with presence status and printable QR badges, org chart, announcements with reactions and read reports, real-time chat with replies and attachments, calendar, polls, document library, global search (Ctrl+K), admin insights and activity log, Excel exports, full Arabic RTL and dark mode.',
            ],
            [
                'title' => 'Al-Masdar E-Commerce',
                'type' => 'Freelance',
                'color' => '#ff7a4d',
                'featured' => false,
                'stack' => ['Laravel 13', 'React 19', 'Inertia', 'Filament', 'Tailwind'],
                'summary' => 'B2B/B2C online store for a Konica Minolta printer and toner reseller in Libya.',
                'problem' => 'Customers had to call to find which toner fits their printer, and business clients had no way to see their own pricing or request quotes online.',
                'role' => 'Built the platform end-to-end: storefront, catalog, admin dashboard and business logic.',
                'challenge' => 'A Model Finder that matches ink and toner to each printer model, tiered B2B pricing per customer, and per-unit printer inventory (serial, counter, condition) that keeps stock in sync automatically.',
                'result' => 'Catalog with price, series and color filters, product pages and reviews, Model Finder, cart, customer accounts, request-for-quote flow, B2B pricing tiers and an admin dashboard with sales and customer statistics.',
            ],
            [
                'title' => 'Vitali — Gym Tracker',
                'type' => 'Personal',
                'color' => '#b4ff4d',
                'featured' => false,
                'stack' => ['Laravel 13', 'React 19', 'Inertia', 'PWA', 'Google Sign-In'],
                'summary' => 'Installable gym tracker: pick a workout, follow each exercise with images, and log weights and reps.',
                'problem' => 'My friends and I tracked workouts in notes and could never remember what we lifted last time.',
                'role' => 'Solo project: requirements (SRS), design and full-stack development.',
                'challenge' => "Making logging fast enough to use between sets on a phone, and always showing the previous session's numbers next to each exercise.",
                'result' => 'A mobile-first PWA with Google sign-in, an exercise library with images, workouts with sets and reps, and your last performance shown every time. Arabic-first (RTL) with English support.',
            ],
        ];

        $keep = [];
        foreach ($projects as $i => $p) {
            $project = Project::updateOrCreate(['title' => $p['title']], [...$p, 'sort' => $i]);
            $keep[] = $project->id;
        }

        Project::whereNotIn('id', $keep)->delete();
    }
}
