import { render, screen } from '@testing-library/react'
import config from '@web/config'
import BlogPage from './page'

describe('Blog', () => {
  it('renders a heading', () => {
    // eslint-disable-next-line no-console
    console.log('appURL', config.siteUrl)

    render(<BlogPage />)

    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
  })
})
