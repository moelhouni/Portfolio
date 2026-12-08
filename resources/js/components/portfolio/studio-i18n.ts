import type { Lang } from '@/components/portfolio/i18n';

type Studio = {
    nav: { work: string; services: string; about: string; contact: string };
    talk: string;
    kicker: string;
    hero: [string, string];
    lead: string;
    seeWork: string;
    scroll: string;
    statement: string;
    servicesTitle: [string, string];
    workTitle: [string, string];
    workLead: string;
    viewCase: string;
    allTitle: string;
    numbersTitle: [string, string];
    journeyTitle: [string, string];
    contactTitle: [string, string];
    contactLead: string;
    roles: string[];
    email: string;
    loading: string;
};

export const STUDIO: Record<Lang, Studio> = {
    en: {
        nav: {
            work: 'Work',
            services: 'Services',
            about: 'About',
            contact: 'Contact',
        },
        talk: 'Let’s talk',
        kicker: 'Software engineer · Benghazi, Libya',
        hero: ['Software products', 'by design.'],
        lead: 'I design and build the systems teams rely on every day, clear on the surface, solid underneath.',
        seeWork: 'See the work',
        scroll: 'Scroll',
        statement:
            'I turn everyday processes into software people actually enjoy using, where design, product and engineering meet, owned end to end by one person.',
        servicesTitle: ['Four disciplines.', 'One engineer.'],
        workTitle: ['Selected', 'work.'],
        workLead: 'A few of the systems I have designed and built.',
        viewCase: 'View case',
        allTitle: 'Every project',
        numbersTitle: ['Built with care.', 'Shipped to real teams.'],
        journeyTitle: ['The road', 'so far.'],
        contactTitle: ['Let’s build', 'something.'],
        roles: ['Software Engineer', 'Available for freelance & part-time'],
        contactLead:
            'Have a project or a role in mind? Send a message, I usually reply within a day.',
        email: 'Email me',
        loading: 'Loading',
    },
    ar: {
        nav: {
            work: 'أعمالي',
            services: 'خدماتي',
            about: 'نبذة',
            contact: 'تواصل',
        },
        talk: 'لنتحدّث',
        kicker: 'مهندس برمجيات · بنغازي، ليبيا',
        hero: ['منتجات برمجية', 'بتصميم مدروس.'],
        lead: 'أصمّم وأبني الأنظمة التي تعتمد عليها الفرق كل يوم، واضحة في الواجهة، ومتينة من الداخل.',
        seeWork: 'شاهد الأعمال',
        scroll: 'مرّر',
        statement:
            'أحوّل الإجراءات اليومية إلى برمجيات يستمتع الناس باستخدامها، حيث يلتقي التصميم والمنتج والهندسة، بمسؤولية شخص واحد من البداية للنهاية.',
        servicesTitle: ['أربعة تخصّصات.', 'مهندس واحد.'],
        workTitle: ['أعمال', 'مختارة.'],
        workLead: 'بعض الأنظمة التي صمّمتها وبنيتها.',
        viewCase: 'عرض المشروع',
        allTitle: 'كل المشاريع',
        numbersTitle: ['مبنية بعناية.', 'وتعمل لدى فرق حقيقية.'],
        journeyTitle: ['المسيرة', 'حتى الآن.'],
        contactTitle: ['لنبنِ', 'شيئاً معاً.'],
        roles: ['مهندس برمجيات', 'متاح للعمل الحر والدوام الجزئي'],
        contactLead: 'عندك مشروع أو فرصة عمل؟ أرسل رسالة، عادةً أرد خلال يوم.',
        email: 'راسلني بالبريد',
        loading: 'جارٍ التحميل',
    },
};

// Login pages of two systems, re-tinted red to match the site (no internal data is shown in them).
export const SHOWCASE = [
    { src: '/images/work/portal-red.webp', label: 'employee-portal' },
    { src: '/images/work/suppliers-red.webp', label: 'suppliers' },
];
