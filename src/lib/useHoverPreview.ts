"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Global single-preview guard: only ONE video may stream at a time across the
// whole page. Parallel /api/stream proxy requests previously OOM-killed the
// dev server (see AGENTS.md). When a new card starts, it steals the slot —
// the previous preview stops — so hover feels instant everywhere while the
// concurrency limit still holds.
let activeStop: (() => void) | null = null;

export function useHoverPreview(videoId: number) {
  const [previewing, setPreviewing] = useState(false);
  const previewingRef = useRef(false);
  const stopRef = useRef<(() => void) | null>(null);

  const stop = useCallback(() => {
    if (!previewingRef.current) return;
    const s = stopRef.current;
    previewingRef.current = false;
    stopRef.current = null;
    if (activeStop === s) activeStop = null;
    setPreviewing(false);
    s?.();
  }, []);

  const start = useCallback(() => {
    if (previewingRef.current) return;
    // Take over the single preview slot from whichever card holds it.
    if (activeStop) activeStop();
    const s = () => {
      previewingRef.current = false;
      stopRef.current = null;
      setPreviewing(false);
    };
    activeStop = s;
    previewingRef.current = true;
    stopRef.current = s;
    setPreviewing(true);
  }, []);

  // Release the slot on unmount or when the video changes.
  useEffect(() => {
    return () => stop();
  }, [videoId, stop]);

  return { previewing, start, stop };
}
