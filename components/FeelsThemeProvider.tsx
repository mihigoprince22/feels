"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type FeelsTheme = "day" | "night";
export type ThemeSource = "url" | "manual" | "schedule";

export const THEME_STORAGE_KEY = "feels-theme-pref";

interface StoredThemePref {
  theme: FeelsTheme;
  date: string;
}

interface FeelsThemeContextValue {
  theme: FeelsTheme;
  source: ThemeSource;
  toggleTheme: () => void;
  setTheme: (next: FeelsTheme) => void;
  resetToSchedule: () => void;
}

const FeelsThemeContext = createContext<FeelsThemeContextValue | null>(null);

/** Current YYYY-MM-DD date in Africa/Kigali (UTC+2) for next-day preference reset. */
export function getKigaliDateString(now: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Africa/Kigali",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(now);
  } catch {
    return now.toISOString().slice(0, 10);
  }
}

/** Automatic Kigali schedule: Day 08:00–17:59, Night 18:00–07:59. */
export function getKigaliAutoTheme(now: Date = new Date()): FeelsTheme {
  try {
    const raw = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Kigali",
      hour: "numeric",
      hour12: false,
    }).format(now);
    const hour = parseInt(raw, 10) % 24;
    return hour >= 8 && hour < 18 ? "day" : "night";
  } catch {
    const utcPlus2Hour = (now.getUTCHours() + 2) % 24;
    return utcPlus2Hour >= 8 && utcPlus2Hour < 18 ? "day" : "night";
  }
}

/**
 * Blocking inline <head> script — runs before first paint and React hydration
 * to eliminate any flash of wrong theme (Anti-FOWT).
 */
export const THEME_INIT_SCRIPT = `(function(){
  var t = null;
  try {
    var sp = new URLSearchParams(window.location.search);
    var q = sp.get('theme');
    if (q === 'day' || q === 'night') t = q;
    if (sp.get('intro') !== '1' && sessionStorage.getItem('feels-intro-seen')) {
      document.documentElement.setAttribute('data-intro-seen', '');
    }
  } catch (e) {}
  var kd = '';
  try {
    kd = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Kigali', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  } catch (e) {}
  if (!t) {
    try {
      var raw = localStorage.getItem('${THEME_STORAGE_KEY}');
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && (parsed.theme === 'day' || parsed.theme === 'night') && (!kd || !parsed.date || parsed.date === kd)) {
          t = parsed.theme;
        } else {
          localStorage.removeItem('${THEME_STORAGE_KEY}');
        }
      }
    } catch (e) {}
  }
  if (!t) {
    try {
      var h = parseInt(new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Kigali', hour: 'numeric', hour12: false }).format(new Date()), 10) % 24;
      t = (h >= 8 && h < 18) ? 'day' : 'night';
    } catch (e) {
      var uh = (new Date().getUTCHours() + 2) % 24;
      t = (uh >= 8 && uh < 18) ? 'day' : 'night';
    }
  }
  document.documentElement.dataset.theme = t;
  var m = document.querySelector('meta[name="color-scheme"]');
  if (m) m.setAttribute('content', t === 'night' ? 'dark' : 'light');
})();`;

function applyDomTheme(next: FeelsTheme) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = next;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = next === "night" ? "dark" : "light";
  }
}

function readInitialTheme(): { theme: FeelsTheme; source: ThemeSource } {
  if (typeof window === "undefined") {
    return { theme: getKigaliAutoTheme(), source: "schedule" };
  }

  try {
    const q = new URLSearchParams(window.location.search).get("theme");
    if (q === "day" || q === "night") {
      return { theme: q, source: "url" };
    }
  } catch {
    // ignore URL parse error
  }

  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredThemePref>;
      const today = getKigaliDateString();
      if (
        (parsed.theme === "day" || parsed.theme === "night") &&
        (!parsed.date || parsed.date === today)
      ) {
        return { theme: parsed.theme, source: "manual" };
      }
    }
  } catch {
    // storage blocked
  }

  const domTheme = document.documentElement.dataset.theme;
  if (domTheme === "day" || domTheme === "night") {
    return { theme: domTheme, source: "schedule" };
  }

  return { theme: getKigaliAutoTheme(), source: "schedule" };
}

export function FeelsThemeProvider({ children }: { children: React.ReactNode }) {
  // Static export: start from a stable value so server HTML and first client render match.
  // The real theme is already painted via THEME_INIT_SCRIPT (data-theme on <html>);
  // React state catches up in the mount effect below.
  const [state, setState] = useState<{ theme: FeelsTheme; source: ThemeSource }>({
    theme: "day",
    source: "schedule",
  });

  // Sync after mount, enable 300ms color transitions after first frame, and watch schedule/storage
  useEffect(() => {
    const resolved = readInitialTheme();
    setState(resolved);
    applyDomTheme(resolved.theme);

    const raf = requestAnimationFrame(() => {
      document.documentElement.setAttribute("data-theme-ready", "");
    });

    const onStorage = (e: StorageEvent) => {
      if (e.key !== THEME_STORAGE_KEY) return;
      const next = readInitialTheme();
      setState(next);
      applyDomTheme(next.theme);
    };
    window.addEventListener("storage", onStorage);

    // Check Kigali clock every 60s when following automatic schedule
    const interval = window.setInterval(() => {
      setState((prev) => {
        if (prev.source !== "schedule") return prev;
        const auto = getKigaliAutoTheme();
        if (auto === prev.theme) return prev;
        applyDomTheme(auto);
        return { theme: auto, source: "schedule" };
      });
    }, 60_000);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("storage", onStorage);
      window.clearInterval(interval);
    };
  }, []);

  const clearUrlThemeOverride = useCallback(() => {
    if (typeof window === "undefined") return;
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("theme")) {
        url.searchParams.delete("theme");
        window.history.replaceState({}, "", url.pathname + url.search + url.hash);
      }
    } catch {
      // ignore
    }
  }, []);

  const setTheme = useCallback(
    (next: FeelsTheme) => {
      clearUrlThemeOverride();
      const auto = getKigaliAutoTheme();
      applyDomTheme(next);

      if (next === auto) {
        // Target matches live Kigali schedule -> remove stored override so schedule resumes naturally
        try {
          localStorage.removeItem(THEME_STORAGE_KEY);
        } catch {
          // ignore
        }
        setState({ theme: next, source: "schedule" });
      } else {
        try {
          const payload: StoredThemePref = {
            theme: next,
            date: getKigaliDateString(),
          };
          localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(payload));
        } catch {
          // ignore
        }
        setState({ theme: next, source: "manual" });
      }
    },
    [clearUrlThemeOverride]
  );

  const toggleTheme = useCallback(() => {
    setTheme(state.theme === "day" ? "night" : "day");
  }, [state.theme, setTheme]);

  const resetToSchedule = useCallback(() => {
    clearUrlThemeOverride();
    try {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // ignore
    }
    const auto = getKigaliAutoTheme();
    applyDomTheme(auto);
    setState({ theme: auto, source: "schedule" });
  }, [clearUrlThemeOverride]);

  const value = useMemo(
    () => ({
      theme: state.theme,
      source: state.source,
      toggleTheme,
      setTheme,
      resetToSchedule,
    }),
    [state.theme, state.source, toggleTheme, setTheme, resetToSchedule]
  );

  return (
    <FeelsThemeContext.Provider value={value}>
      {children}
    </FeelsThemeContext.Provider>
  );
}

export function useFeelsTheme(): FeelsThemeContextValue {
  const ctx = useContext(FeelsThemeContext);
  if (!ctx) {
    throw new Error("useFeelsTheme must be used within a FeelsThemeProvider");
  }
  return ctx;
}
