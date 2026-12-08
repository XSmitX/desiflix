// Probes cdn.desitales2.com folder ranges to find where videos exist.
// Pattern: /<folder>/<id>/<id>.mp4 — folder==id, id is 4 digits.
const BASE = "https://cdn.desitales2.com";

async function head(id) {
  const url = `${BASE}/${id}/${id}/${id}.mp4`;
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8000);
    const res = await fetch(url, { method: "HEAD", signal: ctrl.signal });
    clearTimeout(t);
    return res.status;
  } catch {
    return -1;
  }
}

async function pool(ids, concurrency = 8) {
  const out = new Map();
  let i = 0;
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (i < ids.length) {
        const id = ids[i++];
        out.set(id, await head(id));
      }
    })
  );
  return out;
}

// Per-hundred sweep of 1000..4200 to find valid blocks
const hundreds = [];
for (let h = 1000; h <= 4200; h += 100) hundreds.push(h);
const hRes = await pool(hundreds, 8);
const validHundreds = [...hRes.entries()].filter(([, s]) => s === 200).map(([id]) => id);
console.log("valid hundreds:", validHundreds.join(","));

// Edges + density sampling inside valid blocks
const samples = [];
for (const h of validHundreds) {
  for (let k = 0; k < 100; k += 20) {
    const id = h + k;
    if (id >= h && id < h + 100) samples.push(id);
  }
}
const sRes = await pool(samples, 8);
const bad = [...sRes.entries()].filter(([, s]) => s !== 200);
console.log("sampled:", sRes.size, "bad:", JSON.stringify(bad));

// Random density check
const rand = Array.from({ length: 40 }, () => {
  const h = validHundreds[Math.floor(Math.random() * validHundreds.length)];
  return h + Math.floor(Math.random() * 100);
});
const rRes = await pool(rand, 8);
const rBad = [...rRes.entries()].filter(([, s]) => s !== 200);
console.log("random bad:", JSON.stringify(rBad));
