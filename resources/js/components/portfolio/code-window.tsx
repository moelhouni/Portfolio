import { useEffect, useState } from 'react';

const CODE = `class TicketController extends Controller
{
    public function store(StoreTicketRequest $request)
    {
        $ticket = Ticket::create($request->validated());

        $ticket->assignTo(Technician::leastBusy());

        TicketCreated::dispatch($ticket);

        return to_route('tickets.show', $ticket);
    }
}`;

const TOKEN = /('[^']*'?)|(\$\w+)|\b(class|extends|public|function|return)\b|\b([A-Z]\w*)\b|(\w+)(?=\()|([^'$\w]+|\w+)/g;

function highlight(src: string) {
    const out: React.ReactNode[] = [];
    let m: RegExpExecArray | null;
    let i = 0;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(src))) {
        const [text, str, variable, kw, cls, fn] = m;
        const c = str ? 'tk-str' : variable ? 'tk-var' : kw ? 'tk-kw' : cls ? 'tk-cls' : fn ? 'tk-fn' : undefined;
        out.push(c ? <span key={i++} className={c}>{text}</span> : text);
    }
    return out;
}

export default function CodeWindow() {
    const [n, setN] = useState(0);

    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) {
            setN(CODE.length);
            return;
        }
        let id: number;
        const start = window.setTimeout(() => {
            id = window.setInterval(() => setN((v) => (v >= CODE.length ? v : v + 2)), 22);
        }, 900);
        return () => {
            window.clearTimeout(start);
            window.clearInterval(id);
        };
    }, []);

    const lines = CODE.slice(0, n).split('\n');

    return (
        <div className="cw">
            <div className="cw-bar">
                <i /><i /><i />
                <span className="cw-tab">TicketController.php</span>
            </div>
            <pre className="cw-body">
                {lines.map((l, idx) => (
                    <div key={idx} className="cw-line">
                        <span className="cw-ln">{idx + 1}</span>
                        <code>{highlight(l)}{idx === lines.length - 1 && <span className="cw-caret" />}</code>
                    </div>
                ))}
            </pre>
            <div className="cw-status">
                <span>Laravel 12 · PHP 8.5</span>
                <span>{n >= CODE.length ? '✓ Saved' : 'Editing…'}</span>
            </div>
        </div>
    );
}
