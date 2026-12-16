// Hero — value prop, CTAs, and a four-up stat strip.
// Shared semantics: .section-wrap (vertical rhythm), .pill + .surface-pill
// (eyebrow chip), .text-display-md (responsive headline ramp), .text-primary
// (inline accent word), .btn-primary / .btn-secondary, .divider-top,
// .text-ui-meta (stat labels), .layout-column (stat block stack).
const STATS = [
    { num: "40+", label: "Products shipped" },
    { num: "6 wk", label: "Avg. time to first prototype" },
    { num: "100%", label: "Senior engineers" },
    { num: "3", label: "Visionary archetypes we serve" },
];

function Hero() {
    return (
        <section id="top" className="section-wrap max-w-3xl flex flex-col gap-6">
            <div>
                <span className="pill surface-pill">
                    <span
                        className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]"
                        aria-hidden="true"
                    />
                    Now booking visionary builds for Q1 2026
                </span>
            </div>

            <h1 className="text-display-md break-words">
                AI-powered software for{" "}
                <span className="text-primary">go-to-market visionaries</span>.
            </h1>

            <p className="text-body-lg text-muted break-words max-w-prose">
                Yatta Studio is a small, senior team that turns ambitious ideas
                into shipped software products — AI applications, platforms, and
                intelligent tools that help founders, researchers, and educators
                bring their vision to market, fast.
            </p>

            <div className="flex flex-wrap items-center gap-3">
                <a href="#book" className="btn-primary">
                    Book a discovery call →
                </a>
                <a href="#case-studies" className="btn-secondary">
                    See our work
                </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 divider-top pt-8">
                {STATS.map((s) => (
                    <div key={s.label} className="layout-column">
                        <span className="text-2xl font-semibold text-[var(--color-on-surface)]">
                            {s.num}
                        </span>
                        <span className="text-ui-meta">{s.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Hero;
