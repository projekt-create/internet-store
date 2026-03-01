import React, { useEffect, useMemo, useState } from 'react'

const Allproducts = ({ products = [], loading = false }) => {
  const categories = useMemo(
    () => [
      'All',
      ...Array.from(new Set(products.map((product) => product?.category?.name).filter(Boolean))).slice(0, 6),
    ],
    [products]
  )

  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    if (!categories.includes(activeCategory)) {
      setActiveCategory('All')
    }
  }, [activeCategory, categories])

  if (loading) {
    return (
      <div className="w-full mt-6 px-4 sm:px-6">
        <div className="rounded-2xl bg-white shadow-md p-6 text-center text-gray-600">
          Loading products...
        </div>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="w-full mt-6 px-4 sm:px-6">
        <div className="rounded-2xl bg-white shadow-md p-6 text-center text-gray-600">
          Products not found.
        </div>
      </div>
    )
  }

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((product) => product?.category?.name === activeCategory)

  return (
    <section className="w-full max-w-[1340px] mx-auto mt-10 px-4 sm:px-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-5">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">All Our Products</h2>
        <p className="text-sm text-gray-500">{filteredProducts.length} products found</p>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-md mb-5 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          {categories.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                  isActive ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredProducts.slice(0, 8).map((product) => {
          const image = product?.images?.[0] ?? 'https://placehold.co/600x450?text=Product'
          return (
            <article
              key={product.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden border border-transparent hover:border-blue-200 transition"
            >
              <div className="h-[220px] overflow-hidden">
                <img src={image} alt={product?.title ?? 'Product'} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-blue-700 mb-3">
                  {product?.category?.name ?? 'Category'}
                </span>
                <h3 className="text-base font-semibold text-gray-900 h-[48px] overflow-hidden">{product?.title}</h3>
                <p className="text-sm text-gray-500 mt-2 h-[42px] overflow-hidden">
                  {((product?.description ?? '').slice(0, 58) || 'No product description available') + '...'}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-lg font-bold text-gray-900">${product?.price ?? 0}</p>
                  <button
                    type="button"
                    className="text-sm font-semibold px-3 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Allproducts
