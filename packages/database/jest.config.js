/** @type {import('jest').Config} */
const config = require('@webappboost/jest-config-custom/server.jest.config')

// Add any custom config to be passed to Jest.
/** @type {import('jest').Config} */
module.exports = {
  ...config,
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js']
}
