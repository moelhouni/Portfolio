import * as React from 'react';
import { cn } from '@/lib/utils';

/*
 * The corridor: two rails of cards fly from far away toward the viewer.
 * Each card runs one CSS animation along a path sampled into keyframes, and
 * perspective makes it grow and move outward at the same time.
 *
 * - Card size grows by a constant ratio, so neighbours stay overlapped.
 * - The rails open early and then hold, which gives the ribbon its bend.
 * - Cards are born across the centre line, so the middle never shows a gap.
 *
 * All lengths are in cqw (percent of the container width), so it scales.
 */

/**
 * Geometry of the corridor. Every length is `cqw`, a percentage of the
 * container's width, so the shape is resolution-independent.
 *
 * These interact: the ribbon only stays solid while consecutive cards
 * overlap, which needs `exitHeight / birthHeight` spread over enough
 * `cards`. Raising `exitHeight`, dropping `cards`, or pulling `railExit`
 * in all push toward a visible tear near the frame edge.
 */
export type CorridorPath = {
    /** Strength of the projection. Lower is a wider-angle, more dramatic rush. @default 30 */
    perspective?: number;
    /** Card width in world units. @default 18 */
    cardWidth?: number;
    /** Card height in world units. @default 25 */
    cardHeight?: number;
    /** Corner radius applied to each card. @default 0.4 */
    cardRadius?: number;
    /** On-screen card height at the waist, where a card is born. @default 2.6 */
    birthHeight?: number;
    /** On-screen card height as a card leaves the frame. @default 46 */
    exitHeight?: number;
    /**
     * Lateral offset at birth. Negative starts the card across the axis so the
     * centre never opens up. @default -11
     */
    railBirth?: number;
    /** Lateral offset once the rails have finished opening. @default 44 */
    railExit?: number;
    /** How front-loaded the opening is. >1 opens early then holds. @default 3.3 */
    fan?: number;
    /** Y-rotation at birth, degrees. @default 6 */
    turnBirth?: number;
    /** Y-rotation at exit, degrees. @default 28 */
    turnExit?: number;
    /** Keyframe stops used to trace the curve. Raise only if motion looks faceted. @default 24 */
    stops?: number;
};

const PATH: Required<CorridorPath> = {
    perspective: 30,
    cardWidth: 18,
    cardHeight: 25,
    cardRadius: 0.4,
    birthHeight: 2.6,
    exitHeight: 46,
    railBirth: -11,
    railExit: 44,
    fan: 3.3,
    turnBirth: 6,
    turnExit: 28,
    stops: 24,
};

/** Sample the path once so the CSS keyframes trace the real curve. */
function keyframes(dir: 1 | -1, name: string, p: Required<CorridorPath>) {
    const steps: string[] = [];
    for (let s = 0; s <= p.stops; s++) {
        const u = s / p.stops;
        // Geometric in apparent size, so consecutive cards keep a constant size
        // ratio and the ribbon stays solid at both ends.
        const scale =
            (p.birthHeight / p.cardHeight) *
            Math.pow(p.exitHeight / p.birthHeight, u);
        const z = p.perspective * (1 - 1 / scale);
        const rail =
            p.railExit - (p.railExit - p.railBirth) * Math.pow(1 - u, p.fan);
        const turn = p.turnBirth + (p.turnExit - p.turnBirth) * u;
        steps.push(
            `${(u * 100).toFixed(2)}%{transform:translate3d(${(
                dir * rail
            ).toFixed(
                2,
            )}cqw,0,${z.toFixed(2)}cqw) rotateY(${(-dir * turn).toFixed(2)}deg)}`,
        );
    }
    return `@keyframes ${name}{${steps.join('')}}`;
}

export type StreamImage = {
    src?: string;
    /** Drawn instead of a photo when there is no src. */
    node?: React.ReactNode;
    /** Shown big in the middle while the card is hovered; falls back to node or src. */
    preview?: React.ReactNode;
    /** Card label for screen readers. */
    alt?: string;
};

export type ImageStreamHeroProps = {
    /**
     * Images cycled onto the rails. Both rails run the same sequence, so the
     * corridor reads as one mirrored stream. Fewer than `cards` simply repeat.
     */
    images: StreamImage[];
    /**
     * Cards on each rail at once. More cards means a denser corridor, not a
     * faster one; spacing is derived from this and `speed`. Drop it far below
     * the default and consecutive cards grow too fast to stay overlapped near
     * the exit, which tears a gap in the ribbon.
     * @default 9
     */
    cards?: number;
    /**
     * Seconds for one card to travel the whole corridor.
     * @default 18
     */
    speed?: number;
    /**
     * Vertical placement of the corridor's axis, as a percentage of height.
     * @default 55
     */
    axis?: number;
    /** Override any part of the corridor geometry. Merged over the defaults. */
    path?: CorridorPath;
    /** When set, cards become buttons; the corridor pauses while hovered. Gets the image index and the card's element. */
    onPick?: (index: number, el: HTMLElement) => void;
    /** Content rendered above the corridor. */
    children?: React.ReactNode;
    className?: string;
};

export function ImageStreamHero({
    images,
    cards = 9,
    speed = 18,
    axis = 55,
    path,
    children,
    className,
    onPick,
    ...props
}: React.ComponentProps<'div'> & ImageStreamHeroProps) {
    const id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
    const right = `ish-r-${id}`;
    const left = `ish-l-${id}`;
    const card = `ish-c-${id}`;

    const p = React.useMemo(() => ({ ...PATH, ...path }), [path]);
    // the hovered card is shown big in the middle so its name is readable; shown keeps the last one while it fades out
    const [hovered, setHovered] = React.useState<number | null>(null);
    const [shown, setShown] = React.useState(0);

    const css = React.useMemo(
        () =>
            `${keyframes(1, right, p)}${keyframes(-1, left, p)}` +
            // Pausing rather than disabling keeps the corridor whole: every card is
            // already dropped mid-flight by its negative delay, so it freezes as a
            // finished still instead of collapsing onto the axis.
            `[data-ish="${id}"]:hover .${card},[data-ish="${id}"]:focus-within .${card}{animation-play-state:paused}` +
            `@media(prefers-reduced-motion:reduce){.${card}{animation-play-state:paused}}`,
        [right, left, card, p, id],
    );

    return (
        <div
            className={cn('relative overflow-hidden', className)}
            {...props}
            data-ish={id}
            style={{ containerType: 'inline-size', ...props.style }}
        >
            <style>{css}</style>

            <div
                aria-hidden={onPick ? undefined : true}
                className="pointer-events-none absolute inset-0"
                style={{
                    perspective: `${p.perspective}cqw`,
                    perspectiveOrigin: `50% ${axis}%`,
                }}
            >
                <div
                    className="pointer-events-none absolute inset-0"
                    style={{ transformStyle: 'preserve-3d' }}
                >
                    {[right, left].map((name) =>
                        Array.from({ length: cards }, (_, i) => {
                            // Both rails walk the same sequence, so the left side mirrors
                            // the right at every depth.
                            const at = i % Math.max(images.length, 1);
                            const img = images[at];
                            return (
                                <div
                                    key={`${name}-${i}`}
                                    className={cn(
                                        card,
                                        'absolute overflow-hidden',
                                        onPick &&
                                            'pointer-events-auto cursor-pointer',
                                    )}
                                    role={onPick ? 'button' : undefined}
                                    tabIndex={
                                        onPick && name === right
                                            ? 0
                                            : onPick
                                              ? -1
                                              : undefined
                                    }
                                    aria-label={onPick ? img?.alt : undefined}
                                    onClick={
                                        onPick
                                            ? (e) => onPick(at, e.currentTarget)
                                            : undefined
                                    }
                                    onMouseEnter={
                                        onPick
                                            ? () => {
                                                  setHovered(at);
                                                  setShown(at);
                                              }
                                            : undefined
                                    }
                                    onMouseLeave={
                                        onPick
                                            ? () => setHovered(null)
                                            : undefined
                                    }
                                    onKeyDown={
                                        onPick
                                            ? (e) => {
                                                  if (
                                                      e.key === 'Enter' ||
                                                      e.key === ' '
                                                  ) {
                                                      e.preventDefault();
                                                      onPick(
                                                          at,
                                                          e.currentTarget,
                                                      );
                                                  }
                                              }
                                            : undefined
                                    }
                                    style={{
                                        left: '50%',
                                        top: `${axis}%`,
                                        width: `${p.cardWidth}cqw`,
                                        height: `${p.cardHeight}cqw`,
                                        marginLeft: `${-p.cardWidth / 2}cqw`,
                                        marginTop: `${-p.cardHeight / 2}cqw`,
                                        borderRadius: `${p.cardRadius}cqw`,
                                        animation: `${name} ${speed}s linear infinite`,
                                        // Negative delay drops each card mid-flight, so the
                                        // corridor is already full on the first frame.
                                        animationDelay: `${-(i * speed) / cards}s`,
                                        backfaceVisibility: 'hidden',
                                    }}
                                >
                                    {img?.node && !img.src ? (
                                        img.node
                                    ) : img?.src ? (
                                        <img
                                            src={img.src}
                                            alt={img.alt ?? ''}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-full w-full object-cover"
                                            draggable={false}
                                        />
                                    ) : null}
                                </div>
                            );
                        }),
                    )}
                </div>
            </div>

            {onPick && images[shown] && (
                <div
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 overflow-hidden shadow-2xl transition-[opacity,transform] duration-300 ease-out"
                    style={{
                        top: `${axis}%`,
                        width: '26cqw',
                        height: '26cqw',
                        borderRadius: `${p.cardRadius * 3}cqw`,
                        opacity: hovered === null ? 0 : 1,
                        transform: `translate(-50%, -50%) scale(${hovered === null ? 0.6 : 1})`,
                    }}
                >
                    {images[shown].preview ?? images[shown].node ?? (
                        <img
                            src={images[shown].src}
                            alt=""
                            className="h-full w-full object-cover"
                        />
                    )}
                </div>
            )}

            {children}
        </div>
    );
}

export default ImageStreamHero;
