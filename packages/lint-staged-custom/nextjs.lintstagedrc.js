// See https://nextjs.org/docs/basic-features/eslint#lint-staged for details

const path = require('path')

const buildEslintCommand = (filenames) =>
  `next lint --fix --file ${filenames
    .map((f) => path.relative(process.cwd(), f))
    .join(' --file ')}`

module.exports = {
  // Use bash to use TypeScript cli with tsconfig.
  // GitHub issue: https://github.com/lint-staged/lint-staged/issues/468#issuecomment-605102567
  '**/*.(ts|tsx)': () => ['bash -c tsc --noEmit'],
  '**/*.(js|jsx|ts|tsx)': [buildEslintCommand]
}
