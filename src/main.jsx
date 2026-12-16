// Yatta Studio landing page entry. Wraps the section tree in ThemeProvider
// (which toggles the .light / .dark token class on <html>) and stacks the
// header, main sections, and footer inside the app-shell root.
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
    return (
        <ThemeProvider>
            <div className="flex flex-col w-full">
                <SiteHeader />
                <main className="flex flex-col w-full">
                    <Hero />
                    <AudienceSection />
                    <ServicesSection />
                    <CaseStudies />
                    <Process />
                    <ClosingCta />
                </main>
                <SiteFooter />
            </div>
        </ThemeProvider>
    );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);
