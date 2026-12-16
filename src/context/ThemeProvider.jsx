import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);
const STORAGE_KEY = "yatta-theme";

// The no-flash script in index.html sets data-theme on <html> before React
// mounts, so prefer that attribute as the source of truth to avoid any flicker.
function getInitialTheme() {
    if (typeof document !== "undefined") {
        const attr = document.documentElement.getAttribute("data-theme");
        if (attr === "light" || attr === "dark") return attr;
    }
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "light" || saved === "dark") return saved;
    } catch (e) { /* ignore */ }
    if (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: light)").matches) {
        return "light";
    }
    return "dark";
}

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(getInitialTheme);

    // Apply the data-theme attribute whenever it changes. This does NOT persist
    // — only an explicit toggle writes to localStorage, so the page can keep
    // following the OS preference until the user chooses.
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);

    // Follow the OS preference live, but only while the user hasn't chosen.
    useEffect(() => {
        const mq = window.matchMedia("(prefers-color-scheme: light)");
        const onChange = (e) => {
            try {
                if (!localStorage.getItem(STORAGE_KEY)) {
                    setTheme(e.matches ? "light" : "dark");
                }
            } catch (err) { /* ignore */ }
        };
        if (mq.addEventListener) mq.addEventListener("change", onChange);
        else if (mq.addListener) mq.addListener(onChange);
        return () => {
            if (mq.removeEventListener) mq.removeEventListener("change", onChange);
            else if (mq.removeListener) mq.removeListener(onChange);
        };
    }, []);

    const toggleTheme = () => {
        setTheme((prev) => {
            const next = prev === "light" ? "dark" : "light";
            try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* ignore */ }
            return next;
        });
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return ctx;
}
