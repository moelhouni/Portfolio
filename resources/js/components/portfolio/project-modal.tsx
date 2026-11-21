import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from '@/components/portfolio/use-smooth-scroll';
import { useOverscrollAdvance } from '@/components/portfolio/use-overscroll-advance';
import type { Project } from '@/types/project';

type Props = {
    projects: Project[];
    index: number;
    onChange: (i: number) => void;
    onClose: () => void;
    lang?: 'en' | 'ar';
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
    lang = 'en',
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

    const ar = lang === 'ar';
    // Arabic text when available, otherwise fall back to English
    const pick = (
        en: string | null | undefined,
        arText: string | null | undefined,
    ) => (ar && arText ? arText : en);
    const L = ar
        ? {
              problem: 'المشكلة',
              role: 'دوري',
              challenge: 'أصعب تحدٍّ',
              result: 'النتيجة',
              visit: 'زيارة المشروع ↖',
              next: 'تابع التمرير للمشروع التالي',
              close: 'إغلاق',
          }
        : {
              problem: 'The problem',
              role: 'My role',
              challenge: 'Hardest challenge',
              result: 'Result',
              visit: 'Visit project ↗',
              next: 'Keep scrolling for next project',
              close: 'Close',
          };
    const TYPE_AR: Record<string, string> = {
        Work: 'عمل',
        Personal: 'شخصي',
        Freelance: 'مستقل',
        Academic: 'أكاديمي',
    };

    const blocks = [
        [L.problem, pick(p.problem, p.problem_ar)],
        [L.role, pick(p.role, p.role_ar)],
        [L.challenge, pick(p.challenge, p.challenge_ar)],
        [L.result, pick(p.result, p.result_ar)],
    ].filter(([, v]) => v) as [string, string][];

    return (
        <div
            className={`pm ${ar ? 'pm-ar' : ''}`}
            dir={ar ? 'rtl' : 'ltr'}
            style={{ '--c': p.color } as React.CSSProperties}
        >
            <div ref={overlay} className="pm-overlay" onClick={close} />
            <div ref={box} className="pm-box">
                <button
                    type="button"
                    className="pm-close"
                    onClick={close}
                    aria-label={L.close}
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
                                    {ar ? (TYPE_AR[p.type] ?? p.type) : p.type}
                                </p>
                                <h2 className="pm-title" dir="ltr">
                                    {p.title.split(' ').map((w, i) => (
                                        <span key={i} className="w">
                                            {w}{' '}
                                        </span>
                                    ))}
                                </h2>
                            </div>
                        </header>
                        <p className="pm-summary">
                            {pick(p.summary, p.summary_ar)}
                        </p>
                        <div className="pm-chips" dir="ltr">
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
                                {L.visit}
                            </a>
                        )}

                        <button
                            type="button"
                            className="pm-next"
                            onClick={goNext}
                        >
                            <span className="pm-next-label">{L.next}</span>
                            <strong dir="ltr">{next.title}</strong>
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
