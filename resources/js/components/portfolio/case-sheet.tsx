import {
    useCallback,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from 'react';
import { createPortal } from 'react-dom';
import { Mark } from '@/components/portfolio/brand';
import type { Project } from '@/types/project';

type Props = {
    projects: Project[];
    index: number;
    shots: Record<string, string>;
    // where the card was hanging, so the sheet can grow out of it
    from: () => DOMRect | null;
    onChange: (i: number) => void;
    onClose: () => void;
};

const TABS = [
    ['problem', 'The problem'],
    ['role', 'My role'],
    ['challenge', 'Hardest challenge'],
    ['result', 'Result'],
] as const;

const initials = (t: string) =>
    t
        .split(/\s+/)
        .filter((w) => /\w/.test(w))
        .map((w) => w[0])
        .join('')
        .slice(0, 3);

const plain = (v: string) => v.replace(/\s*—\s*/g, ', ');

// the card comes off the rail, flips over and opens into a sheet with tabs
export default function CaseSheet({
    projects,
    index,
    shots,
    from,
    onChange,
    onClose,
}: Props) {
    const p = projects[index];
    const sheet = useRef<HTMLDivElement>(null);
    const closeBtn = useRef<HTMLButtonElement>(null);
    const [shown, setShown] = useState(false);
    const [tab, setTab] = useState<(typeof TABS)[number][0]>('problem');
    const leaving = useRef(false);
    const swipe = useRef<number | null>(null);
    const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tabs = TABS.filter(([k]) => p?.[k]);
    const current = tabs.some(([k]) => k === tab) ? tab : tabs[0]?.[0];

    // grow out of the hung card: start at its size, turned away, then flip to face us
    useLayoutEffect(() => {
        const el = sheet.current;
        const r = from();
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeBtn.current?.focus({ preventScroll: true });
        if (el && r && r.width > 0 && !reduced) {
            const to = el.getBoundingClientRect();
            const dx = r.left + r.width / 2 - (to.left + to.width / 2);
            const dy = r.top + r.height / 2 - (to.top + to.height / 2);
            el.animate(
                [
                    {
                        transform: `translate(${dx}px, ${dy}px) scale(${r.width / to.width}, ${r.height / to.height}) rotateY(-90deg)`,
                        opacity: 0.4,
                    },
                    {
                        transform: `translate(${dx * 0.3}px, ${dy * 0.3 - 40}px) scale(0.8) rotateY(-30deg)`,
                        opacity: 1,
                        offset: 0.55,
                    },
                    { transform: 'none', opacity: 1 },
                ],
                { duration: 720, easing: 'cubic-bezier(.2,.8,.25,1)' },
            );
        }
        const raf = requestAnimationFrame(() => setShown(true));

        return () => {
            cancelAnimationFrame(raf);
            document.body.style.overflow = overflow;
        };
        // only on open
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const close = useCallback(() => {
        if (leaving.current) {
            return;
        }

        leaving.current = true;
        setShown(false);
        const el = sheet.current;
        const r = from();
        if (!el || !r || r.width === 0 || reduced) {
            onClose();

            return;
        }

        const to = el.getBoundingClientRect();
        const dx = r.left + r.width / 2 - (to.left + to.width / 2);
        const dy = r.top + r.height / 2 - (to.top + to.height / 2);
        el.animate(
            [
                { transform: 'none', opacity: 1 },
                {
                    transform: `translate(${dx}px, ${dy}px) scale(${r.width / to.width}, ${r.height / to.height}) rotateY(80deg)`,
                    opacity: 0,
                },
            ],
            {
                duration: 480,
                easing: 'cubic-bezier(.5,0,.7,.4)',
                fill: 'forwards',
            },
        ).onfinish = onClose;
    }, [from, onClose, reduced]);

    const go = useCallback(
        (step: number) => {
            setTab('problem');
            onChange((index + step + projects.length) % projects.length);
        },
        [index, onChange, projects.length],
    );

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                close();
            } else if (e.key === 'ArrowRight') {
                go(1);
            } else if (e.key === 'ArrowLeft') {
                go(-1);
            }
        };
        document.addEventListener('keydown', onKey);

        return () => document.removeEventListener('keydown', onKey);
    }, [close, go]);

    if (!p) {
        return null;
    }

    const img = p.image ?? shots[p.title];
    const prev = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];
    const body = current ? p[current] : null;

    return createPortal(
        <div
            className={'cs' + (shown ? ' on' : '')}
            role="dialog"
            aria-modal="true"
            aria-label={p.title}
        >
            <div className="cs-dim" onClick={close} aria-hidden />
            <div
                ref={sheet}
                className="cs-sheet"
                onPointerDown={(e) => {
                    if (e.pointerType !== 'mouse') {
                        swipe.current = e.clientX;
                    }
                }}
                onPointerUp={(e) => {
                    if (swipe.current === null) {
                        return;
                    }

                    const dx = e.clientX - swipe.current;
                    swipe.current = null;
                    if (Math.abs(dx) > 60) {
                        go(dx < 0 ? 1 : -1);
                    }
                }}
            >
                <button
                    ref={closeBtn}
                    type="button"
                    className="cs-close"
                    onClick={close}
                    aria-label="Close"
                >
                    ✕
                </button>

                <div
                    className={
                        'cs-shot' +
                        (img?.includes('/covers/') ? ' is-cover' : ' is-shot')
                    }
                    key={`s${p.id}`}
                >
                    {img ? (
                        <img src={img} alt="" />
                    ) : (
                        <span className="cs-art">{initials(p.title)}</span>
                    )}
                    <span className="cs-num">
                        {String(index + 1).padStart(2, '0')} /{' '}
                        {String(projects.length).padStart(2, '0')}
                    </span>
                    <Mark size={26} className="cs-mark" />
                </div>

                <div className="cs-info" key={`i${p.id}`}>
                    <span className="cs-type">{p.type}</span>
                    <h3 dir="ltr">{p.title}</h3>
                    <p className="cs-sum">{plain(p.summary)}</p>
                    <ul className="cs-stack">
                        {(p.stack ?? []).map((x) => (
                            <li key={x}>{x}</li>
                        ))}
                    </ul>

                    {tabs.length > 0 && (
                        <>
                            <div className="cs-tabs" role="tablist">
                                {tabs.map(([k, label]) => (
                                    <button
                                        key={k}
                                        type="button"
                                        role="tab"
                                        aria-selected={k === current}
                                        className={k === current ? 'on' : ''}
                                        onClick={() => setTab(k)}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                            <p className="cs-body" key={`${p.id}-${current}`}>
                                {body && plain(body)}
                            </p>
                        </>
                    )}

                    {p.link && (
                        <a
                            className="cs-link"
                            href={p.link}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Visit project ↗
                        </a>
                    )}
                </div>

                <nav className="cs-nav">
                    <button type="button" onClick={() => go(-1)}>
                        <span aria-hidden>←</span>
                        <b dir="ltr">{prev.title}</b>
                    </button>
                    <button type="button" onClick={() => go(1)}>
                        <b dir="ltr">{next.title}</b>
                        <span aria-hidden>→</span>
                    </button>
                </nav>
            </div>
        </div>,
        document.body,
    );
}
