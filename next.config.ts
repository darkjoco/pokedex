import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      new URL(
        'https://raw.githubusercontent.com/**'
      ),
      new URL(
        'https://media.baamboozle.com/**'
      ),
      new URL(
        'https://to-pokedex.netlify.app/**'
      ),
    ],
  },
};

export default nextConfig;
