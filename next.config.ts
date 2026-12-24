import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.cdninstagram.com",
      },
      {
        protocol: "https",
        hostname: "*.fbcdn.net",
      },
      {
        protocol: "https",
        hostname: "scontent*.cdninstagram.com",
      },
    ],
  },
  async headers() {
    return [
      {
        // Basic hardening for every response. No CSP here: PostHog, the Meta Pixel and Vercel
        // analytics load third-party scripts, and a wrong policy would silently break them.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  turbopack: {
    root: __dirname,
  },
  experimental: {
    // A corrupted on-disk dev cache made Turbopack spawn 150+ Node workers and exhaust RAM and disk.
    turbopackFileSystemCacheForDev: false,
  },
  async redirects() {
    return [
      // Blog article renamed to its SEO address (Dec 2026)
      {
        source: "/blog/women-pretend-phone",
        destination: "/blog/why-women-pretend-to-be-on-the-phone-walking-alone",
        permanent: true,
      },
      {
        source: "/resources/women-pretend-phone",
        destination: "/resources/why-women-pretend-to-be-on-the-phone-walking-alone",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/products/on-me-pepper-spray",
        destination: "https://shop.nazrco.in/products/on-me-spray",
        permanent: true,
      },
      {
        source: "/products/on-me-spray",
        destination: "https://shop.nazrco.in/products/on-me-spray",
        permanent: true,
      },
      {
        source: "/products/sip-check",
        destination: "https://shop.nazrco.in/products/sip-check",
        permanent: true,
      },
      {
        source: "/products/bundle",
        destination: "https://shop.nazrco.in/products/bundle",
        permanent: true,
      },
      {
        source: "/products/:path*",
        destination: "https://shop.nazrco.in/products/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
