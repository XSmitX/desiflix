"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "df_age_ok";

/**
 * Age verification gate, standard for professional 18+ sites.
 * Shows a full-screen disclaimer on first visit; the choice is stored in
 * localStorage so returning visitors pass straight through.
 * Rendered only after mount to avoid a hydration mismatch.
 */
export default function AgeGate() {
  const [mounted, setMounted] = useState(false);
  const [verified, setVerified] = useState(true);

  useEffect(() => {
    setMounted(true);
    setVerified(localStorage.getItem(STORAGE_KEY) === "1");
  }, []);

  useEffect(() => {
    if (mounted && !verified) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [mounted, verified]);

  if (!mounted || verified) return null;

  function enter() {
    localStorage.setItem(STORAGE_KEY, "1");
    setVerified(true);
  }

  return (
    <div className="age-gate" role="dialog" aria-modal="true" aria-labelledby="age-gate-title">
      <div className="age-gate-card text-center">
        <span className="chip-18 mx-auto">18+ ONLY</span>
        <h1 id="age-gate-title" className="mt-3 text-xl font-extrabold">
          This website contains adult content
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/60">
          This site contains age-restricted materials including explicit depictions of sexuality. By entering, you
          confirm that you are at least 18 years old (or the age of majority in your jurisdiction), that such material
          is legal where you are, and that you wish to view it.
        </p>
        <div className="mt-6 flex flex-col gap-2.5">
          <button
            onClick={enter}
            className="w-full rounded-lg bg-[var(--color-accent)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--color-accent)]/85"
          >
            I am 18 or older — Enter
          </button>
          <a
            href="https://www.google.com"
            className="w-full rounded-lg border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-white/70 transition hover:border-white/40 hover:text-white"
          >
            Exit — take me out of here
          </a>
        </div>
        <p className="mt-5 border-t border-[var(--color-line)] pt-4 text-[11px] leading-relaxed text-white/40">
          All models appearing on this site are 18 years of age or older. Parental control tools are recommended if
          this device is used by minors.
        </p>
      </div>
    </div>
  );
}
