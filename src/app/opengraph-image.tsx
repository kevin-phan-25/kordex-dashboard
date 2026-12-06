import { ImageResponse } from "next/og";

export const alt = "Kordex — Upgrade infrastructure. Not your risk.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "70px 78px",
        background: "#0B1220",
        color: "#F8FAFC",
        fontFamily: "Arial, sans-serif",
        border: "1px solid #26364A",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 38,
            height: 38,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #38BDF8",
            borderRadius: 10,
            color: "#38BDF8",
            fontWeight: 700,
            fontSize: 19,
          }}
        >
          <span>K</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2, letterSpacing: 2 }}>
          <span style={{ fontWeight: 700, fontSize: 20 }}>KORDEX</span>
          <span style={{ color: "#94A3B8", fontSize: 10 }}>FLEET PLATFORM</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <span style={{ color: "#38BDF8", fontSize: 14, letterSpacing: 3 }}>
          KUBERNETES · LINUX · CONTROLLED MAINTENANCE
        </span>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 62,
            lineHeight: 1.12,
            fontWeight: 650,
            letterSpacing: -2,
          }}
        >
          <span>Upgrade infrastructure.</span>
          <span style={{ color: "#7DD3FC" }}>Not your risk.</span>
        </div>
        <span style={{ color: "#94A3B8", fontSize: 19 }}>
          Central coordination. Independent local safety.
        </span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#94A3B8",
          fontSize: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 32, height: 2, background: "#38BDF8" }} />
          <span>KORDEX FLEET PLATFORM</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <span style={{ padding: "9px 12px", border: "1px solid #2C4056", borderRadius: 6 }}>
            PLAN
          </span>
          <span style={{ color: "#38BDF8", fontSize: 17 }}>→</span>
          <span style={{ padding: "9px 12px", border: "1px solid #2C4056", borderRadius: 6 }}>
            LOCAL SAFETY
          </span>
          <span style={{ color: "#38BDF8", fontSize: 17 }}>→</span>
          <span style={{ padding: "9px 12px", border: "1px solid #2C4056", borderRadius: 6 }}>
            VERIFY
          </span>
        </div>
      </div>
    </div>,
    size,
  );
}
