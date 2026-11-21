import { JOURNEY } from '@/components/portfolio/cinematic-home';

export type Lang = 'en' | 'ar';

type Item = { t: string; d: string };
type Dict = {
    switchTo: string;
    role: string;
    nav: { about: string; work: string; journey: string; contact: string };
    name: [string, string];
    available: string;
    github: string;
    linkedin: string;
    cv: string;
    skip: string;
    side: {
        about: string;
        work: string;
        facts: string;
        principles: string;
        services: string;
    };
    rule: { intro: string; work: string; facts: string; services: string };
    caption: string;
    statement: string;
    strong: string[];
    viewProjects: string;
    workedWith: string;
    selected: string;
    readBrief: string;
    viewAll: string;
    showLess: string;
    type: Record<string, string>;
    facts: [string, string, string, string];
    journey: { d: string; t: string; p: string }[];
    principlesTitle: string;
    principlesLead: string;
    principles: Item[];
    services: Item[];
    contactKicker: string;
    backToTop: string;
    contactBig: [string, string];
    whatsapp: string;
    copyright: string;
    place: string;
};

export const DICT: Record<Lang, Dict> = {
    en: {
        switchTo: 'عربي',
        role: 'SOFTWARE ENGINEER',
        nav: {
            about: 'About',
            work: 'Work',
            journey: 'Journey',
            contact: 'Contact',
        },
        name: ['MOHAMED', 'ELHOUNI'],
        available: 'AVAILABLE FOR WORK',
        github: 'GITHUB',
        linkedin: 'LINKEDIN',
        cv: 'DOWNLOAD CV',
        skip: 'Skip intro →',
        side: {
            about: '/about me',
            work: '/featured',
            facts: '/facts',
            principles: '/principles',
            services: '/services',
        },
        rule: {
            intro: '/INTRODUCTION',
            work: '/SELECTED WORK',
            facts: '/FACTS & FIGURES',
            services: '/WHAT I DO',
        },
        caption: 'MOHAMED ELHOUNI — BENGHAZI, LIBYA',
        statement:
            'I build internal platforms where design meets engineering. My work turns complex company workflows into fast, clear web systems — without losing the people who use them.',
        strong: [
            'internal',
            'platforms',
            'design',
            'meets',
            'engineering.',
            'fast,',
            'clear',
            'web',
            'systems',
        ],
        viewProjects: 'View projects',
        workedWith: '/WORKED WITH',
        selected: 'selected projects',
        readBrief: 'Read brief ↗',
        viewAll: 'View all work',
        showLess: 'Show less',
        type: {
            Work: 'WORK',
            Personal: 'PERSONAL',
            Freelance: 'FREELANCE',
            Academic: 'ACADEMIC',
        },
        facts: [
            'Projects built',
            'Systems in production',
            'Technologies',
            'B.Sc. Software Engineering',
        ],
        journey: JOURNEY,
        principlesTitle: 'work principles',
        principlesLead:
            'Every system is built around the people who use it every day.',
        principles: [
            {
                t: 'Clarity first',
                d: 'Interfaces people understand on the first try — no manual needed.',
            },
            {
                t: 'Built for real teams',
                d: 'Every system starts from how people actually work, not how a spec imagines it.',
            },
            {
                t: 'Performance',
                d: 'Fast pages, lean queries and smooth motion — speed is part of the design.',
            },
            {
                t: 'Ownership',
                d: 'From database to the last pixel, I care about the whole thing working.',
            },
        ],
        services: [
            {
                t: 'Full-stack web applications',
                d: 'Laravel back-ends with React + Inertia front-ends, from data model to deployment.',
            },
            {
                t: 'Internal tools & dashboards',
                d: 'HR, ticketing, assets, approvals — systems that replace spreadsheets and paper.',
            },
            {
                t: 'UI / UX design',
                d: 'Wireframes, interface design and design systems that stay consistent as products grow.',
            },
            {
                t: 'Integrations & real-time',
                d: 'Microsoft SSO, REST APIs, Reverb websockets and the glue between systems.',
            },
        ],
        contactKicker: 'HAVE A PROJECT IN MIND?',
        backToTop: 'Back to top',
        contactBig: ['LET’S', 'TALK.'],
        whatsapp: 'WhatsApp me',
        copyright: 'Mohamed Elhouni',
        place: 'BENGHAZI, LIBYA',
    },
    ar: {
        switchTo: 'EN',
        role: 'مهندس برمجيات',
        nav: {
            about: 'نبذة',
            work: 'أعمالي',
            journey: 'مسيرتي',
            contact: 'تواصل',
        },
        name: ['محمد', 'الهوني'],
        available: 'متاح للعمل',
        github: 'GitHub',
        linkedin: 'LinkedIn',
        cv: 'تحميل السيرة الذاتية',
        skip: 'تخطّي المقدمة ←',
        side: {
            about: '/نبذة',
            work: '/أعمال',
            facts: '/أرقام',
            principles: '/مبادئ',
            services: '/خدمات',
        },
        rule: {
            intro: '/مقدمة',
            work: '/أعمال مختارة',
            facts: '/أرقام وحقائق',
            services: '/ماذا أقدّم',
        },
        caption: 'محمد الهوني — بنغازي، ليبيا',
        statement:
            'أبني منصات داخلية يلتقي فيها التصميم بالهندسة. أحوّل إجراءات العمل المعقدة في الشركات إلى أنظمة ويب سريعة وواضحة — دون أن أنسى الأشخاص الذين يستخدمونها.',
        strong: [
            'منصات',
            'داخلية',
            'التصميم',
            'بالهندسة.',
            'أنظمة',
            'ويب',
            'سريعة',
            'وواضحة',
        ],
        viewProjects: 'شاهد المشاريع',
        workedWith: '/عملت بـ',
        selected: 'مشاريع مختارة',
        readBrief: 'اقرأ الملخص ↖',
        viewAll: 'عرض كل الأعمال',
        showLess: 'عرض أقل',
        type: {
            Work: 'عمل',
            Personal: 'شخصي',
            Freelance: 'مستقل',
            Academic: 'أكاديمي',
        },
        facts: [
            'مشاريع منجزة',
            'أنظمة قيد التشغيل',
            'تقنيات',
            'بكالوريوس هندسة البرمجيات',
        ],
        journey: [
            {
                d: 'فبراير 2026',
                t: 'بكالوريوس هندسة البرمجيات',
                p: 'الجامعة الليبية الدولية. مشروع التخرج «مهارات» — تصميم الواجهات والميزات الأساسية لتطبيق ويب.',
            },
            {
                d: 'أبريل 2026',
                t: 'دعم فني — مجموعة O3',
                p: 'بدأت متدرّباً ثم بدوام كامل في الدعم الفني: تجهيز الأجهزة، Microsoft Entra ID، ومراقبة Zabbix على Proxmox — مع بداية المساهمة في أنظمة الويب الداخلية.',
            },
            {
                d: 'أكتوبر 2026 — الآن',
                t: 'مهندس برمجيات — مجموعة O3',
                p: 'أبني أنظمة داخلية متكاملة باستخدام Laravel وReact وInertia وTypeScript — منها بوابة موظفي O3 بتسجيل دخول Microsoft ونظام إدارة الموارد البشرية.',
            },
        ],
        principlesTitle: 'مبادئ العمل',
        principlesLead: 'كل نظام مبنيّ حول الأشخاص الذين يستخدمونه كل يوم.',
        principles: [
            {
                t: 'الوضوح أولاً',
                d: 'واجهات يفهمها الناس من أول مرة — دون دليل استخدام.',
            },
            {
                t: 'لفرق عمل حقيقية',
                d: 'كل نظام يبدأ من طريقة عمل الناس الفعلية، لا من وثيقة متطلبات.',
            },
            {
                t: 'الأداء',
                d: 'صفحات سريعة واستعلامات خفيفة وحركة سلسة — السرعة جزء من التصميم.',
            },
            {
                t: 'المسؤولية',
                d: 'من قاعدة البيانات حتى آخر بكسل، يهمّني أن يعمل كل شيء.',
            },
        ],
        services: [
            {
                t: 'تطبيقات ويب متكاملة',
                d: 'واجهات خلفية بـ Laravel وواجهات أمامية بـ React وInertia، من نموذج البيانات حتى النشر.',
            },
            {
                t: 'أدوات ولوحات تحكم داخلية',
                d: 'الموارد البشرية، التذاكر، الأصول، الموافقات — أنظمة تحلّ محلّ الجداول والأوراق.',
            },
            {
                t: 'تصميم الواجهات وتجربة المستخدم',
                d: 'مخططات أولية وتصميم واجهات وأنظمة تصميم تبقى متّسقة مع نموّ المنتج.',
            },
            {
                t: 'تكاملات وتحديث فوري',
                d: 'تسجيل دخول Microsoft وواجهات REST واتصالات Reverb المباشرة والربط بين الأنظمة.',
            },
        ],
        contactKicker: 'عندك مشروع في بالك؟',
        backToTop: 'العودة للأعلى',
        contactBig: ['لنتحدّث', 'معاً.'],
        whatsapp: 'راسلني على واتساب',
        copyright: 'محمد الهوني',
        place: 'بنغازي، ليبيا',
    },
};
