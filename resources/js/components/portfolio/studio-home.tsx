import { useEffect, useRef, useState } from 'react';
import { STACK } from '@/components/portfolio/data';
import { DICT } from '@/components/portfolio/i18n';
import type { Lang } from '@/components/portfolio/i18n';
import CaseSheet from '@/components/portfolio/case-sheet';
import { cardCover, initials } from '@/components/portfolio/covers';
import { StackLogo } from '@/components/portfolio/stack-logos';
import { Mark } from '@/components/portfolio/brand';
import { STUDIO } from '@/components/portfolio/studio-i18n';
import ContributionSkyline from '@/components/ui/contribution-skyline';
import ImageStreamHero from '@/components/portfolio/corridor';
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

// the opening intro (red wave + name). Off for now; set to true to bring it back.
const SHOW_INTRO = false;

// set once the intro has played in this page load; a language switch re-mounts the page but skips it
let introDone = !SHOW_INTRO;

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
    projects,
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
    // the corridor card that was clicked, so the sheet grows out of it
    const from = useRef<HTMLElement | null>(null);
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

    const work = projects.filter((p) => p.type === 'Work').length;
    // em dashes read as machine-written: swap them for plain punctuation
    const plain = (v: string) => v.replace(/\s*—\s*/g, ar ? '، ' : ', ');
    const name = (p: Project) => p.title.replace(/\s*—\s*/g, ' · ');

    // the menu button on small screens, where the links are hidden
    const [menu, setMenu] = useState(false);
    const go = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        setMenu(false);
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
            // hero fades in after the curtain
            gsap.from('.st-hero .fade', {
                opacity: 0,
                y: 18,
                duration: 0.9,
                stagger: 0.08,
                delay: introDone ? 0.4 : 4,
            });

            // the name opens as you scroll down: first line goes left, second goes right.
            // scrolling back up brings them together again.
            const open = {
                ease: 'none',
                scrollTrigger: {
                    trigger: '.st-hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            };
            gsap.to('.st-name-1', { xPercent: -25, ...open });
            gsap.to('.st-name-2', { xPercent: 25, ...open });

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

            // on touch screens the page often stops short of the very bottom,
            // so the big name is shown filled there instead of tied to the scroll
            if (matchMedia('(hover: none)').matches) {
                return;
            }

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

    return (
        <div ref={root} className="st" lang={lang} dir={ar ? 'rtl' : 'ltr'}>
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
                className={`st-bar ${scrolled || menu ? 'is-scrolled' : ''} ${light ? 'is-light' : ''} ${menu ? 'is-open' : ''}`}
            >
                <a href="#top" onClick={go('#top')} className="st-logo">
                    <Mark size={26} />
                    <span className="st-logo-word">DETCH</span>
                </a>
                <div className="st-links" id="st-menu">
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
                    <button
                        type="button"
                        className="st-menu-btn"
                        aria-label="Menu"
                        aria-expanded={menu}
                        aria-controls="st-menu"
                        onClick={() => setMenu((m) => !m)}
                    >
                        <i />
                        <i />
                    </button>
                </div>
            </nav>

            {/* Hero */}
            <header id="top" className="st-hero">
                <div className="st-glow" aria-hidden />
                <div className="st-hero-art fade">
                    <img
                        src="/images/hero.webp"
                        alt=""
                        width={1812}
                        height={1558}
                        fetchPriority="high"
                    />
                    {/* white text with difference blend: dark on the wall, light on the suit */}
                    <h1 className="st-hero-name">
                        <span className="st-name-1">{t.name[0]}</span>
                        <span className="st-name-2 st-grad">{t.name[1]}</span>
                    </h1>
                </div>

                <div className="st-hero-foot">
                    <div className="fade">
                        <p className="st-avail">
                            <i /> {s.roles[1]}
                        </p>
                        <p className="st-lead">{s.lead}</p>
                        <div className="st-hero-btns">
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
                                className="st-btn st-btn-ghost st-hero-cv"
                            >
                                {t.cv}
                            </a>
                            <a
                                href="https://github.com/moelhouni"
                                target="_blank"
                                rel="noreferrer"
                                className="st-btn st-btn-ghost st-hero-gh-m"
                            >
                                <ContactIcon d={siGithub.path} />
                                GitHub
                            </a>
                        </div>
                    </div>
                    <a
                        href="https://github.com/moelhouni"
                        target="_blank"
                        rel="noreferrer"
                        className="st-btn st-btn-ghost fade st-hero-gh"
                    >
                        <ContactIcon d={siGithub.path} />
                        GitHub
                    </a>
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

                {/* trial: projects hang on a rail instead of the book */}
                {/* projects fly toward you down a corridor; hover pauses it, click opens one */}
                <ImageStreamHero
                    className="st-rail st-reveal"
                    cards={projects.length}
                    speed={34}
                    onPick={(i, el) => {
                        from.current = el;
                        setOpen(i);
                    }}
                    images={projects.map((p) => {
                        const c = cardCover(p);

                        return {
                            alt: name(p),
                            preview: (
                                <span className="st-stream-peek">
                                    <span
                                        className={
                                            'st-stream-card' +
                                            (c.stock ? ' is-cover' : '')
                                        }
                                    >
                                        {c.src && <img src={c.src} alt="" />}
                                    </span>
                                    <span className="st-peek-text">
                                        <b dir="ltr">{name(p)}</b>
                                        <small>
                                            {plain(
                                                (ar && p.summary_ar) ||
                                                    p.summary,
                                            )}
                                        </small>
                                    </span>
                                </span>
                            ),
                            node: (
                                <span
                                    className={
                                        'st-stream-card' +
                                        (c.stock ? ' is-cover' : '')
                                    }
                                >
                                    {c.src ? (
                                        <img src={c.src} alt="" />
                                    ) : (
                                        <b>{initials(p.title)}</b>
                                    )}
                                    <span dir="ltr">{name(p)}</span>
                                </span>
                            ),
                        };
                    })}
                >
                    <p className="st-stream-hint">{s.workLead}</p>
                </ImageStreamHero>
                {/* phones get a row of cards to swipe instead of the corridor */}
                <div className="st-stream-list">
                    {projects.map((p, i) => {
                        const c = cardCover(p);

                        return (
                            <button
                                type="button"
                                key={p.id}
                                onClick={(e) => {
                                    from.current = e.currentTarget;
                                    setOpen(i);
                                }}
                            >
                                <span
                                    className={
                                        'st-stream-card' +
                                        (c.stock ? ' is-cover' : '')
                                    }
                                >
                                    {c.src ? (
                                        <img src={c.src} alt="" />
                                    ) : (
                                        <b>{initials(p.title)}</b>
                                    )}
                                </span>
                                <span dir="ltr">{name(p)}</span>
                            </button>
                        );
                    })}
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
                    {split('DETCH')}
                </p>
                <footer className="st-foot">
                    <span aria-hidden />
                    <span>
                        © {new Date().getFullYear()} {t.copyright}
                    </span>
                    <a href="#top" onClick={go('#top')}>
                        {t.backToTop} ↑
                    </a>
                </footer>
            </section>

            {open !== null && (
                <CaseSheet
                    projects={projects}
                    index={open}
                    from={() =>
                        from.current?.isConnected
                            ? from.current.getBoundingClientRect()
                            : null
                    }
                    onChange={setOpen}
                    onClose={() => setOpen(null)}
                />
            )}
        </div>
    );
}
