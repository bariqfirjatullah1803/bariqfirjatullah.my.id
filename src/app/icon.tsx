import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 48, height: 48 };
export const contentType = "image/png";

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
          background: "#156570",
          color: "#ffffff",
          fontSize: "28px",
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          borderRadius: "10px",
        }}
      >
        B
      </div>
    ),
    { ...size },
  );
}
