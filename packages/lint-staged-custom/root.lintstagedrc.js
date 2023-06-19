module.exports = {
  '**/*.{js,jsx,ts,tsx,mjs,md,html,css,json,graphql}': ['pnpm format'],
  '*': ['pnpm secretlint']
}
