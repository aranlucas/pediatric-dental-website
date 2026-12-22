/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // With one root layout per language, the 404 page needs a root of its own.
  experimental: { globalNotFound: true },
  images: {
    // Images are encoded ahead of time by `pnpm images`, so the on-demand
    // optimizer endpoint (/_next/image) stays switched off.
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'",
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // File names carry the width, not a hash, so cache for a week rather than forever.
        source: '/art/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
    ]
  },
}

export default nextConfig
