import { Head } from '@inertiajs/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { STACK } from '@/components/portfolio/data';
import { DICT } from '@/components/portfolio/i18n';
import type { Lang } from '@/components/portfolio/i18n';
import ProjectModal from '@/components/portfolio/project-modal';
import { StackLogo } from '@/components/portfolio/stack-logos';
import { Mark } from '@/components/portfolio/brand';
import { SHOWCASE, STUDIO } from '@/components/portfolio/studio-i18n';
import ContributionSkyline from '@/components/ui/contribution-skyline';
import type { ContributionDay } from '@/components/ui/contribution-skyline';
import {
    gsap,
    ScrollTrigger,
    useSmoothScroll,
} from '@/components/portfolio/use-smooth-scroll';
import { siGithub, siGmail, siWhatsapp } from 'simple-icons';
import type { Project } from '@/types/project';
import '../../../css/portfolio.css';
import '../../../css/studio.css';

// WhatsApp chat link: the number is only in the link, never shown on the page

// contact logos, all drawn in the button's text colour
const LINKEDIN =
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';
// Clean shots for the projects that have one.
const SHOTS: Record<string, string> = {
    'O3 Employee Portal': '/images/work/portal-red.webp',
    'O3 Suppliers': '/images/work/suppliers-red.webp',
};

// GitHub activity in the site's reds, darkest to brightest
const ACTIVITY_PALETTE = {
    light: ['#f3b7bb', '#e0606a', '#b3121e', '#6e0a10'],
    dark: ['#3d0a0e', '#76101a', '#b3121e', '#ff4d5a'],
};

const ContactIcon = ({ d }: { d: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={d} />
    </svg>
);

// burgundy shades used as each project's own colour (cards and the project popup)
const WINES = ['#7a0a0a', '#8a0303', '#5a0505', '#9b0b16', '#6b0505'];

// set once the intro has played in this page load; a language switch re-mounts the page but skips it
let introDone = false;

const initials = (t: string) =>
    t
        .split(/\s+/)
        .filter((w) => /\w/.test(w))
        .map((w) => w[0])
        .join('')
        .slice(0, 3);

export type Contact = { whatsapp: string | null; email: string | null };

type Props = {
    projects: Project[];
    contact: Contact;
    contributions?: ContributionDay[] | null;
    lang: Lang;
};

type Lenis = {
    scrollTo: (t: string | number, o?: object) => void;
    on: (e: string, f: () => void) => () => void;
};
const lenis = () => (window as unknown as { lenis?: Lenis }).lenis;

export default function StudioHome({
    projects: raw,
    contact,
    contributions,
    lang,
}: Props) {
    useSmoothScroll();
    const s = STUDIO[lang];
    const t = DICT[lang];
    const ar = lang === 'ar';
    const root = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState<number | null>(null);
    const [pick, setPick] = useState(0);
    // the GitHub chart arrives late and grows when it turns 3D, so re-measure scroll positions whenever the page height changes
    useEffect(() => {
        let id = 0;
        let last = document.body.scrollHeight;
        const ro = new ResizeObserver(() => {
            if (document.body.scrollHeight === last) {
                return;
            }

            last = document.body.scrollHeight;
            window.clearTimeout(id);
            id = window.setTimeout(() => ScrollTrigger.refresh(), 250);
        });
        ro.observe(document.body);

        return () => {
            ro.disconnect();
            window.clearTimeout(id);
        };
    }, []);
    const [intro, setIntro] = useState(() => !introDone);
    const [active, setActive] = useState(0);
    const [light, setLight] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const projects = useMemo(
        () => raw.map((p, i) => ({ ...p, color: WINES[i % WINES.length] })),
        [raw],
    );
    // projects with a screenshot are shown as large stacked cards, the rest in a list
    const cases = projects.filter(
        (p) => p.featured || p.title === 'O3 Suppliers',
    );
    const [shot, setShot] = useState(0);
    useEffect(() => {
        const id = window.setInterval(
            () => setShot((n) => (n + 1) % SHOWCASE.length),
            3800,
        );
        return () => window.clearInterval(id);
    }, []);
    const work = projects.filter((p) => p.type === 'Work').length;
    // em dashes read as machine-written: swap them for plain punctuation
    const plain = (v: string) => v.replace(/\s*—\s*/g, ar ? '، ' : ', ');
    const text = (p: Project) => plain((ar && p.summary_ar) || p.summary);
    const name = (p: Project) => p.title.replace(/\s*—\s*/g, ' · ');

    const go = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        lenis()?.scrollTo(id, { offset: id === '#top' ? 0 : -80 });
    };

    // the floating bar switches to its light style over light sections
    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 30);
            setLight(
                [...document.querySelectorAll('.st-light')].some((el) => {
                    const r = el.getBoundingClientRect();
                    return r.top <= 44 && r.bottom >= 44;
                }),
            );
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        const off = lenis()?.on('scroll', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            off?.();
        };
    }, []);

    // intro: a burgundy wave rises, the name is written, then the curtain lifts away
    useEffect(() => {
        if (!intro) return;
        const ctx = gsap.context(() => {
            const counter = { v: 0 };
            const num = document.querySelector<HTMLElement>('.st-intro-num');
            gsap.timeline({
                onComplete: () => {
                    introDone = true;
                    setIntro(false);
                },
            })
                .to(counter, {
                    v: 100,
                    duration: 2.3,
                    ease: 'power2.inOut',
                    onUpdate: () =>
                        num &&
                        (num.textContent = String(
                            Math.round(counter.v),
                        ).padStart(3, '0')),
                })
                .fromTo(
                    '.st-wave',
                    { attr: { d: 'M0 100 Q50 100 100 100 L100 100 L0 100 Z' } },
                    {
                        attr: { d: 'M0 46 Q50 10 100 46 L100 100 L0 100 Z' },
                        duration: 0.9,
                        ease: 'power3.in',
                    },
                    0.1,
                )
                .to(
                    '.st-wave',
                    {
                        attr: { d: 'M0 0 Q50 0 100 0 L100 100 L0 100 Z' },
                        duration: 0.6,
                        ease: 'power3.out',
                    },
                    1,
                )
                .from(
                    '.st-intro-mark',
                    {
                        scale: 0.6,
                        opacity: 0,
                        rotate: -12,
                        duration: 0.7,
                        ease: 'back.out(1.6)',
                    },
                    1.05,
                )
                .from(
                    '.st-intro-name .c',
                    {
                        yPercent: 110,
                        duration: 0.7,
                        stagger: 0.025,
                        ease: 'power4.out',
                    },
                    1.15,
                )
                .from(
                    '.st-intro-role',
                    { opacity: 0, y: 12, duration: 0.5 },
                    1.6,
                )
                .to(
                    '.st-intro-mark, .st-intro-name .c, .st-intro-role, .st-intro-meta',
                    {
                        opacity: 0,
                        y: -24,
                        duration: 0.45,
                        stagger: 0.01,
                        ease: 'power2.in',
                    },
                    2.7,
                )
                .to(
                    '.st-intro',
                    {
                        yPercent: -100,
                        duration: 1.05,
                        ease: 'expo.inOut',
                    },
                    3.05,
                )
                .to(
                    '.st-intro-panel',
                    {
                        borderRadius: '0 0 50% 50% / 0 0 22vh 22vh',
                        duration: 0.6,
                    },
                    3.1,
                );
        });
        return () => ctx.revert();
    }, [intro]);

    // page motion
    useEffect(() => {
        history.scrollRestoration = 'manual';
        window.scrollTo(0, 0);
        lenis()?.scrollTo(0, { immediate: true });
        const reduce = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        if (reduce) return;

        const ctx = gsap.context(() => {
            // hero text rises in after the curtain
            gsap.from('.st-hero .rise', {
                yPercent: 105,
                duration: 1.2,
                stagger: 0.08,
                ease: 'expo.out',
                delay: introDone ? 0.15 : 3.7,
            });
            gsap.from('.st-hero .fade', {
                opacity: 0,
                y: 18,
                duration: 0.9,
                stagger: 0.08,
                delay: introDone ? 0.4 : 4,
            });

            // the showcase leans back a little as the page scrolls away
            gsap.to('.st-device', {
                rotateY: -10,
                rotateX: 8,
                y: 60,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.st-hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            });

            // statement words light up one by one
            gsap.fromTo(
                '.st-statement .w',
                { opacity: 0.14 },
                {
                    opacity: 1,
                    stagger: 0.05,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.st-statement',
                        start: 'top 85%',
                        end: 'bottom 80%',
                        scrub: true,
                    },
                },
            );

            // services: no pinning; each row lights up when it reaches the middle of the screen
            gsap.utils.toArray<HTMLElement>('.st-svc-row').forEach((row, i) =>
                ScrollTrigger.create({
                    trigger: row,
                    start: 'top 62%',
                    end: 'bottom 38%',
                    onToggle: (st) => st.isActive && setActive(i),
                }),
            );

            // selected work: an open book. The section holds and each page turns over to show the next
            const pages = gsap.utils.toArray<HTMLElement>('.st-case');
            const rtl = document.documentElement.dir === 'rtl';
            if (pages.length > 1 && window.innerWidth > 960) {
                pages.forEach((pg, k) =>
                    gsap.set(pg, { zIndex: pages.length - k }),
                );
                const book = gsap.timeline({
                    scrollTrigger: {
                        trigger: '.st-hwrap',
                        start: 'top top',
                        end: () =>
                            `+=${(pages.length - 1) * window.innerHeight}`,
                        pin: true,
                        scrub: 0.8,
                        invalidateOnRefresh: true,
                    },
                });
                pages.slice(0, -1).forEach((pg) => {
                    const page = pg.querySelector('.st-page-r');
                    const shade = pg.querySelector('.st-case-shade');
                    const cast = pg.querySelector('.st-cast');
                    const drop = pg.querySelector('.st-drop');
                    book.addLabel('turn')
                        // the page lifts, bends a little at the middle and settles on the left
                        .to(
                            page,
                            {
                                keyframes: {
                                    rotateY: [
                                        0,
                                        rtl ? 90 : -90,
                                        rtl ? 180 : -180,
                                    ],
                                    z: [0, 24, 0],
                                    easeEach: 'sine.inOut',
                                },
                                duration: 1.2,
                                ease: 'none',
                            },
                            'turn',
                        )
                        // light: the front darkens as it rises, the page below comes out of its shadow
                        .fromTo(
                            shade,
                            { opacity: 0 },
                            { opacity: 0.7, duration: 0.6, ease: 'sine.in' },
                            'turn',
                        )
                        .set(shade, { opacity: 0 }, 'turn+=0.6')
                        .fromTo(
                            cast,
                            { opacity: 0.8 },
                            { opacity: 0, duration: 1, ease: 'sine.out' },
                            'turn',
                        )
                        .fromTo(
                            drop,
                            { opacity: 0 },
                            { opacity: 0.85, duration: 0.6, ease: 'sine.in' },
                            'turn+=0.6',
                        )
                        // the back of the page is the next project's left page, so the swap is invisible
                        .set(pg, { visibility: 'hidden' })
                        .to({}, { duration: 0.3 });
                });
            }

            // numbers count up
            gsap.utils
                .toArray<HTMLElement>('.st-num b[data-to]')
                .forEach((el) => {
                    const end = Number(el.dataset.to);
                    const o = { v: 0 };
                    gsap.to(o, {
                        v: end,
                        duration: 1.6,
                        ease: 'power2.out',
                        scrollTrigger: { trigger: el, start: 'top 88%' },
                        onUpdate: () => {
                            el.textContent = String(Math.round(o.v)).padStart(
                                2,
                                '0',
                            );
                        },
                    });
                });

            // generic reveals
            gsap.utils.toArray<HTMLElement>('.st-reveal').forEach((el) =>
                gsap.from(el, {
                    y: 46,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: el, start: 'top 88%' },
                }),
            );

            // the big name at the bottom slides up letter by letter
            gsap.from('.st-giant .c', {
                yPercent: 100,
                stagger: 0.04,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.st-giant',
                    start: 'top 95%',
                    end: 'bottom bottom',
                    scrub: 0.6,
                },
            });

            // ...and fills like liquid once it is on screen: full at the very bottom, draining as you scroll back up
            gsap.fromTo(
                '.st-giant',
                { '--fill': -0.08 },
                {
                    '--fill': 1.08,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.st-giant',
                        start: 'top bottom',
                        end: 'max',
                        scrub: true,
                    },
                },
            );
        }, root);

        return () => ctx.revert();
    }, []);

    const split = (str: string) =>
        str.split('').map((c, i) => (
            <span
                key={i}
                className="c"
                style={{ '--i': i } as React.CSSProperties}
            >
                {c === ' ' ? ' ' : c}
            </span>
        ));

    // the words side of a spread; the back of each turning page shows the next one, so it lands seamlessly
    const leftPage = (p: Project, k: number) => {
        const i = projects.indexOf(p);
        return (
            <>
                <div className="st-case-text">
                    <span className="st-case-n">
                        {t.type[p.type] ?? p.type}
                    </span>
                    <h3>{name(p)}</h3>
                    <p>{text(p)}</p>
                    <ul>
                        {(p.stack ?? []).slice(0, 5).map((x) => (
                            <li key={x}>{x}</li>
                        ))}
                    </ul>
                    <button
                        type="button"
                        className="st-btn st-btn-wine"
                        onClick={() => setOpen(i)}
                    >
                        {s.viewCase}
                        <span aria-hidden>{ar ? '↖' : '↗'}</span>
                    </button>
                </div>
                <Mark size={30} className="st-page-mark" />
                <span className="st-folio">{k * 2 + 1}</span>
            </>
        );
    };

    return (
        <div ref={root} className="st" lang={lang} dir={ar ? 'rtl' : 'ltr'}>
            <Head title="Portfolio">
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Unbounded:wght@800&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap"
                />
            </Head>

            {intro && (
                <div className="st-intro" aria-hidden>
                    <div className="st-intro-panel">
                        <svg
                            className="st-intro-svg"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                        >
                            <defs>
                                <linearGradient
                                    id="st-wine"
                                    x1="0"
                                    y1="0"
                                    x2="1"
                                    y2="1"
                                >
                                    <stop offset="0" stopColor="#1f0202" />
                                    <stop offset="0.55" stopColor="#5a0505" />
                                    <stop offset="1" stopColor="#8a0303" />
                                </linearGradient>
                            </defs>
                            <path className="st-wave" fill="url(#st-wine)" />
                        </svg>
                        <Mark size={64} className="st-intro-mark" />
                        <p className="st-intro-name" dir="ltr">
                            <span className="ln">{split('Mohamed')}</span>
                            <span className="ln">
                                <em>{split('Elhouni')}</em>
                            </span>
                        </p>
                        <p className="st-intro-role">Software Engineer</p>
                        <div className="st-intro-meta">
                            <span>{s.loading}</span>
                            <span className="st-intro-num">000</span>
                        </div>
                    </div>
                    <button
                        type="button"
                        className="st-skip"
                        onClick={() => {
                            introDone = true;
                            setIntro(false);
                        }}
                    >
                        {t.skip}
                    </button>
                </div>
            )}

            {/* Floating bar */}
            <nav
                className={`st-bar ${scrolled ? 'is-scrolled' : ''} ${light ? 'is-light' : ''}`}
            >
                <a href="#top" onClick={go('#top')} className="st-logo">
                    <Mark size={26} />
                    DETCHH
                </a>
                <div className="st-links">
                    <a href="#work" onClick={go('#work')}>
                        {s.nav.work}
                    </a>
                    <a href="#services" onClick={go('#services')}>
                        {s.nav.services}
                    </a>
                    <a href="#about" onClick={go('#about')}>
                        {s.nav.about}
                    </a>
                    <a href="#contact" onClick={go('#contact')}>
                        {s.nav.contact}
                    </a>
                </div>
                <div className="st-bar-end">
                    <a
                        href="#contact"
                        onClick={go('#contact')}
                        className="st-btn st-btn-wine st-btn-sm"
                    >
                        {s.talk}
                    </a>
                </div>
            </nav>

            {/* Hero */}
            <header id="top" className="st-hero">
                <div className="st-glow" aria-hidden />
                <div className="st-hero-text">
                    <p className="st-avail fade">
                        <i /> {s.roles[1]}
                    </p>
                    <h1 className="st-h1">
                        <span className="ln">
                            <span className="rise">{t.name[0]}</span>
                        </span>
                        <span className="ln">
                            <span className="rise st-grad">{t.name[1]}</span>
                        </span>
                    </h1>
                    <p className="st-lead fade">{s.lead}</p>
                    <div className="st-actions fade">
                        <a
                            href="#work"
                            onClick={go('#work')}
                            className="st-btn st-btn-wine"
                        >
                            {s.seeWork}
                            <span aria-hidden>{ar ? '←' : '→'}</span>
                        </a>
                        <a
                            href="/cv.pdf"
                            download
                            className="st-btn st-btn-ghost"
                        >
                            {t.cv}
                        </a>
                    </div>
                </div>

                {/* two systems, one frame: it switches between them on its own */}
                <div className="st-show fade">
                    <div className="st-device">
                        <div className="st-browser">
                            <span className="dots" dir="ltr">
                                <i className="close">×</i>
                                <i className="min">−</i>
                                <i className="max">+</i>
                            </span>
                            <span className="url">{SHOWCASE[shot].label}</span>
                        </div>
                        <div className="st-device-screen">
                            {SHOWCASE.map((x, i) => (
                                <img
                                    key={x.src}
                                    src={x.src}
                                    alt=""
                                    className={i === shot ? 'on' : ''}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="st-show-dots">
                        {SHOWCASE.map((x, i) => (
                            <button
                                key={x.src}
                                type="button"
                                aria-label={x.label}
                                className={i === shot ? 'on' : ''}
                                onClick={() => setShot(i)}
                            />
                        ))}
                    </div>
                </div>
            </header>

            {/* Statement */}
            <section id="about" className="st-sec st-light st-statement-sec">
                <p className="st-label">{t.rule.intro}</p>
                <p className="st-statement">
                    {s.statement.split(' ').map((w, i) => (
                        <span key={i} className="w">
                            {w}{' '}
                        </span>
                    ))}
                </p>
                <p className="st-label st-stack-label">
                    {t.workedWith.replace('/', '')}
                </p>
                <div className="st-marquee" dir="ltr" aria-label={t.workedWith}>
                    <div className="st-marquee-track">
                        {[...STACK, ...STACK].map((name, i) => (
                            <StackLogo key={i} name={name} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Services */}
            <section id="services" className="st-services">
                <div className="st-services-pin">
                    <div className="st-svc-head">
                        <p className="st-label">{t.rule.services}</p>
                        <h2 className="st-h2">
                            {s.servicesTitle[0]}
                            <br />
                            <span className="st-grad">
                                {s.servicesTitle[1]}
                            </span>
                        </h2>
                    </div>
                    <ol className="st-svc-list">
                        {t.services.map((sv, i) => (
                            <li
                                key={sv.t}
                                className={`st-svc-row ${i === active ? 'on' : ''}`}
                            >
                                <span className="n">0{i + 1}</span>
                                <div>
                                    <b>{sv.t}</b>
                                    <p>{sv.d}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Work */}
            <section id="work" className="st-sec st-light st-work">
                <div className="st-work-head st-reveal">
                    <h2 className="st-h2">
                        {s.workTitle[0]}{' '}
                        <span className="st-grad">{s.workTitle[1]}</span>
                    </h2>
                    <p>{s.workLead}</p>
                </div>

                <div className="st-hwrap">
                    <div className="st-cases">
                        {/* the book opens on its inside cover */}
                        <article className="st-case st-cover">
                            <div
                                className="st-page st-page-l st-cover-l"
                                onPointerMove={(e) => {
                                    const r =
                                        e.currentTarget.getBoundingClientRect();
                                    e.currentTarget.style.setProperty(
                                        '--mx',
                                        `${e.clientX - r.left}px`,
                                    );
                                    e.currentTarget.style.setProperty(
                                        '--my',
                                        `${e.clientY - r.top}px`,
                                    );
                                }}
                            >
                                <span className="st-cover-frame" aria-hidden />
                                <span className="st-cover-ring">
                                    <Mark size={84} />
                                </span>
                                <span className="st-drop" aria-hidden />
                            </div>
                            <span className="st-cast" aria-hidden />
                            <div className="st-page st-page-r">
                                <div className="st-face st-cover-r">
                                    <b className="st-cover-word">DETCHH</b>
                                    <span className="st-cover-sub">
                                        {s.workTitle.join(' ')}
                                    </span>
                                </div>
                                <div
                                    className="st-face st-back"
                                    aria-hidden
                                    inert
                                >
                                    {cases[0] && leftPage(cases[0], 0)}
                                </div>
                                <span className="st-case-shade" aria-hidden />
                            </div>
                        </article>
                        {cases.map((p, k) => {
                            const i = projects.indexOf(p);
                            return (
                                <article key={p.id} className="st-case">
                                    <div className="st-page st-page-l">
                                        {leftPage(p, k)}
                                        <span className="st-drop" aria-hidden />
                                    </div>
                                    <span className="st-cast" aria-hidden />
                                    <div className="st-page st-page-r">
                                        <button
                                            type="button"
                                            className="st-face st-case-art"
                                            onClick={() => setOpen(i)}
                                            aria-label={p.title}
                                        >
                                            <span className="orb" aria-hidden />
                                            <b>{initials(p.title)}</b>
                                            <Mark size={30} className="mark" />
                                            <span className="st-folio">
                                                {k * 2 + 2} / {cases.length * 2}
                                            </span>
                                        </button>
                                        <div
                                            className="st-face st-back"
                                            aria-hidden
                                            inert
                                        >
                                            {cases[k + 1] &&
                                                leftPage(cases[k + 1], k + 1)}
                                        </div>
                                        <span
                                            className="st-case-shade"
                                            aria-hidden
                                        />
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>

                <div className="st-all">
                    <h3>{s.allTitle}</h3>
                    <div className="st-acc">
                        {projects.map((p, i) => {
                            const img = p.image ?? SHOTS[p.title];
                            const on = i === pick;

                            return (
                                <button
                                    type="button"
                                    key={p.id}
                                    className={
                                        'st-acc-item' + (on ? ' on' : '')
                                    }
                                    onPointerEnter={(e) =>
                                        e.pointerType === 'mouse' && setPick(i)
                                    }
                                    onFocus={() => setPick(i)}
                                    onClick={() =>
                                        on ? setOpen(i) : setPick(i)
                                    }
                                >
                                    {img ? (
                                        <img src={img} alt="" loading="lazy" />
                                    ) : (
                                        <span
                                            className="st-acc-art"
                                            aria-hidden
                                        >
                                            {initials(p.title)}
                                        </span>
                                    )}
                                    <span className="st-acc-num">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <span className="st-acc-label" dir="ltr">
                                        {name(p)}
                                    </span>
                                    <span className="st-acc-card">
                                        <span className="st-acc-type">
                                            {t.type[p.type] ?? p.type}
                                        </span>
                                        <b dir="ltr">{name(p)}</b>
                                        <span className="st-acc-sum">
                                            {text(p)}
                                        </span>
                                        <span className="st-acc-open">
                                            {s.viewCase} →
                                        </span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Numbers */}
            <section className="st-numbers">
                <h2 className="st-h2 st-reveal">
                    {s.numbersTitle[0]}
                    <br />
                    <span className="st-soft">{s.numbersTitle[1]}</span>
                </h2>
                <div className="st-nums">
                    {[projects.length, work, STACK.length].map((n, i) => (
                        <div key={i} className="st-num">
                            <b data-to={n}>00</b>
                            <span>{t.facts[i]}</span>
                        </div>
                    ))}
                    <div className="st-num">
                        <b>2026</b>
                        <span>{t.facts[3]}</span>
                    </div>
                </div>
            </section>

            {/* Journey */}
            <section id="journey" className="st-sec st-journey">
                <h2 className="st-h2 st-reveal">
                    {s.journeyTitle[0]}{' '}
                    <span className="st-grad">{s.journeyTitle[1]}</span>
                </h2>
                <ol>
                    {t.journey.map((j) => (
                        <li
                            key={j.t}
                            className="st-reveal"
                            onPointerMove={(e) => {
                                const r =
                                    e.currentTarget.getBoundingClientRect();
                                e.currentTarget.style.setProperty(
                                    '--mx',
                                    `${e.clientX - r.left}px`,
                                );
                                e.currentTarget.style.setProperty(
                                    '--my',
                                    `${e.clientY - r.top}px`,
                                );
                            }}
                        >
                            <span className="d">
                                {j.d.replace(/\s*—\s*/g, ' · ')}
                            </span>
                            <b>{j.t.replace(/\s*—\s*/g, ' · ')}</b>
                            <p>{plain(j.p)}</p>
                        </li>
                    ))}
                </ol>
                {/* real GitHub activity, refreshed from the API every few hours */}
                {contributions && contributions.length > 0 && (
                    <div className="st-activity st-reveal">
                        <ContributionSkyline
                            data={contributions}
                            palette={ACTIVITY_PALETTE}
                            footer={
                                <a
                                    href="https://github.com/moelhouni"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    github.com/moelhouni
                                </a>
                            }
                        />
                    </div>
                )}
            </section>

            {/* Contact */}
            <section id="contact" className="st-contact">
                <div className="st-glow st-glow-low" aria-hidden />
                <p className="st-label">{t.contactKicker}</p>
                <h2 className="st-h1 st-reveal">
                    {s.contactTitle[0]}
                    <br />
                    <span className="st-grad">{s.contactTitle[1]}</span>
                </h2>
                <p className="st-lead st-reveal">{s.contactLead}</p>
                <div className="st-actions st-contact-links st-reveal">
                    {contact.whatsapp && (
                        <a
                            href={`https://wa.me/${contact.whatsapp}`}
                            target="_blank"
                            rel="noreferrer"
                            className="st-btn st-btn-wine"
                        >
                            <ContactIcon d={siWhatsapp.path} />
                            {t.whatsapp}
                        </a>
                    )}
                    {contact.email && (
                        <a
                            href={`mailto:${contact.email}`}
                            className="st-btn st-btn-ghost"
                        >
                            <ContactIcon d={siGmail.path} />
                            {s.email}
                        </a>
                    )}
                    <a
                        href="https://www.linkedin.com/in/moelhouni"
                        target="_blank"
                        rel="noreferrer"
                        className="st-btn st-btn-ghost"
                    >
                        <ContactIcon d={LINKEDIN} />
                        LinkedIn
                    </a>
                    <a
                        href="https://github.com/moelhouni"
                        target="_blank"
                        rel="noreferrer"
                        className="st-btn st-btn-ghost"
                    >
                        <ContactIcon d={siGithub.path} />
                        GitHub
                    </a>
                </div>

                <p
                    className="st-giant"
                    dir="ltr"
                    aria-hidden
                    onPointerMove={(e) => {
                        const r = e.currentTarget.getBoundingClientRect();
                        e.currentTarget.style.setProperty(
                            '--mx',
                            `${e.clientX - r.left}px`,
                        );
                        e.currentTarget.style.setProperty(
                            '--my',
                            `${e.clientY - r.top}px`,
                        );
                    }}
                >
                    {split('DETCHH')}
                </p>
                <footer className="st-foot">
                    <span aria-hidden />
                    <span>
                        © {new Date().getFullYear()} {t.copyright}
                    </span>
                    <a href="#top" onClick={go('#top')}>
                        {t.backToTop} {ar ? '↑' : '↑'}
                    </a>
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
