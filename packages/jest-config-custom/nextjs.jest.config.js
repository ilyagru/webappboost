// Add any custom config to be passed to Jest
/** @type {import('jest').Config} */
module.exports = {
  // Add more setup options before each test is run
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js', 'dotenv/config'],
  testEnvironment: 'jest-environment-jsdom'
}
