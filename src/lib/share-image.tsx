import { ImageResponse } from "next/og";

export const shareImageSize = { width: 1200, height: 630 };

/** The picture shown when a page is shared on WhatsApp, Facebook, LinkedIn or X. */
export function shareImage(title: string, label = "Bilal Ahmed, full-stack developer") {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#10182b",
          color: "white",
          borderLeft: "24px solid #5b7cff",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#b9c4e6" }}>{label}</div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.12 }}>
          {title}
        </div>
      </div>
    ),
    shareImageSize,
  );
}
