import React from 'react'
import { NavLink } from 'react-router-dom'

const Newproducts = ({ products = [], loading = false }) => {
  
    if (loading) {
      return (
        <div className="w-full mt-5 px-4 sm:px-6">
          <div className="rounded-2xl bg-white shadow-md p-6 text-center text-gray-600">
            Loading products...
          </div>
        </div>
      );
    }
  
    if (products.length === 0) {
      return (
        <div className="w-full mt-5 px-4 sm:px-6">
          <div className="rounded-2xl bg-white shadow-md p-6 text-center text-gray-600">
            Products not found.
          </div>
        </div>
      );
    }

  return (
    <div className='w-[1340px] m-auto mt-10 '>
      <>
      <h1 className='text-2xl font-bold'>New products</h1>
      </>
      <div className='w-full h-[450px] border-none rounded-lg p-4 flex items-center justify-between gap-4'>
        <div className='w-[40%] h-full flex items-start justify-end gap-2 flex-col p-4 rounded-lg ' style={{backgroundImage: `url(${products[0]?.category?.image})`, backgroundSize: 'cover', backgroundPosition: 'center'}}>
          <h1 className='text-2xl font-bold text-white'>{products[0]?.category?.name}</h1>
          <p className='text-gray-200 w-[60%]'>{products[0]?.description.slice(0, 100) + '...'}</p>
          <NavLink to="/" className='text-gray-800 hover:text-gray-600 transition duration-300 ease-in font-bold text-lg'>Show more</NavLink>
        </div>
        <div className='w-[50%] h-full gap-4 grid grid-cols-2 rounded-lg '>
          {products.slice(1, 5).map((product) => (
            console.log(product),
            <div key={product.id} className='w-[70%] h-[100%] flex items-start justify-end gap-2 flex-col p-4 rounded-lg' style={{backgroundImage: `url(${product?.images[0]})`, backgroundSize: 'cover', backgroundPosition: 'center'}}>
              <h1 className='text-xl font-bold text-white'>{product.category?.name}</h1>
              <p className='text-gray-200 w-[80%]'>{product.description.slice(0, 50) + '...'}</p>
              <NavLink to="/" className='text-gray-800 hover:text-gray-600 transition duration-300 ease-in font-bold text-lg'>Show more</NavLink>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Newproducts
