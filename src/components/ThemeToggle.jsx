// DESIGN — pages/spa visual alignment (source of truth: frontend ThemeToggle).
// Now the same round 32x32 icon button (.btn-round-icon) with 18px lucide icons,
// matching the SPA header. frontend-eng: no behavior change.
import { useTheme } from "../context/ThemeProvider";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="btn-round-icon"
            aria-label="Toggle Theme"
        >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
    );
}

export default ThemeToggle;
