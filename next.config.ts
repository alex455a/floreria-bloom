import type { NextConfig } from "next";

// Static export so the site can be served from GitHub Pages.
// BASE_PATH is set by the GitHub Actions workflow (e.g. "/floreria-bloom").
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
