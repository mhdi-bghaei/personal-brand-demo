import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/personal-brand-demo",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;