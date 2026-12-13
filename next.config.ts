import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/Arcana" : "";

const nextConfig: NextConfig = {
  output: isProd ? "export" : undefined,
  basePath: basePath || undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "github.com",
      },
    ],
  },
  ...(!isProd
    ? {
        async redirects() {
          return [
            {
              source: "/keystat",
              destination: "/keystatic",
              permanent: false,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
