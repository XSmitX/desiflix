"use client";

import { useRef } from "react";
import Link from "next/link";
import TeaserArt from "@/components/TeaserArt";
import { useHoverPreview } from "@/lib/useHoverPreview";
import type { Video } from "@/lib/catalog";

// A touch shorter than this is a tap (navigates); longer = intentional preview.
const TAP_MAX_MS = 250;

// Homepage hero card: hover / touch instantly streams a preview of the
// featured video, sharing the page-wide single-preview slot via the hook.
export default function HeroCard({ hero }: { hero: Video }) {
  const { previewing, start, stop } = useHoverPreview(hero.id);
  const previewingRef = useRef(false);
  previewingRef.current = previewing;
  const touchStartAtRef = useRef(0);
  const suppressClickRef = useRef(false);

  return (
    <Link
      href={`/video/${hero.slug}`}
      prefetch={false}
      className="group relative block aspect-video overflow-hidden rounded-2xl border border-white/10 shadow-2xl transition hover:border-[var(--color-accent)]/60 select-none"
      style={{ WebkitTouchCallout: "none" }}
      onMouseEnter={start}
      onMouseLeave={stop}
      onTouchStart={(e) => {
        if (e.touches.length !== 1) return;
        touchStartAtRef.current = Date.now();
        if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(30);
        start();
      }}
      onTouchMove={stop}
      onTouchEnd={() => {
        if (!previewingRef.current) return;
        stop();
        if (Date.now() - touchStartAtRef.current >= TAP_MAX_MS) suppressClickRef.current = true;
      }}
      onTouchCancel={() => stop()}
      onClickCapture={(e) => {
        if (suppressClickRef.current) {
          e.preventDefault();
          suppressClickRef.current = false;
        }
      }}
      onContextMenu={(e) => {
        if (previewing) e.preventDefault();
      }}
    >
      {/* Poster art fills the hero; the preview video plays over it. */}
      <TeaserArt id={hero.id} title={hero.title} series={hero.series} />
      {previewing && (
        <video
          src={`/api/stream/${hero.id}`}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
          ref={(el) => {
            if (!el) return;
            el.play().catch(() => {});
          }}
        />
      )}
      {!previewing && (
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white/15 text-2xl backdrop-blur">▶</span>
        </div>
      )}
      <span className="absolute bottom-3 left-3 rounded bg-black/60 px-2 py-1 text-xs font-bold">#{hero.id} • Trending #1</span>
    </Link>
  );
}
