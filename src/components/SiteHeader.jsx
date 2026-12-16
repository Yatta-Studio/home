// Sticky site header: wordmark lockup, in-page nav, ghost + primary CTAs,
// theme toggle, and a mobile menu. Matches the reference .nav / .nav-inner /
// .mobile-menu markup. Adds a scroll shadow (.scrolled) and mobile-menu toggle.
import { useEffect, useState } from "react";
import YattaLockup from "./YattaLockup";
import ThemeToggle from "./ThemeToggle";

const NAV = [
    { href: "#audience", label: "Who we serve" },
    { href: "#services", label: "Services" },
    { href: "#case-studies", label: "Case studies" },
    { href: "#process", label: "How we work" },
];

export default function SiteHeader() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className={"nav" + (scrolled ? " scrolled" : "")} id="nav">
            <div className="wrap nav-inner">
                <YattaLockup />
                <nav className="nav-links" aria-label="Primary">
                    {NAV.map((n) => (
                        <a key={n.href} href={n.href}>{n.label}</a>
                    ))}
                </nav>
                <div className="nav-cta">
                    <a href="#contact" className="btn btn-ghost">Email us</a>
                    <a href="#book" className="btn btn-primary">Book a call →</a>
                    <ThemeToggle />
                    <button
                        type="button"
                        className="nav-toggle"
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen ? "true" : "false"}
                        onClick={() => setMenuOpen((o) => !o)}
                    >
                        <span></span>
                    </button>
                </div>
            </div>
            <div className={"mobile-menu" + (menuOpen ? " open" : "")}>
                {NAV.map((n) => (
                    <a key={n.href} href={n.href} onClick={closeMenu}>{n.label}</a>
                ))}
                <a href="#contact" onClick={closeMenu}>Email us</a>
                <a href="#book" onClick={closeMenu}>Book a call →</a>
            </div>
        </header>
    );
}
