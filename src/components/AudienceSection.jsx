// "Who we serve" — three audience cards. Icons and bullet checks are the same
// inline SVGs as the reference landing page (no icon-font dependency).
function RocketIcon() {
    return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
            <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
            <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
    );
}
function FlaskIcon() {
    return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 2v6l-5 9a3 3 0 0 0 2.6 4.5h10.8A3 3 0 0 0 20 17l-5-9V2" />
            <path d="M7 2h10" />
            <path d="M7 12h10" />
        </svg>
    );
}
function CapIcon() {
    return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
    );
}
function Check() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
        </svg>
    );
}

const AUDIENCE = [
    {
        Icon: RocketIcon,
        title: "Founders & Product Leaders",
        body: "You're taking a bold product to market. We help you ship the AI features that make your launch unmistakable — copilots, intelligence, and differentiation that investors and users notice.",
        points: [
            "AI-native product features & copilots",
            "Differentiating AI for launch & pitch",
            "MVPs that demo like the real thing",
            "GTM analytics & growth instrumentation",
        ],
    },
    {
        Icon: FlaskIcon,
        title: "Research Innovators",
        body: "You're turning breakthrough research into something the world can use. We build the software layer — pipelines, models, and tools — that takes your work from the bench to a real, shippable product.",
        points: [
            "Research-to-product software",
            "Reproducible ML & experiment pipelines",
            "Computer vision & domain models",
            "Spinout MVPs & demos for funding",
        ],
    },
    {
        Icon: CapIcon,
        title: "Education Pioneers",
        body: "You're reimagining how people learn. We build the AI software — adaptive tutors, intelligent content, and learning platforms — that lets you launch a new kind of learning experience, with the teacher still at the center.",
        points: [
            "Adaptive learning & assessment",
            "AI tutoring & feedback agents",
            "Learning platforms & LMS integrations",
            "EdTech MVPs & pilot-ready tools",
        ],
    },
];

export default function AudienceSection() {
    return (
        <section className="block" id="audience">
            <div className="wrap">
                <div className="section-head reveal">
                    <span className="eyebrow">Who we serve</span>
                    <h2>Built for the people building what's next</h2>
                    <p>We partner with visionaries who are bringing something genuinely new to market — across commercial, scientific, and educational frontiers. Here's how we show up for each.</p>
                </div>
                <div className="audience-grid">
                    {AUDIENCE.map((a) => (
                        <article className="a-card reveal" key={a.title}>
                            <div className="a-icon">
                                <a.Icon />
                            </div>
                            <h3>{a.title}</h3>
                            <p>{a.body}</p>
                            <ul className="a-list">
                                {a.points.map((p) => (
                                    <li key={p}>
                                        <Check />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
