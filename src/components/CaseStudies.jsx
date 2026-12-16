// "Case studies" — three engagement cards, each with a small inline SVG
// visual, segment + duration, title, body, and a metric.
// Shared semantics: .surface-card (overflow clipped so the visual's top
// corners follow the card radius), .card-wrap, .text-heading-sm,
// .text-body-sm, .text-muted, .layout-row-stretch (segment / duration row),
// .text-ui-label + .text-accent, .text-ui-meta, .divider-top (metric rule).
// Visuals use var(--color-primary) for the accent strokes and currentColor
// (the container sets --color-on-surface-muted) for the muted baselines, so
// each chart adapts to .light/.dark.
function LineVisual() {
    return (
        <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="w-full h-full">
            <polyline
                points="0,100 40,92 80,85 120,70 160,78 200,55 240,48 280,30 320,35 360,18 400,12"
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="2.5"
            />
            <polyline
                points="0,110 40,108 80,105 120,102 160,100 200,98 240,96 280,92 320,90 360,86 400,82"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 4"
            />
        </svg>
    );
}

function NodesVisual() {
    return (
        <svg viewBox="0 0 400 120" className="w-full h-full">
            <g stroke="var(--color-primary)" strokeWidth="1.5" fill="none">
                <circle cx="80" cy="60" r="26" />
                <circle cx="160" cy="60" r="20" />
                <circle cx="240" cy="60" r="16" />
                <circle cx="320" cy="60" r="12" />
            </g>
            <g fill="var(--color-primary)">
                <circle cx="80" cy="60" r="4" />
                <circle cx="160" cy="60" r="4" />
                <circle cx="240" cy="60" r="4" />
                <circle cx="320" cy="60" r="4" />
            </g>
            <g stroke="currentColor" strokeWidth="1">
                <line x1="80" y1="60" x2="160" y2="60" />
                <line x1="160" y1="60" x2="240" y2="60" />
                <line x1="240" y1="60" x2="320" y2="60" />
            </g>
        </svg>
    );
}

function BlocksVisual() {
    return (
        <svg viewBox="0 0 400 120" className="w-full h-full">
            <rect x="40" y="40" width="60" height="40" rx="6" fill="none" stroke="var(--color-primary)" strokeWidth="2" />
            <rect x="130" y="30" width="60" height="50" rx="6" fill="none" stroke="var(--color-on-surface-muted)" strokeWidth="2" />
            <rect x="220" y="35" width="60" height="40" rx="6" fill="none" stroke="var(--color-primary)" strokeWidth="2" />
            <rect x="310" y="25" width="60" height="60" rx="6" fill="var(--color-accent-subtle)" stroke="var(--color-primary)" strokeWidth="2" />
            <g stroke="currentColor" strokeWidth="1">
                <line x1="100" y1="60" x2="130" y2="55" />
                <line x1="190" y1="55" x2="220" y2="55" />
                <line x1="280" y1="55" x2="310" y2="55" />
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

function CaseStudies() {
    return (
        <section id="case-studies" className="section-wrap flex flex-col gap-8">
            <div className="flex flex-col gap-3">
                <span className="text-ui-label text-accent">CASE STUDIES</span>
                <h2 className="text-heading-lg break-words">
                    Visionaries we've helped ship
                </h2>
                <p className="text-body-md text-muted break-words max-w-prose">
                    A sample of recent engagements. Names are anonymized at
                    client request; the numbers and architecture are real.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {CASES.map((c) => (
                    <article
                        key={c.title}
                        className="surface-card flex flex-col overflow-hidden"
                    >
                        <div className="flex aspect-video items-center justify-center bg-[var(--color-surface-container-low)] p-4 text-[var(--color-on-surface-muted)]">
                            <c.Visual />
                        </div>
                        <div className="card-wrap flex flex-col gap-3 flex-1">
                            <div className="layout-row-stretch">
                                <span className="text-ui-label text-accent">
                                    {c.seg}
                                </span>
                                <span className="text-ui-meta">{c.stat}</span>
                            </div>
                            <h3 className="text-heading-sm break-words">
                                {c.title}
                            </h3>
                            <p className="text-body-sm text-muted break-words">
                                {c.body}
                            </p>
                            <div className="divider-top mt-auto pt-4 flex items-baseline gap-2">
                                <span className="text-2xl font-semibold text-[var(--color-on-surface)]">
                                    {c.metric.big}
                                </span>
                                <span className="text-ui-meta">
                                    {c.metric.lbl}
                                </span>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default CaseStudies;
