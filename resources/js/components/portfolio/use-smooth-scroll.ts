import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll() {
    useEffect(() => {
        const lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1.1 });
        lenis.on('scroll', () => ScrollTrigger.update());
        const tick = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        (window as unknown as { lenis: Lenis }).lenis = lenis;

        return () => {
            gsap.ticker.remove(tick);
            lenis.destroy();
        };
    }, []);
}

export { gsap, ScrollTrigger };
