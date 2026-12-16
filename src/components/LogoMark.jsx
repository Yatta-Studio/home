// Inline brand mark for the Yatta Studio lockup. Uses the design-system
// primary/on-primary tokens so it adapts to .light/.dark automatically.
// (The shared library's .logo-mark is sized h-8 w-8; this SVG carries that
// class so it inherits the 32x32 box the lockup expects.)
function LogoMark() {
    return (
        <svg viewBox="0 0 32 32" className="logo-mark" aria-hidden="true">
            <rect width="32" height="32" rx="7" fill="var(--color-primary)" />
            <path
                d="M9 9 L16 17 L23 9 M16 17 V23"
                fill="none"
                stroke="var(--color-on-primary)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export default LogoMark;
