// Workaround for https://github.com/eslint/eslint/issues/3458.
require('@rushstack/eslint-patch/modern-module-resolution')

module.exports = {
  root: true,
  extends: ['@webappboost/custom/server.eslintrc'],
  parserOptions: {
    tsconfigRootDir: __dirname
  }
}
