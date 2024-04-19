// Optional: configure or set up a testing framework before each test.
// If you delete this file, remove `setupFilesAfterEnv` from `jest.config.js`

// Used for __tests__/testing-library.js
// Learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom'

// Mocks
import './__mocks__/next/dynamic'
import './__mocks__/next-sanity'
import './__mocks__/next-intl'

jest.mock('@product/lib/cms', () => ({
  fetchBlogPosts: () =>
    Promise.resolve([
      {
        id: '123',
        publishedAt: '2023-10-03T21:00:24+0000',
        title: 'Sample Post',
        slug: { current: 'sample-post' },
        summary: 'Some summary',
        cover: null,
        content: []
      }
    ]),
  fetchBlogPostBySlug: () =>
    Promise.resolve({
      id: '123',
      publishedAt: '2023-10-03T21:00:24+0000',
      title: 'Test Post',
      slug: { current: 'test-post' },
      summary: 'Some summary',
      cover: null,
      content: []
    })
}))

jest.mock('@product/lib/emails', () => ({
  sendgridClient: jest.fn().mockImplementation(() => ({})),
  sendgridEmailClient: jest.fn().mockImplementation(() => ({}))
}))
