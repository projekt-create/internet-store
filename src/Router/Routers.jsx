import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../components/Home/Home'
import Notfound from '../components/Notfound'
import About from '../components/About/About'
import Contacts from '../components/Contacts/Contacts'

const Routers = () => {
  return (
    <div className='w-full min-h-screen bg-gray-800'>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contacts />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
    </div>
  )
}

export default Routers
