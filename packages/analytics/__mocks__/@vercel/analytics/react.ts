jest.mock('@vercel/analytics/react', () => ({
  Analytics: () => jest.fn()
}))
