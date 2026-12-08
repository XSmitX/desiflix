// Full sweep: /<folder>/<id>/<id>.mp4 where folder in 1000..4000, id in [folder, folder+999].
// Writes scripts/cdn-catalog.json with every id that returns 200 + its content-length.
import { writeFileSync } from "node:fs";

const BASE = "https://cdn.desitales2.com";
const FOLDERS = [1000, 2000, 3000, 4000];

const jobs = [];
for (const f of FOLDERS) {
  for (let id = f; id < f + 1000; id++) jobs.push({ folder: f, id });
}

let done = 0;
const found = [];
let cursor = 0;

async function worker(n) {
  while (cursor < jobs.length) {
    const job = jobs[cursor++];
    const url = `${BASE}/${job.folder}/${job.id}/${job.id}.mp4`;
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 10000);
      const res = await fetch(url, { method: "HEAD", signal: ctrl.signal });
      clearTimeout(t);
      if (res.ok) {
        found.push({
          id: job.id,
          bytes: Number(res.headers.get("content-length") || 0),
          type: res.headers.get("content-type") || "video/mp4",
        });
      }
    } catch {
      /* network error -> skip */
    }
    done++;
    if (done % 250 === 0) console.error(`progress ${done}/${jobs.length}, found ${found.length}`);
  }
}

await Promise.all(Array.from({ length: 24 }, (_, i) => worker(i)));
found.sort((a, b) => a.id - b.id);
writeFileSync("scripts/cdn-catalog.json", JSON.stringify(found));
console.log(`found ${found.length} videos`);
console.log("by folder:", JSON.stringify(found.reduce((m, v) => {
  const f = Math.floor(v.id / 1000) * 1000;
  m[f] = (m[f] || 0) + 1;
  return m;
}, {})));
console.log("zero-byte:", found.filter((v) => !v.bytes).length);
