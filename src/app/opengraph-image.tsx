import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "DesiFlix – Watch 2,500+ Desi Short Films & Web Series Free in HD";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0a0a0f 0%, #2a1030 55%, #0a0a0f 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 96, height: 96, borderRadius: 20, background: "#f43f5e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, fontWeight: 900 }}>
            <div style={{ display: "flex" }}>D</div>
          </div>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 900 }}>
            <div style={{ display: "flex" }}>Desi</div>
            <div style={{ display: "flex", color: "#f43f5e" }}>Flix</div>
          </div>
        </div>
        <div style={{ marginTop: 40, display: "flex", fontSize: 40, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>
          <div style={{ display: "flex" }}>2,543+ Desi Short Films &amp; Web Series</div>
        </div>
        <div style={{ marginTop: 16, display: "flex", fontSize: 28, color: "rgba(255,255,255,0.55)" }}>
          <div style={{ display: "flex" }}>Free • HD • No signup</div>
        </div>
      </div>
    ),
    size
  );
}
