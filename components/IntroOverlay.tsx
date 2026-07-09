"use client";

import { useEffect, useRef, useState } from "react";

const WORD = "Feels.";
const SUBTITLE = "COFFEE / STUDIO";
const SEEN_KEY = "feels-intro-seen";

// Timing (ms) — total ≤ 3s: type ~1.4s, subtitle 0.4s, hold 0.6s, exit 0.6s
const TYPE_START = 200;
const TYPE_STEP = 200; // × 6 letters ≈ 1.4s including start delay
const SUBTITLE_DELAY = TYPE_START + WORD.length * TYPE_STEP; // 1400
const EXIT_DELAY = SUBTITLE_DELAY + 400 + 600; // subtitle fade + hold = 2400
const EXIT_DURATION = 600;
const REDUCED_HOLD = 100;
const REDUCED_EXIT = 400;

/**
 * Full-screen typed-logo intro. Plays once per browser session; a
 * beforeInteractive script in the layout hides it pre-hydration for
 * returning visitors (html[data-intro-seen]). Fixed overlay → the page
 * loads behind it and unmounting causes no layout shift.
 */
export default function IntroOverlay() {
  const [letters, setLetters] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);
  const reducedRef = useRef(false);

  useEffect(() => {
    // Session guard (belt-and-braces with the pre-hydration script)
    try {
      if (sessionStorage.getItem(SEEN_KEY)) {
        setGone(true);
        return;
      }
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // storage unavailable — play anyway
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reducedRef.current = reduced;

    // Lock scroll while the intro plays (compensate for scrollbar width)
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    const unlock = () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };

    const timers: ReturnType<typeof setTimeout>[] = [];

    if (reduced) {
      // Skip the animation: static full wordmark, brief fade, ≤0.5s total
      setLetters(WORD.length);
      timers.push(setTimeout(() => setExiting(true), REDUCED_HOLD));
      timers.push(
        setTimeout(() => {
          unlock();
          setGone(true);
        }, REDUCED_HOLD + REDUCED_EXIT)
      );
    } else {
      for (let i = 1; i <= WORD.length; i++) {
        timers.push(setTimeout(() => setLetters(i), TYPE_START + (i - 1) * TYPE_STEP));
      }
      timers.push(setTimeout(() => setExiting(true), EXIT_DELAY));
      timers.push(
        setTimeout(() => {
          unlock();
          setGone(true);
        }, EXIT_DELAY + EXIT_DURATION)
      );
    }

    return () => {
      timers.forEach(clearTimeout);
      unlock();
    };
  }, []);

  if (gone) return null;

  const typingDone = letters >= WORD.length;

  return (
    <div
      id="feels-intro"
      role="presentation"
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-taupe ${
        exiting ? "intro-exit" : ""
      }`}
    >
      {/* Sparkle accents in opposite corners */}
      <span className="intro-sparkle absolute left-[12%] top-[18%] text-xl text-white select-none">
        ✦
      </span>
      <span
        className="intro-sparkle absolute bottom-[20%] right-[13%] text-2xl text-white select-none"
        style={{ animationDelay: "0.5s" }}
      >
        ✦
      </span>
      <span
        className="intro-sparkle absolute right-[22%] top-[30%] text-sm text-white select-none"
        style={{ animationDelay: "1s" }}
      >
        ✦
      </span>

      {/* Invisible full word reserves the final width — no recentering while typing */}
      <div
        className="font-display relative whitespace-nowrap text-white"
        style={{ fontSize: "clamp(3rem, 10vw, 7rem)", letterSpacing: "-0.02em", lineHeight: 1.1 }}
      >
        <span className="invisible">{WORD}</span>
        <span className="absolute inset-0" aria-hidden="true">
          {WORD.slice(0, letters)}
          {!typingDone && (
            <span className="intro-caret ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.12em] bg-white" />
          )}
        </span>
      </div>

      <p
        className={`mt-5 text-xs font-semibold text-white sm:text-sm ${
          typingDone ? "intro-subtitle-enter" : "opacity-0"
        }`}
        style={{ letterSpacing: "0.3em" }}
      >
        {SUBTITLE}
      </p>
    </div>
  );
}
