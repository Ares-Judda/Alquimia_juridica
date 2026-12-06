import type { NextConfig } from "next";
import { getSecurityHeaders } from "./src/config/security-headers";

const nextConfig: NextConfig = {

  // Conserva la navegación parcial y el cargador Tailwind de la versión instalada.
  cacheComponents: true,
  poweredByHeader: false,
  partialPrefetching: true,
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: getSecurityHeaders(),
      },
    ];
  },
};

export default nextConfig;
