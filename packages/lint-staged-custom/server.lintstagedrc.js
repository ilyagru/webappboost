module.exports = {
  '**/*.ts': ['tsc --noEmit'],
  '**/*.{js,ts}': ['eslint --fix']
}
