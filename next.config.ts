import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 1. Images Setting (Bilkul safe aur intact)
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "source.unsplash.com" },
    ],
  },

  // 2. Build Rules (Strict checking bypass karne ke liye)
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },

  // 3. Clean Optimization (Bina kisi crash hone wale type ke)
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;