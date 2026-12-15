// Title-driven teaser poster used as the DEFAULT thumbnail art.
// Design goal: a card that sells the click before any real frame loads —
// mood palette derived from the title's keywords, sultry silhouette art,
// a bold uppercase headline burned into the image, and click-cue chips.
// Everything is deterministic (same title+id => same art every render/build).

type Palette = {
  bg: [string, string];
  glow1: string;
  glow2: string;
  bar: string;
};

const PALETTES: Record<string, Palette> = {
  sultry: { bg: ["#2a0a12", "#12060a"], glow1: "#ff3d5e", glow2: "#ff8a3d", bar: "#ff2d55" },
  gold: { bg: ["#241708", "#100a04"], glow1: "#ffb347", glow2: "#ff6a00", bar: "#ff9000" },
  midnight: { bg: ["#1b0a2a", "#0c0517"], glow1: "#b45cff", glow2: "#ff4fd8", bar: "#c95eff" },
  candy: { bg: ["#25081e", "#10040c"], glow1: "#ff4fa0", glow2: "#ff2d6b", bar: "#ff4fa0" },
  ember: { bg: ["#2a0d05", "#120502"], glow1: "#ff7a3d", glow2: "#ffd23d", bar: "#ff8a3d" },
};

// Mood keywords: the phrase a viewer scans for decides the art's color story.
const MOODS: Array<[RegExp, string]> = [
  [/bhabhi|aunty|aunt|savit|raat|suhagrat|honeymoon/i, "sultry"],
  [/office|boss|secretary|sir|madam|interview/i, "gold"],
  [/college|hostel|roommate|bff|friend|classmate/i, "candy"],
  [/night|bed|bedroom|secret|affair|hidden/i, "midnight"],
  [/mallu|masala|hot|desi|episode/i, "ember"],
];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export default function TeaserArt({ id, title, series }: { id: number; title: string; series: string }) {
  const h = hash(title + ":" + id);
  const mood = MOODS.find(([re]) => re.test(title))?.[1];
  const p = PALETTES[mood ?? Object.keys(PALETTES)[h % 5]];

  // Silhouette geometry varies per video so a grid never looks stamped.
  const cx = 35 + (h % 55); // glow center x
  const tilt = ((h >> 3) % 14) - 7; // slight rotation of the figure
  const curve = 26 + ((h >> 6) % 14); // hip curve depth

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: `linear-gradient(155deg, ${p.bg[0]}, ${p.bg[1]})` }}>
      {/* Hot glow blobs behind the figure */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(85% 90% at ${cx}% 42%, ${p.glow1}66, transparent 62%), radial-gradient(70% 80% at ${100 - cx}% 88%, ${p.glow2}55, transparent 60%)`,
        }}
      />
      <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={`sil-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0b0b0f" stopOpacity="0.94" />
            <stop offset="1" stopColor="#0b0b0f" stopOpacity="0.75" />
          </linearGradient>
        </defs>
        {/* Abstract reclining silhouette — smooth S-curves, kept suggestive-abstract */}
        <g transform={`rotate(${tilt} 80 45)`} fill={`url(#sil-${id})`}>
          <path d={`M -10 96 C ${40 - curve / 2} ${78 - curve / 3}, ${58 + curve} ${58}, ${74} ${44} C ${88} ${32}, ${104} ${40}, ${112} ${30} C ${118} ${22}, ${132} ${24}, ${140} ${18} L 175 18 L 175 96 Z`} />
          <path d={`M ${104} ${44} q ${curve / 2} -${curve / 2} ${curve} 0 q -${curve / 2} ${curve / 3} -${curve} 0`} fill={p.glow1} opacity="0.5" />
        </g>
      </svg>
      {/* Series chip + HD chip — pro-site metadata cues */}
      <span className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded bg-black/65 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white/85 backdrop-blur-sm">
        <span style={{ color: p.bar }}>🔥</span> {series}
      </span>
      <span className="absolute right-1.5 top-1.5 rounded bg-black/65 px-1 py-0.5 text-[9px] font-black tracking-wider text-white/90 backdrop-blur-sm">
        HD
      </span>
      {/* Headline burned into the art — this is what forces the click */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-2 pb-2 pt-6">
        <div className="mb-1 h-[3px] w-9 rounded-full" style={{ background: p.bar }} />
        <p
          className="line-clamp-2 text-[12.5px] font-extrabold uppercase leading-tight tracking-tight text-white"
          style={{ textShadow: "0 2px 10px rgba(0,0,0,.9)" }}
        >
          {title}
        </p>
      </div>
      {/* Persistent click cue, bottom-right */}
      <span
        className="absolute bottom-2 right-1.5 grid h-7 w-7 place-items-center rounded-full text-[11px] font-black text-white shadow-lg"
        style={{ background: p.bar, boxShadow: `0 0 16px ${p.bar}88` }}
      >
        ▶
      </span>
    </div>
  );
}
