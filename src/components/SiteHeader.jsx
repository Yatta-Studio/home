// Site header: logo lockup + in-page nav + theme toggle + primary CTA.
// Uses shared semantics: .layout-row-stretch, .bar-wrap, .logo /
// .logo-wordmark (brand.css), .btn-primary (buttons.css), ThemeToggle.
// Nav links use plain utilities for their colour + hover (the component
// colour classes are unlayered and would otherwise win over a hover utility).
import ThemeToggle from "./ThemeToggle";
import LogoMark from "./LogoMark";

const NAV = [
    { href: "#audience", label: "Who we serve" },
    { href: "#services", label: "Services" },
    { href: "#case-studies", label: "Case studies" },
    { href: "#process", label: "How we work" },
];

function SiteHeader() {
    return (
        <header className="layout-row-stretch bar-wrap sticky top-0 z-40 bg-[var(--color-surface)] divider-bottom">
            <a href="#top" className="logo" aria-label="Yatta Studio home">
                <LogoMark />
                <span className="logo-wordmark">Yatta Studio</span>
            </a>
            <div className="layout-row justify-end">
                <nav className="hidden md:flex items-center gap-6 mr-2" aria-label="Primary">
                    {NAV.map((n) => (
                        <a
                            key={n.href}
                            href={n.href}
                            className="text-sm text-[var(--color-on-surface-muted)] hover:text-[var(--color-on-surface)] transition-colors"
                        >
                            {n.label}
                        </a>
                    ))}
                </nav>
                <ThemeToggle />
                <a href="#book" className="btn-primary">Book a call</a>
            </div>
        </header>
    );
}

export default SiteHeader;
