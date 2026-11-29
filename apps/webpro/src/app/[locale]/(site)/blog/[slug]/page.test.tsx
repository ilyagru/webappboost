import { render, screen } from '@testing-library/react'
import BlogPostPage from './page'

describe('BlogPostPage', () => {
  it('renders the heading', async () => {
    render(await BlogPostPage({ params: { slug: 'test-post', locale: 'en' } }))

    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent('Test Post')
  })
})
