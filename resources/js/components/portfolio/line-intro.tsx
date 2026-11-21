import { useEffect, useRef } from 'react';
import { MARK_PATHS } from '@/components/portfolio/brand';
import { gsap } from '@/components/portfolio/use-smooth-scroll';

/**
 * Lightweight intro made of lines (a few SVG strokes animated by GSAP, no per-frame canvas work):
 * the DETCHO mark draws itself in neon, the name is traced then filled, light lines sweep across,
 * and the screen splits open.
 */
export default function LineIntro({ onDone }: { onDone: () => void }) {
    const root = useRef<HTMLDivElement>(null);
    const done = useRef(onDone);
    done.current = onDone;

    useEffect(() => {
        const el = root.current;
        if (!el) return;
        const counter = { v: 0 };
        const num = el.querySelector<HTMLElement>('.li-num');

        const ctx = gsap.context(() => {
            gsap.set('.li-mark path', {
                strokeDasharray: 100,
                strokeDashoffset: 100,
            });
            gsap.set('.li-name', {
                strokeDasharray: 1400,
                strokeDashoffset: 1400,
            });

            gsap.timeline()
                // light lines sweep across the whole time
                .fromTo(
                    '.li-sweep',
                    { xPercent: -120 },
                    {
                        xPercent: 260,
                        duration: 2.4,
                        stagger: 0.35,
                        ease: 'power2.inOut',
                        repeat: 1,
                    },
                    0,
                )
                .to(
                    counter,
                    {
                        v: 100,
                        duration: 4.6,
                        ease: 'power1.inOut',
                        onUpdate: () =>
                            num &&
                            (num.textContent = String(
                                Math.round(counter.v),
                            ).padStart(3, '0')),
                    },
                    0,
                )
                // 1) the mark draws itself, then fills
                .from(
                    '.li-mark',
                    {
                        scale: 0.85,
                        opacity: 0,
                        duration: 0.6,
                        ease: 'power2.out',
                    },
                    0.1,
                )
                .to(
                    '.li-mark path',
                    {
                        strokeDashoffset: 0,
                        duration: 1.4,
                        stagger: 0.18,
                        ease: 'power2.inOut',
                    },
                    0.2,
                )
                .to('.li-mark .li-fill', { opacity: 1, duration: 0.5 }, 1.6)
                .to(
                    '.li-mark',
                    {
                        scale: 0.62,
                        y: -70,
                        duration: 0.8,
                        ease: 'power3.inOut',
                    },
                    2.1,
                )
                // 2) the name is traced, then filled
                .to(
                    '.li-name',
                    {
                        strokeDashoffset: 0,
                        duration: 1.4,
                        ease: 'power2.inOut',
                    },
                    2.3,
                )
                .to('.li-name', { fillOpacity: 1, duration: 0.6 }, 3.3)
                .from(
                    '.li-sub span',
                    {
                        y: 14,
                        opacity: 0,
                        stagger: 0.03,
                        duration: 0.5,
                        ease: 'power3.out',
                    },
                    3.4,
                )
                // 3) split open
                .to('.li-stage, .li-meta', { opacity: 0, duration: 0.35 }, 4.8)
                .add(() => done.current(), 4.9)
                .to(
                    '.li-top',
                    { yPercent: -100, duration: 1, ease: 'expo.inOut' },
                    4.9,
                )
                .to(
                    '.li-bottom',
                    { yPercent: 100, duration: 1, ease: 'expo.inOut' },
                    4.9,
                )
                .to('.li-sweep', { opacity: 0, duration: 0.3 }, 4.9);
        }, el);

        return () => ctx.revert();
    }, []);

    const sub = 'SOFTWARE ENGINEER';

    return (
        <div ref={root} className="li">
            <div className="li-top" />
            <div className="li-bottom" />
            <i className="li-sweep" style={{ top: '28%' }} />
            <i className="li-sweep" style={{ top: '52%' }} />
            <i className="li-sweep" style={{ top: '71%' }} />

            <div className="li-stage">
                <svg className="li-mark" viewBox="-4 -4 108 108" aria-hidden>
                    <g className="li-fill">
                        {MARK_PATHS.map((d) => (
                            <path key={`f${d}`} d={d} />
                        ))}
                    </g>
                    {MARK_PATHS.map((d) => (
                        <path
                            key={d}
                            d={d}
                            pathLength={100}
                            className="li-stroke"
                        />
                    ))}
                </svg>
                <svg
                    className="li-name-svg"
                    viewBox="0 0 1000 120"
                    preserveAspectRatio="xMidYMid meet"
                    aria-hidden
                >
                    <text
                        className="li-name"
                        x="500"
                        y="92"
                        textAnchor="middle"
                    >
                        MOHAMED ELHOUNI
                    </text>
                </svg>
                <p className="li-sub" aria-hidden>
                    {sub.split('').map((c, i) => (
                        <span key={i}>{c === ' ' ? ' ' : c}</span>
                    ))}
                </p>
            </div>

            <div className="li-meta" aria-hidden>
                <span>DETCHO</span>
                <i />
                <span className="li-num">000</span>
            </div>
        </div>
    );
}
