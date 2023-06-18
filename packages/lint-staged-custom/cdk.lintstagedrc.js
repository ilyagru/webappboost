module.exports = {
  '**/*.ts': () => ['pnpm typecheck'],
  '**/*.{js,ts}': ['eslint . --fix']
}
