// "How we work" — four-phase process.
// Shared semantics: .surface-outline cells, .card-wrap, .text-ui-label +
// .text-accent (numeral), .text-heading-sm, .text-body-sm, .text-muted.
const PROCESS = [
    {
        num: "01",
        title: "Discover",
        body: "A free 45-minute call to understand the problem, your constraints, and whether AI is even the right tool. We'll be honest if it isn't.",
    },
    {
        num: "02",
        title: "Design",
        body: "A short, paid scoping sprint producing a roadmap, architecture sketch, data plan, and a fixed quote for the build.",
    },
    {
        num: "03",
        title: "Build",
        body: "Weekly demos against a working prototype. You see progress every week, not a big reveal at the end.",
    },
    {
        num: "04",
        title: "Ship & support",
        body: "Deployment, monitoring, documentation, and a real handover to your team. Optional ongoing support on retainer.",
    },
];

function Process() {
    return (
        <section id="process" className="section-wrap flex flex-col gap-8">
            <div className="flex flex-col gap-3">
                <span className="text-ui-label text-accent">HOW WE WORK</span>
                <h2 className="text-heading-lg break-words">
                    A calm, predictable path from idea to deployed
                </h2>
                <p className="text-body-md text-muted break-words max-w-prose">
                    No black boxes. You'll always know what we're building, why,
                    and what it costs.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PROCESS.map((p) => (
                    <div
                        key={p.num}
                        className="surface-outline card-wrap flex flex-col gap-3"
                    >
                        <span className="text-ui-label text-accent">{p.num}</span>
                        <h3 className="text-heading-sm break-words">{p.title}</h3>
                        <p className="text-body-sm text-muted break-words">
                            {p.body}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Process;
