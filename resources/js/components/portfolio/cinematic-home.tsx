import { Head } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import ProjectModal from '@/components/portfolio/project-modal';
import ParticleIntro from '@/components/portfolio/particle-intro';
import SkillSphere from '@/components/portfolio/skill-sphere';
import { Mark, Wordmark } from '@/components/portfolio/brand';
import {
    gsap,
    useSmoothScroll,
} from '@/components/portfolio/use-smooth-scroll';
import type { Project } from '@/types/project';
import '../../../css/portfolio.css';

export const STACK = [
    'Laravel',
    'PHP',
    'React',
    'TypeScript',
    'Angular',
    'Inertia.js',
    'Tailwind',
    'Filament',
    'Reverb',
    'Blade',
    'MySQL',
    'PWA',
    'Figma',
    'Git',
];

export const JOURNEY = [
    {
        d: 'Feb 2026',
        t: 'B.Sc. Software Engineering',
        p: 'Libyan International University. Graduation project MAHARAT — UI design and core features of a web application.',
    },
    {
        d: 'Apr 2026',
        t: 'IT Support — O3 Group',
        p: 'Joined as a trainee, then full-time IT Support: device setup, Microsoft Entra ID, Zabbix monitoring on Proxmox — while starting to contribute to internal web systems.',
    },
    {
        d: 'Oct 2026 — Now',
        t: 'Software Engineer — O3 Group',
        p: 'Building full-stack internal systems with Laravel, React, Inertia and TypeScript — including the O3 Employee Portal with Microsoft SSO and the HR Management System.',
    },
];

export const EMAIL = 'moelhouni020@gmail.com';

export default function CinematicHome({ projects }: { projects: Project[] }) {
    useSmoothScroll();
    const root = useRef<HTMLDivElement>(null);
    const heroTl = useRef<gsap.core.Timeline | null>(null);
    const [open, setOpen] = useState<number | null>(null);

    // The intro plays once per browser session; returning visitors go straight to the page.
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

    useEffect(() => {
        history.scrollRestoration = 'manual';
        window.scrollTo(0, 0);
        (
            window as unknown as {
                lenis?: { scrollTo: (y: number, o: object) => void };
            }
        ).lenis?.scrollTo(0, { immediate: true });
        const spot = document.querySelector<HTMLElement>('.pf-spot');
        let mf = 0,
            mx = 0,
            my = 0;
        const paint = () => {
            mf = 0;
            if (!spot) return;
            spot.style.transform = `translate3d(${mx}px,${my}px,0)`;
            spot.style.backgroundPosition = `${-((mx - 260) % 26)}px ${-((my - 260) % 26)}px`;
        };
        const move = (e: PointerEvent) => {
            mx = e.clientX;
            my = e.clientY;
            if (!mf) mf = requestAnimationFrame(paint);
        };
        window.addEventListener('pointermove', move);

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
                    '.hero-char',
                    {
                        yPercent: 120,
                        rotate: 8,
                        stagger: 0.03,
                        duration: 1.1,
                        ease: 'expo.out',
                    },
                    0.2,
                )
                .from(
                    '.sphere',
                    {
                        scale: 0.3,
                        opacity: 0,
                        rotate: -40,
                        duration: 1.6,
                        ease: 'expo.out',
                    },
                    '<',
                )
                .from(
                    '.hero-fade',
                    {
                        scale: 0.85,
                        y: 24,
                        opacity: 0,
                        transformOrigin: '50% 50%',
                        stagger: 0.1,
                        duration: 0.8,
                        ease: 'back.out(1.4)',
                    },
                    '-=0.8',
                )
                .from(
                    '.pf-nav',
                    { y: -80, opacity: 0, duration: 0.7, ease: 'power3.out' },
                    '-=0.9',
                );

            // returning visitor: no intro, animate the hero straight away
            if (!document.querySelector('.pf-intro')) heroTl.current.play(0.9);

            gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) =>
                gsap.from(el, {
                    y: 70,
                    opacity: 0,
                    duration: 1.1,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: el, start: 'top 88%' },
                }),
            );

            gsap.to('.about-word', {
                opacity: 1,
                stagger: 0.04,
                scrollTrigger: {
                    trigger: '.about-text',
                    start: 'top 75%',
                    end: 'bottom 40%',
                    scrub: true,
                },
            });

            const track = document.querySelector<HTMLElement>('.hz-track');
            if (track) {
                const dist = () => track.scrollWidth - window.innerWidth;
                const hz = gsap.to(track, {
                    x: () => -dist(),
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.hz',
                        start: 'top top',
                        end: () => `+=${dist()}`,
                        pin: true,
                        scrub: 0.4,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                    },
                });
                gsap.to('.hz-progress i', {
                    scaleX: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.hz',
                        start: 'top top',
                        end: () => `+=${dist()}`,
                        scrub: true,
                    },
                });
                gsap.utils.toArray<HTMLElement>('.hz-card').forEach((card) => {
                    gsap.from(card.querySelector('.pf-sc-visual'), {
                        scale: 0.7,
                        rotate: -6,
                        opacity: 0,
                        scrollTrigger: {
                            trigger: card,
                            containerAnimation: hz,
                            start: 'left 90%',
                            end: 'left 40%',
                            scrub: true,
                        },
                    });

                    // brief pops up while the card is centered, then leaves as you keep scrolling
                    const brief = card.querySelector('.hz-brief');
                    const rows = card.querySelectorAll(
                        '.hz-brief-head, .hz-brief-row',
                    );
                    gsap.timeline({
                        scrollTrigger: {
                            trigger: card,
                            containerAnimation: hz,
                            start:
                                window.innerWidth < 860
                                    ? 'center 80%'
                                    : 'center 45%',
                            end:
                                window.innerWidth < 860
                                    ? 'center 10%'
                                    : 'center -5%',
                            scrub: 0.5,
                        },
                    })
                        .fromTo(
                            brief,
                            { autoAlpha: 0, scale: 0.85, y: 80, rotateX: 12 },
                            {
                                autoAlpha: 1,
                                scale: 1,
                                y: 0,
                                rotateX: 0,
                                duration: 1,
                                ease: 'back.out(1.4)',
                            },
                        )
                        .from(
                            rows,
                            { y: 30, opacity: 0, stagger: 0.15, duration: 0.6 },
                            0.3,
                        )
                        .to(
                            card.querySelector('.pf-sc-text'),
                            {
                                opacity: 0.25,
                                filter: 'blur(2px)',
                                duration: 0.6,
                            },
                            0,
                        )
                        .to({}, { duration: 2 })
                        .to(brief, {
                            autoAlpha: 0,
                            scale: 0.9,
                            y: -60,
                            duration: 0.8,
                            ease: 'power2.in',
                        })
                        .to(
                            card.querySelector('.pf-sc-text'),
                            { opacity: 1, filter: 'blur(0px)', duration: 0.6 },
                            '<',
                        );
                });
            }

            gsap.to('.journey-fill', {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.journey',
                    start: 'top 70%',
                    end: 'bottom 60%',
                    scrub: true,
                },
            });

            gsap.utils.toArray<HTMLElement>('.count').forEach((el) => {
                const o = { v: 0 };
                gsap.to(o, {
                    v: Number(el.dataset.n),
                    duration: 2,
                    ease: 'power2.out',
                    scrollTrigger: { trigger: el, start: 'top 90%' },
                    onUpdate: () => {
                        el.textContent = `${Math.round(o.v)}+`;
                    },
                });
            });
        });

        return () => {
            window.removeEventListener('pointermove', move);
            ctx.revert();
        };
    }, []);

    const go = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        (
            window as unknown as { lenis?: { scrollTo: (t: string) => void } }
        ).lenis?.scrollTo(id);
    };

    return (
        <>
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
            <div ref={root} className="pf">
                <div className="pf-spot" aria-hidden />
                <Head title="Software Engineer">
                    <link
                        rel="preconnect"
                        href="https://fonts.googleapis.com"
                    />
                    <link
                        href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500&display=swap"
                        rel="stylesheet"
                    />
                </Head>

                <nav className="pf-nav">
                    <a href="#top" onClick={go('#top')} className="pf-logo">
                        <Mark size={34} className="pf-mark" />
                    </a>
                    <div className="pf-links">
                        <a href="#about" onClick={go('#about')}>
                            About
                        </a>
                        <a href="#work" onClick={go('#work')}>
                            Work
                        </a>
                        <a href="#journey" onClick={go('#journey')}>
                            Journey
                        </a>
                        <a
                            href="#contact"
                            onClick={go('#contact')}
                            className="pf-pill"
                        >
                            Contact
                        </a>
                    </div>
                </nav>

                {/* HERO */}
                <header id="top" className="pf-hero">
                    <div className="pf-hero-inner">
                        <p className="hero-fade pf-eyebrow">
                            <span className="pf-dot" /> Available for
                            opportunities · Benghazi, Libya
                        </p>
                        <h1 className="pf-title">
                            {['Mohamed', 'Elhouni'].map((line) => (
                                <span key={line} className="pf-line">
                                    {line === 'Elhouni' ? (
                                        <span className="hero-char hero-grad">
                                            {line}
                                        </span>
                                    ) : (
                                        line.split('').map((c, i) => (
                                            <span key={i} className="hero-char">
                                                {c}
                                            </span>
                                        ))
                                    )}
                                </span>
                            ))}
                        </h1>
                        <p className="hero-fade pf-role">
                            Full-Stack Developer <span>/</span> UI/UX
                        </p>
                        <p className="hero-fade pf-lead">
                            I build internal platforms that real teams use every
                            day — clean interfaces on top of solid Laravel
                            back-ends.
                        </p>
                        <div className="hero-fade pf-btns">
                            <a
                                href="#work"
                                onClick={go('#work')}
                                className="pf-btn pf-btn-fill"
                            >
                                View my work
                            </a>
                            <a href="/cv.pdf" download className="pf-btn">
                                Download CV
                            </a>
                        </div>
                    </div>
                    <div className="pf-hero-code">
                        <SkillSphere />
                    </div>
                </header>

                <div className="pf-marquee">
                    <div className="pf-track">
                        {[...STACK, ...STACK].map((s, i) => (
                            <span key={i}>
                                {s}
                                <i>✦</i>
                            </span>
                        ))}
                    </div>
                </div>

                {/* ABOUT */}
                <section id="about" className="pf-section">
                    <p className="reveal pf-kicker">01 — About</p>
                    <p className="about-text">
                        {'Full-stack software engineer building internal business platforms with Laravel and React. I turn complex operational workflows — service requests, asset tracking, identity management and HR processes — into reliable, intuitive web applications, with a strong focus on interface design and the details that make software effortless to use.'
                            .split(' ')
                            .map((w, i) => (
                                <span key={i} className="about-word">
                                    {w}{' '}
                                </span>
                            ))}
                    </p>
                    <div className="pf-stats">
                        <div className="reveal">
                            <b className="count" data-n={projects.length}>
                                0
                            </b>
                            <small>Projects built</small>
                        </div>
                        <div className="reveal">
                            <b
                                className="count"
                                data-n={
                                    projects.filter((p) => p.type === 'Work')
                                        .length
                                }
                            >
                                0
                            </b>
                            <small>Internal company systems</small>
                        </div>
                        <div className="reveal">
                            <b className="count" data-n={STACK.length}>
                                0
                            </b>
                            <small>Technologies</small>
                        </div>
                    </div>
                </section>

                {/* FEATURED — stacking cards */}
                <section id="work" className="hz">
                    <div className="hz-track">
                        <div className="hz-intro">
                            <p className="pf-kicker">02 — Selected work</p>
                            <h2 className="pf-h2">
                                Systems in <em>daily use</em>
                            </h2>
                            <p className="pf-lead">
                                Scroll to explore {projects.length} projects →
                            </p>
                        </div>
                        {projects.map((p, i) => (
                            <article
                                key={p.id}
                                className="stack-card hz-card"
                                style={
                                    { '--c': p.color } as React.CSSProperties
                                }
                            >
                                <div className="pf-sc-text">
                                    <span className="pf-num">
                                        0{i + 1} · {p.type}
                                    </span>
                                    <h3>{p.title}</h3>
                                    <p>{p.summary}</p>
                                    <div className="pf-chips">
                                        {p.stack?.map((s) => (
                                            <span key={s}>{s}</span>
                                        ))}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setOpen(i)}
                                        className="pf-btn pf-btn-fill"
                                    >
                                        Read case study →
                                    </button>
                                </div>
                                <div className="pf-sc-visual">
                                    {p.image ? (
                                        <img src={p.image} alt={p.title} />
                                    ) : (
                                        <div className="pf-orb">
                                            <span>
                                                {p.title
                                                    .split(' ')
                                                    .map((w) => w[0])
                                                    .join('')
                                                    .slice(0, 3)}
                                            </span>
                                        </div>
                                    )}
                                </div>
                                <div className="hz-brief" aria-hidden>
                                    <div className="hz-brief-head">
                                        <span className="pf-num">
                                            0{i + 1} · Brief
                                        </span>
                                        <h4>{p.title}</h4>
                                    </div>
                                    {(
                                        [
                                            ['The problem', p.problem],
                                            ['My role', p.role],
                                            ['Hardest challenge', p.challenge],
                                            ['Result', p.result],
                                        ] as [string, string | null][]
                                    )
                                        .filter(([, v]) => v)
                                        .map(([h, v]) => (
                                            <div
                                                key={h}
                                                className="hz-brief-row"
                                            >
                                                <b>{h}</b>
                                                <p>{v}</p>
                                            </div>
                                        ))}
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className="hz-progress">
                        <i />
                    </div>
                </section>

                {/* JOURNEY */}
                <section id="journey" className="pf-section">
                    <p className="reveal pf-kicker">03 — Journey</p>
                    <div className="journey">
                        <div className="journey-line">
                            <div className="journey-fill" />
                        </div>
                        {JOURNEY.map((j) => (
                            <div key={j.t} className="reveal journey-item">
                                <span>{j.d}</span>
                                <h3>{j.t}</h3>
                                <p>{j.p}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CONTACT */}
                <section id="contact" className="pf-contact">
                    <p className="reveal pf-kicker">04 — Contact</p>
                    <h2 className="reveal pf-big">
                        Let’s build
                        <br />
                        <em>something.</em>
                    </h2>
                    <div className="reveal pf-btns pf-center">
                        <a
                            href="https://github.com/moelhouni"
                            target="_blank"
                            rel="noreferrer"
                            className="pf-btn"
                        >
                            GitHub
                        </a>
                        <a
                            href="https://www.linkedin.com/in/moelhouni"
                            target="_blank"
                            rel="noreferrer"
                            className="pf-btn"
                        >
                            LinkedIn
                        </a>
                        <a
                            href={`mailto:${EMAIL}`}
                            className="pf-btn pf-btn-fill"
                        >
                            Email me
                        </a>
                    </div>
                </section>

                <div className="pf-brand-end reveal">
                    <Wordmark />
                </div>
                <footer className="pf-footer">
                    <span>© {new Date().getFullYear()} Mohamed Elhouni</span>
                </footer>
            </div>
            {open !== null && (
                <ProjectModal
                    projects={projects}
                    index={open}
                    onChange={setOpen}
                    onClose={() => setOpen(null)}
                />
            )}
        </>
    );
}
