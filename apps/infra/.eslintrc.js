require('@rushstack/eslint-patch/modern-module-resolution')

module.exports = {
  root: true,
  extends: ['@nextcdkturborepo/custom/server.eslintrc'],
  parserOptions: {
    tsconfigRootDir: __dirname
  }
}
