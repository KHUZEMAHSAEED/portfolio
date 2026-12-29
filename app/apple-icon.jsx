import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen icon for iOS — same mark as the header and favicon.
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
          backgroundColor: "#5A1526",
          color: "#F6ECED",
          fontSize: 72,
          fontWeight: 600,
          fontFamily: "sans-serif",
        }}
      >
        KS
      </div>
    ),
    { ...size }
  );
}
