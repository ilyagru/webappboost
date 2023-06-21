module.exports = {
  '**/*.ts': ['tsc-files --noEmit'],
  '**/*.{js,ts}': ['eslint --fix']
}
