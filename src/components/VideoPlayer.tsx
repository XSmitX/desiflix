"use client";

import { useRef, useState } from "react";

export default function VideoPlayer({ src, videoId }: { src: string; videoId: number }) {
  // The CDN's WAF rejects every browser-originated request (Sec-Fetch-Site:
  // cross-site is a forbidden header, browsers always send it), so playback
  // streams through the same-origin server proxy, which the CDN accepts.
  const streamUrl = `/api/stream/${videoId}`;
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  function retry() {
    setFailed(false);
    setAttempt((a) => a + 1);
  }

  if (failed) {
    return (
      <div className="overflow-hidden rounded-2xl border border-[var(--color-line)]">
        <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 bg-[var(--color-panel)] p-6 text-center">
          <p className="max-w-md text-sm text-white/70">
            The video could not be loaded through the server proxy. Check your internet connection, then retry.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button onClick={retry} className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--color-accent)]/85">
              ⟳ Retry
            </button>
            <a
              href={streamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[var(--color-line)] px-4 py-2 text-sm font-semibold text-white/80 hover:border-white/40"
            >
              Open via proxy ↗
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--color-line)] bg-black">
      {/* Fixed 16:9 stage; the video letterboxes (object-contain) instead of
          stretching to the box, so non-16:9 sources keep their proportions. */}
      <div className="relative aspect-video w-full">
        <video
          key={attempt}
          ref={videoRef}
          controls
          preload="metadata"
          playsInline
          className="absolute inset-0 h-full w-full bg-black object-contain"
          src={streamUrl}
          onError={() => setFailed(true)}
        >
          Your browser does not support HTML5 video.
        </video>
      </div>
    </div>
  );
}
