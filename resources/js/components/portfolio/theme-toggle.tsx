import { useEffect, useState } from 'react';

type Theme = 'dark' | 'light';

function initial(): Theme {
    try {
        const saved = localStorage.getItem('pf-theme');
        if (saved === 'dark' || saved === 'light') return saved;
    } catch {
        /* storage unavailable */
    }
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function usePfTheme() {
    const [theme, setTheme] = useState<Theme>(() => (typeof window === 'undefined' ? 'dark' : initial()));

    useEffect(() => {
        document.documentElement.dataset.pfTheme = theme;
        try {
            localStorage.setItem('pf-theme', theme);
        } catch {
            /* ignore */
        }
    }, [theme]);

    return { theme, toggle: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')) };
}

export function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
    return (
        <button type="button" className="pf-theme" onClick={onToggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            <span className={`pf-theme-knob ${theme}`}>{theme === 'dark' ? '☾' : '☀'}</span>
        </button>
    );
}
