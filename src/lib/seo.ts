// Bilingual (English + Hindi) SEO foundation for DesiFlix.
// Single source of truth: keywords, Hindi display names, and tagline
// builders used by every route's metadata and on-page copy.

/** Shared English keywords — tasteful, high-volume Indian audience terms. */
export const KEYWORDS_EN = [
  "desi hot web series",
  "indian short film",
  "hindi web series watch online",
  "desi episode free",
  "indian adult web series",
  "desi video HD",
  "bhabhi web series",
  "free hindi series",
  "uncut hindi short film",
  "desi web series all episodes",
];

/** Romanized Hindi — the highest actual search volume in India.
 *  Patterns observed across top-ranking competitor tag clouds:
 *  role keywords (bhabhi/devar/suhagrat) + series/episode modifiers +
 *  "watch online/HD/free" intent words. */
export const KEYWORDS_ROMAN = [
  "hindi hot web series",
  "hindi bf film",
  "desi maal video",
  "gaon wali web series",
  "new hindi episode",
  "desi kahani",
  "chudai web series",
  "raat ki kahani",
  "suhagrat ki kahani",
  "devar bhabhi web series",
  "hot hindi story",
  "web series watch online free",
];

/** Devanagari keywords. */
export const KEYWORDS_HI = [
  "हिंदी वेब सीरीज",
  "देसी शॉर्ट फिल्म",
  "नया एपिसोड",
  "हॉट वीडियो",
  "मुफ्त वेब सीरीज",
  "हिंदी कहानी",
];

export const SITE_TAGLINE_HI = "मुफ़्त हिंदी हॉट वेब सीरीज";

/**
 * Merge page-specific terms with the shared sets, dedupe, cap at `max`.
 * Keeps every page's keyword meta in the safe 10–15 range (no stuffing).
 */
export function buildKeywords(pageTerms: string[], max = 15): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const k of [...pageTerms, ...KEYWORDS_EN, ...KEYWORDS_ROMAN, ...KEYWORDS_HI]) {
    const key = k.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(k);
    }
    if (out.length >= max) break;
  }
  return out;
}

/** Hindi display name for a series ("Chhoti Bahi" → "छोटी बहन"). */
export const SERIES_HI: Record<string, string> = {
  "Chhoti Bahi": "छोटी बहन",
  "Devika Files": "देविका फाइल्स",
  Saheli: "सहेली",
  Mausam: "मौसम",
  "Roop Nagar": "रूप नगर",
  "College Days": "कॉलेज डेज",
  "Office Hours": "ऑफिस आवर्स",
  "Honeymoon Tales": "हनीमून कहानियाँ",
  "Gaon Ki Kahani": "गाँव की कहानी",
  "Shaadi Chronicles": "शादी क्रॉनिकल्स",
  "Raat Ki Rani": "रात की रानी",
  Padosan: "पड़ोसन",
  "Hotel Sunrise": "होटल सनराइज",
  "Mumbai Local": "मुंबई लोकल",
  "Desi Diaries": "देसी डायरीज",
  "Bhoot Bangla": "भूत बंगला",
};

/** Hindi display name for a category (Romance → रोमांस). */
export const CATEGORY_HI: Record<string, string> = {
  Romance: "रोमांस",
  Drama: "ड्रामा",
  Comedy: "कॉमेडी",
  Thriller: "थ्रिलर",
  Musical: "म्यूज़िकल",
  Period: "पीरियड",
  Family: "फैमिली",
  Suspense: "सस्पेंस",
};

/** "Suhag Raat — सुहाग रात" style bilingual label; falls back to English. */
export function bilingual(name: string, map: Record<string, string>): string {
  const hi = map[name];
  return hi ? `${name} — ${hi}` : name;
}

/** Hindi name for a series/category, or the English name when unmapped. */
export function hiName(name: string, map: Record<string, string>): string {
  return map[name] ?? name;
}

/** Canonical hreflang set: same URL serves both languages (x-default too).
 *  Must be ABSOLUTE URLs — Google ignores hreflang sets with relative values. */
export function hreflangAlternates(path: string): { languages: Record<string, string> } {
  const base = SITE_URL_ABS().replace(/\/$/, "");
  const abs = path.startsWith("http") ? path : `${base}/${path.replace(/^\//, "")}`;
  return {
    languages: {
      "en-IN": abs,
      "hi-IN": abs,
      "x-default": abs,
    },
  };
}

/** Absolute site URL (SSR-safe: never leaks a browser origin). */
function SITE_URL_ABS(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || "https://desiflix.example";
}

/** Two-sentence bilingual description: English first, Hindi second. */
export function bilingualDesc(en: string, hi: string): string {
  return `${en} ${hi}`;
}

export const DESC_TAIL_HI = "देसीफ्लिक्स पर मुफ्त HD स्ट्रीमिंग — बिना रजिस्ट्रेशन, सीधा ब्राउज़र में देखें।";
