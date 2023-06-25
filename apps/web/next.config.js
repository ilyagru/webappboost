const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true'
})

/** @type {import('next').NextConfig} */
module.exports = withBundleAnalyzer({
  reactStrictMode: true,
  swcMinify: true,
  transpilePackages: ['ui', '@nextcdkturborepo/tailwind-config-custom'],
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production'
  },
  // output: 'standalone',
  experimental: {
    isrMemoryCacheSize: 0
  }
})
