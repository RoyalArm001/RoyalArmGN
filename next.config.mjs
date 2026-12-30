/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["mysql2"],
  // Keep build workers low for shared cPanel / CloudLinux LVE process & RAM limits
  experimental: {
    cpus: 1,
    workerThreads: false,
  },
  // TypeScript 7 (Go) spawns 35+ OS threads which hits CloudLinux nproc limits on cPanel.
  // Run full type-check in CI/local dev (`npx tsc --noEmit`), and skip only when building on cPanel.
  typescript: {
    ignoreBuildErrors: process.env.CPANEL_SKIP_TYPECHECK === "1",
  },
  allowedDevOrigins: [
    "gen.royalarm.uk",
    "localhost",
    "127.0.0.1",
    ...(process.env.DEV_TUNNEL_HOSTS || "").split(",").map((h) => h.trim()).filter(Boolean),
  ],
  webpack(config) {
    config.module.rules.push({
      test: /\.html$/,
      type: "asset/source",
    });
    return config;
  },
  async headers() {
    return [
      {
        source: "/gen/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/gen/" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/gen/assets/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/gen/assets/dist/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/gen/assets/data/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, private" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/gen/img/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/api/gen/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, private" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
};

export default nextConfig;
