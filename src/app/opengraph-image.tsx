import { ImageResponse } from "next/og";

export const alt = "Pavan Sai Polaboina — Computer Science Graduate | Full-Stack | Data Analytics | AI & ML";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #060913 0%, #0f172a 55%, #17153b 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            PS
          </div>
          <span style={{ fontSize: "22px", color: "#94a3b8", fontWeight: 500 }}>
            Developer &amp; Data Analytics Portfolio
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "62px", fontWeight: 800, letterSpacing: "-1.5px", lineHeight: 1.1 }}>
            Pavan Sai Polaboina
          </div>
          <div style={{ fontSize: "28px", color: "#a78bfa", fontWeight: 600 }}>
            Computer Science Graduate | Full-Stack Development | Data Analytics | AI &amp; ML
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148,163,184,0.22)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#cbd5e1",
          }}
        >
          <span>B.Tech CSE (AI &amp; ML) · Warangal, Telangana, India</span>
          <span style={{ color: "#60a5fa" }}>github.com/PAVAN3002</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
