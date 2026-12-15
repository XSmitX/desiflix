"use client";

import { useEffect, useRef, useState } from "react";
import TeaserArt from "@/components/TeaserArt";
import { useHoverPreview } from "@/lib/useHoverPreview";

// A touch shorter than this is a tap (navigates); longer = intentional preview.
const TAP_MAX_MS = 250;

export default function VideoCard({
  href,
  videoId,
  title,
  series,
  views,
}: {
  href: string;
  videoId: number;
  title: string;
  series: string;
  views: string;
}) {
  const { previewing, start, stop } = useHoverPreview(videoId);
  const [hover, setHover] = useState(false);
  const previewingRef = useRef(false);
  previewingRef.current = previewing;
  const touchStartAtRef = useRef(0);
  const suppressClickRef = useRef(false);

  // Clear timers/state if the card unmounts with a pending click suppression.
  useEffect(() => {
    return () => {
      suppressClickRef.current = false;
    };
  }, [videoId]);

  // Desktop: play the instant the cursor enters the card.
  function onEnter() {
    setHover(true);
    start();
  }

  function onLeave() {
    setHover(false);
    stop();
  }

  function onTouchStart(e: React.TouchEvent) {
    if (e.touches.length !== 1) return;
    touchStartAtRef.current = Date.now();
    // Instant preview on touch-down, with a haptic tick. Scrolling
    // (touchmove) or lifting the finger stops it.
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(30);
    start();
  }

  function onTouchMove() {
    // Scrolling cancels the preview immediately.
    stop();
  }

  function onTouchEnd() {
    if (!previewingRef.current) return;
    stop();
    // A hold >= TAP_MAX_MS was a deliberate preview: swallow the release-tap
    // so it doesn't navigate. A quick tap falls through as a normal click.
    if (Date.now() - touchStartAtRef.current >= TAP_MAX_MS) {
      suppressClickRef.current = true;
    }
  }

  return (
    <a
      href={href}
      className="group block select-none overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] transition hover:border-[var(--color-accent)]/70 hover:shadow-[0_10px_34px_rgba(255,144,0,0.22)]"
      style={{ WebkitTouchCallout: "none" }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      onClickCapture={(e) => {
        if (suppressClickRef.current) {
          e.preventDefault();
          suppressClickRef.current = false;
        }
      }}
      onContextMenu={(e) => {
        // Suppress the native long-press menu while previewing.
        if (previewingRef.current) e.preventDefault();
      }}
    >
      <div className="relative aspect-video w-full overflow-hidden">
        {/* Default poster art for every video — no thumbnail probing. */}
        <TeaserArt id={videoId} title={title} series={series} />

        {/* Hover / touch preview video (page-wide slot: one at a time) */}
        {previewing && (
          <video
            src={`/api/stream/${videoId}`}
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
          <div
            className={`absolute inset-0 flex items-center justify-center transition ${hover ? "scale-110" : "scale-100"}`}
          >
            <span className="rounded-full bg-[var(--color-accent)] px-3 py-1.5 text-xs font-bold text-white shadow-[0_0_18px_rgba(255,144,0,0.55)]">
              ▶ Play
            </span>
          </div>
        )}
      </div>
      <div className="p-2.5">
        <h3
          className="line-clamp-2 text-[13px] font-semibold leading-snug text-white/90 group-hover:text-[var(--color-accent)]"
          title={title}
        >
          {title}
        </h3>
        <p className="mt-1 text-[11px] text-white/45">{views} views</p>
      </div>
    </a>
  );
}
