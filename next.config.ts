import type { NextConfig } from "next";

// Phase 1 ships only public pages, so the site is exported as static files
// and served free from Render's CDN. Phase 2 (accounts) switches to a server build.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
