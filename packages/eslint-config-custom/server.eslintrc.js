const baseConfig = require('./base.eslintrc')

module.exports = {
  root: true,
  extends: [...baseConfig.extends, 'airbnb-base', 'turbo', 'prettier'],
  ignorePatterns: ['src/**/*js', 'src/**/*d.ts', 'src/**/*d.ts.map', 'cdk.out'],
  env: {
    ...baseConfig.env
  },
  parserOptions: {
    ...baseConfig.parserOptions
  },
  plugins: [...baseConfig.plugins],
  rules: {
    ...baseConfig.rules
  },
  parser: baseConfig.parser,
  settings: {
    'import/resolver': {
      typescript: {
        alwaysTryTypes: true
      }
    }
  }
}
