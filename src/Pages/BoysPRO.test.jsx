import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import axios from 'axios'
import BoysPRO from './BoysPRO'

vi.mock('axios')

const sampleItem = {
  id: 1,
  image: 'shoe.png',
  brand: 'Nike',
  name: 'Air Max',
  price: 100,
  description: 'Comfortable running shoes',
}

describe('BoysPRO', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('fetches from the boys endpoint on mount', () => {
    axios.get.mockResolvedValueOnce({ data: [] })
    render(<BoysPRO />)
    expect(axios.get).toHaveBeenCalledWith('http://localhost:5001/boys')
  })

  it('renders a card with product details for each item', async () => {
    axios.get.mockResolvedValueOnce({ data: [sampleItem] })

    render(<BoysPRO />)

    await waitFor(() => {
      expect(screen.getByText('Nike')).toBeInTheDocument()
    })
    expect(screen.getByText('Air Max')).toBeInTheDocument()
    expect(screen.getByText('Comfortable running shoes')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /ADD TO CART/i })
    ).toBeInTheDocument()
    // Image uses alt="" so it is presentational, not role="img".
    expect(document.querySelector('img')).toHaveAttribute('src', 'shoe.png')
  })

  it('renders one card per item returned', async () => {
    axios.get.mockResolvedValueOnce({
      data: [sampleItem, { ...sampleItem, id: 2, brand: 'Puma' }],
    })

    render(<BoysPRO />)

    await waitFor(() => {
      expect(screen.getAllByRole('button', { name: /ADD TO CART/i })).toHaveLength(2)
    })
  })

  it('logs an error and renders no cards when the request fails', async () => {
    axios.get.mockRejectedValueOnce(new Error('boom'))

    render(<BoysPRO />)

    await waitFor(() => {
      expect(console.log).toHaveBeenCalledWith('something went wrong')
    })
    expect(
      screen.queryByRole('button', { name: /ADD TO CART/i })
    ).not.toBeInTheDocument()
  })
})
