import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export so the Vercel project can deploy the repo with a
     buildCommand + outputDirectory, matching the crumb-melt pattern. */
  output: "export",
  images: {
    /* Remote Unsplash images are plain <img> tags in this demo; keep the
       optimizer off for a clean static export. */
    unoptimized: true,
  },
};

export default nextConfig;
