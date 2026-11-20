import '../../../css/palette.css';
import { EMAIL } from '@/components/portfolio/cinematic-home';
import EditorialHome from '@/components/portfolio/editorial-home';
import CommandPalette from '@/components/portfolio/command-palette';
import type { Project } from '@/types/project';

export default function Home({ projects }: { projects: Project[] }) {
    return (
        <>
            <EditorialHome projects={projects} />
            <CommandPalette projects={projects} email={EMAIL} />
        </>
    );
}
