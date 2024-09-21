module.exports = {
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended'],
  env: {
    'jest/globals': true,
    es2020: true
  },
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint', 'jest'],
  rules: {
    // project
    'turbo/no-undeclared-env-vars': 'error',
    'prefer-const': 'error',
    'import/prefer-default-export': 'off',
    'no-console': 'warn',
    'no-shadow': 'off',
    'no-unused-vars': 'off',
    'no-new': 'off',
    'import/extensions': ['error', 'never'],
    'import/no-extraneous-dependencies': 'off',
    // typescript
    '@typescript-eslint/no-shadow': ['warn'],
    '@typescript-eslint/no-unused-vars': ['warn'],
    '@typescript-eslint/no-var-requires': 'off',
    '@typescript-eslint/no-require-imports': 'off',
    // jest
    'jest/no-disabled-tests': 'warn',
    'jest/no-focused-tests': 'error',
    'jest/no-identical-title': 'error',
    'jest/prefer-to-have-length': 'warn',
    'jest/valid-expect': 'error'
  }
}
