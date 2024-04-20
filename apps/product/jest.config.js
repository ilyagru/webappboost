const nextJest = require('next/jest')

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment.
  dir: './'
})

// Add any custom config to be passed to Jest
/** @type {import('jest').Config} */
const config = require('@webappboost/jest-config-custom/nextjs.jest.config')

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async.
module.exports = createJestConfig({
  ...config,
  setupFilesAfterEnv: [
    '<rootDir>/jest.setup.js',
    '@webappboost/analytics/jest.setup.js',
    '@webappboost/payments/jest.setup.js'
  ],
  // For mocking local modules, add mapping here.
  // Github issue: https://github.com/jestjs/jest/issues/12944
  moduleNameMapper: {
    '@product/lib/cms': '<rootDir>/src/lib/cms',
    '@product/lib/emails': '<rootDir>/src/lib/emails'
  }
})
