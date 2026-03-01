import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Header from './Header/Header'
import Navbar from './Navbar/Navbar'
import Category from './Category/Category'
import Discount from './Discount/Discount'
import Products from './Products/Products'
import Newproducts from './Newproducts/Newproducts'
import Allproducts from './Allproducts/Allproducts'
import Info from './Info/Info'
import Footer from './Footer/Footer'

const PRODUCTS_API = 'https://api.escuelajs.co/api/v1/products'
const CATEGORIES_API = 'https://api.escuelajs.co/api/v1/categories'

const Home = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [productsLoading, setProductsLoading] = useState(true)
  const [categoriesLoading, setCategoriesLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    axios.get(PRODUCTS_API)
      .then((response) => {
        if (!isMounted) return
        setProducts(Array.isArray(response?.data) ? response.data : [])
      })
      .catch(() => {
        if (!isMounted) return
        setProducts([])
      })
      .finally(() => {
        if (!isMounted) return
        setProductsLoading(false)
      })

    axios.get(CATEGORIES_API)
      .then((response) => {
        if (!isMounted) return
        setCategories(Array.isArray(response?.data) ? response.data : [])
      })
      .catch(() => {
        if (!isMounted) return
        setCategories([])
      })
      .finally(() => {
        if (!isMounted) return
        setCategoriesLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className='w-[1400px] m-auto min-h-[1230px] bg-[#f5f5f5] rounded-lg scroll-smooth'>
        <Header />
        <Navbar products={products} loading={productsLoading} />
        <Category categories={categories} loading={categoriesLoading} />
        <Discount products={products} loading={productsLoading} />
        <Products products={products} loading={productsLoading}/>
        <Newproducts products={products} loading={productsLoading}/>
        <Allproducts products={products} loading={productsLoading}/>
        <Info />
        <Footer />
    </div>
  )
}

export default Home
