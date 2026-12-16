import { Head } from '@inertiajs/react';
import { useEffect } from 'react';
import StudioHome from '@/components/portfolio/studio-home';
import type { Contact } from '@/components/portfolio/studio-home';
import type { ContributionDay } from '@/components/ui/contribution-skyline';
import type { Project } from '@/types/project';

const FONTS =
    'https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Unbounded:wght@800&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap';

// v2 is English only for now
export default function Home({
    projects,
    contact,
    contributions,
}: {
    projects: Project[];
    contact: Contact;
    contributions?: ContributionDay[] | null;
}) {
    useEffect(() => {
        document.documentElement.lang = 'en';
        document.documentElement.dir = 'ltr';
    }, []);

    return (
        <>
            <Head title="Portfolio">
                <link rel="stylesheet" href={FONTS} />
            </Head>
            <StudioHome
                projects={projects}
                contact={contact}
                contributions={contributions}
                lang="en"
            />
        </>
    );
}
