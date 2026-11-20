import { Head } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { Mark } from '@/components/portfolio/brand';
import { EMAIL, JOURNEY, STACK } from '@/components/portfolio/cinematic-home';
import ProjectModal from '@/components/portfolio/project-modal';
import SkillSphere from '@/components/portfolio/skill-sphere';
import {
    gsap,
    useSmoothScroll,
} from '@/components/portfolio/use-smooth-scroll';
import type { Project } from '@/types/project';
import '../../../css/bento.css';

const initials = (t: string) =>
    t
        .split(/\s+/)
        .filter((w) => /\w/.test(w))
        .map((w) => w[0])
        .join('')
        .slice(0, 3);

// spotlight border that follows the mouse inside each tile
const glow = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
};

function useBenghaziTime() {
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const id = window.setInterval(() => setNow(new Date()), 1000);
        return () => window.clearInterval(id);
    }, []);
    const fmt = (o: Intl.DateTimeFormatOptions) =>
        new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Africa/Tripoli',
            ...o,
        }).format(now);
    const hour = Number(fmt({ hour: '2-digit', hour12: false }));
    return {
        time: fmt({
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
        }),
        day: fmt({ weekday: 'long', day: 'numeric', month: 'short' }),
        working: hour >= 8 && hour < 17,
    };
}

export default function BentoHome({ projects }: { projects: Project[] }) {
    useSmoothScroll();
    const root = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState<number | null>(null);
    const clock = useBenghaziTime();

    useEffect(() => {
        window.scrollTo(0, 0);
        (
            window as unknown as {
                lenis?: { scrollTo: (y: number, o: object) => void };
            }
        ).lenis?.scrollTo(0, { immediate: true });
        const ctx = gsap.context(() => {
            gsap.from('.bt-grid .bt', {
                y: 40,
                scale: 0.94,
                opacity: 0,
                duration: 0.9,
                ease: 'expo.out',
                stagger: { each: 0.06, from: 'start' },
                clearProps: 'transform,opacity',
            });
            gsap.from('.bt-name .ch', {
                yPercent: 110,
                stagger: 0.025,
                duration: 0.9,
                ease: 'expo.out',
                delay: 0.2,
            });
            gsap.utils.toArray<HTMLElement>('.bt-count').forEach((el) => {
                const o = { v: 0 };
                gsap.to(o, {
                    v: Number(el.dataset.n),
                    duration: 1.8,
                    delay: 0.4,
                    ease: 'power2.out',
                    onUpdate: () => {
                        el.textContent = String(Math.round(o.v));
                    },
                });
            });
            gsap.utils.toArray<HTMLElement>('.bt-reveal').forEach((el) =>
                gsap.from(el, {
                    y: 60,
                    opacity: 0,
                    duration: 0.9,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: el, start: 'top 90%' },
                }),
            );
        }, root);
        return () => ctx.revert();
    }, []);

    const work = projects.filter((p) => p.type === 'Work').length;

    return (
        <div ref={root} className="bento">
            <Head title="Software Engineer">
                <link
                    href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500&display=swap"
                    rel="stylesheet"
                />
            </Head>
            <header className="bt-top">
                <span className="bt-logo">
                    <Mark size={30} />
                    <b>DETCHO</b>
                </span>
                <a href={`mailto:${EMAIL}`} className="bt-hire">
                    <i /> Available for work
                </a>
            </header>

            <main className="bt-grid">
                {/* intro */}
                <section className="bt bt-hero" onPointerMove={glow}>
                    <p className="bt-kicker">Hello, I’m</p>
                    <h1 className="bt-name">
                        {'Mohamed'.split('').map((c, i) => (
                            <span key={i} className="ch">
                                {c}
                            </span>
                        ))}
                        <br />
                        <span className="ch grad">Elhouni</span>
                    </h1>
                    <p className="bt-role">
                        Software Engineer · Full-Stack &amp; UI/UX
                    </p>
                    <p className="bt-lead">
                        I build internal platforms real teams use every day —
                        clean interfaces on top of solid Laravel back-ends.
                    </p>
                    <div className="bt-actions">
                        <a href="#bento-work" className="bt-btn bt-btn-fill">
                            See projects ↓
                        </a>
                        <a href="/cv.pdf" download className="bt-btn">
                            Download CV
                        </a>
                    </div>
                </section>

                {/* sphere */}
                <section className="bt bt-sphere" onPointerMove={glow}>
                    <p className="bt-label">Tech stack · drag me</p>
                    <SkillSphere />
                </section>

                {/* clock */}
                <section className="bt bt-clock" onPointerMove={glow}>
                    <p className="bt-label">Benghazi, Libya</p>
                    <b className="bt-time">{clock.time}</b>
                    <p className="bt-day">{clock.day}</p>
                    <p className={`bt-status ${clock.working ? 'on' : ''}`}>
                        <i />{' '}
                        {clock.working
                            ? 'Working hours — I’ll reply fast'
                            : 'Off hours — I’ll reply tomorrow'}
                    </p>
                </section>

                {/* stats */}
                <section className="bt bt-stats" onPointerMove={glow}>
                    <div>
                        <b className="bt-count" data-n={projects.length}>
                            0
                        </b>
                        <small>projects</small>
                    </div>
                    <div>
                        <b className="bt-count" data-n={work}>
                            0
                        </b>
                        <small>in production</small>
                    </div>
                    <div>
                        <b className="bt-count" data-n={STACK.length}>
                            0
                        </b>
                        <small>technologies</small>
                    </div>
                </section>

                {/* brand */}
                <section className="bt bt-brand" onPointerMove={glow}>
                    <Mark size={84} className="bt-mark" />
                    <p className="bt-label">My brand</p>
                </section>

                {/* journey */}
                <section className="bt bt-journey" onPointerMove={glow}>
                    <p className="bt-label">Journey</p>
                    <ol>
                        {JOURNEY.map((j) => (
                            <li key={j.t}>
                                <span>{j.d}</span>
                                <b>{j.t}</b>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* palette hint */}
                <button
                    type="button"
                    className="bt bt-k"
                    onPointerMove={glow}
                    onClick={() =>
                        window.dispatchEvent(new Event('open-command-palette'))
                    }
                >
                    <kbd>Ctrl</kbd>
                    <kbd>K</kbd>
                    <p>Search everything</p>
                </button>
            </main>

            <h2 id="bento-work" className="bt-section bt-reveal">
                Projects <em>{projects.length}</em>
            </h2>
            <div className="bt-work">
                {projects.map((p, i) => (
                    <button
                        type="button"
                        key={p.id}
                        className={`bt bt-project bt-reveal ${p.featured ? 'big' : ''}`}
                        style={{ '--c': p.color } as React.CSSProperties}
                        onPointerMove={glow}
                        onClick={() => setOpen(i)}
                    >
                        <span className="bt-p-top">
                            <span className="bt-p-orb">
                                {initials(p.title)}
                            </span>
                            <span className="bt-p-type">{p.type}</span>
                        </span>
                        <span className="bt-p-title">{p.title}</span>
                        <span className="bt-p-sum">{p.summary}</span>
                        <span className="bt-p-stack">
                            {p.stack?.slice(0, 4).map((s) => (
                                <i key={s}>{s}</i>
                            ))}
                        </span>
                        <span className="bt-p-go">Read brief ↗</span>
                    </button>
                ))}
            </div>

            <section
                id="bento-contact"
                className="bt bt-contact bt-reveal"
                onPointerMove={glow}
            >
                <h2>
                    Let’s build <em>something.</em>
                </h2>
                <div className="bt-actions">
                    <a href={`mailto:${EMAIL}`} className="bt-btn bt-btn-fill">
                        Email me
                    </a>
                    <a
                        href="https://github.com/moelhouni"
                        target="_blank"
                        rel="noreferrer"
                        className="bt-btn"
                    >
                        GitHub
                    </a>
                    <a
                        href="https://www.linkedin.com/in/moelhouni"
                        target="_blank"
                        rel="noreferrer"
                        className="bt-btn"
                    >
                        LinkedIn
                    </a>
                </div>
            </section>

            <footer className="bt-foot">
                © {new Date().getFullYear()} Mohamed Elhouni · DETCHO
            </footer>

            {open !== null && (
                <ProjectModal
                    projects={projects}
                    index={open}
                    onChange={setOpen}
                    onClose={() => setOpen(null)}
                />
            )}
        </div>
    );
}
