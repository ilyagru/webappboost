const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true'
})

// The package hasn't been updated to Next.js v13. The plugin is disabled for now.
// https://github.com/shadowwalker/next-pwa/issues/424
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: true,
  register: false
})

/** @type {import('next').NextConfig} */
module.exports = () => {
  const plugins = [withBundleAnalyzer, withPWA]

  return plugins.reduce((acc, next) => next(acc), {
    reactStrictMode: true,
    swcMinify: true,
    transpilePackages: ['ui', '@nextcdkturborepo/tailwind-config-custom'],
    compiler: {
      removeConsole: process.env.NODE_ENV === 'production'
    },
    // if using the stadalone mode, make sure to set HOSTNAME and KEEP_ALIVE_TIMEOUT env variables.
    // output: 'standalone',
    experimental: {
      isrMemoryCacheSize: 0
    },
    poweredByHeader: false,
    async headers() {
      return [
        {
          source: '/:path*',
          headers: [
            {
              key: 'X-DNS-Prefetch-Control',
              value: 'on'
            },
            {
              key: 'Strict-Transport-Security',
              value: 'max-age=63072000; includeSubDomains; preload'
            },
            {
              key: 'X-XSS-Protection',
              value: '1; mode=block'
            },
            {
              key: 'X-Frame-Options',
              value: 'DENY'
            },
            {
              key: 'X-Content-Type-Options',
              value: 'nosniff'
            },
            {
              key: 'Referrer-Policy',
              value: 'strict-origin-when-cross-origin'
            },
            {
              key: 'Permissions-Policy',
              value:
                'camera=(), microphone=(), geolocation=(), browsing-topics=(), battery=(self)'
            }
            // Content-Security-Policy should be enabled in Production.
            // ...(process.env.NODE_ENV === 'production'
            //   ? [
            //       {
            //         key: 'Content-Security-Policy',
            //         value: 'upgrade-insecure-requests'
            //       }
            //     ]
            //   : [])
          ]
        }
      ]
    }
  })
}
