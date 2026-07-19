import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Cardtype1 from './Cardtype1'
import Cardtype2 from './Cardtype2'

describe('Cardtype1', () => {
  it('renders its label', () => {
    render(<Cardtype1 />)
    expect(screen.getByText('Cardtype1')).toBeInTheDocument()
  })
})

describe('Cardtype2', () => {
  it('renders its label', () => {
    render(<Cardtype2 />)
    expect(screen.getByText('Cardtype2')).toBeInTheDocument()
  })
})
