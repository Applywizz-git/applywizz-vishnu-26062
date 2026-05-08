import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export const ThemeToggle = () => {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="w-full flex items-center justify-between gap-2 px-3 py-2 border border-border bg-steel/40 hover:border-primary hover:text-primary transition-all rounded-sm font-mono text-[11px] uppercase tracking-widest"
    >
      <span className="flex items-center gap-2">
        {theme === "dark" ? <Moon size={14} /> : <Sun size={14} />}
        <span>{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
      </span>
      <span className="text-primary">{theme === "dark" ? "◐" : "◑"}</span>
    </button>
  );
};
