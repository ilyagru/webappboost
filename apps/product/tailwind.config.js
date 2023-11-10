const baseConfig = require('@webappboost/tailwind-config-custom')

/** @type {import('tailwindcss').Config} */
module.exports = {
  ...baseConfig,
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './nextra.config.tsx',
    // It is necessary to apply styles from `ui`.
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}'
  ]
}
