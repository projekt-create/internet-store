import React from 'react'

const Category = ({ categories = [], loading = false }) => {
  if (loading) {
    return (
      <div>
        <h1 className='text-2xl font-bold text-center mt-10'>Shop by Category</h1>
        <div className='flex justify-center gap-10 mt-10'>
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className='w-48 h-48 bg-white rounded-xl shadow-md animate-pulse' />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div>
      <div>
        <h1 className='text-2xl font-bold text-center mt-10'>Shop by Category</h1>
      </div>
      <div className='flex justify-center gap-10 mt-10'>
        {categories.map((category) => (
          <div key={category.id} className='w-48 h-48 bg-white rounded-xl shadow-md flex items-center justify-center flex-col cursor-pointer hover:scale-105 duration-300'>
            <img src={category.image} alt={category.name} className='w-24 h-24 object-cover rounded-lg' />
            <p className='text-center mt-2 font-bold'>{category.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Category
