import React from 'react'
import logo from '../assets/logo.png'
import "./Header.css"

export default function Header() {
  return (
<>
  <div className='main'>
    <div>
        <img className='img' src={logo} alt='logo'/>
    </div>
    <div className='tags'>
      <ul>
        <li>Home</li>
        <li>Games</li>
        <li>Services</li>
        <li>Contact Us</li>
      </ul>
    </div>
    <div className='bp'>
      <a>Login</a>
      <a>Signup</a>
    </div>
  </div>
    
</>
  )
}
