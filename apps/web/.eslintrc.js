require('@rushstack/eslint-patch/modern-module-resolution')

module.exports = {
  root: true,
  extends: ['next/core-web-vitals', 'custom/nextjs.eslintrc'],
  parserOptions: {
    tsconfigRootDir: __dirname
  }
}
