const baseConfig = require('@nextcdkturborepo/tailwind-config-custom')

/** @type {import('tailwindcss').Config} */
module.exports = {
  ...baseConfig,
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}']
}
