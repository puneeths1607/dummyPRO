import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import Navbar from './Navbar'

const renderNavbar = () =>
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  )

describe('Navbar', () => {
  it('renders the logo', () => {
    renderNavbar()
    expect(screen.getByText('Logo')).toBeInTheDocument()
  })

  it('renders every navigation link with the correct href', () => {
    renderNavbar()

    const links = {
      Home: '/',
      Beauty: '/beauty',
      Genz: '/genz',
      Kids: '/Kids',
      Men: '/Men',
      Women: '/Women',
      Login: '/Login',
      Register: '/Register',
    }

    for (const [label, href] of Object.entries(links)) {
      const link = screen.getByRole('link', { name: label })
      expect(link).toBeInTheDocument()
      expect(link).toHaveAttribute('href', href)
    }
  })

  it('renders exactly eight links', () => {
    renderNavbar()
    expect(screen.getAllByRole('link')).toHaveLength(8)
  })
})
