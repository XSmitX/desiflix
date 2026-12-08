// Deterministic PRNG (mulberry32) so titles/meta are stable across builds.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ADJ = [
  "Midnight","Golden","Silent","Crimson","Velvet","Hidden","Wandering","Electric","Moonlit","Scarlet",
  "Distant","Broken","Endless","Savage","Saffron","Monsoon","Sacred","Restless","Neon","Amber",
];
const NOUN = [
  "Monsoon","Diary","Letters","Bazaar","Garden","Echo","Journey","Affair","Rendezvous","Chapter",
  "Whisper","Promise","Season","Melody","Night","Encounter","Reunion","Fever","Tale","Secret",
];
const ROLES = [
  "Wife","Landlady","Professor","Neighbor","Maid","Boss","Secretary","Aunt","Classmate","Nurse",
  "Dancer","Roommate","Cousin","Widow","Intern","Actress","Tailor","Coach","Chef","Principal",
];
const PLACES = [
  "in Mumbai","of Jaipur","from Delhi","at Kochi","near Agra","of Pune","in Goa","of Banaras",
  "from Chennai","in Shimla","of Lucknow","at Surat","from Patna","in Nagpur","of Indore","at Patna",
];
export const SERIES = [
  "Chhoti Bahi","Devika Files","Saheli","Mausam","Roop Nagar","College Days","Office Hours","Honeymoon Tales",
  "Gaon Ki Kahani","Shaadi Chronicles","Raat Ki Rani","Padosan","Hotel Sunrise","Mumbai Local","Desi Diaries","Bhoot Bangla",
];
const WORDS = ["desi","kahani","raat","pyar","mast","jodi","prem","sunehri","raaz","geet","sapna","armaan"];

export function titleFor(id) {
  const rnd = mulberry32(id * 2654435761);
  const a = ADJ[Math.floor(rnd() * ADJ.length)];
  const n = NOUN[Math.floor(rnd() * NOUN.length)];
  const r = ROLES[Math.floor(rnd() * ROLES.length)];
  const p = PLACES[Math.floor(rnd() * PLACES.length)];
  return `${a} ${n} - ${r} ${p}`;
}

export function seriesFor(id) {
  const rnd = mulberry32(id * 40503 + 7);
  return SERIES[Math.floor(rnd() * SERIES.length)];
}

export function publishedFor(id) {
  const rnd = mulberry32(id * 2246822519);
  const start = Date.UTC(2022, 0, 1);
  const end = Date.UTC(2026, 11, 1);
  return new Date(start + rnd() * (end - start)).toISOString();
}

export function viewsFor(id) {
  const rnd = mulberry32(id * 668265263);
  return Math.floor(5000 + rnd() * 2500000);
}

export function slugFor(id) {
  const rnd = mulberry32(id * 1013904223 + 99);
  const a = WORDS[Math.floor(rnd() * WORDS.length)];
  const b = WORDS[Math.floor(rnd() * WORDS.length)];
  return `${id}-${a}-${b}`;
}

export const CATEGORY_NAMES = [
  "Romance","Drama","Comedy","Thriller","Musical","Period","Family","Suspense",
];

export function categoriesFor(id) {
  const rnd = mulberry32(id * 15485863 + 31);
  const n = 1 + Math.floor(rnd() * 2);
  const set = new Set();
  while (set.size < n) set.add(CATEGORY_NAMES[Math.floor(rnd() * CATEGORY_NAMES.length)]);
  return [...set];
}

// CLI: node scripts/gen-catalog.mjs — reads scripts/cdn-catalog.json, writes src/data/catalog.json
if (process.argv[1] && process.argv[1].endsWith("gen-catalog.mjs")) {
  const { readFileSync, writeFileSync, mkdirSync } = await import("node:fs");
  const raw = JSON.parse(readFileSync("scripts/cdn-catalog.json", "utf8"));
  mkdirSync("src/data", { recursive: true });
  const catalog = raw.map((v) => ({
    id: v.id,
    bytes: v.bytes,
    title: titleFor(v.id),
    series: seriesFor(v.id),
    published: publishedFor(v.id),
    views: viewsFor(v.id),
    slug: slugFor(v.id),
    categories: categoriesFor(v.id),
  }));
  writeFileSync("src/data/catalog.json", JSON.stringify(catalog));
  console.log(`wrote src/data/catalog.json with ${catalog.length} entries`);
}
