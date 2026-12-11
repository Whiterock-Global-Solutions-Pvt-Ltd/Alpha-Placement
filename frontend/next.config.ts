import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // Job photos and flyers are uploaded through a form (server action). Default limit is 1 MB;
    // Django accepts images up to 5 MB, plus room for the rest of the form.
    serverActions: { bodySizeLimit: "6mb" },
  },
  images: {
    // Smaller modern formats for every <Image>; the browser picks the first it supports.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    return [
      { source: "/:path*", headers: security },
      // Logged-in pages must never be stored by shared caches.
      { source: "/(admin|employee|employer)/:path*", headers: [{ key: "Cache-Control", value: "private, no-store" }] },
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
    ];
  },
};

export default nextConfig;
