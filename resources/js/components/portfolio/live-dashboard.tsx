import { useEffect, useRef, useState } from 'react';

type Status = 'open' | 'progress' | 'done';
type Ticket = { id: number; title: string; dept: string; who: string; status: Status; born: number };

const POOL: [string, string, string][] = [
    ['New user registered', 'Users', 'AM'],
    ['Order #1042 placed', 'Orders', 'SK'],
    ['Report exported', 'Reports', 'MR'],
    ['Profile updated', 'Users', 'NB'],
    ['Payment received', 'Billing', 'HT'],
    ['File uploaded', 'Storage', 'YE'],
    ['Request submitted', 'Workflow', 'RA'],
    ['Invoice generated', 'Billing', 'OS'],
];

const LABEL: Record<Status, string> = { open: 'Pending', progress: 'Processing', done: 'Completed' };
const NEXT: Record<Status, Status> = { open: 'progress', progress: 'done', done: 'done' };

let seq = 231;
const make = (tick: number): Ticket => {
    const [title, dept, who] = POOL[seq % POOL.length];
    return { id: seq++, title, dept, who, status: 'open', born: tick };
};

export default function LiveDashboard() {
    const [tick, setTick] = useState(0);
    const [tickets, setTickets] = useState<Ticket[]>(() => {
        const a = make(-4), b = make(-2), c = make(0);
        a.status = 'done';
        b.status = 'progress';
        return [c, b, a];
    });
    const [stats, setStats] = useState({ resolved: 48, avg: 3.4 });
    const [bars, setBars] = useState([30, 45, 38, 60, 52, 70, 64]);
    const [spark, setSpark] = useState([12, 18, 14, 22, 19, 26, 24, 30]);
    const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
    const [cursor, setCursor] = useState({ row: 0, click: 0 });
    const card = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const id = window.setInterval(() => setTick((t) => t + 1), 1100);
        return () => window.clearInterval(id);
    }, []);

    useEffect(() => {
        if (tick === 0) return;
        setTickets((list) => {
            let next = list.map((t) => (tick - t.born >= 2 && t.status !== 'done' && Math.random() > 0.3 ? { ...t, status: NEXT[t.status], born: tick } : t));
            if (tick % 2 === 0) next = [make(tick), ...next];
            return next.slice(0, 5);
        });
        setBars((b) => b.map((h) => Math.min(95, Math.max(25, h + Math.round((Math.random() - 0.5) * 30)))));
        setSpark((s) => [...s.slice(1), Math.max(8, Math.min(34, s[s.length - 1] + Math.round((Math.random() - 0.4) * 10)))]);
        if (tick % 2 === 1) setStats((s) => ({ resolved: s.resolved + 1, avg: +(2.4 + Math.random() * 1.2).toFixed(1) }));
        if (tick % 3 === 0) setCursor((c) => ({ row: Math.floor(Math.random() * 4), click: c.click + 1 }));
        if (tick % 5 === 2) {
            const [title] = POOL[tick % POOL.length];
            setToast({ id: tick, text: title });
        }
        if (tick % 5 === 4) setToast(null);
    }, [tick]);

    const tilt = (e: React.PointerEvent) => {
        const el = card.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1100px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    };
    const untilt = () => card.current && (card.current.style.transform = '');

    const open = tickets.filter((t) => t.status !== 'done').length + 9;
    const max = Math.max(...spark);
    const path = spark.map((v, i) => `${(i / (spark.length - 1)) * 100},${36 - (v / max) * 30}`).join(' ');

    return (
        <div className="ld-stage" onPointerMove={tilt} onPointerLeave={untilt}>
            {toast && (
                <div key={toast.id} className="ld-toast">
                    <span className="ld-toast-icon">✓</span>
                    <div><b>{toast.text}</b><small>just now</small></div>
                </div>
            )}
            <div className="ld-float ld-float-a"><span className="ld-dot" />{stats.resolved * 3} requests / min</div>
            <div className="ld-float ld-float-b">↑ 24% this week</div>
        <div className="ld" ref={card}>
            <div className="ld-bar">
                <i /><i /><i />
                <span className="ld-url">app / dashboard</span>
                <span className="ld-live"><span />Live</span>
            </div>

            <div className="ld-body">
                <div className="ld-kpis">
                    <div><small>Active now</small><b key={open} className="ld-pop">{open}</b></div>
                    <div><small>Events today</small><b key={stats.resolved} className="ld-pop">{stats.resolved}</b></div>
                    <div>
                        <small>Response time</small><b key={stats.avg} className="ld-pop">{Math.round(stats.avg * 40)}ms</b>
                        <svg className="ld-spark" viewBox="0 0 100 40" preserveAspectRatio="none"><polyline points={path} /></svg>
                    </div>
                </div>

                <div className="ld-chart">
                    {bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
                </div>

                <div className="ld-listwrap">
                <div key={`c${cursor.click}`} className="ld-cursor" style={{ top: `${cursor.row * 52 + 14}px` }}>
                    <svg width="18" height="18" viewBox="0 0 24 24"><path d="M4 2l16 10-7 1.5L9.5 21z" fill="currentColor" stroke="#fff" strokeWidth="1.5" /></svg>
                    <i />
                </div>
                <ul className="ld-list">
                    {tickets.map((t) => (
                        <li key={t.id} className={`ld-row ${t.status}`}>
                            <span className="ld-id">#{t.id}</span>
                            <span className="ld-title">{t.title}<em>{t.dept}</em></span>
                            <span className={`ld-badge ${t.status}`}>{t.status === 'done' ? '✓ ' : ''}{LABEL[t.status]}</span>
                            <span className="ld-avatar">{t.who}</span>
                        </li>
                    ))}
                </ul>
                </div>
            </div>
        </div>
        </div>
    );
}
