import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.yousan-nim.com" }],
        destination: "https://yousan-nim.com/:path*",
        permanent: true,
      },
      { source: "/blogs/:path*", destination: "/work", permanent: true },
      { source: "/yourEnergy", destination: "/work", permanent: true },
      { source: "/cv/:path*", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
