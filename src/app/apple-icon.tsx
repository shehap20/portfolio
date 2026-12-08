import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0F1012",
          border: "4px solid rgba(225, 29, 46, 0.55)",
          borderRadius: "28px",
          fontFamily: "monospace",
          fontSize: 92,
          fontWeight: 700,
          color: "#FFFFFF",
        }}
      >
        <span>S</span>
        <span style={{ color: "#E11D2E" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
