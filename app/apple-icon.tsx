import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          alignItems: "center",
          justifyContent: "center",
          background: "#1e3a8a",
        }}
      >
        <div style={{ position: "absolute", left: 32, top: 0, bottom: 0, width: 6, background: "#c81e2b" }} />
        <div style={{ color: "#fcfcf9", fontSize: 110, fontWeight: 700 }}>$</div>
      </div>
    ),
    { ...size }
  );
}
