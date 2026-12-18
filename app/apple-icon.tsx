import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Simulates the sign's black outline + blue drop shadow with layered copies
// of the same glyph (Satori/ImageResponse has no text-stroke/text-shadow
// support), on a flat yellow background like a hand-painted tienda sign.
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
          background: "#FFCC00",
        }}
      >
        {[
          [-4, 0],
          [4, 0],
          [0, -4],
          [0, 4],
        ].map(([dx, dy]) => (
          <div
            key={`${dx}-${dy}`}
            style={{
              position: "absolute",
              display: "flex",
              color: "#000000",
              fontSize: 110,
              fontWeight: 700,
              transform: `translate(${dx}px, ${dy}px)`,
            }}
          >
            $
          </div>
        ))}
        <div
          style={{
            position: "absolute",
            display: "flex",
            color: "#1F4FB8",
            fontSize: 110,
            fontWeight: 700,
            transform: "translate(8px, 8px)",
          }}
        >
          $
        </div>
        <div style={{ position: "relative", display: "flex", color: "#D7261E", fontSize: 110, fontWeight: 700 }}>
          $
        </div>
      </div>
    ),
    { ...size }
  );
}
