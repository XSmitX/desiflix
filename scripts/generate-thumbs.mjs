// One-time bulk thumbnail generation: downloads the head of each CDN video
// (moov + early mdat), extracts a frame with ffmpeg, saves thumbs/<id>.jpg.
// The running Next server serves them via /api/thumb/<id> with no restart.
import { readFileSync, writeFileSync, existsSync, mkdirSync, unlinkSync, statSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import ffmpegPath from "ffmpeg-static";

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const THUMB_DIR = path.join(ROOT, "thumbs");
const TMP_DIR = path.join(os.tmpdir(), "desiflix-thumbs");
mkdirSync(THUMB_DIR, { recursive: true });
mkdirSync(TMP_DIR, { recursive: true });

const catalog = JSON.parse(readFileSync(path.join(ROOT, "src/data/catalog.json"), "utf8"));
const BYTES = 3 * 1024 * 1024; // head bytes per video: moov + ~several seconds of mdat
const CONCURRENCY = 8;

let done = 0, generated = 0, skipped = 0;
const failures = [];
const queue = [...catalog.map((v) => v.id)];
let cursor = 0;

async function generateOne(id) {
  const out = path.join(THUMB_DIR, `${id}.jpg`);
  if (existsSync(out) && statSync(out).size > 500) {
    skipped++;
    return;
  }
  const folder = Math.floor(id / 1000) * 1000;
  const url = `https://cdn.desitales2.com/${folder}/${id}/${id}.mp4`;
  const tmp = path.join(TMP_DIR, `${id}.mp4`);
  try {
    // Download the head with no Referer (CDN accepts that server-side)
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 45000);
    const res = await fetch(url, { headers: { range: `bytes=0-${BYTES - 1}` }, signal: ctrl.signal });
    clearTimeout(t);
    if (!res.ok && res.status !== 206) throw new Error(`cdn ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    writeFileSync(tmp, buf);

    // Extract frame at 1s; fall back to first frame if the seek overshoots
    let ok = false;
    for (const ss of ["1", "0"]) {
      try {
        await execFileAsync(ffmpegPath, ["-y", "-ss", ss, "-i", tmp, "-frames:v", "1", "-q:v", "4", out], { timeout: 60000 });
        if (existsSync(out) && statSync(out).size > 500) { ok = true; break; }
      } catch { /* try next */ }
    }
    if (!ok) throw new Error("ffmpeg produced no frame");
    generated++;
  } catch (e) {
    failures.push({ id, error: String(e.message || e) });
    try { existsSync(out) && unlinkSync(out); } catch {}
  } finally {
    try { existsSync(tmp) && unlinkSync(tmp); } catch {}
  }
}

await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (cursor < queue.length) {
      const id = queue[cursor++];
      await generateOne(id);
      done++;
      if (done % 100 === 0) console.log(`progress ${done}/${queue.length} — generated ${generated}, skipped ${skipped}, failed ${failures.length}`);
    }
  })
);

writeFileSync(path.join(ROOT, "scripts", "thumb-failures.json"), JSON.stringify(failures));
console.log(`DONE — generated ${generated}, skipped ${skipped} (already existed), failed ${failures.length} (ids in scripts/thumb-failures.json)`);
