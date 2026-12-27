import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#f2f0e9",
        color: "#191a18",
        padding: "68px",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 38,
          borderBottom: "2px solid #191a18",
          paddingBottom: 24,
        }}
      >
        {profile.name} / Backend Developer
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 116,
          letterSpacing: "-6px",
          lineHeight: 1,
          flexDirection: "column",
        }}
      >
        Built beneath<span style={{ color: "#a82b25" }}>the surface.</span>
      </div>
      <div style={{ display: "flex", fontSize: 34 }}>
        Java · Spring Boot · REST APIs · PostgreSQL
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
