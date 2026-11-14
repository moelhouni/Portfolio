import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from '@/components/portfolio/use-smooth-scroll';
import { useOverscrollAdvance } from '@/components/portfolio/use-overscroll-advance';
import type { Project } from '@/types/project';

type Props = {
    projects: Project[];
    index: number;
    onChange: (i: number) => void;
    onClose: () => void;
};

const initials = (t: string) =>
    t
        .split(/\s+/)
        .filter((w) => /\w/.test(w))
        .map((w) => w[0])
        .join('')
        .slice(0, 3);

export default function ProjectModal({
    projects,
    index,
    onChange,
    onClose,
}: Props) {
    const p = projects[index];
    const next = projects[(index + 1) % projects.length];
    const box = useRef<HTMLDivElement>(null);
    const scroller = useRef<HTMLDivElement>(null);
    const overlay = useRef<HTMLDivElement>(null);
    const first = useRef(true);
    const leaving = useRef(false);

    const lenis = () =>
        (
            window as unknown as {
                lenis?: { stop: () => void; start: () => void };
            }
        ).lenis;

    // open / close
    useEffect(() => {
        lenis()?.stop();
        document.documentElement.style.overflow = 'hidden';
        gsap.fromTo(
            overlay.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.4 },
        );
        gsap.fromTo(
            box.current,
            { y: 120, scale: 0.92, opacity: 0, rotateX: 8 },
            {
                y: 0,
                scale: 1,
                opacity: 1,
                rotateX: 0,
                duration: 0.9,
                ease: 'expo.out',
            },
        );
        const key = (e: KeyboardEvent) => e.key === 'Escape' && close();
        window.addEventListener('keydown', key);
        return () => {
            window.removeEventListener('keydown', key);
            document.documentElement.style.overflow = '';
            lenis()?.start();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const close = () => {
        if (leaving.current) return;
        leaving.current = true;
        gsap.to(box.current, {
            y: 80,
            scale: 0.95,
            opacity: 0,
            duration: 0.4,
            ease: 'power3.in',
        });
        gsap.to(overlay.current, {
            opacity: 0,
            duration: 0.4,
            delay: 0.1,
            onComplete: onClose,
        });
    };

    // content entrance on every project change
    useLayoutEffect(() => {
        const el = box.current;
        if (!el) return;
        scroller.current?.scrollTo(0, 0);
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: first.current ? 0.35 : 0 });
            tl.from('.pm-orb', {
                scale: 0,
                rotate: -90,
                duration: 1,
                ease: 'back.out(1.6)',
            })
                .from(
                    '.pm-kicker, .pm-title .w',
                    {
                        yPercent: 110,
                        opacity: 0,
                        stagger: 0.05,
                        duration: 0.8,
                        ease: 'expo.out',
                    },
                    0.1,
                )
                .from(
                    '.pm-summary, .pm-chips span',
                    { y: 20, opacity: 0, stagger: 0.04, duration: 0.6 },
                    0.35,
                )
                .from(
                    '.pm-block',
                    {
                        y: 50,
                        opacity: 0,
                        stagger: 0.12,
                        duration: 0.8,
                        ease: 'power3.out',
                    },
                    0.5,
                );
        }, el);
        first.current = false;
        return () => ctx.revert();
    }, [index]);

    const goNext = () => {
        const el = box.current?.querySelector('.pm-content');
        if (!el) return;
        gsap.to(el, {
            y: -120,
            opacity: 0,
            duration: 0.45,
            ease: 'power3.in',
            onComplete: () => {
                gsap.set(el, { y: 0, opacity: 1 });
                onChange((index + 1) % projects.length);
            },
        });
    };

    const progress = useOverscrollAdvance(
        () => scroller.current,
        goNext,
        true,
        [index],
    );

    const blocks = [
        ['The problem', p.problem],
        ['My role', p.role],
        ['Hardest challenge', p.challenge],
        ['Result', p.result],
    ].filter(([, v]) => v) as [string, string][];

    return (
        <div className="pm" style={{ '--c': p.color } as React.CSSProperties}>
            <div ref={overlay} className="pm-overlay" onClick={close} />
            <div ref={box} className="pm-box">
                <button
                    type="button"
                    className="pm-close"
                    onClick={close}
                    aria-label="Close"
                >
                    ✕
                </button>
                <div ref={scroller} className="pm-scroll" data-lenis-prevent>
                    <div className="pm-content">
                        <header className="pm-head">
                            <div className="pm-orb">
                                <span>{initials(p.title)}</span>
                            </div>
                            <div>
                                <p className="pm-kicker">
                                    {String(index + 1).padStart(2, '0')} /{' '}
                                    {String(projects.length).padStart(2, '0')} ·{' '}
                                    {p.type}
                                </p>
                                <h2 className="pm-title">
                                    {p.title.split(' ').map((w, i) => (
                                        <span key={i} className="w">
                                            {w}{' '}
                                        </span>
                                    ))}
                                </h2>
                            </div>
                        </header>
                        <p className="pm-summary">{p.summary}</p>
                        <div className="pm-chips">
                            {p.stack?.map((s) => (
                                <span key={s}>{s}</span>
                            ))}
                        </div>
                        {p.image && (
                            <img
                                className="pm-block pm-image"
                                src={p.image}
                                alt={p.title}
                            />
                        )}
                        {blocks.map(([h, v], i) => (
                            <section key={h} className="pm-block">
                                <span className="pm-num">0{i + 1}</span>
                                <h3>{h}</h3>
                                <p>{v}</p>
                            </section>
                        ))}
                        {p.link && (
                            <a
                                className="pf-btn pf-btn-fill pm-block"
                                href={p.link}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Visit project ↗
                            </a>
                        )}

                        <button
                            type="button"
                            className="pm-next"
                            onClick={goNext}
                        >
                            <span className="pm-next-label">
                                Keep scrolling for next project
                            </span>
                            <strong>{next.title}</strong>
                            <span className="pm-next-bar">
                                <i
                                    style={{ transform: `scaleX(${progress})` }}
                                />
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
