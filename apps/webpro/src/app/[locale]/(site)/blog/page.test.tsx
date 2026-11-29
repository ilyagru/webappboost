import { render, screen } from '@testing-library/react'
import BlogPage from './page'

describe('BlogPage', () => {
  it('renders the heading', async () => {
    render(await BlogPage({ params: { locale: 'en' } }))

    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent('Blog')
  })
})
