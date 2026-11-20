import { router } from '@inertiajs/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Project } from '@/types/project';

export type Design = 'cinematic' | 'os';

// ask the Desktop OS design to open one of its windows
const osOpen = (kind: string, project?: number) =>
    window.dispatchEvent(
        new CustomEvent('os-open', { detail: { kind, project } }),
    );

type Item = {
    id: string;
    group: string;
    label: string;
    hint?: string;
    icon: string;
    keywords?: string;
    run: () => void;
};

type Props = {
    projects: Project[];
    design: Design;
    onDesign: (d: Design) => void;
    onOpenProject?: (index: number) => void;
    email: string;
};

const scrollToId = (id: string) => {
    const lenis = (
        window as unknown as { lenis?: { scrollTo: (t: string) => void } }
    ).lenis;
    if (lenis) lenis.scrollTo(id);
    else document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
};

export default function CommandPalette({
    projects,
    design,
    onDesign,
    onOpenProject,
    email,
}: Props) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [active, setActive] = useState(0);
    const [toast, setToast] = useState<string | null>(null);
    const input = useRef<HTMLInputElement>(null);
    const list = useRef<HTMLDivElement>(null);

    const notify = (msg: string) => {
        setToast(msg);
        window.setTimeout(() => setToast(null), 1800);
    };

    const items = useMemo<Item[]>(() => {
        const nav: Item[] =
            design === 'cinematic'
                ? [
                      {
                          id: 'top',
                          group: 'Go to',
                          label: 'Home',
                          icon: '⌂',
                          run: () => scrollToId('#top'),
                      },
                      {
                          id: 'about',
                          group: 'Go to',
                          label: 'About',
                          icon: '◎',
                          run: () => scrollToId('#about'),
                      },
                      {
                          id: 'work',
                          group: 'Go to',
                          label: 'Work',
                          icon: '▦',
                          run: () => scrollToId('#work'),
                      },
                      {
                          id: 'journey',
                          group: 'Go to',
                          label: 'Journey',
                          icon: '↗',
                          run: () => scrollToId('#journey'),
                      },
                      {
                          id: 'contact',
                          group: 'Go to',
                          label: 'Contact',
                          icon: '✉',
                          run: () => scrollToId('#contact'),
                      },
                  ]
                : (
                      [
                          ['about', 'About.txt', '◎'],
                          ['projects', 'Projects folder', '▦'],
                          ['terminal', 'Terminal', '>_'],
                          ['skills', 'Skills', '◍'],
                          ['resume', 'Resume.pdf', '⎙'],
                          ['contact', 'Contact', '✉'],
                      ] as const
                  ).map(([kind, label, icon]) => ({
                      id: `os-${kind}`,
                      group: 'Open',
                      label,
                      icon,
                      run: () => osOpen(kind),
                  }));

        const work: Item[] = projects.map((p, i) => ({
            id: `p-${p.id}`,
            group: 'Projects',
            label: p.title,
            hint: p.type,
            icon: '◆',
            keywords: `${p.summary} ${(p.stack ?? []).join(' ')}`,
            run: () => {
                if (design === 'os') osOpen('project', i);
                else if (onOpenProject) onOpenProject(i);
                else router.visit(`/projects/${p.slug}`);
            },
        }));

        const actions: Item[] = [
            {
                id: 'design',
                group: 'Actions',
                label:
                    design === 'cinematic'
                        ? 'Switch to Desktop OS design'
                        : 'Switch to Cinematic design',
                icon: '◐',
                keywords: 'theme layout style design switch desktop os',
                run: () =>
                    onDesign(design === 'cinematic' ? 'os' : 'cinematic'),
            },
            {
                id: 'cv',
                group: 'Actions',
                label: 'Download CV',
                icon: '⇩',
                keywords: 'resume pdf',
                run: () => {
                    const a = document.createElement('a');
                    a.href = '/cv.pdf';
                    a.download = 'Mohamed-Elhouni-CV.pdf';
                    a.click();
                },
            },
            {
                id: 'copy',
                group: 'Actions',
                label: 'Copy email address',
                icon: '⧉',
                keywords: 'mail contact',
                run: () => {
                    void navigator.clipboard?.writeText(email).then(
                        () => notify('Email copied'),
                        () => notify('Could not copy'),
                    );
                },
            },
            {
                id: 'mail',
                group: 'Actions',
                label: 'Send an email',
                icon: '✉',
                keywords: 'contact',
                run: () => (window.location.href = `mailto:${email}`),
            },
            {
                id: 'gh',
                group: 'Links',
                label: 'GitHub',
                hint: 'github.com/moelhouni',
                icon: '⌥',
                run: () =>
                    window.open(
                        'https://github.com/moelhouni',
                        '_blank',
                        'noopener',
                    ),
            },
            {
                id: 'li',
                group: 'Links',
                label: 'LinkedIn',
                hint: 'in/moelhouni',
                icon: 'in',
                run: () =>
                    window.open(
                        'https://www.linkedin.com/in/moelhouni',
                        '_blank',
                        'noopener',
                    ),
            },
        ];

        return [...nav, ...work, ...actions];
    }, [projects, design, onDesign, onOpenProject, email]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return items;
        return items.filter((it) =>
            `${it.label} ${it.group} ${it.hint ?? ''} ${it.keywords ?? ''}`
                .toLowerCase()
                .includes(q),
        );
    }, [items, query]);

    // global shortcut: Ctrl/⌘ + K, or "/" when not typing
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            const typing =
                e.target instanceof Element &&
                e.target.closest('input, textarea, [contenteditable]');
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setOpen((o) => !o);
            } else if (e.key === '/' && !typing && !open) {
                e.preventDefault();
                setOpen(true);
            }
        };
        const onOpen = () => setOpen(true);
        window.addEventListener('keydown', onKey);
        window.addEventListener('open-command-palette', onOpen);
        return () => {
            window.removeEventListener('keydown', onKey);
            window.removeEventListener('open-command-palette', onOpen);
        };
    }, [open]);

    useEffect(() => {
        const lenis = (
            window as unknown as {
                lenis?: { stop: () => void; start: () => void };
            }
        ).lenis;
        if (open) {
            setQuery('');
            setActive(0);
            lenis?.stop();
            window.setTimeout(() => input.current?.focus(), 10);
        } else {
            lenis?.start();
        }
    }, [open]);

    useEffect(() => setActive(0), [query]);

    useEffect(() => {
        list.current
            ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
            ?.scrollIntoView({ block: 'nearest' });
    }, [active]);

    const choose = (it: Item | undefined) => {
        if (!it) return;
        setOpen(false);
        window.setTimeout(it.run, 60);
    };

    const onInputKey = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActive((a) => Math.min(a + 1, filtered.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActive((a) => Math.max(a - 1, 0));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            choose(filtered[active]);
        } else if (e.key === 'Escape') {
            setOpen(false);
        }
    };

    let lastGroup = '';

    return (
        <>
            <button
                type="button"
                className="cp-trigger"
                onClick={() => setOpen(true)}
                aria-label="Open command palette"
            >
                <span>⌘</span> Search or jump to… <kbd>Ctrl K</kbd>
            </button>

            {toast && <div className="cp-toast">{toast}</div>}

            {open && (
                <div
                    className="cp"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Command palette"
                >
                    <div
                        className="cp-overlay"
                        onClick={() => setOpen(false)}
                    />
                    <div className="cp-box">
                        <div className="cp-search">
                            <span className="cp-glass">⌕</span>
                            <input
                                ref={input}
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={onInputKey}
                                placeholder="Search projects, sections, actions…"
                                aria-label="Search"
                            />
                            <kbd>Esc</kbd>
                        </div>
                        <div className="cp-list" ref={list} data-lenis-prevent>
                            {filtered.length === 0 && (
                                <p className="cp-empty">
                                    No results for “{query}”
                                </p>
                            )}
                            {filtered.map((it, i) => {
                                const header =
                                    it.group !== lastGroup ? it.group : null;
                                lastGroup = it.group;
                                return (
                                    <div key={it.id}>
                                        {header && (
                                            <p className="cp-group">{header}</p>
                                        )}
                                        <button
                                            type="button"
                                            data-index={i}
                                            className={`cp-item ${i === active ? 'active' : ''}`}
                                            onMouseMove={() => setActive(i)}
                                            onClick={() => choose(it)}
                                        >
                                            <span className="cp-icon">
                                                {it.icon}
                                            </span>
                                            <span className="cp-label">
                                                {it.label}
                                            </span>
                                            {it.hint && (
                                                <span className="cp-hint">
                                                    {it.hint}
                                                </span>
                                            )}
                                            <span className="cp-enter">↵</span>
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="cp-foot">
                            <span>
                                <kbd>↑</kbd>
                                <kbd>↓</kbd> navigate
                            </span>
                            <span>
                                <kbd>↵</kbd> open
                            </span>
                            <span>
                                <kbd>Esc</kbd> close
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
