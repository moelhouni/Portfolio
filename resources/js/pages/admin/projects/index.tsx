import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import type { Project } from '@/types/project';

export default function ProjectsIndex({ projects }: { projects: Project[] }) {
    const remove = (p: Project) => {
        if (confirm(`Delete "${p.title}"?`))
            router.delete(`/admin/projects/${p.slug}`);
    };

    return (
        <>
            <Head title="Projects" />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold">Projects</h1>
                        <p className="text-sm text-muted-foreground">
                            Everything shown on your portfolio. Featured
                            projects appear as big cards.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" asChild>
                            <a href="/" target="_blank">
                                View site ↗
                            </a>
                        </Button>
                        <Button asChild>
                            <Link href="/admin/projects/create">
                                + New project
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50 text-left">
                            <tr>
                                <th className="p-3">#</th>
                                <th className="p-3">Title</th>
                                <th className="p-3">Type</th>
                                <th className="p-3">Featured</th>
                                <th className="p-3">Case study</th>
                                <th className="p-3" />
                            </tr>
                        </thead>
                        <tbody>
                            {projects.map((p) => (
                                <tr key={p.id} className="border-t">
                                    <td className="p-3 text-muted-foreground">
                                        {p.sort}
                                    </td>
                                    <td className="p-3 font-medium">
                                        <span
                                            className="mr-2 inline-block size-3 rounded-full align-middle"
                                            style={{ background: p.color }}
                                        />
                                        {p.title}
                                    </td>
                                    <td className="p-3">{p.type}</td>
                                    <td className="p-3">
                                        {p.featured ? '★' : '—'}
                                    </td>
                                    <td className="p-3">
                                        {p.problem ? (
                                            'Written'
                                        ) : (
                                            <span className="text-amber-500">
                                                Missing
                                            </span>
                                        )}
                                    </td>
                                    <td className="space-x-2 p-3 text-right">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            asChild
                                        >
                                            <Link
                                                href={`/admin/projects/${p.slug}/edit`}
                                            >
                                                Edit
                                            </Link>
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="destructive"
                                            onClick={() => remove(p)}
                                        >
                                            Delete
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
