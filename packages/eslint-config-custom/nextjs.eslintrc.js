const baseConfig = require('./index')

module.exports = {
  extends: ['airbnb', 'airbnb/hooks', 'next', 'turbo', 'prettier'],
  parserOptions: {
    ...baseConfig.parserOptions
  },
  env: {
    ...baseConfig.env
  },
  plugins: ['jest'],
  rules: {
    ...baseConfig.rules,
    // project
    'no-unused-vars': 'warn',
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
