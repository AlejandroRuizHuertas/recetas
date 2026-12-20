import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  experimental: {
    serverActions: {
      // Las fotos se suben desde el formulario de receta.
      bodySizeLimit: "12mb",
    },
  },
};

export default nextConfig;
