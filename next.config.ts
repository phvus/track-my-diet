import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typescript: {
    // Type safety is verified explicitly with `npm run typecheck`.
    ignoreBuildErrors: true,
  },
}

export default nextConfig
