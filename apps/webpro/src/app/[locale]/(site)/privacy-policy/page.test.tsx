import { render, screen } from '@testing-library/react'
import PrivacyPolicyPage from './page'

describe('PrivacyPolicyPage', () => {
  it('renders the heading', () => {
    render(<PrivacyPolicyPage params={{ locale: 'en' }} />)

    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent('Privacy Policy')
  })
})
