import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import axios from 'axios'
import Register from './Register'

vi.mock('axios')

const mockNavigate = vi.fn()
vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal()
  return { ...actual, useNavigate: () => mockNavigate }
})

const validValues = {
  name: 'Alice',
  email: 'alice@example.com',
  gender: 'Female',
  mobile: '1234567890',
  password: 'password123',
  confirmpassword: 'password123',
}

// Fills the form. The component reuses id="name" on several inputs, so inputs
// are addressed positionally: [name, email, maleRadio, femaleRadio, mobile,
// password, confirmpassword].
const fillForm = (overrides = {}) => {
  const values = { ...validValues, ...overrides }
  const inputs = document.querySelectorAll('input')
  fireEvent.change(inputs[0], { target: { value: values.name } })
  fireEvent.change(inputs[1], { target: { value: values.email } })
  const genderRadio = values.gender === 'Male' ? inputs[2] : inputs[3]
  fireEvent.click(genderRadio)
  fireEvent.change(inputs[4], { target: { value: values.mobile } })
  fireEvent.change(inputs[5], { target: { value: values.password } })
  fireEvent.change(inputs[6], { target: { value: values.confirmpassword } })
}

const submit = () =>
  fireEvent.submit(document.querySelector('form'))

describe('Register', () => {
  let alertSpy

  beforeEach(() => {
    alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('renders the registration form fields', () => {
    render(<Register />)
    expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument()
    expect(document.querySelectorAll('input')).toHaveLength(7)
  })

  it('alerts when required fields are missing and does not call the API', () => {
    render(<Register />)
    submit()
    expect(alertSpy).toHaveBeenCalledWith('Please Fill All the Details')
    expect(axios.post).not.toHaveBeenCalled()
  })

  it('rejects an email without an @ symbol', () => {
    render(<Register />)
    fillForm({ email: 'invalid-email' })
    submit()
    expect(alertSpy).toHaveBeenCalledWith('Enter Valid Email')
    expect(axios.post).not.toHaveBeenCalled()
  })

  it('rejects a mobile number that is not 10 digits', () => {
    render(<Register />)
    fillForm({ mobile: '12345' })
    submit()
    expect(alertSpy).toHaveBeenCalledWith('Mobile Number should be of 10 digits')
    expect(axios.post).not.toHaveBeenCalled()
  })

  it('rejects a password shorter than 8 characters', () => {
    render(<Register />)
    fillForm({ password: 'short', confirmpassword: 'short' })
    submit()
    expect(alertSpy).toHaveBeenCalledWith('Password should be of 8 characters')
    expect(axios.post).not.toHaveBeenCalled()
  })

  it('rejects when password and confirm password do not match', () => {
    render(<Register />)
    fillForm({ confirmpassword: 'different123' })
    submit()
    expect(alertSpy).toHaveBeenCalledWith(
      'Password and Confirm Password should be same'
    )
    expect(axios.post).not.toHaveBeenCalled()
  })

  it('posts the user and navigates to Login on a successful registration', async () => {
    axios.get.mockResolvedValueOnce({ data: [] })
    axios.post.mockResolvedValueOnce({})

    render(<Register />)
    fillForm()
    submit()

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith(
        'http://localhost:3000/Users',
        expect.objectContaining({
          name: validValues.name,
          email: validValues.email,
          gender: validValues.gender,
          mobile: validValues.mobile,
        })
      )
    })
    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('Registration Successfull')
    })
    expect(mockNavigate).toHaveBeenCalledWith('/Login')
  })

  it('alerts when the email already exists in the user list', async () => {
    axios.get.mockResolvedValueOnce({
      data: [{ email: validValues.email }],
    })
    axios.post.mockResolvedValueOnce({})

    render(<Register />)
    fillForm()
    submit()

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('Email Already Exist')
    })
  })

  it('alerts a failure message when the post request fails', async () => {
    axios.get.mockResolvedValueOnce({ data: [] })
    axios.post.mockRejectedValueOnce(new Error('server error'))

    render(<Register />)
    fillForm()
    submit()

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith(
        'Registration Failed , Try Again , something went wrong , please try again'
      )
    })
    expect(mockNavigate).not.toHaveBeenCalled()
  })
})
