import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Monolith — Radically private personal finance";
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
          padding: "64px 72px",
          backgroundColor: "#06070a",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.16), transparent 52%)",
          color: "#f4f5f7",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <svg width="42" height="42" viewBox="0 0 32 32">
            <rect
              x="4"
              y="13"
              width="6"
              height="15"
              rx="1.5"
              fill="#cbd5e1"
            />
            <path
              d="M12.5 10.2 L19.5 7.4 L19.5 26.5 C19.5 27.328 18.828 28 18 28 L14 28 C13.172 28 12.5 27.328 12.5 26.5 Z"
              fill="#f4f5f7"
            />
            <path
              d="M12.5 6.8 C12.5 6.18 12.88 5.62 13.46 5.4 L18.46 3.45 C18.98 3.25 19.5 3.63 19.5 4.18 L19.5 6.1 L12.5 8.9 Z"
              fill="#10b981"
            />
            <rect
              x="22"
              y="10"
              width="6"
              height="18"
              rx="1.5"
              fill="#e2e8f0"
            />
          </svg>
          <span
            style={{
              fontSize: "28px",
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            Monolith
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "74px",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
              color: "#ffffff",
            }}
          >
            <span>Radically private</span>
            <span>personal finance</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#949aa6",
              maxWidth: "820px",
            }}
          >
            Track your net worth, cash flow, and documents privately on your own
            hardware.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#949aa6",
          }}
        >
          <span>AES-256-GCM SQLite · 8 Currencies · 31 PSD2 Countries · Local Ollama AI</span>
          <span style={{ color: "#34d399" }}>MIT Open Source</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
