jest.mock('next-sanity', () => ({
  __esModule: true,
  createClient: () => ({
    fetch: jest.fn()
  })
}))
