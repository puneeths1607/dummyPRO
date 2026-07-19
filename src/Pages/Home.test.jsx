import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import axios from 'axios'
import Home from './Home'

vi.mock('axios')

describe('Home', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
    axios.get.mockResolvedValue({ data: [] })
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('renders both the Men and Women sections', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )
    // Men and Women both render the same heading.
    expect(screen.getAllByText('Medal Worthy Brands To Bag')).toHaveLength(2)
  })
})
