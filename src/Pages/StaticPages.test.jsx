import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Beauty from './Beauty'
import Genz from './Genz'
import Kids from './Kids'
import Login from './Login'

describe.each([
  ['Beauty', Beauty],
  ['Genz', Genz],
  ['Kids', Kids],
  ['Login', Login],
])('%s page', (label, Component) => {
  it(`renders the ${label} label`, () => {
    render(<Component />)
    expect(screen.getByText(label)).toBeInTheDocument()
  })
})
