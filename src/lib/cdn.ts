export const CDN_BASE = "https://cdn.desitales2.com";

export function folderOf(id: number): number {
  return Math.floor(id / 1000) * 1000;
}

export function videoUrl(id: number): string {
  return `${CDN_BASE}/${folderOf(id)}/${id}/${id}.mp4`;
}
