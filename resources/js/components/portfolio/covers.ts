import type { Project } from '@/types/project';

// real screenshots, shown whole when a project is opened
const SHOTS: Record<string, string> = {
    'O3 Employee Portal': '/images/work/portal-red.webp',
    'O3 Suppliers': '/images/work/suppliers-red.webp',
};

// the corridor card shows only the photo half of those screenshots
const CARD_CROPS: Record<string, string> = {
    'O3 Employee Portal': '/images/work/portal-cover.webp',
    'O3 Suppliers': '/images/work/suppliers-cover.webp',
};

// stock photos (Unsplash or our own) for systems without a public screenshot
const STOCK: Record<string, string> = {
    'Internal Ticketing System': '/images/covers/ticketing.webp',
    'HR Management System': '/images/covers/hr.webp',
    'Employee & Visitor ID Cards': '/images/covers/id-cards.webp',
    'IT Asset Management': '/images/covers/assets.webp',
    'Community Staff Portal': '/images/covers/community.webp',
    'Al-Masdar E-Commerce': '/images/covers/printer.webp',
    'Vitali — Gym Tracker': '/images/covers/gym.webp',
};

export type Cover = { src?: string; stock: boolean };

export const cardCover = (p: Project): Cover => ({
    src: CARD_CROPS[p.title] ?? p.image ?? SHOTS[p.title] ?? STOCK[p.title],
    stock: p.title in STOCK,
});

export const sheetCover = (p: Project): Cover => ({
    src: p.image ?? SHOTS[p.title] ?? STOCK[p.title],
    stock: p.title in STOCK,
});

// "IT Asset Management" -> "IAM", used when there is no picture at all
export const initials = (t: string) =>
    t
        .split(/\s+/)
        .filter((w) => /\w/.test(w))
        .map((w) => w[0])
        .join('')
        .slice(0, 3);
