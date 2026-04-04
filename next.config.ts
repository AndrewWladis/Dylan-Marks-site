import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.foxtv.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
