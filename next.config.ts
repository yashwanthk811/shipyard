import type { NextConfig } from "next";

const basePath = process.env.NODE_ENV === "production" ? "/shipyard" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  cacheComponents: false,
  partialPrefetching: false,
  images: { unoptimized: true },
};

export default nextConfig;
