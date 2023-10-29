require('@rushstack/eslint-patch/modern-module-resolution')

module.exports = {
  root: true,
  extends: ['@webappboost/custom/server.eslintrc'],
  parserOptions: {
    tsconfigRootDir: __dirname
  }
}
