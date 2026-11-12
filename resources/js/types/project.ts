export type Project = {
    id: number;
    title: string;
    slug: string;
    type: 'Work' | 'Personal' | 'Freelance' | 'Academic';
    summary: string;
    problem: string | null;
    role: string | null;
    challenge: string | null;
    result: string | null;
    stack: string[] | null;
    color: string;
    image: string | null;
    link: string | null;
    featured: boolean;
    sort: number;
};
