import React, { useState } from 'react'
import "../Styles/Register.css"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Register = () => {
  // name ,email , gender , mobile , password , confirmpassword 

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [gender, setGender] = useState("")
  const [mobile, setMobile] = useState("")
  const [password, setPassword] = useState("")
  const [confirmpassword, setConfirmPassword] = useState("")

  let URL = "http://localhost:3000/Users"

  let data = {
    name,
    email,
    gender,
    mobile,
    password
  }

  let navigate = useNavigate()

  let Validate = () => {
    if (!name || !email || !gender || !mobile || !password || !confirmpassword) {
      alert("Please Fill All the Details")
      return false
    }

    if (name.length < 3 || name.length > 25) {
      alert("Name should be of 3 characters to 25 characters")
      return false
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Enter Valid Email")
      return false
    }

    if (mobile.length !== 10) {
      alert("Mobile Number should be of 10 digits")
      return false
    }

    if (password.length < 8) {
      alert("Password should be of 8 characters")
      return false
    }

    if (password !== confirmpassword) {
      alert("Password and Confirm Password should be same")
      return false
    }

    return true
  }



  const PostData = (e) => {

    if (e) {
      e.preventDefault()
    }

    if (!Validate()) {
      return false
    }

    // check whether the email already exists before creating the account
    axios.get(URL)
      .then((res) => {
        const emailExists = res.data.some((user) => user.email === email)
        if (emailExists) {
          alert("Email Already Exist")
          return
        }

        return axios.post(URL, data)
          .then(() => {
            alert("Registration Successfull")
            navigate("/Login")
          })
      })
      .catch(() => {
        alert("Registration Failed , Try Again , something went wrong , please try again")
      })

  }


  return (
    <div className='Reg-Container'>

      <form action="" className='Reg-Form' onSubmit={PostData}>

        <label htmlFor="name">Name</label>
        <input type="text" id="name" onChange={(e) => { setName(e.target.value) }} />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" onChange={(e) => { setEmail(e.target.value) }} />

        <label htmlFor="name">Gender</label>
        <div>
          <label htmlFor="">Male</label>
          <input type="radio" id="name" name="gender" value={"Male"} onChange={(e) => { setGender(e.target.value) }} />

          <label htmlFor="">Female</label>
          <input type="radio" id="name" name="gender" value={"Female"} onChange={(e) => { setGender(e.target.value) }} />
        </div>

        <label htmlFor="name">Mobile</label>
        <input type="text" id="name" onChange={(e) => { setMobile(e.target.value) }} />

        <label htmlFor="name">password</label>
        <input type="password" id="name" onChange={(e) => { setPassword(e.target.value) }} />

        <label htmlFor="name">confirmpassword</label>
        <input type="password" id="name" onChange={(e) => { setConfirmPassword(e.target.value) }} />

        <button type="submit">Register</button>


      </form>


    </div>
  )
}

export default Register