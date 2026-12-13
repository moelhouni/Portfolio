import { useEffect } from 'react';
import StudioHome from '@/components/portfolio/studio-home';
import type { Contact } from '@/components/portfolio/studio-home';
import type { Project } from '@/types/project';

// v2 is English only for now
export default function Home({
    projects,
    contact,
}: {
    projects: Project[];
    contact: Contact;
}) {
    useEffect(() => {
        document.documentElement.lang = 'en';
        document.documentElement.dir = 'ltr';
    }, []);

    return <StudioHome projects={projects} contact={contact} lang="en" />;
}
