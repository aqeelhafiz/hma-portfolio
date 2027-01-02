/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  devIndicators: {
    buildActivity: false,
    appIsrStatus: false,
  },
  // The default vercel.app production address serves the same site as
  // www.hma.solutions. Send it permanently (308) to the real domain, keeping
  // the path and query string. Preview deployments use other hostnames, so
  // they are not affected.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'hma-portfolio-five.vercel.app' }],
        destination: 'https://www.hma.solutions/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
