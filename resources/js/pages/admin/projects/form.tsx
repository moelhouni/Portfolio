import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Project } from '@/types/project';

const area =
    'min-h-28 w-full rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export default function ProjectForm({ project }: { project: Project | null }) {
    const { data, setData, post, processing, errors, transform } = useForm({
        title: project?.title ?? '',
        type: project?.type ?? 'Work',
        summary: project?.summary ?? '',
        problem: project?.problem ?? '',
        role: project?.role ?? '',
        challenge: project?.challenge ?? '',
        result: project?.result ?? '',
        stack: project?.stack?.join(', ') ?? '',
        color: project?.color ?? '#8b6cff',
        link: project?.link ?? '',
        featured: project?.featured ?? false,
        sort: project?.sort ?? 0,
        image: null as File | null,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (project) {
            transform((d) => ({ ...d, _method: 'put' }));
            post(`/admin/projects/${project.slug}`, { forceFormData: true });
        } else {
            post('/admin/projects', { forceFormData: true });
        }
    };

    const text = (
        key: 'problem' | 'role' | 'challenge' | 'result',
        label: string,
        hint: string,
    ) => (
        <div className="grid gap-2">
            <Label htmlFor={key}>{label}</Label>
            <textarea
                id={key}
                className={area}
                placeholder={hint}
                value={data[key]}
                onChange={(e) => setData(key, e.target.value)}
            />
            <InputError message={errors[key]} />
        </div>
    );

    return (
        <>
            <Head title={project ? `Edit ${project.title}` : 'New project'} />
            <form
                onSubmit={submit}
                className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6"
            >
                <h1 className="text-2xl font-semibold">
                    {project ? `Edit: ${project.title}` : 'New project'}
                </h1>

                <div className="grid gap-4 sm:grid-cols-[1fr_160px_110px]">
                    <div className="grid gap-2">
                        <Label htmlFor="title">Title</Label>
                        <Input
                            id="title"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                        />
                        <InputError message={errors.title} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="type">Type</Label>
                        <select
                            id="type"
                            className="h-9 rounded-md border bg-transparent px-2 text-sm"
                            value={data.type}
                            onChange={(e) =>
                                setData(
                                    'type',
                                    e.target.value as Project['type'],
                                )
                            }
                        >
                            <option>Work</option>
                            <option>Personal</option>
                            <option>Freelance</option>
                            <option>Academic</option>
                        </select>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="color">Color</Label>
                        <Input
                            id="color"
                            type="color"
                            className="p-1"
                            value={data.color}
                            onChange={(e) => setData('color', e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="summary">One-line summary</Label>
                    <Input
                        id="summary"
                        value={data.summary}
                        onChange={(e) => setData('summary', e.target.value)}
                    />
                    <InputError message={errors.summary} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="stack">Tech stack (comma separated)</Label>
                    <Input
                        id="stack"
                        value={data.stack}
                        placeholder="Laravel, React, Inertia"
                        onChange={(e) => setData('stack', e.target.value)}
                    />
                </div>

                {text(
                    'problem',
                    'The problem',
                    'What was the situation before this system?',
                )}
                {text(
                    'role',
                    'My role',
                    'What exactly did you build or design?',
                )}
                {text(
                    'challenge',
                    'Hardest challenge',
                    'The hardest problem and how you solved it',
                )}
                {text(
                    'result',
                    'Result',
                    'Impact — users, time saved, numbers',
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="link">Live / GitHub link</Label>
                        <Input
                            id="link"
                            value={data.link}
                            placeholder="https://"
                            onChange={(e) => setData('link', e.target.value)}
                        />
                        <InputError message={errors.link} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="image">
                            Screenshot{' '}
                            {project?.image && '(leave empty to keep current)'}
                        </Label>
                        <Input
                            id="image"
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                setData('image', e.target.files?.[0] ?? null)
                            }
                        />
                        <InputError message={errors.image} />
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={data.featured}
                            onChange={(e) =>
                                setData('featured', e.target.checked)
                            }
                        />{' '}
                        Featured (big card)
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        Order{' '}
                        <Input
                            type="number"
                            min={0}
                            className="w-20"
                            value={data.sort}
                            onChange={(e) =>
                                setData('sort', Number(e.target.value))
                            }
                        />
                    </label>
                </div>

                <div className="flex gap-2">
                    <Button disabled={processing}>
                        {project ? 'Save changes' : 'Create project'}
                    </Button>
                    <Button variant="outline" asChild>
                        <Link href="/admin/projects">Cancel</Link>
                    </Button>
                </div>
            </form>
        </>
    );
}
