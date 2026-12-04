import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Footer from './components/Footer'

export default function App() {
  return (
    <div>
      <Navbar/>
      <Home/>
      <About/>
      <Footer/>
    </div>
  )
}
