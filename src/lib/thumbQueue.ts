// Global scheduler for video thumbnail loads. Browsers and the CDN proxy
// degrade quickly if a page fires 60 parallel range requests, so cards ask
// this queue for a slot; the slot is released once the frame is decoded (or
// the load fails). Already-loaded ids skip the queue on remount.

const MAX_CONCURRENT = 6;
const loadedIds = new Set<number>();
const queue: Array<() => void> = [];
let active = 0;

export function isKnownLoaded(id: number): boolean {
  return loadedIds.has(id);
}

export function markLoaded(id: number): void {
  loadedIds.add(id);
  releaseSlot();
}

export function requestSlot(grant: () => void): void {
  if (active < MAX_CONCURRENT) {
    active++;
    grant();
    return;
  }
  queue.push(grant);
}

export function releaseSlot(): void {
  if (active > 0) active--;
  const next = queue.shift();
  if (next) {
    active++;
    next();
  }
}
