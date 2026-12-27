import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The server gets only the files it runs, without npm packages for the build (see Dockerfile)
  output: "standalone",
  // In GitHub Actions a parallel job checks the types
  typescript: { ignoreBuildErrors: process.env.SKIP_TYPE_CHECK === "1" },
  // The wall is the first view of the list since 2026-12-27
  redirects: async () =>
    ["/wall", "/pokemon/wall"].map((source) => ({ source, destination: "/pokemon", permanent: true })),
  images: {
    // Pictures of Pokemon do not change: keep the resized copies for a month
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/PokeAPI/sprites/**",
      },
      {
        protocol: "https",
        hostname: "play.pokemonshowdown.com",
        pathname: "/sprites/**",
      },
    ],
  },
};

export default nextConfig;
