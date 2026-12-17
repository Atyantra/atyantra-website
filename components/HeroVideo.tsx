"use client";

import { useEffect, useState } from "react";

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

  useEffect(() => {
    if (shouldSkipVideo()) return;
    const start = () => setEnabled(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  if (!enabled) return null;

  return (
    <video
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
  );
}
