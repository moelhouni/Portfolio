import { useEffect } from 'react';
import StudioHome from '@/components/portfolio/studio-home';
import type { ContributionDay } from '@/components/ui/contribution-skyline';
import type { Project } from '@/types/project';

// v2 is English only for now
export default function Home({
    projects,
    contributions,
}: {
    projects: Project[];
    contributions?: ContributionDay[] | null;
}) {
    useEffect(() => {
        document.documentElement.lang = 'en';
        document.documentElement.dir = 'ltr';
    }, []);

    return (
        <StudioHome
            projects={projects}
            contributions={contributions}
            lang="en"
        />
    );
}
