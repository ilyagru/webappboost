module.exports = {
  // Use bash to use TypeScript cli with tsconfig.
  // GitHub issue: https://github.com/lint-staged/lint-staged/issues/468#issuecomment-605102567
  '**/*.ts': ['bash -c tsc --noEmit'],
  '**/*.{js,ts}': ['eslint --fix']
}
