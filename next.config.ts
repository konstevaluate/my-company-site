import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Smaller self-contained output for servers (copy .next/static + public — see deploy docs)
  output: "standalone",
};

export default nextConfig;
