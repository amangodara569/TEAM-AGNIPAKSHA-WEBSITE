import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generate default Open Graph and Twitter card image onpure OLED black.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          backgroundColor: "#000000",
          color: "#ffffff",
          border: "1px solid #262626",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: "0.24em", color: "#a1a1aa" }}>
          AGNIPAKSHA · OFFICIAL WEBSITE
        </div>
        <div style={{ fontSize: 64, marginTop: 20, letterSpacing: "0.06em" }}>
          STUDENT ROCKETRY TEAM
        </div>
      </div>
    ),
    size
  );
}
