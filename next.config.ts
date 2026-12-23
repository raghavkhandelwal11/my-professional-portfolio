import type { NextConfig } from "next";

// The whole site is static files, so it can be hosted anywhere.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
