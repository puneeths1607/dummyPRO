import React from 'react'
import "../Styles/Navbar.css"
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div>
    
    <nav className="nav">
      <div className="nav-Logo">
        <h3>Logo</h3>
      </div>
      <div className="nav-Menu">
        <Link to={"/"}>Home</Link>
        <Link to={"/beauty"}>Beauty</Link>
        <Link to={"/genz"}>Genz</Link>
        <Link to={"/Kids"}>Kids</Link>
        <Link to={"/Men"}>Men</Link>
        <Link to={"/Women"}>Women</Link>

     
      
      </div>
      <div className="nav-BTN">
        <Link to={"/Login"}>Login</Link>
        <Link to={"/Register"}>Register</Link>
      </div>
    </nav>

    </div>
  )
}

export default Navbar 