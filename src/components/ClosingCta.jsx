// Closing CTA band. Static copy + a primary inverse action.
// Shared semantics: .section-wrap, .surface-brand (full-width primary band —
// its on-primary text colour is inherited by the heading via the library's
// `.surface-brand :is(h1..h6)` rule), .btn-inverse (inverse fill on the brand
// surface). The "Prefer email" line uses plain utilities (text-[--color-on-
// primary]) because on the brand band a component colour class like
// .text-ui-meta would resolve to the muted surface colour, not white.
function ClosingCta() {
    return (
        <section id="book" className="section-wrap">
            <div className="surface-brand p-8 sm:p-12 flex flex-col gap-5 text-center">
                <h2 className="text-heading-lg break-words">
                    Have a vision worth shipping?
                </h2>
                <p className="text-body-md break-words max-w-prose mx-auto">
                    Book a free 45-minute discovery call. We'll talk through what
                    you're bringing to market, sketch a rough approach on the
                    spot, and tell you honestly whether we're the right team for
                    it.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                        href="mailto:hello@yatta.studio?subject=Discovery%20call%20request"
                        className="btn-inverse"
                    >
                        Book a discovery call →
                    </a>
                </div>
                <p className="text-xs text-[var(--color-on-primary)]">
                    Prefer email?{" "}
                    <a href="mailto:hello@yatta.studio" className="underline">
                        hello@yatta.studio
                    </a>
                </p>
            </div>
        </section>
    );
}

export default ClosingCta;
