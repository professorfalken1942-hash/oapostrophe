import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old routes from the previous site, kept working.
  async redirects() {
    return [
      { source: "/splash", destination: "/", permanent: true },
      { source: "/coming-soon", destination: "/", permanent: true },
      { source: "/int", destination: "/", permanent: true },
      { source: "/journal", destination: "/", permanent: false },
      { source: "/journal/:slug*", destination: "/", permanent: false },
      { source: "/studio/:path*", destination: "/", permanent: false },
    ];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
};

export default nextConfig;
