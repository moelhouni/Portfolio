import { useEffect, useState } from 'react';
import EditorialHome from '@/components/portfolio/editorial-home';
import type { Lang } from '@/components/portfolio/i18n';
import type { Project } from '@/types/project';

function savedLang(): Lang {
    try {
        return localStorage.getItem('pf-lang') === 'ar' ? 'ar' : 'en';
    } catch {
        return 'en';
    }
}

export default function Home({ projects }: { projects: Project[] }) {
    const [lang, setLang] = useState<Lang>(savedLang);

    useEffect(() => {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        try {
            localStorage.setItem('pf-lang', lang);
        } catch {
            /* storage unavailable */
        }
    }, [lang]);

    // re-mounting on a language change replays the entrance animations in the new language
    return (
        <EditorialHome
            key={lang}
            projects={projects}
            lang={lang}
            onLang={setLang}
        />
    );
}
