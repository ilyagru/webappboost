import { render, screen } from '@testing-library/react'
import PrivacyPolicyPage from './page'

describe('PrivacyPolicy', () => {
  it('renders a heading', () => {
    render(<PrivacyPolicyPage />)

    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent('Privacy Policy')
  })
})
