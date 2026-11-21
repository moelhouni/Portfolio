import { Head } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { Mark } from '@/components/portfolio/brand';
import { JOURNEY, STACK } from '@/components/portfolio/cinematic-home';
import EmberRibbons from '@/components/portfolio/ember-ribbons';
import ParticleIntro from '@/components/portfolio/particle-intro';
import ProjectModal from '@/components/portfolio/project-modal';
import {
    gsap,
    useSmoothScroll,
} from '@/components/portfolio/use-smooth-scroll';
import type { Project } from '@/types/project';
import '../../../css/editorial.css';

// WhatsApp chat link — the number is only in the link, never shown on the page
const WHATSAPP = 'https://wa.me/218930202003';

const PRINCIPLES = [
    {
        t: 'Clarity first',
        d: 'Interfaces people understand on the first try — no manual needed.',
        tone: 'dark',
    },
    {
        t: 'Built for real teams',
        d: 'Every system starts from how people actually work, not how a spec imagines it.',
        tone: 'light',
    },
    {
        t: 'Performance',
        d: 'Fast pages, lean queries and smooth motion — speed is part of the design.',
        tone: 'ember',
    },
    {
        t: 'Ownership',
        d: 'From database to the last pixel, I care about the whole thing working.',
        tone: 'dark',
    },
];

const SERVICES = [
    [
        'Full-stack web applications',
        'Laravel back-ends with React + Inertia front-ends, from data model to deployment.',
    ],
    [
        'Internal tools & dashboards',
        'HR, ticketing, assets, approvals — systems that replace spreadsheets and paper.',
    ],
    [
        'UI / UX design',
        'Wireframes, interface design and design systems that stay consistent as products grow.',
    ],
    [
        'Integrations & real-time',
        'Microsoft SSO, REST APIs, Reverb websockets and the glue between systems.',
    ],
];

const initials = (t: string) =>
    t
        .split(/\s+/)
        .filter((w) => /\w/.test(w))
        .map((w) => w[0])
        .join('')
        .slice(0, 3);

function useBenghaziTime() {
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const id = window.setInterval(() => setNow(new Date()), 15000);
        return () => window.clearInterval(id);
    }, []);
    return new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Africa/Tripoli',
    }).format(now);
}

export default function EditorialHome({ projects }: { projects: Project[] }) {
    useSmoothScroll();
    const root = useRef<HTMLDivElement>(null);
    const heroTl = useRef<gsap.core.Timeline | null>(null);
    const [open, setOpen] = useState<number | null>(null);
    const [showAll, setShowAll] = useState(false);
    const time = useBenghaziTime();
    const work = projects.filter((p) => p.type === 'Work').length;

    // intro plays once per browser session
    const [showIntro, setShowIntro] = useState(() => {
        try {
            return !sessionStorage.getItem('pf-intro-seen');
        } catch {
            return true;
        }
    });
    const introPlayed = useRef(false);
    const finishIntro = () => {
        if (introPlayed.current) return;
        introPlayed.current = true;
        try {
            sessionStorage.setItem('pf-intro-seen', '1');
        } catch {
            /* storage unavailable */
        }
        heroTl.current?.play();
    };
    const skipIntro = () => {
        finishIntro();
        setShowIntro(false);
    };

    const go = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        (
            window as unknown as { lenis?: { scrollTo: (t: string) => void } }
        ).lenis?.scrollTo(id);
    };

    useEffect(() => {
        history.scrollRestoration = 'manual';
        window.scrollTo(0, 0);
        (
            window as unknown as {
                lenis?: { scrollTo: (y: number, o: object) => void };
            }
        ).lenis?.scrollTo(0, { immediate: true });

        const ctx = gsap.context(() => {
            heroTl.current = gsap
                .timeline({ paused: true })
                .to('.pf-intro-bg', {
                    opacity: 0,
                    duration: 0.9,
                    ease: 'power2.out',
                })
                .set('.pf-intro', { pointerEvents: 'none' })
                .from(
                    '.ed-hero-canvas',
                    { opacity: 0, duration: 1.6, ease: 'power2.out' },
                    0.1,
                )
                .from(
                    '.ed-big .w',
                    {
                        yPercent: 115,
                        duration: 1.2,
                        stagger: 0.08,
                        ease: 'expo.out',
                    },
                    0.2,
                )
                .from(
                    '.ed-meta > *',
                    {
                        y: -16,
                        opacity: 0,
                        stagger: 0.06,
                        duration: 0.7,
                        ease: 'power3.out',
                    },
                    0.3,
                )
                .from(
                    '.ed-hero-foot > *',
                    { y: 16, opacity: 0, stagger: 0.06, duration: 0.7 },
                    0.6,
                );

            if (!document.querySelector('.pf-intro')) heroTl.current.play(0.9);

            // hero type drifts slower than the page
            gsap.to('.ed-big', {
                yPercent: 18,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.ed-hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            });

            // vertical side labels fade in at the top of their section
            gsap.utils.toArray<HTMLElement>('.ed-side').forEach((el) =>
                gsap.from(el, {
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el.parentElement,
                        start: 'top 75%',
                    },
                }),
            );

            // statement: words light up while scrolling
            gsap.to('.ed-statement .wd', {
                color: 'var(--ink)',
                stagger: 0.05,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.ed-statement',
                    start: 'top 80%',
                    end: 'bottom 45%',
                    scrub: true,
                },
            });

            gsap.utils.toArray<HTMLElement>('.ed-reveal').forEach((el) =>
                gsap.from(el, {
                    y: 60,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: el, start: 'top 88%' },
                }),
            );

            gsap.utils.toArray<HTMLElement>('.ed-card').forEach((card) => {
                gsap.from(card, {
                    y: 80,
                    opacity: 0,
                    duration: 1.1,
                    ease: 'expo.out',
                    scrollTrigger: { trigger: card, start: 'top 92%' },
                });
                const vis = card.querySelector('.ed-card-vis');
                if (vis)
                    gsap.fromTo(
                        vis,
                        { scale: 1.18 },
                        {
                            scale: 1,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: card,
                                start: 'top bottom',
                                end: 'bottom top',
                                scrub: true,
                            },
                        },
                    );
            });

            gsap.utils.toArray<HTMLElement>('.ed-num').forEach((el) => {
                const o = { v: 0 };
                gsap.to(o, {
                    v: Number(el.dataset.n),
                    duration: 2,
                    ease: 'power2.out',
                    scrollTrigger: { trigger: el, start: 'top 90%' },
                    onUpdate: () => {
                        el.textContent = String(Math.round(o.v)).padStart(
                            2,
                            '0',
                        );
                    },
                });
            });

            gsap.from('.ed-principle', {
                y: 70,
                opacity: 0,
                stagger: 0.12,
                duration: 1,
                ease: 'expo.out',
                scrollTrigger: { trigger: '.ed-principles', start: 'top 80%' },
            });
            gsap.from('.ed-contact-big .w', {
                yPercent: 110,
                stagger: 0.08,
                duration: 1.2,
                ease: 'expo.out',
                scrollTrigger: { trigger: '.ed-contact', start: 'top 70%' },
            });
        });

        // magnetic buttons
        const mags = gsap.utils.toArray<HTMLElement>('.ed-mag');
        const handlers = mags.map((b) => {
            const move = (e: PointerEvent) => {
                const r = b.getBoundingClientRect();
                gsap.to(b, {
                    x: (e.clientX - r.left - r.width / 2) * 0.3,
                    y: (e.clientY - r.top - r.height / 2) * 0.3,
                    duration: 0.4,
                });
            };
            const leave = () =>
                gsap.to(b, {
                    x: 0,
                    y: 0,
                    duration: 0.7,
                    ease: 'elastic.out(1, .4)',
                });
            b.addEventListener('pointermove', move);
            b.addEventListener('pointerleave', leave);
            return () => {
                b.removeEventListener('pointermove', move);
                b.removeEventListener('pointerleave', leave);
            };
        });

        return () => {
            handlers.forEach((h) => h());
            ctx.revert();
        };
    }, []);

    const statement =
        'I build internal platforms where design meets engineering. My work turns complex company workflows into fast, clear web systems — without losing the people who use them.';
    const strong = new Set([
        'internal',
        'platforms',
        'design',
        'meets',
        'engineering.',
        'fast,',
        'clear',
        'web',
        'systems',
    ]);

    return (
        <div ref={root} className="ed">
            <Head title="Software Engineer">
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;800;900&family=Inter:wght@400;500&display=swap"
                    rel="stylesheet"
                />
            </Head>

            {showIntro && (
                <div className="pf-intro" aria-hidden>
                    <div className="pf-intro-bg" />
                    <ParticleIntro onDone={finishIntro} />
                    <button
                        type="button"
                        className="pf-skip"
                        onClick={skipIntro}
                    >
                        Skip intro →
                    </button>
                </div>
            )}

            {/* ============ HERO (dark) ============ */}
            <header id="top" className="ed-hero">
                <EmberRibbons className="ed-hero-canvas" />
                <div className="ed-meta">
                    <a href="#top" onClick={go('#top')} className="ed-logo">
                        <Mark size={22} /> SOFTWARE ENGINEER
                    </a>
                    <nav className="ed-nav">
                        <a href="#about" onClick={go('#about')}>
                            About
                        </a>
                        <a href="#work" onClick={go('#work')}>
                            Work
                        </a>
                        <a href="#journey" onClick={go('#journey')}>
                            Journey
                        </a>
                        <a href="#contact" onClick={go('#contact')}>
                            Contact
                        </a>
                    </nav>
                </div>

                <div className="ed-hero-type">
                    <h1 className="ed-big">
                        <span className="ln">
                            <span className="w">MOHAMED</span>
                        </span>
                        <span className="ln">
                            <span className="w ed-flow">ELHOUNI</span>
                        </span>
                    </h1>
                </div>

                <div className="ed-hero-foot">
                    <span className="ed-avail">
                        <i /> AVAILABLE FOR WORK
                    </span>
                    <span className="ed-socials">
                        <a
                            href="https://github.com/moelhouni"
                            target="_blank"
                            rel="noreferrer"
                        >
                            GITHUB
                        </a>
                        <a
                            href="https://www.linkedin.com/in/moelhouni"
                            target="_blank"
                            rel="noreferrer"
                        >
                            LINKEDIN
                        </a>
                        <a href="/cv.pdf" download className="ed-accent">
                            DOWNLOAD CV
                        </a>
                    </span>
                </div>
            </header>

            {/* ============ ABOUT (light) ============ */}
            <section id="about" className="ed-sec ed-light">
                <p className="ed-side" aria-hidden>
                    /about me
                </p>
                <div className="ed-rule">
                    <span>01</span>
                    <i />
                    <span>/INTRODUCTION</span>
                </div>
                <div className="ed-about">
                    <div className="ed-portrait ed-reveal">
                        <EmberRibbons className="ed-portrait-glow" />
                        <Mark size={110} className="ed-portrait-mark" />
                        <span>MOHAMED ELHOUNI — BENGHAZI, LIBYA</span>
                    </div>
                    <div>
                        <p className="ed-statement">
                            {statement.split(' ').map((w, i) => (
                                <span
                                    key={i}
                                    className={`wd ${strong.has(w) ? 'strong' : ''}`}
                                >
                                    {w}{' '}
                                </span>
                            ))}
                        </p>
                        <div className="ed-about-actions ed-reveal">
                            <a
                                href="#work"
                                onClick={go('#work')}
                                className="ed-btn ed-btn-dark ed-mag"
                            >
                                View projects
                            </a>
                            <a
                                href="/cv.pdf"
                                download
                                className="ed-btn ed-mag"
                            >
                                Download CV
                            </a>
                        </div>
                    </div>
                </div>
                <div className="ed-worked ed-reveal">
                    <span>/WORKED WITH</span>
                    <div className="ed-logos">
                        <div className="ed-logos-track">
                            {[...STACK, ...STACK].map((s, i) => (
                                <b
                                    key={i}
                                    style={
                                        {
                                            animationDelay: `${-(i % STACK.length) * 0.45}s`,
                                        } as React.CSSProperties
                                    }
                                >
                                    <i />
                                    {s}
                                </b>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ WORK (light) ============ */}
            <section id="work" className="ed-sec ed-light ed-work">
                <p className="ed-side" aria-hidden>
                    /featured
                </p>
                <div className="ed-rule">
                    <span>02</span>
                    <i />
                    <span>/SELECTED WORK</span>
                </div>
                <h2 className="ed-h2 ed-reveal">
                    <i className="ed-dots" /> selected projects
                </h2>
                <div className="ed-grid">
                    {projects
                        .slice(0, showAll ? projects.length : 3)
                        .map((p, i) => (
                            <button
                                type="button"
                                key={p.id}
                                className={`ed-card ${i >= 3 ? 'ed-card-new' : ''}`}
                                style={
                                    { '--c': p.color } as React.CSSProperties
                                }
                                onClick={() => setOpen(i)}
                            >
                                <span className="ed-card-media">
                                    <span className="ed-card-vis">
                                        {p.image ? (
                                            <img src={p.image} alt="" />
                                        ) : (
                                            <span className="ed-card-orb">
                                                {initials(p.title)}
                                            </span>
                                        )}
                                    </span>
                                    <span className="ed-card-open">
                                        Read brief ↗
                                    </span>
                                </span>
                                <span className="ed-card-meta">
                                    <b>{p.title}</b>
                                    <span>{p.type.toUpperCase()} / 2026</span>
                                </span>
                                <span className="ed-card-sum">{p.summary}</span>
                            </button>
                        ))}
                </div>
                {projects.length > 3 && (
                    <div className="ed-more">
                        <button
                            type="button"
                            className="ed-btn ed-btn-dark ed-mag"
                            onClick={() => {
                                setShowAll((v) => !v);
                                window.setTimeout(
                                    () => ScrollTrigger.refresh(),
                                    60,
                                );
                                if (showAll)
                                    (
                                        window as unknown as {
                                            lenis?: {
                                                scrollTo: (t: string) => void;
                                            };
                                        }
                                    ).lenis?.scrollTo('#work');
                            }}
                        >
                            {showAll ? 'Show less' : 'View all work'}
                        </button>
                    </div>
                )}
            </section>

            {/* ============ FACTS (light) ============ */}
            <section id="journey" className="ed-sec ed-light ed-facts">
                <p className="ed-side" aria-hidden>
                    /facts
                </p>
                <div className="ed-rule">
                    <span>03</span>
                    <i />
                    <span>/FACTS &amp; FIGURES</span>
                </div>
                <div className="ed-facts-grid">
                    <div className="ed-fact ed-reveal">
                        <b className="ed-num" data-n={projects.length}>
                            00
                        </b>
                        <span>Projects built</span>
                    </div>
                    <div className="ed-fact ed-reveal">
                        <b className="ed-num" data-n={work}>
                            00
                        </b>
                        <span>Systems in production</span>
                    </div>
                    <div className="ed-fact ed-reveal">
                        <b className="ed-num" data-n={STACK.length}>
                            00
                        </b>
                        <span>Technologies</span>
                    </div>
                    <div className="ed-fact ed-reveal">
                        <b>2026</b>
                        <span>B.Sc. Software Engineering</span>
                    </div>
                </div>
                <ol className="ed-journey">
                    {JOURNEY.map((j) => (
                        <li key={j.t} className="ed-reveal">
                            <span>{j.d}</span>
                            <b>{j.t}</b>
                            <p>{j.p}</p>
                        </li>
                    ))}
                </ol>
            </section>

            {/* ============ PRINCIPLES (light) ============ */}
            <section className="ed-sec ed-light ed-principles">
                <p className="ed-side" aria-hidden>
                    /principles
                </p>
                <div className="ed-principles-head ed-reveal">
                    <h2 className="ed-h2">
                        <i className="ed-dots" /> work principles
                    </h2>
                    <p>
                        Every system is built around the people who use it every
                        day.
                    </p>
                </div>
                <div className="ed-principle-grid">
                    {PRINCIPLES.map((p, i) => (
                        <article
                            key={p.t}
                            className={`ed-principle ${p.tone} p${i}`}
                        >
                            {p.tone !== 'light' && (
                                <EmberRibbons className="ed-principle-glow" />
                            )}
                            <b>{p.t}</b>
                            <p>{p.d}</p>
                        </article>
                    ))}
                </div>
            </section>

            {/* ============ SERVICES (light) ============ */}
            <section className="ed-sec ed-light ed-services">
                <p className="ed-side" aria-hidden>
                    /services
                </p>
                <div className="ed-rule">
                    <span>04</span>
                    <i />
                    <span>/WHAT I DO</span>
                </div>
                <ul className="ed-service-list">
                    {SERVICES.map(([t, d], i) => (
                        <li key={t} className="ed-reveal">
                            <span className="ed-service-n">0{i + 1}</span>
                            <b>{t}</b>
                            <p>{d}</p>
                            <span className="ed-service-arrow">↗</span>
                        </li>
                    ))}
                </ul>
            </section>

            {/* ============ CONTACT (dark) ============ */}
            <section id="contact" className="ed-contact">
                <EmberRibbons className="ed-contact-canvas" />
                <p className="ed-contact-kicker">HAVE A PROJECT IN MIND?</p>
                <h2 className="ed-contact-big">
                    <span className="ln">
                        <span className="w">LET’S</span>
                    </span>
                    <span className="ln">
                        <span className="w">TALK.</span>
                    </span>
                </h2>
                <div className="ed-contact-actions">
                    <a
                        href={WHATSAPP}
                        target="_blank"
                        rel="noreferrer"
                        className="ed-btn ed-btn-ember ed-mag ed-wa"
                        aria-label="Chat on WhatsApp"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="20"
                            height="20"
                            fill="currentColor"
                            aria-hidden
                        >
                            <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.03-.2-.31a8.2 8.2 0 1 1 6.96 3.85Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.8 4.8 0 0 0 1 2.56 11 11 0 0 0 4.22 3.73c1.57.68 2.19.74 2.98.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.17-.47-.29Z" />
                        </svg>
                        WhatsApp me
                    </a>
                    <a
                        href="https://www.linkedin.com/in/moelhouni"
                        target="_blank"
                        rel="noreferrer"
                        className="ed-btn ed-btn-ghost ed-mag"
                    >
                        LinkedIn
                    </a>
                    <a
                        href="https://github.com/moelhouni"
                        target="_blank"
                        rel="noreferrer"
                        className="ed-btn ed-btn-ghost ed-mag"
                    >
                        GitHub
                    </a>
                </div>
                <footer className="ed-foot">
                    <span>
                        <Mark size={16} /> DETCHO
                    </span>
                    <span className="ed-copy">
                        © {new Date().getFullYear()} Mohamed Elhouni
                    </span>
                    <span>BENGHAZI, LIBYA / {time}</span>
                </footer>
            </section>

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
