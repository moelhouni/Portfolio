import EditorialHome from '@/components/portfolio/editorial-home';
import type { Project } from '@/types/project';

export default function Home({ projects }: { projects: Project[] }) {
    return <EditorialHome projects={projects} />;
}
