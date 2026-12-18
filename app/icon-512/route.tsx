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
        <div style={{ position: "absolute", left: 90, top: 0, bottom: 0, width: 16, background: "#c81e2b" }} />
        <div style={{ color: "#fcfcf9", fontSize: 320, fontWeight: 700 }}>$</div>
      </div>
    ),
    { width: 512, height: 512 }
  );
}
