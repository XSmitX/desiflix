import { NextRequest } from "next/server";
import { getVideoById } from "@/lib/catalog";

const CDN_BASE = "https://cdn.desitales2.com";
const RELAY_HEADERS = ["content-type", "content-length", "content-range", "accept-ranges", "etag", "last-modified"] as const;

// The CDN enforces Referer hotlink protection: it serves mp4s only when the
// request carries no Referer or a *.desitales2.com Referer. Browsers always
// attach the page URL as Referer, so playback from this app gets 403 directly.
// This route streams the file server-side instead — Node fetch sends no
// Referer, which the CDN accepts — and relays Range requests so seeking works.
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = Number(id);
  if (!Number.isInteger(n) || !getVideoById(n)) {
    return new Response("Not found", { status: 404 });
  }
  const folder = Math.floor(n / 1000) * 1000;
  const upstreamUrl = `${CDN_BASE}/${folder}/${n}/${n}.mp4`;

  const headers: Record<string, string> = {};
  const range = req.headers.get("range");
  if (range) headers.range = range;

  let upstream: Response;
  try {
    upstream = await fetch(upstreamUrl, { headers });
  } catch {
    return new Response("Upstream fetch failed", { status: 502 });
  }
  if (!upstream.ok && upstream.status !== 206) {
    return new Response(`Upstream error ${upstream.status}`, { status: 502 });
  }

  const out = new Headers();
  for (const h of RELAY_HEADERS) {
    const v = upstream.headers.get(h);
    if (v) out.set(h, v);
  }
  if (!out.has("accept-ranges")) out.set("accept-ranges", "bytes");
  out.set("cache-control", "public, max-age=86400");

  return new Response(upstream.body, { status: upstream.status, headers: out });
}
