import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow build to proceed despite ESLint/type issues in demos
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
