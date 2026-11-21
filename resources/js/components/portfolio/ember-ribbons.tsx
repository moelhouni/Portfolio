import { useEffect, useRef } from 'react';

// Glowing ember light ribbons that drift and bend toward the mouse (canvas, additive blending).
const RIBBONS = [
    { hue: 18, w: 3.2, amp: 0.2, freq: 1.4, speed: 0.22, y: 0.42, phase: 0 },
    { hue: 28, w: 1.6, amp: 0.26, freq: 1.1, speed: 0.17, y: 0.5, phase: 1.7 },
    { hue: 12, w: 5.5, amp: 0.15, freq: 1.8, speed: 0.12, y: 0.36, phase: 3.1 },
    { hue: 34, w: 1.1, amp: 0.3, freq: 0.9, speed: 0.28, y: 0.56, phase: 4.4 },
    { hue: 22, w: 2.4, amp: 0.22, freq: 1.25, speed: 0.2, y: 0.47, phase: 5.6 },
];

export default function EmberRibbons({
    className = '',
}: {
    className?: string;
}) {
    const cv = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = cv.current!;
        const ctx = canvas.getContext('2d')!;
        const reduce = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        let W = 0,
            H = 0,
            raf = 0,
            t = 0,
            visible = true;
        let mx = 0.65,
            my = 0.45,
            tmx = 0.65,
            tmy = 0.45;

        const resize = () => {
            // the glow is soft, so render it below full resolution (about half the pixels)
            const dpr = 0.75;
            W = canvas.clientWidth;
            H = canvas.clientHeight;
            canvas.width = W * dpr;
            canvas.height = H * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        const onMove = (e: PointerEvent) => {
            const r = canvas.getBoundingClientRect();
            tmx = (e.clientX - r.left) / r.width;
            tmy = (e.clientY - r.top) / r.height;
        };

        const draw = () => {
            // nothing to draw while the intro covers the page
            if (document.querySelector('.pf-intro')) {
                raf = visible && !reduce ? requestAnimationFrame(draw) : 0;
                return;
            }
            t += reduce ? 0 : 0.016;
            mx += (tmx - mx) * 0.04;
            my += (tmy - my) * 0.04;
            ctx.globalCompositeOperation = 'source-over';
            ctx.clearRect(0, 0, W, H);
            ctx.globalCompositeOperation = 'lighter';

            for (const r of RIBBONS) {
                const pts: [number, number][] = [];
                for (let i = 0; i <= 60; i++) {
                    const u = i / 60;
                    const x = -0.1 * W + u * 1.2 * W;
                    const pull =
                        Math.exp(-Math.pow((u - mx) * 3, 2)) *
                        (my - 0.5) *
                        0.35;
                    const y =
                        (r.y +
                            pull +
                            Math.sin(
                                u * Math.PI * r.freq +
                                    t * r.speed * 6 +
                                    r.phase,
                            ) *
                                r.amp *
                                Math.sin(t * 0.3 + r.phase) +
                            Math.sin(u * 7 + t) * 0.015) *
                        H;
                    pts.push([x, y]);
                }
                // three passes: wide soft glow, mid glow, hot core
                for (const [lw, a, l] of [
                    [r.w * 14, 0.05, 50],
                    [r.w * 4, 0.16, 58],
                    [r.w, 0.9, 78],
                ] as const) {
                    ctx.beginPath();
                    pts.forEach(([x, y], i) =>
                        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y),
                    );
                    ctx.strokeStyle = `hsla(${r.hue}, 100%, ${l}%, ${a})`;
                    ctx.lineWidth = lw;
                    ctx.lineCap = 'round';
                    ctx.stroke();
                }
            }
            raf = visible && !reduce ? requestAnimationFrame(draw) : 0;
        };

        const io = new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            if (visible && !raf) raf = requestAnimationFrame(draw);
        });

        resize();
        draw();
        io.observe(canvas);
        window.addEventListener('resize', resize);
        window.addEventListener('pointermove', onMove);
        return () => {
            cancelAnimationFrame(raf);
            io.disconnect();
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointermove', onMove);
        };
    }, []);

    return <canvas ref={cv} className={className} aria-hidden />;
}
