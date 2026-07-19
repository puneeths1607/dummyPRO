import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import axios from 'axios'
import Men from './Men'

vi.mock('axios')

const renderMen = () =>
  render(
    <MemoryRouter>
      <Men />
    </MemoryRouter>
  )

describe('Men', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('renders the heading', () => {
    axios.get.mockResolvedValueOnce({ data: [] })
    renderMen()
    expect(screen.getByText('Medal Worthy Brands To Bag')).toBeInTheDocument()
  })

  it('fetches from the men endpoint on mount', () => {
    axios.get.mockResolvedValueOnce({ data: [] })
    renderMen()
    expect(axios.get).toHaveBeenCalledWith('http://localhost:5000/men')
  })

  it('renders an image linking to /BoysPRO for each item returned', async () => {
    axios.get.mockResolvedValueOnce({
      data: [
        { id: 1, url: 'a.png' },
        { id: 2, url: 'b.png' },
      ],
    })

    renderMen()

    // Images use alt="" so they are exposed as presentational, not role="img".
    await waitFor(() => {
      expect(document.querySelectorAll('img')).toHaveLength(2)
    })
    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(2)
    links.forEach((link) => expect(link).toHaveAttribute('href', '/BoysPRO'))
  })

  it('renders no images and does not crash when the request fails', async () => {
    axios.get.mockRejectedValueOnce(new Error('network error'))

    renderMen()

    await waitFor(() => {
      expect(console.log).toHaveBeenCalledWith(
        'some thing went wrong',
        expect.any(Error)
      )
    })
    expect(document.querySelectorAll('img')).toHaveLength(0)
  })
})
