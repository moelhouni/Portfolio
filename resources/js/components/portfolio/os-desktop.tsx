import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Mark } from '@/components/portfolio/brand';
import {
    AboutApp,
    ContactApp,
    initials,
    ProjectApp,
    ProjectsApp,
    ResumeApp,
    SkillsApp,
    TerminalApp,
} from '@/components/portfolio/os-apps';
import type { AppKind } from '@/components/portfolio/os-apps';
import { gsap } from '@/components/portfolio/use-smooth-scroll';
import type { Project } from '@/types/project';
import '../../../css/os.css';

type Win = {
    id: string;
    kind: AppKind;
    project?: number;
    x: number;
    y: number;
    w: number;
    h: number;
    z: number;
    min: boolean;
    max: boolean;
};

const SIZES: Record<AppKind, [number, number]> = {
    about: [560, 560],
    projects: [620, 470],
    project: [640, 600],
    terminal: [600, 380],
    resume: [620, 640],
    skills: [480, 520],
    contact: [460, 470],
};

const TITLES: Record<AppKind, string> = {
    about: 'About.txt',
    projects: 'Projects',
    project: '',
    terminal: 'Terminal',
    resume: 'Resume.pdf',
    skills: 'Skills.app',
    contact: 'Contact.mail',
};

const ICONS: Record<Exclude<AppKind, 'project'>, string> = {
    about: '◎',
    projects: '▦',
    terminal: '>_',
    resume: '⎙',
    skills: '◍',
    contact: '✉',
};

function useClock() {
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const id = window.setInterval(() => setNow(new Date()), 1000 * 15);
        return () => window.clearInterval(id);
    }, []);
    return new Intl.DateTimeFormat('en-GB', {
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Africa/Tripoli',
    }).format(now);
}

export default function OsDesktop({ projects }: { projects: Project[] }) {
    const [wins, setWins] = useState<Win[]>([]);
    const [booted, setBooted] = useState(() => {
        try {
            return !!sessionStorage.getItem('os-booted');
        } catch {
            return false;
        }
    });
    const zTop = useRef(10);
    const desk = useRef<HTMLDivElement>(null);
    const clock = useClock();
    const mobile = () => window.innerWidth < 760;

    const focus = useCallback((id: string) => {
        zTop.current += 1;
        const z = zTop.current;
        setWins((ws) =>
            ws.map((w) => (w.id === id ? { ...w, z, min: false } : w)),
        );
    }, []);

    const open = useCallback((kind: AppKind, project?: number) => {
        const id = kind === 'project' ? `project-${project}` : kind;
        setWins((ws) => {
            zTop.current += 1;
            const existing = ws.find((w) => w.id === id);
            if (existing)
                return ws.map((w) =>
                    w.id === id ? { ...w, z: zTop.current, min: false } : w,
                );
            const [bw, bh] = SIZES[kind];
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const w = Math.min(bw, vw - 40);
            const h = Math.min(bh, vh - 140);
            const n = ws.length;
            const x = Math.max(
                20,
                Math.min(vw - w - 20, (vw - w) / 2 - 120 + ((n * 36) % 260)),
            );
            const y = Math.max(
                46,
                Math.min(vh - h - 96, 70 + ((n * 30) % 180)),
            );
            return [
                ...ws,
                {
                    id,
                    kind,
                    project,
                    x,
                    y,
                    w,
                    h,
                    z: zTop.current,
                    min: false,
                    max: false,
                },
            ];
        });
    }, []);

    const close = (id: string) => {
        const el = document.getElementById(`win-${id}`);
        if (!el) return setWins((ws) => ws.filter((w) => w.id !== id));
        gsap.to(el, {
            scale: 0.9,
            opacity: 0,
            duration: 0.18,
            ease: 'power2.in',
            onComplete: () => setWins((ws) => ws.filter((w) => w.id !== id)),
        });
    };
    const minimize = (id: string) =>
        setWins((ws) => ws.map((w) => (w.id === id ? { ...w, min: true } : w)));
    const toggleMax = (id: string) =>
        setWins((ws) =>
            ws.map((w) => (w.id === id ? { ...w, max: !w.max } : w)),
        );

    // dragging by the title bar
    const drag = (e: React.PointerEvent, id: string) => {
        if (mobile() || (e.target as HTMLElement).closest('button')) return;
        focus(id);
        const win = wins.find((w) => w.id === id);
        if (!win || win.max) return;
        const sx = e.clientX - win.x;
        const sy = e.clientY - win.y;
        const el = document.getElementById(`win-${id}`);
        el?.classList.add('dragging');
        const move = (ev: PointerEvent) => {
            const x = Math.max(
                -win.w + 120,
                Math.min(window.innerWidth - 120, ev.clientX - sx),
            );
            const y = Math.max(
                36,
                Math.min(window.innerHeight - 80, ev.clientY - sy),
            );
            if (el)
                el.style.transform = `translate(${x - win.x}px, ${y - win.y}px)`;
        };
        const up = (ev: PointerEvent) => {
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerup', up);
            el?.classList.remove('dragging');
            if (el) el.style.transform = '';
            const x = Math.max(
                -win.w + 120,
                Math.min(window.innerWidth - 120, ev.clientX - sx),
            );
            const y = Math.max(
                36,
                Math.min(window.innerHeight - 80, ev.clientY - sy),
            );
            setWins((ws) => ws.map((w) => (w.id === id ? { ...w, x, y } : w)));
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
    };

    // boot sequence, then open the welcome windows
    useEffect(() => {
        document.documentElement.style.overflow = 'hidden';
        const start = () => {
            if (mobile()) return; // phones start on the clean desktop
            open('about');
            window.setTimeout(() => open('terminal'), 350);
        };
        if (booted) {
            start();
        } else {
            const tl = gsap.timeline({
                onComplete: () => {
                    try {
                        sessionStorage.setItem('os-booted', '1');
                    } catch {
                        /* ignore */
                    }
                    setBooted(true);
                    start();
                },
            });
            tl.from('.os-boot svg', {
                scale: 0.6,
                opacity: 0,
                duration: 0.6,
                ease: 'back.out(1.6)',
            })
                .to(
                    '.os-boot-bar i',
                    { scaleX: 1, duration: 1.3, ease: 'power2.inOut' },
                    0.2,
                )
                .to('.os-boot', { opacity: 0, duration: 0.4 });
        }
        return () => {
            document.documentElement.style.overflow = '';
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // open requests from the command palette
    useEffect(() => {
        const onOpen = (e: Event) => {
            const d = (e as CustomEvent<{ kind: AppKind; project?: number }>)
                .detail;
            open(d.kind, d.project);
        };
        window.addEventListener('os-open', onOpen);
        return () => window.removeEventListener('os-open', onOpen);
    }, [open]);

    // window open animation
    useEffect(() => {
        const last = wins[wins.length - 1];
        if (!last) return;
        const el = document.getElementById(`win-${last.id}`);
        if (el && !el.dataset.shown) {
            el.dataset.shown = '1';
            gsap.fromTo(
                el,
                { scale: 0.85, opacity: 0, y: 30 },
                {
                    scale: 1,
                    opacity: 1,
                    y: 0,
                    duration: 0.45,
                    ease: 'back.out(1.5)',
                    clearProps: 'transform,opacity',
                },
            );
        }
    }, [wins]);

    const titleOf = (w: Win) =>
        w.kind === 'project' && w.project !== undefined
            ? `${projects[w.project].title}`
            : TITLES[w.kind];

    const body = (w: Win) => {
        switch (w.kind) {
            case 'about':
                return <AboutApp open={open} />;
            case 'projects':
                return <ProjectsApp projects={projects} open={open} />;
            case 'project':
                return (
                    <ProjectApp
                        project={projects[w.project ?? 0]}
                        next={() =>
                            open(
                                'project',
                                ((w.project ?? 0) + 1) % projects.length,
                            )
                        }
                    />
                );
            case 'terminal':
                return <TerminalApp projects={projects} open={open} />;
            case 'resume':
                return <ResumeApp />;
            case 'skills':
                return <SkillsApp />;
            case 'contact':
                return <ContactApp />;
        }
    };

    const topId = wins.filter((w) => !w.min).sort((a, b) => b.z - a.z)[0]?.id;
    const desktopIcons: Exclude<AppKind, 'project'>[] = [
        'projects',
        'about',
        'terminal',
        'resume',
        'skills',
        'contact',
    ];

    return (
        <div className="os" ref={desk}>
            <Head title="Software Engineer">
                <link
                    href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap"
                    rel="stylesheet"
                />
            </Head>

            {!booted && (
                <div className="os-boot">
                    <Mark size={92} />
                    <p>DETCHO OS</p>
                    <div className="os-boot-bar">
                        <i />
                    </div>
                </div>
            )}

            {/* menu bar */}
            <header className="os-bar">
                <button
                    type="button"
                    className="os-bar-logo"
                    onClick={() => open('about')}
                    aria-label="About"
                >
                    <Mark size={18} />
                </button>
                <b className="os-bar-name">Mohamed Elhouni</b>
                <nav className="os-bar-menu">
                    <button type="button" onClick={() => open('projects')}>
                        Projects
                    </button>
                    <button type="button" onClick={() => open('resume')}>
                        Resume
                    </button>
                    <button type="button" onClick={() => open('contact')}>
                        Contact
                    </button>
                </nav>
                <span className="os-bar-right">
                    <button
                        type="button"
                        className="os-bar-search"
                        onClick={() =>
                            window.dispatchEvent(
                                new Event('open-command-palette'),
                            )
                        }
                    >
                        ⌕ <kbd>Ctrl K</kbd>
                    </button>
                    <span className="os-bar-status">
                        <i /> Available
                    </span>
                    <span>Benghazi · {clock}</span>
                </span>
            </header>

            {/* wallpaper mark */}
            <div className="os-wall" aria-hidden>
                <Mark size={260} />
                <p>Software Engineer · Full-Stack &amp; UI/UX</p>
            </div>

            {/* desktop icons */}
            <div className="os-icons">
                {desktopIcons.map((k) => (
                    <button
                        type="button"
                        key={k}
                        className="os-icon"
                        onDoubleClick={() => open(k)}
                        onClick={() => mobile() && open(k)}
                        onKeyDown={(e) => e.key === 'Enter' && open(k)}
                    >
                        <span className={`os-icon-img os-i-${k}`}>
                            {ICONS[k]}
                        </span>
                        <span className="os-icon-label">{TITLES[k]}</span>
                    </button>
                ))}
            </div>

            {/* windows */}
            {wins.map((w) => (
                <section
                    key={w.id}
                    id={`win-${w.id}`}
                    className={`os-win ${w.max ? 'max' : ''} ${w.min ? 'min' : ''} ${w.id === topId ? 'top' : ''}`}
                    style={{
                        left: w.x,
                        top: w.y,
                        width: w.w,
                        height: w.h,
                        zIndex: w.z,
                    }}
                    onPointerDown={() => w.id !== topId && focus(w.id)}
                    role="dialog"
                    aria-label={titleOf(w)}
                >
                    <div
                        className="os-win-bar"
                        onPointerDown={(e) => drag(e, w.id)}
                        onDoubleClick={() => toggleMax(w.id)}
                    >
                        <span className="os-lights">
                            <button
                                type="button"
                                className="l-close"
                                onClick={() => close(w.id)}
                                aria-label="Close"
                            />
                            <button
                                type="button"
                                className="l-min"
                                onClick={() => minimize(w.id)}
                                aria-label="Minimize"
                            />
                            <button
                                type="button"
                                className="l-max"
                                onClick={() => toggleMax(w.id)}
                                aria-label="Maximize"
                            />
                        </span>
                        <span className="os-win-title">{titleOf(w)}</span>
                    </div>
                    <div className="os-win-body" data-lenis-prevent>
                        {body(w)}
                    </div>
                </section>
            ))}

            {/* dock */}
            <footer className="os-dock">
                <div className="os-dock-inner">
                    {projects.map((p, i) => {
                        const id = `project-${i}`;
                        const running = wins.some((w) => w.id === id);
                        return (
                            <button
                                type="button"
                                key={p.id}
                                className={`os-dock-app ${running ? 'running' : ''}`}
                                style={
                                    { '--c': p.color } as React.CSSProperties
                                }
                                onClick={() => open('project', i)}
                                aria-label={p.title}
                            >
                                <span>{initials(p.title)}</span>
                                <em>{p.title}</em>
                            </button>
                        );
                    })}
                    <i className="os-dock-sep" />
                    {(['terminal', 'resume', 'contact'] as const).map((k) => (
                        <button
                            type="button"
                            key={k}
                            className={`os-dock-app sys ${wins.some((w) => w.id === k) ? 'running' : ''}`}
                            onClick={() => open(k)}
                            aria-label={TITLES[k]}
                        >
                            <span className={`os-i-${k}`}>{ICONS[k]}</span>
                            <em>{TITLES[k]}</em>
                        </button>
                    ))}
                </div>
            </footer>
        </div>
    );
}
