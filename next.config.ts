import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export so the Vercel project can deploy the repo with a
     buildCommand + outputDirectory, matching the crumb-melt pattern. */
  output: "export",
  /* GitHub Pages serves this repo from the /ivans-collision/ subpath, so a
     Pages build needs basePath set. Vercel serves from the root, so the
     default is no basePath. Build the Pages variant with:
     GH_PAGES=1 npm run build */
  basePath: process.env.GH_PAGES ? "/ivans-collision" : "",
  images: {
    /* Remote Unsplash images are plain <img> tags in this demo; keep the
       optimizer off for a clean static export. */
    unoptimized: true,
  },
};

export default nextConfig;
