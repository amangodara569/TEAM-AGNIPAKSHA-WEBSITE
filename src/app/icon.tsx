import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Generate 32x32 app favicon on pure OLED black with accent mark.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#000000",
          color: "#ff7a1a",
          fontSize: 18,
          fontWeight: 700,
          border: "1px solid #262626",
        }}
      >
        A
      </div>
    ),
    size
  );
}
