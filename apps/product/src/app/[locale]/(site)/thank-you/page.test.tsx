import { render, screen } from '@testing-library/react'
import ThankYouPage from './page'

describe('ThankYouPage', () => {
  it('renders the heading', () => {
    render(<ThankYouPage params={{ locale: 'en' }} />)

    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
  })
})
