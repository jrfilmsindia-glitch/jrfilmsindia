import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/our-work', destination: '/explore', permanent: true },
      { source: '/our-work/:path*', destination: '/explore', permanent: true },
      { source: '/browse', destination: '/explore', permanent: true },
      { source: '/songs', destination: '/music', permanent: true },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
