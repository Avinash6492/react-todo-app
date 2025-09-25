import React from 'react'
import "./Navbar.css"
const Navbar = () => {
  return (
    <>
    <div className='nav'>

        <div className="nav-logo">
            <h1>LOGo</h1>
        </div>

        <div className="nav-items">
            <a href="#">Home</a>
            <a href="#">Contact</a>
            <a href="#">About</a>
            <a href="#">Services</a>
            <a href="#">Blog</a>
            <button><a href="#">Sign up</a></button>
        </div>
    </div>
    </>
  )
}

export default Navbar