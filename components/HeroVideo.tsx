"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4";

type NetworkInfo = { saveData?: boolean };

function shouldSkipVideo() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = window.matchMedia("(max-width: 767px)").matches;
  const conn = (navigator as Navigator & { connection?: NetworkInfo }).connection;
  return reduced || mobile || Boolean(conn?.saveData);
}

/**
 * The city video, now contained in the home hero's rounded panel (Cloudflare
 * reference) instead of a fixed full-screen layer. Starts after page load and
 * fades in once it can play. Skipped on small screens, reduced motion and
 * save-data, where the panel's dark gradient stands alone.
 */
export function HeroVideo() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  }

  useEffect(() => {
    if (shouldSkipVideo()) return;
    const start = () => setEnabled(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  if (!enabled) return null;

  // WCAG 2.2.2: moving content longer than 5 s gets a pause control.
  return (
    <>
    <video
      ref={ref}
      aria-hidden="true"
      src={VIDEO_SRC}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      onCanPlay={() => setReady(true)}
      className={`pointer-events-none absolute inset-0 h-full w-full object-cover saturate-[0.7] transition-opacity duration-1000 ease-[var(--ease-out)] ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    />
    <button
      type="button"
      onClick={toggle}
      aria-label={paused ? "Play background video" : "Pause background video"}
      className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-sm transition-[background-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-black/50 active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
    </button>
    </>
  );
}
