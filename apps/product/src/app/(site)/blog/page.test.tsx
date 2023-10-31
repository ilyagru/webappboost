import { render, screen } from '@testing-library/react'
import BlogPage from './page'

describe('Blog', () => {
  it('renders a heading', () => {
    render(<BlogPage />)

    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent('Blog')
  })
})
