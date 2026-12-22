import { Moon, Sun } from "lucide-react";
import type { SfTheme } from "../lib/sf-theme";

interface ThemeToggleProps {
  theme: SfTheme;
  onChange: (next: SfTheme) => void;
  className?: string;
}

/** Sleek pill switch between Dark View and Light View. */
export function ThemeToggle({ theme, onChange, className = "" }: ThemeToggleProps) {
  return (
    <div
      role="group"
      aria-label="Colour view"
      className={"sf-theme-toggle inline-flex items-center rounded-full p-0.5 " + className}
    >
      <button
        type="button"
        onClick={() => onChange("dark")}
        aria-pressed={theme === "dark"}
        aria-label="Switch to Dark view"
        title="Dark view"
        className={
          "sf-theme-option inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold cursor-pointer " +
          (theme === "dark" ? "sf-theme-option-active" : "")
        }
      >
        <Moon className="size-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Dark</span>
      </button>
      <button
        type="button"
        onClick={() => onChange("light")}
        aria-pressed={theme === "light"}
        aria-label="Switch to Light view"
        title="Light view"
        className={
          "sf-theme-option inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold cursor-pointer " +
          (theme === "light" ? "sf-theme-option-active" : "")
        }
      >
        <Sun className="size-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Light</span>
      </button>
    </div>
  );
}
