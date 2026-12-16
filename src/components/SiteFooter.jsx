// Footer — brand blurb + email contact, two link columns, and a legal strip.
import YattaLockup from "./YattaLockup";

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

export default function SiteFooter() {
    return (
        <footer id="contact">
            <div className="wrap">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <YattaLockup large />
                        <p>AI-powered software solutions for go-to-market visionaries. Small team, senior people, products that ship.</p>
                        <a href="mailto:hello@yatta.studio" className="footer-contact">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="4" width="20" height="16" rx="2" />
                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                            </svg>
                            hello@yatta.studio
                        </a>
                    </div>
                    <div className="footer-col">
                        <h4>Studio</h4>
                        <ul>
                            {STUDIO_LINKS.map((l) => (
                                <li key={l.label}><a href={l.href}>{l.label}</a></li>
                            ))}
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Get in touch</h4>
                        <ul>
                            {CONTACT_LINKS.map((l) => (
                                <li key={l.label}><a href={l.href}>{l.label}</a></li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© 2026 Yatta Studio. All rights reserved.</p>
                    <p>Built with care · v2.0</p>
                </div>
            </div>
        </footer>
    );
}
