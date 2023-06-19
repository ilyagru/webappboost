require('@rushstack/eslint-patch/modern-module-resolution')

module.exports = {
  root: true,
  extends: ['next/core-web-vitals', '@nextcdkturborepo/custom/nextjs.eslintrc'],
  parserOptions: {
    tsconfigRootDir: __dirname
  }
}
