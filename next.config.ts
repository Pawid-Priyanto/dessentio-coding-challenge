import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "strapi.monis.rent",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "fantech.id",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "premiumlevella.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.mpmhondajatim.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn11.bigcommerce.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "media.dekoruma.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "momotor.id",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;