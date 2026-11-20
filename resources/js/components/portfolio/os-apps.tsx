import { useEffect, useRef, useState } from 'react';
import { EMAIL, JOURNEY } from '@/components/portfolio/cinematic-home';
import SkillSphere from '@/components/portfolio/skill-sphere';
import type { Project } from '@/types/project';

export type AppKind =
    | 'about'
    | 'projects'
    | 'project'
    | 'terminal'
    | 'resume'
    | 'skills'
    | 'contact';

export const initials = (t: string) =>
    t
        .split(/\s+/)
        .filter((w) => /\w/.test(w))
        .map((w) => w[0])
        .join('')
        .slice(0, 3);

type Open = (kind: AppKind, projectIndex?: number) => void;

/* ---------- About ---------- */
export function AboutApp({ open }: { open: Open }) {
    return (
        <div className="os-doc">
            <div className="os-about-head">
                <div className="os-avatar">ME</div>
                <div>
                    <h2>Mohamed Elhouni</h2>
                    <p className="os-muted">
                        Software Engineer · Full-Stack &amp; UI/UX · Benghazi,
                        Libya
                    </p>
                </div>
            </div>
            <p>
                Full-stack software engineer building internal business
                platforms with Laravel and React. I turn complex operational
                workflows — service requests, asset tracking, identity
                management and HR processes — into reliable, intuitive web
                applications, with a strong focus on interface design.
            </p>
            <h3>Journey</h3>
            <ol className="os-timeline">
                {JOURNEY.map((j) => (
                    <li key={j.t}>
                        <span>{j.d}</span>
                        <b>{j.t}</b>
                        <p>{j.p}</p>
                    </li>
                ))}
            </ol>
            <div className="os-row">
                <button
                    type="button"
                    className="os-btn os-btn-fill"
                    onClick={() => open('projects')}
                >
                    Open projects
                </button>
                <button
                    type="button"
                    className="os-btn"
                    onClick={() => open('resume')}
                >
                    Resume.pdf
                </button>
            </div>
        </div>
    );
}

/* ---------- Projects folder ---------- */
export function ProjectsApp({
    projects,
    open,
}: {
    projects: Project[];
    open: Open;
}) {
    return (
        <div className="os-folder">
            <p className="os-muted os-folder-hint">
                {projects.length} items · open one to read its brief
            </p>
            <div className="os-folder-grid">
                {projects.map((p, i) => (
                    <button
                        type="button"
                        key={p.id}
                        className="os-file"
                        style={{ '--c': p.color } as React.CSSProperties}
                        onDoubleClick={() => open('project', i)}
                        onKeyDown={(e) =>
                            e.key === 'Enter' && open('project', i)
                        }
                        onClick={(e) =>
                            (window.matchMedia('(pointer: coarse)').matches ||
                                window.innerWidth < 760) &&
                            (e.preventDefault(), open('project', i))
                        }
                    >
                        <span className="os-file-icon">
                            {initials(p.title)}
                        </span>
                        <span className="os-file-name">{p.title}</span>
                        <span className="os-file-type">{p.type}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

/* ---------- Single project ---------- */
export function ProjectApp({
    project: p,
    next,
}: {
    project: Project;
    next: () => void;
}) {
    const blocks = [
        ['The problem', p.problem],
        ['My role', p.role],
        ['Hardest challenge', p.challenge],
        ['Result', p.result],
    ].filter(([, v]) => v) as [string, string][];

    return (
        <div
            className="os-doc os-project"
            style={{ '--c': p.color } as React.CSSProperties}
        >
            <div className="os-p-hero">
                <span className="os-p-orb">{initials(p.title)}</span>
                <div>
                    <span className="os-p-type">{p.type}</span>
                    <h2>{p.title}</h2>
                    <p className="os-muted">{p.summary}</p>
                </div>
            </div>
            <div className="os-chips">
                {p.stack?.map((s) => (
                    <span key={s}>{s}</span>
                ))}
            </div>
            {p.image && (
                <img className="os-p-img" src={p.image} alt={p.title} />
            )}
            {blocks.map(([h, v]) => (
                <section key={h} className="os-p-block">
                    <h3>{h}</h3>
                    <p>{v}</p>
                </section>
            ))}
            <div className="os-row">
                {p.link && (
                    <a
                        className="os-btn os-btn-fill"
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Visit project ↗
                    </a>
                )}
                <button type="button" className="os-btn" onClick={next}>
                    Next project →
                </button>
            </div>
        </div>
    );
}

/* ---------- Resume ---------- */
export function ResumeApp() {
    return (
        <div className="os-resume">
            <div className="os-resume-bar">
                <span>Mohamed-Elhouni-CV.pdf</span>
                <a
                    className="os-btn os-btn-fill"
                    href="/cv.pdf"
                    download="Mohamed-Elhouni-CV.pdf"
                >
                    Download
                </a>
            </div>
            <iframe src="/cv.pdf#view=FitH&toolbar=0" title="Resume" />
        </div>
    );
}

/* ---------- Skills ---------- */
export function SkillsApp() {
    return (
        <div className="os-skills">
            <p className="os-muted">Drag the sphere to spin it</p>
            <SkillSphere />
        </div>
    );
}

/* ---------- Contact ---------- */
export function ContactApp() {
    const [copied, setCopied] = useState(false);
    const copy = () =>
        void navigator.clipboard?.writeText(EMAIL).then(
            () => {
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1600);
            },
            () => setCopied(false),
        );

    return (
        <div className="os-doc os-contact">
            <h2>Let’s build something.</h2>
            <p className="os-muted">
                Open to full-stack and front-end roles, freelance projects and
                collaborations.
            </p>
            <div className="os-contact-list">
                <button type="button" onClick={copy}>
                    <span>✉</span>
                    <b>Email</b>
                    <i>{copied ? 'Copied ✓' : 'Copy address'}</i>
                </button>
                <a href={`mailto:${EMAIL}`}>
                    <span>➤</span>
                    <b>Send an email</b>
                    <i>Opens your mail app</i>
                </a>
                <a
                    href="https://www.linkedin.com/in/moelhouni"
                    target="_blank"
                    rel="noreferrer"
                >
                    <span>in</span>
                    <b>LinkedIn</b>
                    <i>in/moelhouni</i>
                </a>
                <a
                    href="https://github.com/moelhouni"
                    target="_blank"
                    rel="noreferrer"
                >
                    <span>⌥</span>
                    <b>GitHub</b>
                    <i>github.com/moelhouni</i>
                </a>
            </div>
        </div>
    );
}

/* ---------- Terminal ---------- */
type Line = { kind: 'in' | 'out' | 'err' | 'accent'; text: string };

export function TerminalApp({
    projects,
    open,
}: {
    projects: Project[];
    open: Open;
}) {
    const [lines, setLines] = useState<Line[]>([
        { kind: 'accent', text: 'DETCHO OS — terminal' },
        { kind: 'out', text: 'Type "help" to see what you can do.' },
    ]);
    const [value, setValue] = useState('');
    const [history, setHistory] = useState<string[]>([]);
    const [hIdx, setHIdx] = useState(-1);
    const body = useRef<HTMLDivElement>(null);
    const input = useRef<HTMLInputElement>(null);

    useEffect(() => {
        body.current?.scrollTo({ top: body.current.scrollHeight });
    }, [lines]);

    const find = (q: string) => {
        const s = q.toLowerCase();
        const n = Number(s);
        if (n >= 1 && n <= projects.length) return n - 1;
        return projects.findIndex(
            (p) => p.slug.includes(s) || p.title.toLowerCase().includes(s),
        );
    };

    const run = (raw: string) => {
        const cmd = raw.trim();
        const out: Line[] = [{ kind: 'in', text: cmd }];
        const [name, ...rest] = cmd.split(/\s+/);
        const arg = rest.join(' ');

        switch ((name ?? '').toLowerCase()) {
            case '':
                break;
            case 'help':
                out.push(
                    { kind: 'out', text: 'whoami          who I am' },
                    { kind: 'out', text: 'ls              list projects' },
                    {
                        kind: 'out',
                        text: 'open <name|#>   open a project (e.g. open hr, open 2)',
                    },
                    { kind: 'out', text: 'skills          tech stack' },
                    { kind: 'out', text: 'cv              open my resume' },
                    { kind: 'out', text: 'contact         ways to reach me' },
                    { kind: 'out', text: 'date            time in Benghazi' },
                    { kind: 'out', text: 'clear           clear the screen' },
                );
                break;
            case 'whoami':
                out.push({
                    kind: 'out',
                    text: 'Mohamed Elhouni — Software Engineer (Full-Stack & UI/UX), Benghazi, Libya.',
                });
                break;
            case 'ls':
            case 'projects':
                projects.forEach((p, i) =>
                    out.push({
                        kind: 'out',
                        text: `${String(i + 1).padStart(2, ' ')}  ${p.slug.padEnd(30, ' ')} ${p.type}`,
                    }),
                );
                break;
            case 'open':
            case 'cd': {
                const i = find(arg);
                if (!arg || i < 0)
                    out.push({
                        kind: 'err',
                        text: `open: no such project "${arg}". Try "ls".`,
                    });
                else {
                    out.push({
                        kind: 'accent',
                        text: `Opening ${projects[i].title}…`,
                    });
                    window.setTimeout(() => open('project', i), 250);
                }
                break;
            }
            case 'skills':
                out.push({
                    kind: 'out',
                    text: 'Laravel · PHP · React · TypeScript · Angular · Inertia · Filament · Reverb · Tailwind · MySQL · PostgreSQL · Figma · Git',
                });
                window.setTimeout(() => open('skills'), 250);
                break;
            case 'cv':
            case 'resume':
                out.push({ kind: 'accent', text: 'Opening Resume.pdf…' });
                window.setTimeout(() => open('resume'), 250);
                break;
            case 'contact':
                out.push({
                    kind: 'out',
                    text: `${EMAIL} · linkedin.com/in/moelhouni · github.com/moelhouni`,
                });
                window.setTimeout(() => open('contact'), 250);
                break;
            case 'date':
                out.push({
                    kind: 'out',
                    text: new Intl.DateTimeFormat('en-GB', {
                        dateStyle: 'full',
                        timeStyle: 'medium',
                        timeZone: 'Africa/Tripoli',
                    }).format(new Date()),
                });
                break;
            case 'clear':
                setLines([]);
                return;
            case 'sudo':
                if (arg.toLowerCase().replace(/\s+/g, '-') === 'hire-me') {
                    out.push({
                        kind: 'accent',
                        text: 'Permission granted. Opening contact…',
                    });
                    window.setTimeout(() => open('contact'), 300);
                } else
                    out.push({
                        kind: 'err',
                        text: 'Nice try. (hint: sudo hire-me)',
                    });
                break;
            default:
                out.push({
                    kind: 'err',
                    text: `command not found: ${name}. Type "help".`,
                });
        }
        setLines((l) => [...l, ...out]);
    };

    const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            run(value);
            if (value.trim()) setHistory((h) => [value, ...h].slice(0, 30));
            setValue('');
            setHIdx(-1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const i = Math.min(hIdx + 1, history.length - 1);
            if (history[i] !== undefined) {
                setHIdx(i);
                setValue(history[i]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            const i = hIdx - 1;
            setHIdx(Math.max(i, -1));
            setValue(i >= 0 ? history[i] : '');
        }
    };

    const quick = ['help', 'ls', 'whoami', 'open hr', 'cv', 'sudo hire-me'];

    return (
        <div className="os-term" onClick={() => input.current?.focus()}>
            <div className="os-term-body" ref={body}>
                {lines.map((l, i) => (
                    <div key={i} className={`os-t-${l.kind}`}>
                        {l.kind === 'in' && (
                            <span className="os-t-prompt">
                                mohamed@detcho:~${' '}
                            </span>
                        )}
                        {l.text}
                    </div>
                ))}
                <div className="os-t-line">
                    <span className="os-t-prompt">mohamed@detcho:~$ </span>
                    <input
                        ref={input}
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        onKeyDown={onKey}
                        aria-label="Terminal input"
                        spellCheck={false}
                        autoComplete="off"
                    />
                </div>
            </div>
            <div className="os-term-quick">
                {quick.map((q) => (
                    <button key={q} type="button" onClick={() => run(q)}>
                        {q}
                    </button>
                ))}
            </div>
        </div>
    );
}
