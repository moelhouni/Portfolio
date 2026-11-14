import { useEffect, useRef, useState } from 'react';

/**
 * When the user is at the bottom of `target` (an element, or the window when null)
 * and keeps scrolling down, fill a 0→1 progress value; at 1 call onAdvance.
 * Progress drains back to 0 when the user stops pushing.
 */
export function useOverscrollAdvance(
    getTarget: () => HTMLElement | null,
    onAdvance: () => void,
    enabled = true,
    deps: unknown[] = [],
) {
    const [progress, setProgress] = useState(0);
    const p = useRef(0);
    const cb = useRef(onAdvance);
    cb.current = onAdvance;

    useEffect(() => {
        if (!enabled) return;
        p.current = 0;
        setProgress(0);
        let fired = false,
            drain = 0,
            touchY = 0;

        const atBottom = () => {
            const el = getTarget();
            if (el)
                return el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
            return (
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 4
            );
        };
        const push = (amount: number) => {
            if (fired || !atBottom() || amount <= 0) return;
            p.current = Math.min(1, p.current + amount);
            setProgress(p.current);
            window.clearTimeout(drain);
            if (p.current >= 1) {
                fired = true;
                cb.current();
                return;
            }
            drain = window.setTimeout(function tick() {
                p.current = Math.max(0, p.current - 0.06);
                setProgress(p.current);
                if (p.current > 0) drain = window.setTimeout(tick, 30);
            }, 260);
        };

        const onWheel = (e: WheelEvent) =>
            push(
                (Math.min(Math.abs(e.deltaY), 120) / 900) * Math.sign(e.deltaY),
            );
        const onTouchStart = (e: TouchEvent) => {
            touchY = e.touches[0].clientY;
        };
        const onTouchMove = (e: TouchEvent) => {
            const dy = touchY - e.touches[0].clientY;
            touchY = e.touches[0].clientY;
            push(dy / 500);
        };

        const host = getTarget() ?? window;
        host.addEventListener('wheel', onWheel as EventListener, {
            passive: true,
        });
        host.addEventListener('touchstart', onTouchStart as EventListener, {
            passive: true,
        });
        host.addEventListener('touchmove', onTouchMove as EventListener, {
            passive: true,
        });
        return () => {
            window.clearTimeout(drain);
            host.removeEventListener('wheel', onWheel as EventListener);
            host.removeEventListener(
                'touchstart',
                onTouchStart as EventListener,
            );
            host.removeEventListener('touchmove', onTouchMove as EventListener);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [enabled, ...deps]);

    return progress;
}
