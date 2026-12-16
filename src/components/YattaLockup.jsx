// The Yatta Studio wordmark lockup: "Yatta/Studio" with an orange slash and a
// mono descriptor. Matches the reference landing page's .yatta-lockup markup.
export default function YattaLockup({ large = false, ariaLabel = "Yatta Studio home" }) {
    return (
        <a
            href="#top"
            className={"yatta-lockup" + (large ? " is-lg" : "")}
            aria-label={ariaLabel}
        >
            <span className="wordmark">
                Yatta<span className="slash">/</span>Studio
            </span>
            <span className="descriptor">Software Solutions Studio</span>
        </a>
    );
}
