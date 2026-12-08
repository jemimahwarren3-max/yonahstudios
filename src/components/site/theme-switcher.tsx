"use client";

import { useEffect, useState } from "react";
import { useTheme } from "./theme-provider";

export function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-8 w-[108px] rounded-full border border-border bg-muted/60"
      />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "Alabaster light" : "Obsidian dark"} theme`}
      className="group relative inline-flex h-8 cursor-pointer items-center gap-2 rounded-full border border-border bg-muted/80 px-3 font-mono text-[11px] uppercase tracking-[0.08em] text-foreground transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
    >
      <span
        className={`h-2 w-2 rounded-full transition-all duration-300 ${
          isDark ? "scale-110 bg-accent" : "scale-100 bg-foreground"
        }`}
      />
      <span>{isDark ? "Obsidian" : "Alabaster"}</span>
    </button>
  );
}
