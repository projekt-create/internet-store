import React from 'react'
import { IoIosSearch } from 'react-icons/io'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <div className='w-[1400px] h-[80px]  flex items-center justify-between py-4 px-6 b rounded-[15px]'>
      <h1 className='font-sans font-bold text-3xl text-black '>BrandLogo</h1>
      <li className='list-none flex items-center'>
        <NavLink to="/" className='text-gray-700 hover:text-gray-800 mx-4 font-bold'>Home</NavLink>
        <NavLink to="/about" className='text-gray-700 hover:text-gray-800 mx-4 font-bold'>About</NavLink>
        <NavLink to="/contact" className='text-gray-700 hover:text-gray-800 mx-4 font-bold'>Contact</NavLink>
      </li>
      <div className='flex items-center'>
        <label className='relative flex items-center'>
            <input type="text" placeholder='Search' className='border-2 border-gray-300 focus:outline-sky-500 focus:border-sky-500 text-gray-600 outline-none placeholder:text-gray-600 rounded-md px-2 py-1 w-[200px] '/>
            <IoIosSearch className='text-2xl text-gray-600 ml-2 absolute right-2'/>
        </label>
        <button className='bg-blue-500 hover:bg-blue-700 active:bg-blue-900 text-white border border-gray-300 rounded-md px-2 py-1 ml-2'>Search</button>
      </div>
    </div>
  )
}

export default Header
