// Hero — availability pill, rotating audience, sub, CTAs, and a four-up stat
// strip over a divider. Background is a masked grid + glow.
import { useEffect, useState } from "react";

const AUDIENCES = ["marketers", "sales", "product managers", "account managers"];

const STATS = [
    { num: "40+", label: "Products shipped" },
    { num: "6 wk", label: "Avg. time to first prototype" },
    { num: "100%", label: "Senior engineers" },
    { num: "3", label: "Visionary archetypes we serve" },
];

function RotatingAudience() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
        let intervalId;

        const stopRotation = () => {
            if (intervalId !== undefined) {
                window.clearInterval(intervalId);
                intervalId = undefined;
            }
        };
        const syncRotation = () => {
            if (motionPreference.matches) {
                stopRotation();
            } else if (intervalId === undefined) {
                intervalId = window.setInterval(() => {
                    setIndex((current) => (current + 1) % AUDIENCES.length);
                }, 3000);
            }
        };

        syncRotation();
        motionPreference.addEventListener("change", syncRotation);
        return () => {
            motionPreference.removeEventListener("change", syncRotation);
            stopRotation();
        };
    }, []);

    return (
        <span className="grad hero-role" key={AUDIENCES[index]}>
            {AUDIENCES[index]}
        </span>
    );
}

export default function Hero() {
    return (
        <section className="hero" id="top">
            <div className="hero-bg">
                <div className="hero-glow"></div>
                <div className="hero-grid"></div>
            </div>
            <div className="wrap">
                <p className="hero-pill">
                    <span>Yatta</span>
                    <span aria-hidden="true">—</span>
                    <span>やった</span>
                    <span aria-hidden="true">—</span>
                    <span>Japanese for “You did it”</span>
                </p>
                <h1 className="hero-title">
                    Agentic solutions for <RotatingAudience />.
                </h1>
                <p className="hero-sub">
                    Yatta Studio is a small, senior team that turns ambitious ideas
                    into shipped software products — AI applications, platforms, and
                    intelligent tools that help founders, researchers, and educators
                    bring their vision to market, fast.
                </p>
                <div className="hero-cta">
                    <a href="#book" className="btn btn-primary btn-lg hidden">Book a discovery call →</a>
                    <a href="#case-studies" className="btn btn-ghost btn-lg">See our work</a>
                </div>
                <div className="hero-meta hidden">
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
