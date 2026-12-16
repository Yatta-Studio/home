// "Services" — six-cell grid of offerings.
// Shared semantics: .surface-outline ( bordered cell), .card-wrap,
// .text-ui-label + .text-accent (numeral) / .text-muted (segment),
// .text-heading-sm, .text-body-sm, .pill-group + .pill (tags). The grid is
// a plain utility grid so the cells stretch to equal height and the tag
// row can be bottom-aligned with mt-auto.
const SERVICES = [
    {
        num: "01",
        seg: "Strategy",
        title: "AI Discovery & Roadmap",
        body: "We pressure-test your idea, map the data you actually have, and write a buildable roadmap with realistic scope, cost, and risk — before a line of code.",
        tags: ["feasibility", "data audit", "ROI model"],
    },
    {
        num: "02",
        seg: "Software",
        title: "Custom AI Software",
        body: "LLM applications, copilots, RAG systems, vision pipelines, and analytics dashboards — engineered for production, observability, and real users.",
        tags: ["LLM/RAG", "vision", "MLOps"],
    },
    {
        num: "03",
        seg: "Deployment",
        title: "Edge & On-Device Delivery",
        body: "When your product needs to run on a device — in a lab, a classroom, or the field — we handle edge ML deployment and integration so the software ships where your users actually are.",
        tags: ["edge ML", "deployment", "integration"],
    },
    {
        num: "04",
        seg: "Integration",
        title: "End-to-End Integration",
        body: "The unglamorous, decisive part: connecting models to your existing systems, data, and people so the whole thing actually works in your environment.",
        tags: ["APIs", "data ops", "DevOps"],
    },
    {
        num: "05",
        seg: "R&D",
        title: "R&D & Prototyping",
        body: "Focused 4–6 week sprints that turn a hypothesis into a working prototype you can demo, measure, and decide whether to invest in fully.",
        tags: ["rapid proto", "benchmarks", "go/no-go"],
    },
    {
        num: "06",
        seg: "Care",
        title: "Maintenance & Handover",
        body: "Documentation, monitoring, and a real handover so your team owns the system. We stay on for support as long as you need us — never as a hostage.",
        tags: ["docs", "monitoring", "support"],
    },
];

function ServicesSection() {
    return (
        <section id="services" className="section-wrap flex flex-col gap-8">
            <div className="flex flex-col gap-3">
                <span className="text-ui-label text-accent">SERVICES</span>
                <h2 className="text-heading-lg break-words">
                    Software-first, end to end
                </h2>
                <p className="text-body-md text-muted break-words max-w-prose">
                    We're a software studio at heart — strategy, product, AI, and
                    engineering under one roof. When your vision needs to reach a
                    device, we handle deployment and edge too, so your product
                    doesn't stop at a demo on a laptop.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SERVICES.map((s) => (
                    <div
                        key={s.num}
                        className="surface-outline card-wrap flex flex-col gap-3"
                    >
                        <div className="flex items-center gap-2">
                            <span className="text-ui-label text-accent">
                                {s.num}
                            </span>
                            <span className="text-ui-label text-muted">
                                {s.seg}
                            </span>
                        </div>
                        <h3 className="text-heading-sm break-words">{s.title}</h3>
                        <p className="text-body-sm text-muted break-words">
                            {s.body}
                        </p>
                        <div className="pill-group mt-auto">
                            {s.tags.map((t) => (
                                <span key={t} className="pill text-muted">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default ServicesSection;
