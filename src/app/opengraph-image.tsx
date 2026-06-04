import { ImageResponse } from "next/og";

import { SEO, SITE_NAME } from "@/lib/constants";

export const runtime = "edge";
export const alt = SEO.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0F172A 0%, #1E2937 50%, #312e81 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          <span style={{ color: "#34d399" }}>Best</span>
          <span style={{ color: "#f8fafc" }}>Agent.</span>
          <span style={{ color: "#22d3ee" }}>Now</span>
        </div>
        <p
          style={{
            marginTop: 24,
            fontSize: 32,
            color: "#94a3b8",
            maxWidth: 800,
            textAlign: "center",
          }}
        >
          Premium AI Agent Domain For Sale
        </p>
        <div
          style={{
            marginTop: 40,
            display: "flex",
            padding: "12px 32px",
            borderRadius: 999,
            background: "linear-gradient(90deg, #4F46E5, #7C3AED)",
            color: "#fff",
            fontSize: 24,
            fontWeight: 600,
          }}
        >
          {SITE_NAME}
        </div>
      </div>
    ),
    { ...size },
  );
}
