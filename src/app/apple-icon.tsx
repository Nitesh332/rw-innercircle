import { ImageResponse } from "next/og";

// Home-screen icon for iPhone / iPad ("Add to Home Screen").
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0e0f11",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 136,
            height: 136,
            borderRadius: 999,
            border: "7px solid #3a3d43",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 999,
              border: "7px solid #a19f98",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 36, height: 36, borderRadius: 999, background: "#d9a441" }} />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
