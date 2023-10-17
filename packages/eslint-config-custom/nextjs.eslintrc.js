const baseConfig = require('./base.eslintrc')

module.exports = {
  extends: [
    ...baseConfig.extends,
    'airbnb',
    'airbnb/hooks',
    'next',
    'turbo',
    'prettier'
  ],
  parserOptions: {
    ...baseConfig.parserOptions
  },
  env: {
    ...baseConfig.env
  },
  plugins: [...baseConfig.plugins],
  parser: baseConfig.parser,
  rules: {
    ...baseConfig.rules,
    // next
    '@next/next/no-html-link-for-pages': 'off',
    // react
    'react-hooks/exhaustive-deps': 'error',
    'react/jsx-filename-extension': ['error', { extensions: ['.tsx'] }],
    'react/jsx-props-no-spreading': 'off',
    'react/require-default-props': 'off'
  },
  // GitHub issue: https://github.com/vercel/next.js/issues/40687
  // StackOverflow issue: https://stackoverflow.com/questions/68163385/parsing-error-cannot-find-module-next-babel/70421220
  overrides: [
    {
      // Adapt to your needs (e.g. some might want to only override "next.config.js")
      files: ['*.js'],
      // This is the default parser of ESLint
      parser: 'espree',
      parserOptions: {
        ecmaVersion: 2020
      }
    }
  ]
}
