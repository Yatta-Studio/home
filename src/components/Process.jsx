// "How we work" — four-phase process. Step numbers are CSS-generated via
// counter-increment on .p-step::before, so the data only carries title + body.
const PROCESS = [
    { title: "Discover", body: "A free 45-minute call to understand the problem, your constraints, and whether AI is even the right tool. We'll be honest if it isn't." },
    { title: "Design", body: "A short, paid scoping sprint producing a roadmap, architecture sketch, data plan, and a fixed quote for the build." },
    { title: "Build", body: "Weekly demos against a working prototype. You see progress every week, not a big reveal at the end." },
    { title: "Ship & support", body: "Deployment, monitoring, documentation, and a real handover to your team. Optional ongoing support on retainer." },
];

export default function Process() {
    return (
        <section className="block" id="process">
            <div className="wrap">
                <div className="section-head reveal">
                    <span className="eyebrow">How we work</span>
                    <h2>A calm, predictable path from idea to deployed</h2>
                    <p>No black boxes. You'll always know what we're building, why, and what it costs.</p>
                </div>
                <div className="process-grid reveal">
                    {PROCESS.map((p, i) => (
                        <div className="p-step" key={p.title}>
                            {i < PROCESS.length - 1 && <span className="p-line"></span>}
                            <h3>{p.title}</h3>
                            <p>{p.body}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
