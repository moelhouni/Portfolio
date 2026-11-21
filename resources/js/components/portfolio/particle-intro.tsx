import { useEffect, useRef } from 'react';
import { MARK_PATHS } from '@/components/portfolio/brand';

type P = {
    x: number;
    y: number;
    sx: number;
    sy: number;
    lx: number;
    ly: number;
    tx: number;
    ty: number;
    vx: number;
    vy: number;
    c: string;
    r: number;
    d: number;
};

const COLORS = ['#ff4d12', '#ff6a2b', '#ff8a3d', '#ffb36b', '#fff1e6'];
const ease = (t: number) => 1 - Math.pow(1 - t, 4);

// Dots gather into the DETCHO mark, morph into the name, pulse, then burst outward.
export default function ParticleIntro({ onDone }: { onDone: () => void }) {
    const cv = useRef<HTMLCanvasElement>(null);
    const num = useRef<HTMLSpanElement>(null);
    const done = useRef(onDone);
    done.current = onDone;

    useEffect(() => {
        const canvas = cv.current!;
        const ctx = canvas.getContext('2d')!;
        const W = window.innerWidth,
            H = window.innerHeight,
            dpr = 1;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        canvas.style.width = `${W}px`;
        canvas.style.height = `${H}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // The intro always plays (Windows often reports "reduce motion" when animation
        // effects are off, which used to skip it entirely). Visitors can still press Skip.

        // sample the name into target points
        const off = document.createElement('canvas');
        off.width = W;
        off.height = H;
        const o = off.getContext('2d')!;
        const lines = W < 700 ? ['MOHAMED', 'ELHOUNI'] : ['MOHAMED ELHOUNI'];
        // size the name from its real measured width so it never runs off the screen
        const font = (size: number) =>
            `900 ${size}px "Inter Tight", "Space Grotesk", sans-serif`;
        o.font = font(100);
        const widest = Math.max(...lines.map((l) => o.measureText(l).width));
        const fs = Math.min(150, (100 * W * 0.86) / widest);
        o.font = font(fs);
        o.textAlign = 'center';
        o.textBaseline = 'middle';
        o.fillStyle = '#fff';
        const top = H / 2 - fs * 0.35;
        const ps: P[] = [];
        const sample = (gap: number) => {
            const data = o.getImageData(0, 0, W, H).data;
            for (let y = 0; y < H; y += gap) {
                for (let x = 0; x < W; x += gap) {
                    if (data[(y * W + x) * 4 + 3] > 128) {
                        const a = Math.random() * Math.PI * 2,
                            dist = Math.max(W, H) * (0.4 + Math.random() * 0.6);
                        const sx = W / 2 + Math.cos(a) * dist,
                            sy = H / 2 + Math.sin(a) * dist;
                        ps.push({
                            x: sx,
                            y: sy,
                            sx,
                            sy,
                            lx: 0,
                            ly: 0,
                            tx: x,
                            ty: y,
                            vx: 0,
                            vy: 0,
                            c: COLORS[Math.floor((x / W) * 4.99)],
                            r: gap * 0.34,
                            d: Math.random() * 0.35,
                        });
                    }
                }
            }
        };

        // name: big dots
        lines.forEach((l, i) =>
            o.fillText(
                l,
                W / 2,
                top + (i - (lines.length - 1) / 2) * fs * 1.05,
            ),
        );
        sample(Math.max(5, Math.round(fs / 18)));

        // subtitle: smaller font, finer dots so letters stay readable
        o.clearRect(0, 0, W, H);
        const sub = Math.max(22, fs * 0.32);
        o.font = `600 ${sub}px "Inter Tight", "Space Grotesk", sans-serif`;
        if ('letterSpacing' in o)
            (
                o as CanvasRenderingContext2D & { letterSpacing: string }
            ).letterSpacing = `${sub * 0.3}px`;
        o.fillText(
            'SOFTWARE ENGINEER',
            W / 2,
            top + ((lines.length - 1) / 2) * fs * 1.05 + fs * 0.9,
        );
        sample(Math.max(3, Math.round(sub / 9)));

        // DETCHO mark targets
        o.clearRect(0, 0, W, H);
        const L = Math.min(W, H) * 0.42;
        o.save();
        o.translate(W / 2 - L / 2, H / 2 - L / 2);
        o.scale(L / 100, L / 100);
        MARK_PATHS.forEach((d) => o.fill(new Path2D(d)));
        o.restore();
        const logo: [number, number][] = [];
        {
            const data = o.getImageData(0, 0, W, H).data,
                g = Math.max(5, Math.round(L / 60));
            for (let y = 0; y < H; y += g)
                for (let x = 0; x < W; x += g)
                    if (data[(y * W + x) * 4 + 3] > 128) logo.push([x, y]);
        }
        ps.forEach((p, i) => {
            const [x, y] = logo[i % logo.length];
            p.lx = x + (Math.random() - 0.5) * 3;
            p.ly = y + (Math.random() - 0.5) * 3;
        });

        // slower, calmer timing (about 7 seconds in total)
        const FORM = 2000,
            SHOW = 1100,
            MORPH = 1500,
            GATHER = FORM + SHOW + MORPH,
            HOLD = 1700,
            BURST = 1100;
        let start = 0,
            raf = 0,
            mx = -999,
            my = -999,
            burstInit = false;
        const move = (e: PointerEvent) => {
            mx = e.clientX;
            my = e.clientY;
        };
        window.addEventListener('pointermove', move);

        const cx = W / 2,
            cy = H / 2;
        // per-dot randomness for swirl direction, arc height and float phase
        // keep the dot count bounded on big screens: thin evenly down to ~1600
        if (ps.length > 1600) {
            const step = ps.length / 1600;
            const kept = [];
            for (let i = 0; i < ps.length; i += step)
                kept.push(ps[Math.floor(i)]);
            ps.length = 0;
            ps.push(...kept);
        }
        const rnd = ps.map(() => ({
            spin: (Math.random() < 0.5 ? -1 : 1) * (1.2 + Math.random() * 1.6),
            arc: (Math.random() - 0.5) * 0.9,
            ph: Math.random() * Math.PI * 2,
        }));
        const sparks: {
            x: number;
            y: number;
            vx: number;
            vy: number;
            life: number;
        }[] = [];
        const ring = (r: number, alpha: number, width: number) => {
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = '#ffb36b';
            ctx.lineWidth = width;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        };

        const frame = (now: number) => {
            if (!start) start = now;
            const t = now - start;

            // motion trails: fade the previous frame instead of wiping it
            ctx.globalCompositeOperation = 'destination-out';
            ctx.globalAlpha = 1;
            ctx.fillStyle = 'rgba(0,0,0,0.28)';
            ctx.fillRect(0, 0, W, H);
            ctx.globalCompositeOperation = 'source-over';

            if (t > GATHER + HOLD && !burstInit) {
                burstInit = true;
                done.current();
                for (const p of ps) {
                    const a =
                        Math.atan2(p.y - cy, p.x - cx) +
                        (Math.random() - 0.5) * 0.8;
                    const s = 6 + Math.random() * 20;
                    p.vx = Math.cos(a) * s;
                    p.vy = Math.sin(a) * s;
                }
            }

            const burstT = Math.max(0, t - GATHER - HOLD) / BURST;
            const showT = Math.min(1, Math.max(0, (t - FORM) / SHOW));
            const holdT = Math.min(1, Math.max(0, (t - GATHER) / HOLD));
            // logo breathes and turns a little while it is shown
            const breathe = 1 + Math.sin(showT * Math.PI) * 0.06;
            const turn = Math.sin(showT * Math.PI) * 0.08;
            // light sweep across the name while it holds
            const sweepX = -0.2 * W + holdT * 1.4 * W;

            ps.forEach((p, i) => {
                const q = rnd[i];
                if (!burstInit) {
                    let k: number;
                    if (t < FORM + SHOW) {
                        // 1) dots spiral in to form the DETCHO mark
                        k = ease(
                            Math.min(
                                1,
                                Math.max(0, (t / FORM - p.d) / (1 - p.d)),
                            ),
                        );
                        const bx = p.sx + (p.lx - p.sx) * k;
                        const by = p.sy + (p.ly - p.sy) * k;
                        const ang = (1 - k) * q.spin * 2.4;
                        const dx = bx - cx,
                            dy = by - cy;
                        let x = cx + dx * Math.cos(ang) - dy * Math.sin(ang);
                        let y = cy + dx * Math.sin(ang) + dy * Math.cos(ang);
                        // breathe + slight turn around the centre once formed
                        const ex = x - cx,
                            ey = y - cy;
                        x =
                            cx +
                            (ex * Math.cos(turn) - ey * Math.sin(turn)) *
                                breathe;
                        y =
                            cy +
                            (ex * Math.sin(turn) + ey * Math.cos(turn)) *
                                breathe;
                        p.x = x;
                        p.y = y;
                        k = 0;
                    } else {
                        // 2) the mark morphs into the name along curved arcs
                        k = ease(
                            Math.min(
                                1,
                                Math.max(
                                    0,
                                    ((t - FORM - SHOW) / MORPH - p.d * 0.5) /
                                        (1 - p.d * 0.5),
                                ),
                            ),
                        );
                        const lift = Math.sin(k * Math.PI) * q.arc * H * 0.35;
                        p.x = p.lx + (p.tx - p.lx) * k;
                        p.y = p.ly + (p.ty - p.ly) * k - lift;
                        if (k > 0.97 && Math.random() < 0.004)
                            sparks.push({
                                x: p.x,
                                y: p.y,
                                vx: (Math.random() - 0.5) * 2,
                                vy: -1 - Math.random() * 2,
                                life: 1,
                            });
                    }
                    // gentle float while resting
                    const rest = t < FORM + SHOW ? showT : holdT;
                    p.y += Math.sin(t / 380 + q.ph) * 1.4 * rest;
                    // mouse pushes dots away
                    const dx = p.x - mx,
                        dy = p.y - my,
                        d2 = dx * dx + dy * dy;
                    if (d2 < 8100) {
                        const f = ((90 - Math.sqrt(d2)) / 90) * 14;
                        p.x += (dx / Math.sqrt(d2 || 1)) * f;
                        p.y += (dy / Math.sqrt(d2 || 1)) * f;
                    }
                } else {
                    p.x += p.vx;
                    p.y += p.vy;
                    p.vx *= 1.03;
                    p.vy *= 1.03;
                }
            });

            // draw the dots in one batch per colour; dots under the light sweep glow bigger
            const baseAlpha = burstInit
                ? Math.max(0, 1 - burstT)
                : Math.min(1, t / 500);
            for (const col of COLORS) {
                ctx.fillStyle = col;
                ctx.globalAlpha = baseAlpha;
                ctx.beginPath();
                for (const p of ps) {
                    if (p.c !== col) continue;
                    const glow =
                        holdT > 0 && !burstInit
                            ? Math.max(0, 1 - Math.abs(p.x - sweepX) / 90)
                            : 0;
                    const r = p.r * (1 + glow * 0.9);
                    // squares are far cheaper than arcs and look the same at this size
                    ctx.rect(p.x - r, p.y - r, r * 2, r * 2);
                }
                ctx.fill();
            }

            // sparks drifting up from the name
            ctx.fillStyle = '#ffd2a6';
            for (let s = sparks.length - 1; s >= 0; s--) {
                const sp = sparks[s];
                sp.x += sp.vx;
                sp.y += sp.vy;
                sp.life -= 0.02;
                if (sp.life <= 0) {
                    sparks.splice(s, 1);
                    continue;
                }
                ctx.globalAlpha = sp.life * baseAlpha;
                ctx.beginPath();
                ctx.arc(sp.x, sp.y, 1.6, 0, Math.PI * 2);
                ctx.fill();
            }

            // shockwave when the logo lands, and again on the burst
            const w1 = (t - FORM) / 900;
            if (w1 > 0 && w1 < 1)
                ring(Math.min(W, H) * (0.2 + w1 * 0.6), (1 - w1) * 0.55, 2);
            if (burstInit && burstT < 1)
                ring(Math.max(W, H) * burstT * 0.9, (1 - burstT) * 0.7, 3);

            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = 1;
            if (num.current)
                num.current.textContent = String(
                    Math.min(100, Math.round((t / (GATHER + HOLD)) * 100)),
                ).padStart(3, '0');

            if (burstT < 1) raf = requestAnimationFrame(frame);
        };

        void document.fonts.ready.then(() => {
            raf = requestAnimationFrame(frame);
        });
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('pointermove', move);
        };
    }, []);

    return (
        <>
            <canvas ref={cv} className="pi-canvas" />
            <div className="pi-meta" aria-hidden>
                <span>DETCHO</span>
                <i className="pi-line" />
                <span ref={num}>000</span>
            </div>
        </>
    );
}
