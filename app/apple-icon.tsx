import { ImageResponse } from "next/og";

// Generated Apple touch icon (code, not a binary asset, so it ships in the
// repo like every other file — a static apple-icon.png was dropped by the
// snapshot push route and 404'd in production).
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const LEAF =
  "M50 95 L50 68 L31 74 L35 62 L16 64 L23 53 L8 44 L21 41 L15 29 L31 33 L33 20 L44 30 L50 9 L56 30 L67 20 L69 33 L85 29 L79 41 L92 44 L77 53 L84 64 L65 62 L69 74 Z";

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
          background: "#C8392B",
        }}
      >
        <svg width="130" height="130" viewBox="0 0 100 100">
          <path d={LEAF} fill="#ffffff" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
