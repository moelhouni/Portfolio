import {
    siAngular,
    siFigma,
    siGit,
    siInertia,
    siLaravel,
    siPhp,
    siPwa,
    siReact,
    siTailwindcss,
    siTypescript,
} from 'simple-icons';

type Icon = { path?: string; hex: string; mark?: string };

// Brand logo for each technology in the "worked with" strip.
// Reverb and Blade are part of Laravel and have no logo of their own.
// Filament and MySQL only ship wordmarks, so they get a lettered badge.
const LOGOS: Record<string, Icon> = {
    Laravel: siLaravel,
    PHP: siPhp,
    React: { path: siReact.path, hex: '149ECA' },
    TypeScript: siTypescript,
    Angular: { path: siAngular.path, hex: 'DD0031' },
    'Inertia.js': siInertia,
    Tailwind: siTailwindcss,
    Filament: { hex: 'F59E0B', mark: 'F' },
    Reverb: siLaravel,
    Blade: siLaravel,
    MySQL: { hex: '00758F', mark: 'My' },
    PWA: siPwa,
    Figma: siFigma,
    Git: siGit,
};

export function StackLogo({ name }: { name: string }) {
    const icon = LOGOS[name];

    return (
        <span className="ed-brand">
            {icon?.mark && (
                <i
                    className="ed-brand-mark"
                    aria-hidden
                    style={{ background: `#${icon.hex}` }}
                >
                    {icon.mark}
                </i>
            )}
            {icon?.path && (
                <svg
                    viewBox="0 0 24 24"
                    aria-hidden
                    style={{ color: `#${icon.hex}` }}
                >
                    <path d={icon.path} fill="currentColor" />
                </svg>
            )}
            {name}
        </span>
    );
}
