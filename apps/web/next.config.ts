import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@wasi/shared", "@wasi/db-types"],
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
