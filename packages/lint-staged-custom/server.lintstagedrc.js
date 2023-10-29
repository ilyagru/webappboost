module.exports = {
  '**/*.ts': ['bash -c tsc --noEmit'],
  '**/*.{js,ts}': ['eslint --fix']
}
