import { render, screen } from '@testing-library/react'
import LicensePage from './page'

describe('LicensePage', () => {
  it('renders the heading', () => {
    render(<LicensePage params={{ locale: 'en' }} />)

    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent('License Agreement')
  })
})
