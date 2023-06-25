module.exports = {
  trailingComma: 'none',
  tabWidth: 2,
  useTabs: false,
  semi: false,
  singleQuote: true,
  bracketSameLine: false,
  arrowParens: 'always',
  plugins: [
    'prettier-plugin-packagejson',
    require('prettier-plugin-tailwindcss')
  ],
  tailwindFunctions: ['cva', 'clsx', 'cn', 'tw']
}
