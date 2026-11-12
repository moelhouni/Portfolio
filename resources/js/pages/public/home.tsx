import { Head, Link } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import CodeWindow from '@/components/portfolio/code-window';
import { ThemeToggle, usePfTheme } from '@/components/portfolio/theme-toggle';
import { gsap, useSmoothScroll } from '@/components/portfolio/use-smooth-scroll';
import type { Project } from '@/types/project';
import '../../../css/portfolio.css';

const STACK = ['Laravel', 'PHP', 'React', 'TypeScript', 'Angular', 'Inertia.js', 'Node.js', 'Blade', 'MySQL', 'PostgreSQL', 'SQLite', 'Figma', 'Git'];

const JOURNEY = [
    { d: 'Feb 2026', t: 'B.Sc. Software Engineering', p: 'Libyan International University. Graduation project MAHARAT — UI design and core features of a web application.' },
    { d: 'Apr 2026', t: 'Joined O3 Group', p: 'Started building internal web systems — ticketing, asset management and ID cards — with Laravel, React and Inertia.' },
    { d: 'Now', t: 'Software Engineer — O3 Group', p: 'Building and improving the company’s internal platforms, with a focus on front-end and UI/UX.' },
];

const EMAIL = 'moelhouni020@gmail.com';

export default function Home({ projects }: { projects: Project[] }) {
    useSmoothScroll();
    const { theme, toggle } = usePfTheme();
    const root = useRef<HTMLDivElement>(null);
    const glow = useRef<HTMLDivElement>(null);
    const featured = projects.filter((p) => p.featured);
    const others = projects.filter((p) => !p.featured);

    useEffect(() => {
        const move = (e: PointerEvent) => glow.current && gsap.to(glow.current, { x: e.clientX, y: e.clientY, duration: 0.6, ease: 'power3' });
        window.addEventListener('pointermove', move);

        const ctx = gsap.context(() => {
            gsap.timeline()
                .from('.hero-char', { yPercent: 120, rotate: 8, stagger: 0.03, duration: 1.1, ease: 'expo.out' })
                .from('.hero-fade', { y: 24, opacity: 0, stagger: 0.12, duration: 0.8 }, '-=0.7');

            gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) =>
                gsap.from(el, { y: 70, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }),
            );

            gsap.to('.about-word', { opacity: 1, stagger: 0.04, scrollTrigger: { trigger: '.about-text', start: 'top 75%', end: 'bottom 40%', scrub: true } });

            gsap.utils.toArray<HTMLElement>('.stack-card').forEach((card, i, all) => {
                if (i === all.length - 1) return;
                gsap.to(card, {
                    scale: 0.9, opacity: 0.35, filter: 'blur(3px)',
                    scrollTrigger: { trigger: card, start: 'top 12%', end: 'bottom 12%', scrub: true },
                });
            });

            gsap.to('.journey-fill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.journey', start: 'top 70%', end: 'bottom 60%', scrub: true } });

            gsap.utils.toArray<HTMLElement>('.count').forEach((el) => {
                const o = { v: 0 };
                gsap.to(o, { v: Number(el.dataset.n), duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => { el.textContent = `${Math.round(o.v)}+`; } });
            });
        }, root);

        return () => {
            window.removeEventListener('pointermove', move);
            ctx.revert();
        };
    }, []);

    const spotlight = (e: React.PointerEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
    };

    const go = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        (window as unknown as { lenis?: { scrollTo: (t: string) => void } }).lenis?.scrollTo(id);
    };

    return (
        <div ref={root} className="pf">
            <Head title="Software Engineer">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500&display=swap" rel="stylesheet" />
            </Head>

            <nav className="pf-nav">
                <a href="#top" onClick={go('#top')} className="pf-logo">ME<span>.</span></a>
                <div className="pf-links">
                    <a href="#about" onClick={go('#about')}>About</a>
                    <a href="#work" onClick={go('#work')}>Work</a>
                    <a href="#journey" onClick={go('#journey')}>Journey</a>
                    <a href="#contact" onClick={go('#contact')} className="pf-pill">Contact</a>
                    <ThemeToggle theme={theme} onToggle={toggle} />
                </div>
            </nav>

            {/* HERO */}
            <header id="top" className="pf-hero">
                <div className="pf-hero-inner">
                    <p className="hero-fade pf-eyebrow"><span className="pf-dot" /> Available for opportunities · Benghazi, Libya</p>
                    <h1 className="pf-title">
                        {['Mohamed', 'Elhouni'].map((line) => (
                            <span key={line} className="pf-line">
                                {line.split('').map((c, i) => <span key={i} className="hero-char">{c === ' ' ? ' ' : c}</span>)}
                            </span>
                        ))}
                    </h1>
                    <p className="hero-fade pf-role">Software Engineer <span>/</span> Front-End &amp; UI/UX</p>
                    <p className="hero-fade pf-lead">I build internal platforms that real teams use every day — clean interfaces on top of solid Laravel back-ends.</p>
                    <div className="hero-fade pf-btns">
                        <a href="#work" onClick={go('#work')} className="pf-btn pf-btn-fill">View my work</a>
                        <a href="/cv.pdf" download className="pf-btn">Download CV</a>
                    </div>
                </div>
                <div className="hero-fade pf-hero-code"><CodeWindow /></div>
            </header>

            <div className="pf-marquee">
                <div className="pf-track">
                    {[...STACK, ...STACK].map((s, i) => <span key={i}>{s}<i>✦</i></span>)}
                </div>
            </div>

            {/* ABOUT */}
            <section id="about" className="pf-section">
                <p className="reveal pf-kicker">01 — About</p>
                <p className="about-text">
                    {'Software Engineering graduate who turns everyday company workflows — support tickets, IT assets, ID cards, HR requests — into clean, fast web systems. I care most about the front-end: the details that make a tool feel effortless to the people who use it.'
                        .split(' ').map((w, i) => <span key={i} className="about-word">{w} </span>)}
                </p>
                <div className="pf-stats">
                    <div className="reveal"><b className="count" data-n={projects.length}>0</b><small>Projects built</small></div>
                    <div className="reveal"><b className="count" data-n={projects.filter((p) => p.type === 'Work').length}>0</b><small>Internal company systems</small></div>
                    <div className="reveal"><b className="count" data-n={STACK.length}>0</b><small>Technologies</small></div>
                </div>
            </section>

            {/* FEATURED — stacking cards */}
            <section id="work" className="pf-section">
                <p className="reveal pf-kicker">02 — Selected work</p>
                <h2 className="reveal pf-h2">Systems in <em>daily use</em></h2>
                <div className="pf-stack">
                    {featured.map((p, i) => (
                        <article key={p.id} className="stack-card" style={{ '--c': p.color, top: `${12 + i * 2}vh` } as React.CSSProperties}>
                            <div className="pf-sc-text">
                                <span className="pf-num">0{i + 1} · {p.type}</span>
                                <h3>{p.title}</h3>
                                <p>{p.summary}</p>
                                <div className="pf-chips">{p.stack?.map((s) => <span key={s}>{s}</span>)}</div>
                                <Link href={`/projects/${p.slug}`} className="pf-btn pf-btn-fill">Read case study →</Link>
                            </div>
                            <div className="pf-sc-visual">
                                {p.image ? <img src={p.image} alt={p.title} /> : <div className="pf-orb"><span>{p.title.split(' ').map((w) => w[0]).join('').slice(0, 3)}</span></div>}
                            </div>
                        </article>
                    ))}
                </div>

                <h2 className="reveal pf-h2 pf-mt">More <em>projects</em></h2>
                <div className="pf-grid">
                    {others.map((p) => (
                        <Link key={p.id} href={`/projects/${p.slug}`} onPointerMove={spotlight} className="reveal pf-card" style={{ '--c': p.color } as React.CSSProperties}>
                            <span className="pf-badge">{p.type}</span>
                            <h3>{p.title}</h3>
                            <p>{p.summary}</p>
                            <div className="pf-chips">{p.stack?.map((s) => <span key={s}>{s}</span>)}</div>
                            <span className="pf-arrow">↗</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* JOURNEY */}
            <section id="journey" className="pf-section">
                <p className="reveal pf-kicker">03 — Journey</p>
                <div className="journey">
                    <div className="journey-line"><div className="journey-fill" /></div>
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
                <h2 className="reveal pf-big">Let’s build<br /><em>something.</em></h2>
                <a href={`mailto:${EMAIL}`} className="reveal pf-mail">{EMAIL}</a>
                <div className="reveal pf-btns pf-center">
                    <a href="https://github.com/moelhouni" target="_blank" rel="noreferrer" className="pf-btn">GitHub</a>
                    <a href="https://www.linkedin.com/in/moelhouni" target="_blank" rel="noreferrer" className="pf-btn">LinkedIn</a>
                    <a href={`mailto:${EMAIL}`} className="pf-btn pf-btn-fill">Email me</a>
                </div>
            </section>

            <footer className="pf-footer">
                <span>© {new Date().getFullYear()} Mohamed Elhouni</span>
                <span>Laravel · React · Three.js</span>
            </footer>
        </div>
    );
}
