import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import axios from 'axios'
import Women from './Women'

vi.mock('axios')

describe('Women', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('renders the heading', () => {
    axios.get.mockResolvedValueOnce({ data: [] })
    render(<Women />)
    expect(screen.getByText('Medal Worthy Brands To Bag')).toBeInTheDocument()
  })

  it('fetches from the women endpoint on mount', () => {
    axios.get.mockResolvedValueOnce({ data: [] })
    render(<Women />)
    expect(axios.get).toHaveBeenCalledWith('http://localhost:5000/women')
  })

  it('renders an image for each item returned', async () => {
    axios.get.mockResolvedValueOnce({
      data: [{ url: 'a.png' }, { url: 'b.png' }, { url: 'c.png' }],
    })

    render(<Women />)

    // Images use alt="" so they are exposed as presentational, not role="img".
    await waitFor(() => {
      expect(document.querySelectorAll('img')).toHaveLength(3)
    })
  })

  it('renders no images and does not crash when the request fails', async () => {
    axios.get.mockRejectedValueOnce(new Error('network error'))

    render(<Women />)

    await waitFor(() => {
      expect(console.log).toHaveBeenCalledWith(
        'some thing went wrong',
        expect.any(Error)
      )
    })
    expect(document.querySelectorAll('img')).toHaveLength(0)
  })
})
