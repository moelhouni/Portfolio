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
    const reduce = useRef(false);

    useEffect(() => {
        reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce.current) return;
        const id = window.setInterval(() => setTick((t) => t + 1), 1600);
        return () => window.clearInterval(id);
    }, []);

    useEffect(() => {
        if (tick === 0) return;
        setTickets((list) => {
            let next = list.map((t) => (tick - t.born >= 2 && t.status !== 'done' && Math.random() > 0.35 ? { ...t, status: NEXT[t.status], born: tick } : t));
            if (tick % 2 === 0) next = [make(tick), ...next];
            return next.slice(0, 5);
        });
        if (tick % 3 === 0) {
            setStats((s) => ({ resolved: s.resolved + 1, avg: Math.max(1.8, +(s.avg - 0.1).toFixed(1)) }));
            setBars((b) => [...b.slice(1), 40 + Math.round(Math.random() * 50)]);
        }
    }, [tick]);

    const open = tickets.filter((t) => t.status !== 'done').length + 9;

    return (
        <div className="ld">
            <div className="ld-bar">
                <i /><i /><i />
                <span className="ld-url">app / dashboard</span>
                <span className="ld-live"><span />Live</span>
            </div>

            <div className="ld-body">
                <div className="ld-kpis">
                    <div><small>Active now</small><b key={open} className="ld-pop">{open}</b></div>
                    <div><small>Events today</small><b key={stats.resolved} className="ld-pop">{stats.resolved}</b></div>
                    <div><small>Response time</small><b>{Math.round(stats.avg * 40)}ms</b></div>
                </div>

                <div className="ld-chart">
                    {bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
                </div>

                <ul className="ld-list">
                    {tickets.map((t) => (
                        <li key={t.id} className="ld-row">
                            <span className="ld-id">#{t.id}</span>
                            <span className="ld-title">{t.title}<em>{t.dept}</em></span>
                            <span className={`ld-badge ${t.status}`}>{t.status === 'done' ? '✓ ' : ''}{LABEL[t.status]}</span>
                            <span className="ld-avatar">{t.who}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
