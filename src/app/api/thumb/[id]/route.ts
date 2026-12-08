import { NextRequest } from "next/server";
import { getVideoById } from "@/lib/catalog";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

// Permanently cached thumbnail images. The browser captures a frame from the
// video (canvas), POSTs it here once, and from then on every card serves a
// plain static JPEG — no CDN traffic, no video decoding on later visits.
const THUMB_DIR = path.join(process.cwd(), "thumbs");

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = Number(id);
  if (!Number.isInteger(n) || !getVideoById(n)) return new Response("Not found", { status: 404 });

  const file = path.join(THUMB_DIR, `${n}.jpg`);
  if (!existsSync(file)) {
    return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
  }
  const buf = readFileSync(file);
  return new Response(new Uint8Array(buf), {
    headers: {
      "content-type": "image/jpeg",
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = Number(id);
  if (!Number.isInteger(n) || !getVideoById(n)) return new Response("Not found", { status: 404 });

  const body = await req.text();
  const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(body);
  if (!m) return new Response("Bad payload", { status: 400 });

  const buf = Buffer.from(m[1], "base64");
  if (buf.length < 100 || buf.length > 400_000) return new Response("Bad size", { status: 400 });

  try {
    mkdirSync(THUMB_DIR, { recursive: true });
    writeFileSync(path.join(THUMB_DIR, `${n}.jpg`), buf);
  } catch {
    return new Response("Write failed", { status: 500 });
  }
  return new Response("ok");
}
