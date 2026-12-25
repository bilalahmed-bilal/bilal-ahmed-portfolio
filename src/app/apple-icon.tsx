import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2746d8",
          color: "white",
          fontSize: 80,
          fontWeight: 700,
        }}
      >
        BA
      </div>
    ),
    size,
  );
}
