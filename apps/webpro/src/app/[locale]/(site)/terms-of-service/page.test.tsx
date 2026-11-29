import { render, screen } from '@testing-library/react'
import TermsOfServicePage from './page'

describe('TermsOfServicePage', () => {
  it('renders the heading', () => {
    render(<TermsOfServicePage params={{ locale: 'en' }} />)

    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent('Terms of Service')
  })
})
