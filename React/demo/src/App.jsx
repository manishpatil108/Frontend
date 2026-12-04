import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Footer from './components/Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Props from './props/Props'   
import MyState from './hooks/MyState'
import Map from './hooks/Map'

export default function App() {
  return (
    <div>
      <BrowserRouter>
       <Navbar/>
         <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/props' element={<Props/>} />
          <Route path='/MyState' element={<MyState/>}/>
          <Route path='/map' element={<Map/>}/>
         </Routes>
         <Footer/>
      </BrowserRouter>
     
      
      
      
    </div>
  )
}
