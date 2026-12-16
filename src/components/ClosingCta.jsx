// Closing CTA — an orange rounded band with a heading, supporting line, and
// two actions (primary inverse + ghost). Sits inside a .block on the canvas.
export default function ClosingCta() {
    return (
        <section className="block" id="book">
            <div className="wrap">
                <div className="cta-band reveal">
                    <div className="wrap-rel">
                        <h2>Have a vision worth shipping?</h2>
                        <p>Book a free 45-minute discovery call. We'll talk through what you're bringing to market, sketch a rough approach on the spot, and tell you honestly whether we're the right team for it.</p>
                        <div className="hero-cta" style={{ justifyContent: "center", marginBottom: 0 }}>
                            <a href="mailto:hello@yatta.studio?subject=Discovery%20call%20request" className="btn btn-primary btn-lg">Book a discovery call →</a>
                            <a href="#contact" className="btn btn-ghost btn-lg">Or just email us</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
