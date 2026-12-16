// "Services" — six-cell bordered grid on the alt-canvas band.
const SERVICES = [
    {
        num: "01 / Strategy",
        title: "AI Discovery & Roadmap",
        body: "We pressure-test your idea, map the data you actually have, and write a buildable roadmap with realistic scope, cost, and risk — before a line of code.",
        tags: ["feasibility", "data audit", "ROI model"],
    },
    {
        num: "02 / Software",
        title: "Custom AI Software",
        body: "LLM applications, copilots, RAG systems, vision pipelines, and analytics dashboards — engineered for production, observability, and real users.",
        tags: ["LLM/RAG", "vision", "MLOps"],
    },
    {
        num: "03 / Deployment",
        title: "Edge & On-Device Delivery",
        body: "When your product needs to run on a device — in a lab, a classroom, or the field — we handle edge ML deployment and integration so the software ships where your users actually are.",
        tags: ["edge ML", "deployment", "integration"],
    },
    {
        num: "04 / Integration",
        title: "End-to-End Integration",
        body: "The unglamorous, decisive part: connecting models to your existing systems, data, and people so the whole thing actually works in your environment.",
        tags: ["APIs", "data ops", "DevOps"],
    },
    {
        num: "05 / R&D",
        title: "R&D & Prototyping",
        body: "Focused 4–6 week sprints that turn a hypothesis into a working prototype you can demo, measure, and decide whether to invest in fully.",
        tags: ["rapid proto", "benchmarks", "go/no-go"],
    },
    {
        num: "06 / Care",
        title: "Maintenance & Handover",
        body: "Documentation, monitoring, and a real handover so your team owns the system. We stay on for support as long as you need us — never as a hostage.",
        tags: ["docs", "monitoring", "support"],
    },
];

export default function ServicesSection() {
    return (
        <section className="block services-bg" id="services">
            <div className="wrap">
                <div className="section-head reveal">
                    <span className="eyebrow">Services</span>
                    <h2>Software-first, end to end</h2>
                    <p>We're a software studio at heart — strategy, product, AI, and engineering under one roof. When your vision needs to reach a device, we handle deployment and edge too, so your product doesn't stop at a demo on a laptop.</p>
                </div>
                <div className="services-grid reveal">
                    {SERVICES.map((s) => (
                        <div className="s-cell" key={s.num}>
                            <div className="s-num">{s.num}</div>
                            <h3>{s.title}</h3>
                            <p>{s.body}</p>
                            <div className="s-tags">
                                {s.tags.map((t) => (
                                    <span className="tag" key={t}>{t}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
