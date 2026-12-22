import { useCallback, useEffect, useState } from "react";
import { readStoredValue, writeStoredValue } from "./platform-bridge";

export type SfTheme = "dark" | "light";

const STORAGE_KEY = "sf_view_theme_v2";

function readInitialTheme(): SfTheme {
  const saved = readStoredValue(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return "dark";
}

export function useSfTheme() {
  const [theme, setThemeState] = useState<SfTheme>(readInitialTheme);

  const setTheme = useCallback((next: SfTheme) => {
    setThemeState(next);
    writeStoredValue(STORAGE_KEY, next);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", theme);
    }
  }, [theme]);

  return { theme, setTheme };
}
