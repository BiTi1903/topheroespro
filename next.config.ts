import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/tra-cuu", destination: "/cong-cu", permanent: true },
      { source: "/tra-cuu/trang-bi", destination: "/cong-cu/trang-bi", permanent: true },
      { source: "/tra-cuu/lau-dai", destination: "/cong-cu/phao-dai", permanent: true },
    ];
  },
};

export default nextConfig;
