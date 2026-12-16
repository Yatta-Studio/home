// Hero — availability pill, headline with an orange accent span, sub, CTAs,
// and a four-up stat strip over a divider. Background is a masked grid + glow.
const STATS = [
    { num: "40+", label: "Products shipped" },
    { num: "6 wk", label: "Avg. time to first prototype" },
    { num: "100%", label: "Senior engineers" },
    { num: "3", label: "Visionary archetypes we serve" },
];

export default function Hero() {
    return (
        <section className="hero" id="top">
            <div className="hero-bg">
                <div className="hero-glow"></div>
                <div className="hero-grid"></div>
            </div>
            <div className="wrap">
                <div className="hero-pill">
                    <span className="dot"></span> Now booking visionary builds for Q1 2026
                </div>
                <h1 className="hero-title">
                    AI-powered software for{" "}
                    <span className="grad">go-to-market visionaries</span>.
                </h1>
                <p className="hero-sub">
                    Yatta Studio is a small, senior team that turns ambitious ideas
                    into shipped software products — AI applications, platforms, and
                    intelligent tools that help founders, researchers, and educators
                    bring their vision to market, fast.
                </p>
                <div className="hero-cta">
                    <a href="#book" className="btn btn-primary btn-lg">Book a discovery call →</a>
                    <a href="#case-studies" className="btn btn-ghost btn-lg">See our work</a>
                </div>
                <div className="hero-meta">
                    {STATS.map((s) => (
                        <div className="hero-meta-item" key={s.label}>
                            <span className="hero-meta-num">{s.num}</span>
                            <span className="hero-meta-label">{s.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
