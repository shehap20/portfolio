import { ImageResponse } from "next/og";

export const alt = "Shehap El-Din Hussein — Autotronics Student | SolidWorks Designer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isAr = locale === "ar";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0F1012",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          padding: "64px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(225, 29, 46, 0.14)",
                border: "2px solid rgba(225, 29, 46, 0.6)",
                borderRadius: "6px",
                fontFamily: "monospace",
                fontSize: 24,
                fontWeight: 700,
                color: "#E11D2E",
              }}
            >
              S.
            </div>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 20,
                letterSpacing: "0.14em",
                color: "#D7D9DE",
              }}
            >
              SHEHAP.ENG // AUTOTRONICS
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 16px",
              borderRadius: "4px",
              border: "1px solid rgba(225, 29, 46, 0.45)",
              backgroundColor: "rgba(225, 29, 46, 0.12)",
              fontFamily: "monospace",
              fontSize: 16,
              color: "#E11D2E",
            }}
          >
            HIT RACING TEAM · FSUK
          </div>
        </div>

        {/* Center */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: "#FFFFFF",
            }}
          >
            Shehap El-Din Hussein
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 28,
              color: "#E11D2E",
            }}
          >
            Autotronics Student | SolidWorks Designer
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#8A8F98",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            {isAr
              ? "Formula Student Suspension & Steering CAD Prototypes · EN / AR"
              : "Formula Student Suspension & Steering CAD Prototypes · 3D Modeling & Drawings"}
          </div>
        </div>

        {/* Bottom accent bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #2A2C31",
            paddingTop: "24px",
            fontFamily: "monospace",
            fontSize: 16,
            color: "#8A8F98",
          }}
        >
          <span>SOLIDWORKS · CAD · VBA AUTOMATION</span>
          <span style={{ color: "#E11D2E" }}>PORTFOLIO</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
