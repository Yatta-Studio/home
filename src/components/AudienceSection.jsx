// "Who we serve" — three audience cards.
// Shared semantics: .section-wrap, .text-ui-label + .text-accent (eyebrow),
// .text-heading-lg / .text-heading-sm, .text-body-md / .text-body-sm,
// .text-muted, .surface-card + .card-wrap + .layout-column. The icon chip and
// bullet rows use plain utilities (accent-subtle / accent-strong tokens).
import { Rocket, FlaskConical, GraduationCap, Check } from "lucide-react";

const AUDIENCE = [
    {
        Icon: Rocket,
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
        Icon: FlaskConical,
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
        Icon: GraduationCap,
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

function AudienceSection() {
    return (
        <section id="audience" className="section-wrap flex flex-col gap-8">
            <div className="flex flex-col gap-3">
                <span className="text-ui-label text-accent">WHO WE SERVE</span>
                <h2 className="text-heading-lg break-words">
                    Built for the people building what's next
                </h2>
                <p className="text-body-md text-muted break-words max-w-prose">
                    We partner with visionaries who are bringing something
                    genuinely new to market — across commercial, scientific, and
                    educational frontiers. Here's how we show up for each.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {AUDIENCE.map((a) => (
                    <article
                        key={a.title}
                        className="surface-card card-wrap layout-column"
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-accent-subtle)] text-[var(--color-accent-strong)]">
                            <a.Icon size={22} />
                        </div>
                        <h3 className="text-heading-sm break-words">{a.title}</h3>
                        <p className="text-body-sm text-muted break-words">
                            {a.body}
                        </p>
                        <ul className="mt-auto flex flex-col gap-2">
                            {a.points.map((p) => (
                                <li
                                    key={p}
                                    className="flex items-start gap-2 text-sm text-[var(--color-on-surface-variant)]"
                                >
                                    <Check
                                        size={15}
                                        className="mt-0.5 shrink-0 text-[var(--color-primary)]"
                                    />
                                    <span>{p}</span>
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default AudienceSection;
