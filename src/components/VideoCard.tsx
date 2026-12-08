"use client";

import { useEffect, useRef, useState } from "react";
import { requestSlot, markLoaded, releaseSlot } from "@/lib/thumbQueue";

type Phase = "probe" | "capturing" | "ready" | "failed";

function PosterArt({ id }: { id: number }) {
  const hue = (id * 47) % 360;
  const hue2 = (hue + 140) % 360;
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `radial-gradient(120% 100% at ${20 + (id % 40)}% ${15 + (id % 30)}%, hsl(${hue} 70% 40% / .55), transparent 60%), radial-gradient(130% 100% at ${70 - (id % 30)}% ${80 - (id % 25)}%, hsl(${hue2} 75% 35% / .5), transparent 65%), linear-gradient(160deg, #15151f, #0a0a0f)`,
      }}
    >
      <svg viewBox="0 0 160 90" className="absolute inset-0 h-full w-full opacity-25" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 7 }, (_, i) => (
          <circle key={i} cx={(id * (i + 3)) % 160} cy={(id * (i + 7)) % 90} r={4 + ((id + i * 13) % 16)} fill={`hsl(${(hue + i * 30) % 360} 60% 55%)`} opacity="0.4" />
        ))}
      </svg>
    </div>
  );
}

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
  // probe     -> try loading the saved static thumbnail (most cards)
  // capturing -> no thumbnail saved yet: capture one frame in-browser, POST it once
  // ready     -> static thumbnail on disk, always visible without hover
  // failed    -> capture impossible; gradient stays, hover can still preview
  const [phase, setPhase] = useState<Phase>("probe");
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgKey, setImgKey] = useState(0);
  const [hover, setHover] = useState(false);
  const [hoverVideo, setHoverVideo] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const slotRef = useRef(false);
  const inViewRef = useRef(false);
  const startedRef = useRef(false);

  // Probe the saved thumbnail and arm the viewport observer.
  useEffect(() => {
    startedRef.current = false;
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          inViewRef.current = true;
          io.disconnect();
          maybeStartCapture();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (slotRef.current) {
        releaseSlot();
        slotRef.current = false;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId]);

  function maybeStartCapture() {
    if (startedRef.current || phase !== "probe") return;
    startedRef.current = true;
    requestSlot(() => {
      slotRef.current = true;
      setPhase("capturing");
    });
  }

  async function captureAndSave() {
    if (slotRef.current) {
      releaseSlot();
      slotRef.current = false;
    }
    const video = videoRef.current;
    if (!video || video.readyState < 2) {
      setPhase("failed");
      return;
    }
    try {
      const canvas = document.createElement("canvas");
      const w = 480;
      const h = Math.round((video.videoHeight / Math.max(1, video.videoWidth)) * w) || 270;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("no ctx");
      ctx.drawImage(video, 0, 0, w, h);
      const data = canvas.toDataURL("image/jpeg", 0.72);
      const res = await fetch(`/api/thumb/${videoId}`, { method: "POST", body: data });
      if (!res.ok) throw new Error("save failed");
      setPhase("ready");
      setImgKey((k) => k + 1); // remount <img> so it fetches the fresh saved JPEG
      setImgLoaded(true);
    } catch {
      setPhase("failed");
    }
  }

  function onEnter() {
    setHover(true);
    // Hover preview over a saved thumbnail (or when capture failed).
    if (phase === "ready" || phase === "failed") setHoverVideo(true);
  }
  function onLeave() {
    setHover(false);
    const el = videoRef.current;
    if (el && !el.paused) {
      el.pause();
      el.currentTime = 1;
    }
  }

  const showCaptureVideo = phase === "capturing";

  return (
    <a
      href={href}
      className="group block overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] transition hover:border-[var(--color-accent)]/60 hover:shadow-[0_8px_30px_rgba(244,63,94,0.15)]"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div ref={wrapRef} className="relative aspect-video w-full overflow-hidden">
        <PosterArt id={videoId} />
        {/* Static saved thumbnail: shown on every visit without any hover */}
        {(phase === "probe" || phase === "ready") && (
          <img
            src={`/api/thumb/${videoId}`}
            alt={title}
            loading="lazy"
            onLoad={() => {
              setImgLoaded(true);
              setPhase((p) => (p === "probe" ? "ready" : p));
            }}
            onError={() => {
              setImgLoaded(false);
              setPhase((p) => (p === "probe" ? "probe" : p));
              maybeStartCapture();
            }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
          />
        )}
        {/* One-time in-browser frame capture (also doubles as the hover preview while capturing) */}
        {showCaptureVideo && (
          <video
            ref={videoRef}
            key={attempt}
            src={`/api/stream/${videoId}`}
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
            onLoadedMetadata={() => {
              const el = videoRef.current;
              if (el && el.currentTime < 0.5) {
                try {
                  el.currentTime = 1;
                } catch {}
              }
            }}
            onLoadedData={captureAndSave}
            onSeeked={captureAndSave}
            onError={() => {
              if (slotRef.current) {
                releaseSlot();
                slotRef.current = false;
              }
              setPhase("failed");
            }}
          />
        )}
        {/* Hover preview video over a saved (or failed) card */}
        {hover && hoverVideo && (phase === "ready" || phase === "failed") && (
          <video
            src={`/api/stream/${videoId}`}
            muted
            loop
            playsInline
            preload="metadata"
            autoPlay
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
        <span className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold text-white/90">
          {videoId}
        </span>
        <div className={`absolute inset-0 flex items-center justify-center transition group-hover:opacity-100 ${hover ? "opacity-100" : "opacity-0"}`}>
          <span className="rounded-full bg-[var(--color-accent)] px-3 py-1.5 text-xs font-bold text-white shadow-lg">▶ Play</span>
        </div>
      </div>
      <div className="p-2.5">
        <h3 className="line-clamp-2 text-[13px] font-semibold leading-snug text-white/90 group-hover:text-[var(--color-accent)]" title={title}>
          {title}
        </h3>
        <p className="mt-1 flex items-center gap-2 text-[11px] text-white/50">
          <span className="truncate">{series}</span>
          <span aria-hidden>•</span>
          <span className="whitespace-nowrap">{views} views</span>
        </p>
      </div>
    </a>
  );
}
