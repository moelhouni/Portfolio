// DETCHO brand mark. Paths live in a 100x100 box and are reused by the intro animation.
export const MARK_PATHS = [
    'M14 12 H52 L40 30 H2 Z',
    'M44 12 H58 C78 12 92 28 92 50 C92 72 78 88 58 88 H20 L32 70 H56 C67 70 74 61 74 50 C74 41 70 35 63 32 Z',
    'M30 38 H48 L26 70 H8 Z',
];

export function Mark({
    size = 36,
    className = '',
}: {
    size?: number;
    className?: string;
}) {
    return (
        <svg
            className={className}
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="currentColor"
            aria-label="DETCHO"
        >
            {MARK_PATHS.map((d) => (
                <path key={d} d={d} />
            ))}
        </svg>
    );
}

export function Wordmark({ className = '' }: { className?: string }) {
    return (
        <span className={`brand-word ${className}`}>
            <Mark size={56} />
            <span>DETCHO</span>
        </span>
    );
}

// Neon version of the mark: glowing ember outline with a bright light running along the edges.
export function GlowMark({
    size = 120,
    className = '',
}: {
    size?: number;
    className?: string;
}) {
    return (
        <svg
            className={`glow-mark ${className}`}
            width={size}
            height={size}
            viewBox="-6 -6 112 112"
            aria-label="DETCHO"
        >
            <defs>
                <filter
                    id="gm-glow"
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                >
                    <feGaussianBlur stdDeviation="2.2" result="b" />
                    <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
                <linearGradient id="gm-edge" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#ff4d12" />
                    <stop offset=".55" stopColor="#ff8a3d" />
                    <stop offset="1" stopColor="#ffd2a6" />
                </linearGradient>
            </defs>
            {MARK_PATHS.map((d) => (
                <path key={`f${d}`} d={d} className="gm-fill" />
            ))}
            <g filter="url(#gm-glow)">
                {MARK_PATHS.map((d) => (
                    <path
                        key={`e${d}`}
                        d={d}
                        pathLength={100}
                        className="gm-edge"
                    />
                ))}
                {MARK_PATHS.map((d, i) => (
                    <path
                        key={`r${d}`}
                        d={d}
                        pathLength={100}
                        className="gm-run"
                        style={{ animationDelay: `${-i * 0.9}s` }}
                    />
                ))}
            </g>
        </svg>
    );
}
