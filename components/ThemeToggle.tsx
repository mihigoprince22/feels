"use client";

import { useEffect, useState } from "react";
import { useFeelsTheme } from "./FeelsThemeProvider";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useFeelsTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isNight = mounted && theme === "night";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isNight
          ? "Switch to Day theme (8 AM – 6 PM Morning Cream)"
          : "Switch to Night theme (6 PM – 8 AM Espresso Brown)"
      }
      className={`group inline-flex min-h-10 items-center gap-2 rounded-full border border-border-subtle bg-bg-surface px-3.5 py-1.5 text-xs font-semibold tracking-wide text-text-primary hover:border-text-muted/60 hover:bg-bg-elevated ${className}`}
    >
      <span className="relative flex h-5 w-5 items-center justify-center text-feels-accent">
        {isNight ? (
          /* Crescent Moon icon */
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
          </svg>
        ) : (
          /* Warm Sun icon */
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" fill="currentColor" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        )}
      </span>
      <span aria-hidden="true" className=" uppercase tracking-wider">
        {mounted ? (isNight ? "Night" : "Day") : "Kigali"}
      </span>
    </button>
  );
}
