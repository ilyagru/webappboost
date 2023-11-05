require('@rushstack/eslint-patch/modern-module-resolution')

module.exports = {
  root: true,
  extends: [
    '@sanity/eslint-config-studio',
    '@webappboost/custom/nextjs.eslintrc'
  ],
  parserOptions: {
    tsconfigRootDir: __dirname
  }
}
