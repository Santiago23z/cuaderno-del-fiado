import { ImageResponse } from "next/og";

export async function GET() {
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
        <div style={{ position: "absolute", left: 34, top: 0, bottom: 0, width: 6, background: "#c81e2b" }} />
        <div style={{ color: "#fcfcf9", fontSize: 120, fontWeight: 700 }}>$</div>
      </div>
    ),
    { width: 192, height: 192 }
  );
}
