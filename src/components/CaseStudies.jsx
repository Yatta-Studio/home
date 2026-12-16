// "Case studies" — three engagement cards, each with an inline SVG visual,
// segment + duration, title, body, and a metric. Visuals are the reference
// landing page's exact SVGs (orange/teal strokes, currentColor baselines).
function LineVisual() {
    return (
        <svg viewBox="0 0 400 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="g1" x1="0" x2="1">
                    <stop offset="0" stopColor="#FF6B35" />
                    <stop offset="1" stopColor="#08A6A6" />
                </linearGradient>
            </defs>
            <polyline points="0,100 40,92 80,85 120,70 160,78 200,55 240,48 280,30 320,35 360,18 400,12" fill="none" stroke="url(#g1)" strokeWidth="2.5" />
            <polyline points="0,110 40,108 80,105 120,102 160,100 200,98 240,96 280,92 320,90 360,86 400,82" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
    );
}
function NodesVisual() {
    return (
        <svg viewBox="0 0 400 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <g stroke="#FF6B35" strokeWidth="1.5" fill="none">
                <circle cx="80" cy="60" r="28" /><circle cx="160" cy="60" r="22" /><circle cx="240" cy="60" r="18" /><circle cx="320" cy="60" r="14" />
            </g>
            <g fill="#08A6A6">
                <circle cx="80" cy="60" r="4" /><circle cx="160" cy="60" r="4" /><circle cx="240" cy="60" r="4" /><circle cx="320" cy="60" r="4" />
            </g>
            <g stroke="currentColor" strokeWidth="1">
                <line x1="80" y1="60" x2="160" y2="60" /><line x1="160" y1="60" x2="240" y2="60" /><line x1="240" y1="60" x2="320" y2="60" />
            </g>
        </svg>
    );
}
function BlocksVisual() {
    return (
        <svg viewBox="0 0 400 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="40" y="40" width="60" height="40" rx="6" fill="none" stroke="#FF6B35" strokeWidth="2" />
            <rect x="130" y="30" width="60" height="50" rx="6" fill="none" stroke="#08A6A6" strokeWidth="2" />
            <rect x="220" y="35" width="60" height="40" rx="6" fill="none" stroke="#FF6B35" strokeWidth="2" />
            <rect x="310" y="25" width="60" height="60" rx="6" fill="rgba(255,107,53,.12)" stroke="#FF6B35" strokeWidth="2" />
            <g stroke="currentColor" strokeWidth="1">
                <line x1="100" y1="60" x2="130" y2="55" /><line x1="190" y1="55" x2="220" y2="55" /><line x1="280" y1="55" x2="310" y2="55" />
            </g>
        </svg>
    );
}

const CASES = [
    {
        seg: "Founder",
        stat: "8 weeks",
        title: "AI demand-intelligence for a retail startup's launch",
        body: "Built a forecasting engine on three years of point-of-sale data that became the startup's flagship differentiator — cutting stockouts and giving sales a story investors could feel.",
        metric: { big: "−32%", lbl: "stockouts, and a launch-ready product" },
        Visual: LineVisual,
    },
    {
        seg: "Research",
        stat: "6 months",
        title: "From bench research to a spinout-ready product",
        body: "Took a biology lab's cell-counting workflow and built it into a trained vision model wrapped in a reproducible software pipeline — the foundation of their commercial spinout.",
        metric: { big: "14×", lbl: "faster than manual, spinout-ready" },
        Visual: NodesVisual,
    },
    {
        seg: "Education",
        stat: "1 semester",
        title: "An adaptive learning platform that launched in one semester",
        body: "Built an AI tutor that adapts to each student and gives teachers a live dashboard of who's stuck where — an EdTech pioneer's first product, shipped and piloted in a real classroom.",
        metric: { big: "+18%", lbl: "course completion, pilot-ready" },
        Visual: BlocksVisual,
    },
];

export default function CaseStudies() {
    return (
        <section className="block" id="case-studies">
            <div className="wrap">
                <div className="section-head reveal">
                    <span className="eyebrow">Case studies</span>
                    <h2>Visionaries we've helped ship</h2>
                    <p>A sample of recent engagements. Names are anonymized at client request; the numbers and architecture are real.</p>
                </div>
                <div className="case-grid">
                    {CASES.map((c) => (
                        <article className="case-card reveal" key={c.title}>
                            <div className="case-visual">
                                <c.Visual />
                            </div>
                            <div className="case-top">
                                <span className="case-seg">{c.seg}</span>
                                <span className="case-stat-mini">{c.stat}</span>
                            </div>
                            <div className="case-body">
                                <h3>{c.title}</h3>
                                <p>{c.body}</p>
                                <div className="case-metric">
                                    <span className="big">{c.metric.big}</span>
                                    <span className="lbl">{c.metric.lbl}</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
