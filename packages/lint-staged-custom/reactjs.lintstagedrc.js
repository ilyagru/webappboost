module.exports = {
  // Use bash to use TypeScript cli with tsconfig.
  // GitHub issue: https://github.com/lint-staged/lint-staged/issues/468#issuecomment-605102567
  '**/*.(ts|tsx)': () => ['bash -c tsc --noEmit'],
  '**/*.(js|jsx|ts|tsx)': ['eslint --fix']
}
