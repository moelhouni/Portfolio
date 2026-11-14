import { useEffect, useRef } from 'react';

const SKILLS = [
    'Laravel',
    'PHP',
    'React',
    'TypeScript',
    'Angular',
    'Inertia',
    'Filament',
    'Reverb',
    'Blade',
    'MySQL',
    'PostgreSQL',
    'Figma',
    'Git',
    'Tailwind',
    'PWA',
    'UI/UX',
    'JavaScript',
    'HTML',
    'CSS',
    'Entra ID',
];
const DOTS = 220;

// Evenly spread points on a sphere (Fibonacci lattice)
function lattice(n: number) {
    const pts: [number, number, number][] = [];
    const g = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
        const y = 1 - (i / (n - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        pts.push([Math.cos(g * i) * r, y, Math.sin(g * i) * r]);
    }
    return pts;
}

export default function SkillSphere() {
    const wrap = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const tags = useRef<(HTMLSpanElement | null)[]>([]);

    useEffect(() => {
        const el = wrap.current!;
        const cv = canvas.current!;
        const ctx = cv.getContext('2d')!;
        const dots = lattice(DOTS);
        const words = lattice(SKILLS.length);
        const reduce = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        let rx = 0.3,
            ry = 0,
            vx = 0.0018,
            vy = 0.004,
            tx = vx,
            ty = vy,
            raf = 0,
            size = 0;

        const resize = () => {
            size = el.clientWidth;
            const dpr = Math.min(window.devicePixelRatio, 2);
            cv.width = cv.height = size * dpr;
            cv.style.width = cv.style.height = `${size}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        let drag = false,
            lx = 0,
            ly = 0;
        const onDown = (e: PointerEvent) => {
            drag = true;
            lx = e.clientX;
            ly = e.clientY;
            el.setPointerCapture(e.pointerId);
            el.classList.add('dragging');
        };
        const onUp = () => {
            drag = false;
            el.classList.remove('dragging');
            tx = 0.0018;
            ty = 0.004;
        };
        const onMove = (e: PointerEvent) => {
            if (drag) {
                const dx = e.clientX - lx,
                    dy = e.clientY - ly;
                lx = e.clientX;
                ly = e.clientY;
                vy = ty = dx * 0.006;
                vx = tx = -dy * 0.006;
                return;
            }
            const r = el.getBoundingClientRect();
            ty = ((e.clientX - r.left) / r.width - 0.5) * 0.03;
            tx = -((e.clientY - r.top) / r.height - 0.5) * 0.03;
        };
        const onLeave = () => {
            if (!drag) {
                tx = 0.0018;
                ty = 0.004;
            }
        };

        const rotate = ([x, y, z]: [number, number, number]) => {
            const cy = Math.cos(ry),
                sy = Math.sin(ry),
                cx = Math.cos(rx),
                sx = Math.sin(rx);
            const x1 = x * cy + z * sy,
                z1 = -x * sy + z * cy;
            const y1 = y * cx - z1 * sx,
                z2 = y * sx + z1 * cx;
            return [x1, y1, z2] as const;
        };

        const frame = () => {
            vx += (tx - vx) * 0.05;
            vy += (ty - vy) * 0.05;
            rx += vx;
            ry += vy;
            const R = size * 0.4,
                c = size / 2;
            ctx.clearRect(0, 0, size, size);
            for (const p of dots) {
                const [x, y, z] = rotate(p);
                const a = (z + 1.2) / 2.2;
                ctx.fillStyle = `rgba(139,124,255,${0.08 + a * 0.55})`;
                ctx.beginPath();
                ctx.arc(c + x * R, c + y * R, 0.6 + a * 1.4, 0, Math.PI * 2);
                ctx.fill();
            }
            words.forEach((p, i) => {
                const t = tags.current[i];
                if (!t) return;
                const [x, y, z] = rotate(p);
                const s = 0.55 + (z + 1) * 0.35;
                t.style.transform = `translate(-50%,-50%) translate(${x * R * 1.08}px, ${y * R * 1.08}px) scale(${s})`;
                t.style.opacity = String(0.15 + (z + 1) * 0.42);
                t.style.zIndex = String(Math.round(z * 100) + 100);
            });
            raf = !reduce && visible ? requestAnimationFrame(frame) : 0;
        };

        // only animate while the sphere is on screen
        let visible = true;
        const io = new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            if (visible && !raf && !reduce) raf = requestAnimationFrame(frame);
        });
        io.observe(el);

        resize();
        frame();
        window.addEventListener('resize', resize);
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        el.addEventListener('pointerdown', onDown);
        el.addEventListener('pointerup', onUp);
        el.addEventListener('pointercancel', onUp);
        return () => {
            el.removeEventListener('pointerdown', onDown);
            el.removeEventListener('pointerup', onUp);
            el.removeEventListener('pointercancel', onUp);
            cancelAnimationFrame(raf);
            io.disconnect();
            window.removeEventListener('resize', resize);
            el.removeEventListener('pointermove', onMove);
            el.removeEventListener('pointerleave', onLeave);
        };
    }, []);

    return (
        <div ref={wrap} className="sphere">
            <div className="sphere-glow" />
            <canvas ref={canvas} />
            <div className="sphere-tags">
                {SKILLS.map((s, i) => (
                    <span
                        key={s}
                        ref={(n) => {
                            tags.current[i] = n;
                        }}
                        className={i % 3 === 0 ? 'hot' : ''}
                    >
                        {s}
                    </span>
                ))}
            </div>
        </div>
    );
}
