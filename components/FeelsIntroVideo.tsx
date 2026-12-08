"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useFeelsTheme } from "./FeelsThemeProvider";

const SEEN_KEY = "feels-intro-seen";
const SOUND_BURST_MS = 1100; // audible typing burst (spec: 1000–1200ms)
const FADE_MS = 300; // volume ramp down to silence
const EXIT_MS = 600; // overlay fade-out
const START_VOLUME = 0.85;

type SoundState = "pending" | "burst" | "muted" | "blocked" | "full";

const SOURCES = {
  day: { src: "/video/feels-intro-day.mp4", poster: "/video/feels-intro-poster-day.jpg" },
  night: { src: "/video/feels-intro-night.mp4", poster: "/video/feels-intro-poster-night.jpg" },
} as const;

/**
 * Time-scheduled Day/Night typing-video intro.
 * - Day (08:00–17:59 Kigali) plays the cream video; Night plays the espresso video.
 * - Tries unmuted autoplay for a ~1s keystroke burst, then fades to mute.
 * - If the browser blocks unmuted autoplay, plays muted and unlocks the 1s burst
 *   on the first pointer/touch/key interaction ("Tap for sound" pill).
 * - Plays once per session (sessionStorage); `?intro=1` forces a replay.
 */
export default function FeelsIntroVideo() {
  const { theme } = useFeelsTheme();
  const [mounted, setMounted] = useState(false);
  const [gone, setGone] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [sound, setSound] = useState<SoundState>("pending");
  const videoRef = useRef<HTMLVideoElement>(null);
  const timers = useRef<number[]>([]);
  const fadeRaf = useRef<number | null>(null);
  const unlockRef = useRef<(() => void) | null>(null);

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    if (fadeRaf.current !== null) cancelAnimationFrame(fadeRaf.current);
    fadeRaf.current = null;
  }, []);

  const removeUnlockListeners = useCallback(() => {
    const fn = unlockRef.current;
    if (!fn) return;
    window.removeEventListener("pointerdown", fn);
    window.removeEventListener("touchstart", fn);
    window.removeEventListener("keydown", fn);
    unlockRef.current = null;
  }, []);

  const unlockScroll = useCallback(() => {
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
  }, []);

  const finish = useCallback(() => {
    if (exiting) return;
    clearTimers();
    removeUnlockListeners();
    const v = videoRef.current;
    if (v) {
      v.muted = true;
    }
    setExiting(true);
    timers.current.push(
      window.setTimeout(() => {
        videoRef.current?.pause();
        unlockScroll();
        setGone(true);
      }, EXIT_MS)
    );
  }, [exiting, clearTimers, removeUnlockListeners, unlockScroll]);

  /** Ramp volume to 0 over FADE_MS, then hard-mute. */
  const fadeOut = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    const startVol = v.volume;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / FADE_MS);
      v.volume = Math.max(0, startVol * (1 - p));
      if (p < 1) {
        fadeRaf.current = requestAnimationFrame(step);
      } else {
        v.muted = true;
        v.volume = START_VOLUME;
        fadeRaf.current = null;
        setSound("muted");
      }
    };
    fadeRaf.current = requestAnimationFrame(step);
  }, []);

  const scheduleBurstFade = useCallback(() => {
    setSound("burst");
    timers.current.push(window.setTimeout(fadeOut, SOUND_BURST_MS));
  }, [fadeOut]);

  // Mount: session guard + scroll lock
  useEffect(() => {
    let force = false;
    try {
      force = new URLSearchParams(window.location.search).get("intro") === "1";
      if (!force && sessionStorage.getItem(SEEN_KEY)) {
        setGone(true);
        return;
      }
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // storage unavailable — play anyway
    }
    document.documentElement.removeAttribute("data-intro-seen");

    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    setMounted(true);

    // Reduced motion: no autoplaying video — show the poster lockup briefly, then leave.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timers.current.push(window.setTimeout(() => setExiting(true), 900));
      timers.current.push(
        window.setTimeout(() => {
          unlockScroll();
          setGone(true);
        }, 900 + EXIT_MS)
      );
    }

    return () => {
      clearTimers();
      removeUnlockListeners();
      unlockScroll();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Start playback (unmuted attempt → muted fallback) whenever the video element mounts / theme changes
  useEffect(() => {
    if (!mounted || gone) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const v = videoRef.current;
    if (!v) return;
    let cancelled = false;

    (async () => {
      v.muted = false;
      v.volume = START_VOLUME;
      try {
        await v.play();
        if (!cancelled) scheduleBurstFade();
      } catch (err) {
        if (cancelled) return;
        // NotAllowedError → autoplay policy blocked sound. Never stall: play muted.
        v.muted = true;
        try {
          await v.play();
        } catch {
          // Even muted playback failed (data saver, codec) — don't trap the visitor.
          timers.current.push(window.setTimeout(finish, 1500));
          return;
        }
        if (cancelled) return;
        setSound("blocked");
        const unlock = () => {
          removeUnlockListeners();
          const vid = videoRef.current;
          if (!vid) return;
          vid.muted = false;
          vid.volume = START_VOLUME;
          scheduleBurstFade();
        };
        unlockRef.current = unlock;
        window.addEventListener("pointerdown", unlock, { once: true });
        window.addEventListener("touchstart", unlock, { once: true, passive: true });
        window.addEventListener("keydown", unlock, { once: true });
        void err;
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [mounted, gone, theme, scheduleBurstFade, removeUnlockListeners, finish]);

  // Escape skips the intro
  useEffect(() => {
    if (!mounted || gone) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mounted, gone, finish]);

  const replayWithSound = () => {
    const v = videoRef.current;
    if (!v) return;
    clearTimers();
    removeUnlockListeners();
    v.currentTime = 0;
    v.muted = false;
    v.volume = START_VOLUME;
    void v.play().catch(() => {
      v.muted = true;
      void v.play();
    });
    setSound("full");
  };

  if (gone) return null;

  // Provider + this component's mount effects flush in the same pass, so once
  // `mounted` is true `theme` already reflects the resolved Kigali/URL/manual theme.
  const { src, poster } = SOURCES[theme];
  const reduced =
    mounted && typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div
      id="feels-intro"
      role="region"
      aria-label="Feels intro"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-intro-bg ${exiting ? "intro-exit" : ""}`}
    >
      <p className="sr-only">Feels. Where every bite and sip feels like home.</p>

      {mounted && !reduced && (
        <video
          key={theme}
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={src}
          poster={poster}
          playsInline
          preload="metadata"
          aria-label="Feels intro animation: Feels. Where every bite and sip feels like home."
          onEnded={finish}
          onError={finish}
        >
          <track kind="captions" src="/video/feels-intro.vtt" srcLang="en" label="English" />
        </video>
      )}

      {/* Pre-hydration / reduced motion: static poster lockup. Both are rendered and
          CSS picks the one matching html[data-theme] so server HTML never mismatches. */}
      {(!mounted || reduced) && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SOURCES.day.poster} alt="" aria-hidden="true" className="intro-poster-day absolute inset-0 h-full w-full object-cover" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SOURCES.night.poster} alt="" aria-hidden="true" className="intro-poster-night absolute inset-0 h-full w-full object-cover" />
        </>
      )}

      {mounted && !reduced && (
        <div className="absolute inset-x-0 bottom-6 flex flex-wrap items-center justify-center gap-3 px-4 sm:bottom-10">
          {sound === "blocked" && (
            <button
              type="button"
              onClick={() => {
                /* pointerdown already unlocked sound; click is a no-op target for discoverability */
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-black/45 px-5 text-sm font-semibold text-white backdrop-blur hover:bg-black/60"
            >
              <SpeakerIcon /> Tap for sound
            </button>
          )}
          {(sound === "muted" || sound === "burst") && (
            <button
              type="button"
              onClick={replayWithSound}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-black/45 px-5 text-sm font-semibold text-white backdrop-blur hover:bg-black/60"
            >
              <SpeakerIcon /> Replay with sound
            </button>
          )}
          <button
            type="button"
            onClick={finish}
            className="inline-flex min-h-11 items-center rounded-full border border-white/50 bg-black/30 px-5 text-sm font-semibold text-white backdrop-blur hover:bg-black/50"
          >
            Skip intro
          </button>
        </div>
      )}
    </div>
  );
}

function SpeakerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M11 5 6 9H2v6h4l5 4V5Z" fill="currentColor" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" strokeLinecap="round" />
    </svg>
  );
}
