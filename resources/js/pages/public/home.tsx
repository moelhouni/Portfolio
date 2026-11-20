import '../../../css/palette.css';
import { useCallback, useEffect, useRef, useState } from 'react';
import OsDesktop from '@/components/portfolio/os-desktop';
import CinematicHome, { EMAIL } from '@/components/portfolio/cinematic-home';
import CommandPalette from '@/components/portfolio/command-palette';
import type { Design } from '@/components/portfolio/command-palette';
import { gsap } from '@/components/portfolio/use-smooth-scroll';
import type { Project } from '@/types/project';

const KEY = 'pf-design';

function savedDesign(): Design {
    try {
        const v = localStorage.getItem(KEY);
        if (v === 'os' || v === 'cinematic') return v;
    } catch {
        /* storage unavailable */
    }
    return 'cinematic';
}

export default function Home({ projects }: { projects: Project[] }) {
    const [design, setDesign] = useState<Design>(savedDesign);
    const wipe = useRef<HTMLDivElement>(null);
    const busy = useRef(false);

    useEffect(() => {
        try {
            localStorage.setItem(KEY, design);
        } catch {
            /* ignore */
        }
    }, [design]);

    // circular wipe from the switcher, swap the design underneath, then open again
    const switchTo = useCallback(
        (next: Design) => {
            if (next === design || busy.current) return;
            busy.current = true;
            const reduce = window.matchMedia(
                '(prefers-reduced-motion: reduce)',
            ).matches;
            if (reduce || !wipe.current) {
                setDesign(next);
                busy.current = false;
                return;
            }
            gsap.timeline({ onComplete: () => void (busy.current = false) })
                .fromTo(
                    wipe.current,
                    { clipPath: 'circle(0% at 60px calc(100% - 40px))' },
                    {
                        clipPath: 'circle(150% at 60px calc(100% - 40px))',
                        duration: 0.6,
                        ease: 'expo.in',
                    },
                )
                .add(() => {
                    setDesign(next);
                    window.scrollTo(0, 0);
                })
                .to(wipe.current, {
                    clipPath: 'circle(0% at 50% 50%)',
                    duration: 0.8,
                    ease: 'expo.out',
                    delay: 0.15,
                });
        },
        [design],
    );

    return (
        <>
            {design === 'os' ? (
                <OsDesktop key="os" projects={projects} />
            ) : (
                <CinematicHome key="cinematic" projects={projects} />
            )}

            <div
                className={`ds-switch is-${design}`}
                role="group"
                aria-label="Choose design"
            >
                <span className="ds-pill" />
                <button
                    type="button"
                    className={design === 'cinematic' ? 'on' : ''}
                    onClick={() => switchTo('cinematic')}
                >
                    Cinematic
                </button>
                <button
                    type="button"
                    className={design === 'os' ? 'on' : ''}
                    onClick={() => switchTo('os')}
                >
                    Desktop OS
                </button>
            </div>

            <CommandPalette
                projects={projects}
                design={design}
                onDesign={switchTo}
                email={EMAIL}
            />
            <div ref={wipe} className="ds-wipe" aria-hidden />
        </>
    );
}
