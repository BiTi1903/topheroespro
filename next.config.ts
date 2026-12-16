import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/videos/co-thu-impact/:name.m3u8", headers: [{ key: "Content-Type", value: "application/vnd.apple.mpegurl" }] },
      { source: "/videos/co-thu-impact/:name.m4s", headers: [{ key: "Content-Type", value: "video/iso.segment" }] },
    ];
  },
  async redirects() {
    return [
      { source: "/tra-cuu", destination: "/cong-cu", permanent: true },
      { source: "/tra-cuu/trang-bi", destination: "/cong-cu/trang-bi", permanent: true },
      { source: "/tra-cuu/lau-dai", destination: "/cong-cu/phao-dai", permanent: true },
    ];
  },
};

export default nextConfig;
