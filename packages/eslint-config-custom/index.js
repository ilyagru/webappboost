module.exports = {
  root: true,
  extends: ['turbo', 'prettier'],
  env: {
    'jest/globals': true
  },
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  plugins: ['jest'],
  rules: {
    // project
    'turbo/no-undeclared-env-vars': 'error',
    'prefer-const': 'error',
    'import/prefer-default-export': 'off',
    'no-console': 'warn',
    'no-new': 'off',
    'import/extensions': ['error', 'never'],
    'import/no-extraneous-dependencies': 'off',
    // jest
    'jest/no-disabled-tests': 'warn',
    'jest/no-focused-tests': 'error',
    'jest/no-identical-title': 'error',
    'jest/prefer-to-have-length': 'warn',
    'jest/valid-expect': 'error'
  }
}
