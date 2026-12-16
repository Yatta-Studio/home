// Yatta Studio landing page entry. Wraps the section tree in ThemeProvider
// (which toggles the data-theme attribute on <html>) and stacks the header,
// main sections, and footer. A top-level effect drives the reveal-on-scroll
// animation by adding .in to .reveal elements as they enter the viewport.
import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./context/ThemeProvider";
import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";
import AudienceSection from "./components/AudienceSection";
import ServicesSection from "./components/ServicesSection";
import CaseStudies from "./components/CaseStudies";
import Process from "./components/Process";
import ClosingCta from "./components/ClosingCta";
import SiteFooter from "./components/SiteFooter";
import "./index.css";

function App() {
    useEffect(() => {
        const els = document.querySelectorAll(".reveal");
        if (!("IntersectionObserver" in window)) {
            els.forEach((el) => el.classList.add("in"));
            return;
        }
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add("in");
                        io.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <ThemeProvider>
            <SiteHeader />
            <main>
                <Hero />
                <AudienceSection />
                <ServicesSection />
                <CaseStudies />
                <Process />
                <ClosingCta />
            </main>
            <SiteFooter />
        </ThemeProvider>
    );
}

createRoot(document.getElementById("root")).render(<App />);
