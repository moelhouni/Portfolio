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

// The mark with a static neon edge: solid white shape, glowing ember line along its outline.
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
            viewBox="-8 -8 116 116"
            aria-label="DETCHO"
        >
            <defs>
                <filter
                    id="gm-neon"
                    x="-30%"
                    y="-30%"
                    width="160%"
                    height="160%"
                >
                    <feGaussianBlur
                        in="SourceGraphic"
                        stdDeviation="2.6"
                        result="wide"
                    />
                    <feGaussianBlur
                        in="SourceGraphic"
                        stdDeviation="0.9"
                        result="tight"
                    />
                    <feMerge>
                        <feMergeNode in="wide" />
                        <feMergeNode in="tight" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <g filter="url(#gm-neon)">
                {MARK_PATHS.map((d) => (
                    <path
                        key={`e${d}`}
                        d={d}
                        fill="none"
                        stroke="#ff6a1f"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                    />
                ))}
            </g>
            {MARK_PATHS.map((d) => (
                <path key={`f${d}`} d={d} fill="#f1f0ec" />
            ))}
            {MARK_PATHS.map((d) => (
                <path
                    key={`c${d}`}
                    d={d}
                    fill="none"
                    stroke="#ffd2a6"
                    strokeWidth=".6"
                    strokeLinejoin="round"
                    opacity=".9"
                />
            ))}
        </svg>
    );
}
