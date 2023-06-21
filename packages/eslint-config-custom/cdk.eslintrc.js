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
  ignorePatterns: ['src/**/*js', 'src/**/*d.ts', 'src/**/*d.ts.map', 'cdk.out'],
  env: {
    ...baseConfig.env
  },
  parserOptions: {
    ...baseConfig.parserOptions
  },
  plugins: ['@typescript-eslint', 'jest'],
  rules: {
    ...baseConfig.rules,
    // project
    'no-unused-vars': 'off'
  },
  parser: '@typescript-eslint/parser',
  settings: {
    'import/resolver': {
      typescript: {
        alwaysTryTypes: true
      }
    }
  }
}
