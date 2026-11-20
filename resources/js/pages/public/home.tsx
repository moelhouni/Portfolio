import '../../../css/palette.css';
import CinematicHome, { EMAIL } from '@/components/portfolio/cinematic-home';
import CommandPalette from '@/components/portfolio/command-palette';
import type { Project } from '@/types/project';

export default function Home({ projects }: { projects: Project[] }) {
    return (
        <>
            <CinematicHome projects={projects} />
            <CommandPalette projects={projects} email={EMAIL} />
        </>
    );
}
