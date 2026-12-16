// Site footer: brand blurb + contact + two link columns + legal strip.
// Shared semantics: .section-wrap, .divider-top, .logo / .logo-wordmark,
// .text-body-sm, .text-muted, .text-ui-label (column headings), .text-caption
// + .bar-wrap (legal). Footer links use plain utilities for colour + hover
// (component colour classes are unlayered and would win over a hover utility).
import { Mail } from "lucide-react";
import LogoMark from "./LogoMark";

const STUDIO_LINKS = [
    { href: "#audience", label: "Who we serve" },
    { href: "#services", label: "Services" },
    { href: "#case-studies", label: "Case studies" },
    { href: "#process", label: "How we work" },
];

const CONTACT_LINKS = [
    { href: "mailto:hello@yatta.studio", label: "hello@yatta.studio" },
    { href: "#book", label: "Book a discovery call" },
    { href: "mailto:partnerships@yatta.studio", label: "Partnerships" },
];

function FooterLink({ href, label }) {
    return (
        <li>
            <a
                href={href}
                className="text-sm text-[var(--color-on-surface-muted)] hover:text-[var(--color-on-surface)] transition-colors"
            >
                {label}
            </a>
        </li>
    );
}

function SiteFooter() {
    return (
        <footer id="contact" className="section-wrap flex flex-col gap-8 divider-top">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] gap-8">
                <div className="flex flex-col gap-4">
                    <a href="#top" className="logo" aria-label="Yatta Studio home">
                        <LogoMark />
                        <span className="logo-wordmark">Yatta Studio</span>
                    </a>
                    <p className="text-body-sm text-muted break-words max-w-prose">
                        AI-powered software solutions for go-to-market
                        visionaries. Small team, senior people, products that
                        ship.
                    </p>
                    <a
                        href="mailto:hello@yatta.studio"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-on-surface)] hover:text-[var(--color-primary)] transition-colors"
                    >
                        <Mail size={16} />
                        hello@yatta.studio
                    </a>
                </div>

                <div className="flex flex-col gap-3">
                    <h4 className="text-ui-label text-muted">STUDIO</h4>
                    <ul className="flex flex-col gap-2">
                        {STUDIO_LINKS.map((l) => (
                            <FooterLink key={l.label} {...l} />
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col gap-3">
                    <h4 className="text-ui-label text-muted">GET IN TOUCH</h4>
                    <ul className="flex flex-col gap-2">
                        {CONTACT_LINKS.map((l) => (
                            <FooterLink key={l.label} {...l} />
                        ))}
                    </ul>
                </div>
            </div>

            <div className="text-center text-caption text-muted bar-wrap divider-top">
                <span>© 2026 Yatta Studio. All rights reserved.</span>
                <span> · </span>
                <a
                    href="#"
                    className="hover:text-[var(--color-on-surface)] transition-colors"
                >
                    Privacy Policy
                </a>
                <span> · </span>
                <a
                    href="#"
                    className="hover:text-[var(--color-on-surface)] transition-colors"
                >
                    Terms of Service
                </a>
            </div>
        </footer>
    );
}

export default SiteFooter;
