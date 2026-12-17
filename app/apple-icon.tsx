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
          alignItems: "center",
          justifyContent: "center",
          background: "#3b2b20",
          color: "#f6ecd8",
          fontSize: 110,
          fontWeight: 700,
        }}
      >
        $
      </div>
    ),
    { ...size }
  );
}
