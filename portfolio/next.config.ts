import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // 90 = wyższa jakość dla zdjęcia w hero
    qualities: [75, 90],
  },
};

export default nextConfig;
