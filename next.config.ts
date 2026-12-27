import type { NextConfig } from "next";

// The statically rendered App Router embeds its hydration data in inline scripts.
const policy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: {
    localPatterns: [
      { pathname: "/*.webp", search: "" },
      { pathname: "/*.png", search: "" },
    ],
  },
  async rewrites() {
    return ["work", "about", "experience", "contact"].map((section) => ({
      source: "/" + section,
      destination: "/",
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          ...(process.env.NODE_ENV === "production"
            ? [{ key: "Content-Security-Policy", value: policy }]
            : []),
        ],
      },
    ];
  },
};
export default config;
