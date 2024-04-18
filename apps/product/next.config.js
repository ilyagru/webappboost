// Learn more: https://nextjs.org/docs/app/building-your-application/optimizing/bundle-analyzer
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true'
})

// Learn more: https://web.dev/explore/progressive-web-apps
const withPWA = require('@ducanh2912/next-pwa').default({
  dest: 'public',
  disable: process.env.NODE_ENV !== 'production'
})

/** @type {import('nextra').NextraConfig} */
const withNextra = require('nextra')({
  theme: 'nextra-theme-docs',
  themeConfig: './nextra.config.tsx'
})

// Learn more: https://next-intl-docs.vercel.app/docs/getting-started
const withNextIntl = require('next-intl/plugin')('./src/lib/intl.ts')

/** @type {import('next').NextConfig} */
module.exports = () => {
  const plugins = [withBundleAnalyzer, withPWA, withNextra, withNextIntl]

  return plugins.reduce((acc, next) => next(acc), {
    reactStrictMode: true,
    swcMinify: true,
    transpilePackages: [
      '@webappboost/ui',
      '@webappboost/emails',
      '@webappboost/analytics',
      '@webappboost/cms',
      '@webappboost/intl',
      '@webappboost/tailwind-config-custom'
    ],
    compiler: {
      removeConsole: process.env.NODE_ENV === 'production'
    },
    images: {
      contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
      remotePatterns: [{ hostname: 'cdn.sanity.io' }]
    },
    // If using the stadalone mode, make sure to set HOSTNAME and KEEP_ALIVE_TIMEOUT env variables.
    // output: 'standalone',
    poweredByHeader: false,
    async redirects() {
      return [
        {
          source: '/docs',
          destination: '/docs/introduction',
          permanent: true
        }
      ]
    },

    // Validate security headers: https://securityheaders.com
    // Validate Content-Security-Policy: https://csp-evaluator.withgoogle.com/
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
            },
            // upgrade-insecure-requests redirects to https://localhost locally in Safari,
            // so it should be enabled only in Production.
            {
              key: 'Content-Security-Policy',
              value:
                process.env.NODE_ENV === 'production'
                  ? 'upgrade-insecure-requests'
                  : ''
            }
          ]
        }
      ]
    }
  })
}
