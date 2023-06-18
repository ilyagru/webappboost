const baseConfig = require('./index')

module.exports = {
  root: true,
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'airbnb-base',
    'turbo',
    'prettier'
  ],
  ignorePatterns: ['src/**/*js', 'src/**/*d.ts', 'src/**/*d.ts.map'],
  env: {
    ...baseConfig.env
  },
  parserOptions: {
    ...baseConfig.parserOptions
  },
  plugins: ['@typescript-eslint', 'jest'],
  parser: '@typescript-eslint/parser',
  settings: {
    'import/resolver': {
      typescript: {
        alwaysTryTypes: true
      }
    }
  },
  rules: {
    ...baseConfig.rules
  }
}
