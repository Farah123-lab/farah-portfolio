import type { NextConfig } from "next";

/*
  GITHUB_PAGES=true builds a plain static copy of the site for GitHub Pages,
  served at https://farah123-lab.github.io/farah-portfolio.
  Without it (on Vercel or `npm run dev`) the site works as normal.
*/
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isGithubPages && {
    output: "export",
    basePath: "/farah-portfolio",
    images: { unoptimized: true },
  }),
};

export default nextConfig;
