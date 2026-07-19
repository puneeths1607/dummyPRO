import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import axios from 'axios'
import App from './App'

vi.mock('axios')

describe('App', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
    axios.get.mockResolvedValue({ data: [] })
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('renders the navbar and footer chrome', () => {
    render(<App />)
    expect(screen.getByText('Logo')).toBeInTheDocument()
    expect(screen.getByText('Footer')).toBeInTheDocument()
  })

  it('renders the home route with the Men and Women sections', () => {
    render(<App />)
    expect(screen.getAllByText('Medal Worthy Brands To Bag')).toHaveLength(2)
  })
})
