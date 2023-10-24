// Optional: configure or set up a testing framework before each test.
// If you delete this file, remove `setupFilesAfterEnv` from `jest.config.js`

// Used for __tests__/testing-library.js
// Learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom'

// Mocks
import './__mocks__/next/dynamic'

import { loadEnvConfig } from '@next/env'

const loadTestEnv = async () => {
  const projectDir = process.cwd()
  loadEnvConfig(projectDir)
}

export default loadTestEnv
