import { Head, Link, router } from '@inertiajs/react';
import { useOverscrollAdvance } from '@/components/portfolio/use-overscroll-advance';
import { useEffect, useRef } from 'react';
import { Mark } from '@/components/portfolio/brand';
import {
    gsap,
    useSmoothScroll,
} from '@/components/portfolio/use-smooth-scroll';
import type { Project } from '@/types/project';
import '../../../css/portfolio.css';

type Props = { project: Project; next: Pick<Project, 'title' | 'slug'> };

export default function ProjectPage({ project: p, next }: Props) {
    useSmoothScroll();
    const root = useRef<HTMLDivElement>(null);
    const progress = useOverscrollAdvance(
        () => null,
        () => router.visit(`/projects/${next.slug}`),
        true,
        [p.id],
    );

    useEffect(() => {
        window.scrollTo(0, 0);
        const ctx = gsap.context(() => {
            gsap.from('.cs-in', {
                y: 60,
                opacity: 0,
                stagger: 0.1,
                duration: 1,
                ease: 'expo.out',
            });
            gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) =>
                gsap.from(el, {
                    y: 60,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: el, start: 'top 88%' },
                }),
            );
        }, root);
        return () => ctx.revert();
    }, [p.id]);

    const blocks = [
        ['The problem', p.problem],
        ['My role', p.role],
        ['Hardest challenge', p.challenge],
        ['Result', p.result],
    ].filter(([, v]) => v) as [string, string][];

    return (
        <div
            ref={root}
            className="pf"
            style={{ '--c': p.color } as React.CSSProperties}
        >
            <Head title={p.title}>
                <link
                    href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500&display=swap"
                    rel="stylesheet"
                />
            </Head>
            <nav className="pf-nav">
                <Link href="/" className="pf-logo">
                    <Mark size={34} className="pf-mark" />
                </Link>
                <div className="pf-links">
                    <Link href="/#work" className="pf-pill">
                        ← All work
                    </Link>
                </div>
            </nav>

            <header className="cs-hero">
                <div className="cs-blob" />
                <p className="cs-in pf-kicker">{p.type} project</p>
                <h1 className="cs-in cs-title">{p.title}</h1>
                <p className="cs-in pf-lead">{p.summary}</p>
                <div className="cs-in pf-chips">
                    {p.stack?.map((s) => (
                        <span key={s}>{s}</span>
                    ))}
                </div>
                {p.link && (
                    <a
                        className="cs-in pf-btn pf-btn-fill"
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Visit project ↗
                    </a>
                )}
            </header>

            {p.image && (
                <img className="reveal cs-image" src={p.image} alt={p.title} />
            )}

            <section className="pf-section cs-body">
                {blocks.length === 0 && (
                    <p className="reveal pf-lead">
                        Full case study coming soon.
                    </p>
                )}
                {blocks.map(([h, v]) => (
                    <div key={h} className="reveal cs-block">
                        <h2>{h}</h2>
                        <p>{v}</p>
                    </div>
                ))}
            </section>

            <Link href={`/projects/${next.slug}`} className="cs-next">
                <span>Keep scrolling for next project</span>
                <strong>{next.title} →</strong>
                <span className="pm-next-bar">
                    <i style={{ transform: `scaleX(${progress})` }} />
                </span>
            </Link>
        </div>
    );
}
