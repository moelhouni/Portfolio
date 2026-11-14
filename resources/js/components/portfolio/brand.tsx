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
