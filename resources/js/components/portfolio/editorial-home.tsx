import { Head } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { Mark } from '@/components/portfolio/brand';
import { STACK } from '@/components/portfolio/cinematic-home';
import EmberRibbons from '@/components/portfolio/ember-ribbons';
import { DICT } from '@/components/portfolio/i18n';
import type { Lang } from '@/components/portfolio/i18n';
import LineIntro from '@/components/portfolio/line-intro';
import ProjectModal from '@/components/portfolio/project-modal';
import {
    gsap,
    ScrollTrigger,
    useSmoothScroll,
} from '@/components/portfolio/use-smooth-scroll';
import type { Project } from '@/types/project';
import '../../../css/editorial.css';

// WhatsApp chat link — the number is only in the link, never shown on the page
const WHATSAPP = 'https://wa.me/218930202003';
const PRINCIPLE_TONES = ['dark', 'light', 'ember', 'dark'] as const;

// set once the intro has played in this page load; a language switch re-mounts the page but skips it
let introDoneThisLoad = false;

const initials = (t: string) =>
    t
        .split(/\s+/)
        .filter((w) => /\w/.test(w))
        .map((w) => w[0])
        .join('')
        .slice(0, 3);

type Props = { projects: Project[]; lang: Lang; onLang: (l: Lang) => void };

export default function EditorialHome({ projects, lang, onLang }: Props) {
    useSmoothScroll();
    const t = DICT[lang];
    const root = useRef<HTMLDivElement>(null);
    const heroTl = useRef<gsap.core.Timeline | null>(null);
    const [open, setOpen] = useState<number | null>(null);
    const [showAll, setShowAll] = useState(false);
    const work = projects.filter((p) => p.type === 'Work').length;
    const strong = new Set(t.strong);

    // intro plays on every page load (not again when switching language)
    const [showIntro, setShowIntro] = useState(() => !introDoneThisLoad);
    const introPlayed = useRef(false);
    const finishIntro = () => {
        if (introPlayed.current) return;
        introPlayed.current = true;
        introDoneThisLoad = true;
        heroTl.current?.play();
        // fade the Skip button out right away, then remove the whole intro layer once the dots have burst
        gsap.to('.pf-skip', {
            opacity: 0,
            y: 10,
            duration: 0.3,
            pointerEvents: 'none',
        });
        window.setTimeout(() => setShowIntro(false), 1300);
    };
    const skipIntro = () => {
        finishIntro();
        setShowIntro(false);
    };

    const lenis = () =>
        (
            window as unknown as {
                lenis?: { scrollTo: (t: string | number, o?: object) => void };
            }
        ).lenis;
    const go = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        lenis()?.scrollTo(id, { offset: id === '#top' ? 0 : -64 });
    };

    // the top bar follows the page; it gets a solid background once you scroll
    const [scrolled, setScrolled] = useState(false);
    const [onLight, setOnLight] = useState(false);
    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 40);
            // match the bar to whatever section is just below it
            const y = 72;
            setOnLight(
                [...document.querySelectorAll('.ed-light')].some((s) => {
                    const r = s.getBoundingClientRect();
                    return r.top <= y && r.bottom >= y;
                }),
            );
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        const smooth = (
            window as unknown as {
                lenis?: { on: (e: string, f: () => void) => () => void };
            }
        ).lenis;
        const offSmooth = smooth?.on('scroll', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            offSmooth?.();
        };
    }, []);

    useEffect(() => {
        history.scrollRestoration = 'manual';
        window.scrollTo(0, 0);
        lenis()?.scrollTo(0, { immediate: true });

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

            // side labels: opacity only, so their rotation is never touched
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
        const handlers = gsap.utils.toArray<HTMLElement>('.ed-mag').map((b) => {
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
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div
            ref={root}
            className="ed"
            lang={lang}
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
            <Head title={lang === 'ar' ? 'مهندس برمجيات' : 'Software Engineer'}>
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;800;900&family=Inter:wght@400;500&family=Alexandria:wght@400;500;600;700;800;900&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            {showIntro && (
                <div className="pf-intro" aria-hidden>
                    <div className="pf-intro-bg" />
                    <LineIntro onDone={finishIntro} />
                    <button
                        type="button"
                        className="pf-skip"
                        onClick={skipIntro}
                    >
                        {t.skip}
                    </button>
                </div>
            )}

            {/* ============ HERO (dark) ============ */}
            <header id="top" className="ed-hero">
                <EmberRibbons className="ed-hero-canvas" />
                <div
                    className={`ed-meta ${scrolled ? 'scrolled' : ''} ${scrolled && onLight ? 'on-light' : ''}`}
                >
                    <a href="#top" onClick={go('#top')} className="ed-logo">
                        <Mark size={22} /> {t.role}
                    </a>
                    <nav className="ed-nav">
                        <a href="#about" onClick={go('#about')}>
                            {t.nav.about}
                        </a>
                        <a href="#work" onClick={go('#work')}>
                            {t.nav.work}
                        </a>
                        <a href="#journey" onClick={go('#journey')}>
                            {t.nav.journey}
                        </a>
                        <a href="#contact" onClick={go('#contact')}>
                            {t.nav.contact}
                        </a>
                    </nav>
                    <button
                        type="button"
                        className="ed-lang"
                        onClick={() => onLang(lang === 'en' ? 'ar' : 'en')}
                        aria-label={
                            lang === 'en'
                                ? 'التبديل إلى العربية'
                                : 'Switch to English'
                        }
                    >
                        <span className={lang === 'en' ? 'on' : ''}>EN</span>
                        <span className={lang === 'ar' ? 'on' : ''}>AR</span>
                    </button>
                </div>

                <div className="ed-hero-type">
                    <h1 className="ed-big">
                        <span className="ln">
                            <span className="w">{t.name[0]}</span>
                        </span>
                        <span className="ln">
                            <span className="w ed-flow">{t.name[1]}</span>
                        </span>
                    </h1>
                </div>

                <div className="ed-hero-foot">
                    <span className="ed-avail">
                        <i /> {t.available}
                    </span>
                    <span className="ed-socials">
                        <a
                            href="https://github.com/moelhouni"
                            target="_blank"
                            rel="noreferrer"
                        >
                            {t.github}
                        </a>
                        <a
                            href="https://www.linkedin.com/in/moelhouni"
                            target="_blank"
                            rel="noreferrer"
                        >
                            {t.linkedin}
                        </a>
                        <a href="/cv.pdf" download className="ed-accent">
                            {t.cv}
                        </a>
                    </span>
                </div>
            </header>

            {/* ============ ABOUT (light) ============ */}
            <section id="about" className="ed-sec ed-light">
                <p className="ed-side" aria-hidden>
                    {t.side.about}
                </p>
                <div className="ed-rule">
                    <span>01</span>
                    <i />
                    <span>{t.rule.intro}</span>
                </div>
                <div className="ed-about">
                    <div className="ed-portrait ed-reveal">
                        <EmberRibbons className="ed-portrait-glow" />
                        <Mark size={110} className="ed-portrait-mark" />
                        <span>{t.caption}</span>
                    </div>
                    <div>
                        <p className="ed-statement">
                            {t.statement.split(' ').map((w, i) => (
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
                                {t.viewProjects}
                            </a>
                            <a
                                href="/cv.pdf"
                                download
                                className="ed-btn ed-mag"
                            >
                                {t.cv}
                            </a>
                        </div>
                    </div>
                </div>
                <div className="ed-worked ed-reveal">
                    <span>{t.workedWith}</span>
                    <div className="ed-logos" dir="ltr">
                        <div className="ed-logos-track">
                            {[...STACK, ...STACK].map((s, i) => (
                                <b
                                    key={i}
                                    style={{
                                        animationDelay: `${-(i % STACK.length) * 0.45}s`,
                                    }}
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
                    {t.side.work}
                </p>
                <div className="ed-rule">
                    <span>02</span>
                    <i />
                    <span>{t.rule.work}</span>
                </div>
                <h2 className="ed-h2 ed-reveal">
                    <i className="ed-dots" /> {t.selected}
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
                                        {t.readBrief}
                                    </span>
                                </span>
                                <span className="ed-card-meta">
                                    <b dir="ltr">{p.title}</b>
                                    <span>
                                        {t.type[p.type] ?? p.type} / 2026
                                    </span>
                                </span>
                                <span className="ed-card-sum" dir="auto">
                                    {lang === 'ar' && p.summary_ar
                                        ? p.summary_ar
                                        : p.summary}
                                </span>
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
                                if (showAll) lenis()?.scrollTo('#work');
                            }}
                        >
                            {showAll ? t.showLess : t.viewAll}
                        </button>
                    </div>
                )}
            </section>

            {/* ============ FACTS (light) ============ */}
            <section id="journey" className="ed-sec ed-light ed-facts">
                <p className="ed-side" aria-hidden>
                    {t.side.facts}
                </p>
                <div className="ed-rule">
                    <span>03</span>
                    <i />
                    <span>{t.rule.facts}</span>
                </div>
                <div className="ed-facts-grid">
                    {[projects.length, work, STACK.length].map((n, i) => (
                        <div key={i} className="ed-fact ed-reveal">
                            <b className="ed-num" data-n={n}>
                                00
                            </b>
                            <span>{t.facts[i]}</span>
                        </div>
                    ))}
                    <div className="ed-fact ed-reveal">
                        <b>2026</b>
                        <span>{t.facts[3]}</span>
                    </div>
                </div>
                <ol className="ed-journey">
                    {t.journey.map((j) => (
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
                    {t.side.principles}
                </p>
                <div className="ed-principles-head ed-reveal">
                    <h2 className="ed-h2">
                        <i className="ed-dots" /> {t.principlesTitle}
                    </h2>
                    <p>{t.principlesLead}</p>
                </div>
                <div className="ed-principle-grid">
                    {t.principles.map((p, i) => (
                        <article
                            key={p.t}
                            className={`ed-principle ${PRINCIPLE_TONES[i]} p${i}`}
                        >
                            {PRINCIPLE_TONES[i] !== 'light' && (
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
                    {t.side.services}
                </p>
                <div className="ed-rule">
                    <span>04</span>
                    <i />
                    <span>{t.rule.services}</span>
                </div>
                <ul className="ed-service-list">
                    {t.services.map((s, i) => (
                        <li key={s.t} className="ed-reveal">
                            <span className="ed-service-n">0{i + 1}</span>
                            <b>{s.t}</b>
                            <p>{s.d}</p>
                            <span className="ed-service-arrow">
                                {lang === 'ar' ? '↖' : '↗'}
                            </span>
                        </li>
                    ))}
                </ul>
            </section>

            {/* ============ CONTACT (dark) ============ */}
            <section id="contact" className="ed-contact">
                <EmberRibbons className="ed-contact-canvas" />
                <button
                    type="button"
                    className="ed-top ed-mag"
                    onClick={() => lenis()?.scrollTo(0, { duration: 1.6 })}
                    aria-label={t.backToTop}
                >
                    <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                    >
                        <path d="M12 19V5M5 12l7-7 7 7" />
                    </svg>
                </button>
                <p className="ed-contact-kicker">{t.contactKicker}</p>
                <h2 className="ed-contact-big">
                    <span className="ln">
                        <span className="w">{t.contactBig[0]}</span>
                    </span>
                    <span className="ln">
                        <span className="w">{t.contactBig[1]}</span>
                    </span>
                </h2>
                <div className="ed-contact-actions">
                    <a
                        href={WHATSAPP}
                        target="_blank"
                        rel="noreferrer"
                        className="ed-btn ed-btn-ember ed-mag ed-wa"
                        aria-label={t.whatsapp}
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
                        {t.whatsapp}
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
                        © {new Date().getFullYear()} {t.copyright}
                    </span>
                    <span>{t.place}</span>
                </footer>
            </section>

            {open !== null && (
                <ProjectModal
                    projects={projects}
                    index={open}
                    onChange={setOpen}
                    onClose={() => setOpen(null)}
                    lang={lang}
                />
            )}
        </div>
    );
}
