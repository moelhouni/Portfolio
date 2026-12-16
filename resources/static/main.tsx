import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../css/app.css';
import StudioHome from '@/components/portfolio/studio-home';
import type { Contact } from '@/components/portfolio/studio-home';
import type { ContributionDay } from '@/components/ui/contribution-skyline';
import type { Project } from '@/types/project';
import projects from '../data/projects.json';

// the static build of the home page: same component, data baked in at build time.
// __SITE__ comes from resources/data/site.json, see vite.static.config.ts
declare const __SITE__: {
    contact: Contact;
    contributions: ContributionDay[] | null;
};
const data = __SITE__;

createRoot(document.getElementById('app')!).render(
    <StrictMode>
        <StudioHome
            projects={projects as Project[]}
            contact={data.contact}
            contributions={data.contributions}
            lang="en"
        />
    </StrictMode>,
);
