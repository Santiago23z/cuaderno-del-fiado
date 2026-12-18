import { ImageResponse } from "next/og";

// Simulates the sign's black outline + blue drop shadow with layered copies
// of the same glyph (Satori/ImageResponse has no text-stroke/text-shadow
// support), on a flat yellow background like a hand-painted tienda sign.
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
          background: "#FFCC00",
        }}
      >
        {[
          [-10, 0],
          [10, 0],
          [0, -10],
          [0, 10],
        ].map(([dx, dy]) => (
          <div
            key={`${dx}-${dy}`}
            style={{
              position: "absolute",
              display: "flex",
              color: "#000000",
              fontSize: 300,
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
            fontSize: 300,
            fontWeight: 700,
            transform: "translate(18px, 18px)",
          }}
        >
          $
        </div>
        <div style={{ position: "relative", display: "flex", color: "#D7261E", fontSize: 300, fontWeight: 700 }}>
          $
        </div>
      </div>
    ),
    { width: 512, height: 512 }
  );
}
