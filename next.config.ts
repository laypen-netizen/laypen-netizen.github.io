import type { NextConfig } from "next";

const isGitHubPagesBuild = process.env.GITHUB_PAGES_BUILD === "1";

const nextConfig: NextConfig = {
  output: isGitHubPagesBuild ? "export" : undefined,
  trailingSlash: isGitHubPagesBuild,
  images: isGitHubPagesBuild ? { unoptimized: true } : undefined,
  typescript: {
    tsconfigPath: isGitHubPagesBuild ? "./tsconfig.pages.json" : "./tsconfig.json",
  },
};

export default nextConfig;
