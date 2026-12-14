import type { NextConfig } from "next";

/**
 * Tailwind CSS runs through the Turbopack loader in this project.
 * Next.js 16 uses Turbopack for both `next dev` and `next build` by default,
 * so no PostCSS configuration is required.
 */
const nextConfig: NextConfig = {
  /**
   * The repository root already provides project-wide agent instructions
   * (`AGENTS.md`). Turn off Next.js' generated agent files so this app does not
   * create a second, competing instruction file.
   */
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
