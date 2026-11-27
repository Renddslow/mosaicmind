import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // The site is fully static; Tina edits content at author time, not request time.
  output: 'export',
  images: { unoptimized: true },
}

export default nextConfig
