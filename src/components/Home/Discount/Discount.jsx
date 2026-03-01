import React from 'react'
import { useState, useEffect, useRef } from 'react';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const Discount = ({ products = [], loading = false }) => {
  const [clock, setClock] = useState('');
  const swiperRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();
      setClock(`${hours}:${minutes}:${seconds}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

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
    <div className="w-[1340px] m-auto mt-10">
      <div className='rounded-xl h-[50px] bg-white shadow-md  text-center text-gray-600 flex m-auto gap-5 items-center justify-between px-3'>
        <h2 className="text-2xl font-bold ">Discounted Products</h2>
        <h1 className='text-2xl font-bold text-center text-gray-600'>{clock}</h1>
        <div className='w-[100px] flex items-center justify-center gap-5 flex-row hidden md:flex'>
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            className="cursor-pointer text-xl"
            aria-label="Previous"
          >
            <FaAngleLeft />
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            className="cursor-pointer text-xl"
            aria-label="Next"
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
      <Swiper
        modules={[Autoplay]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        loop
        speed={850}
        spaceBetween={20}
        autoplay={{ delay: 2200, disableOnInteraction: false, pauseOnMouseEnter: false }}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
        className="discount-swiper rounded-2xl bg-white shadow-md mt-5 p-6"
      >
        {products.slice(0, 12).map((product) => (
          <SwiperSlide key={product.id} className="!h-auto flex">
            <div className='w-[400px] h-[430px] border-none rounded-lg p-4 flex flex-col items-center'>
              <img
                src={product.images?.[0] ?? 'https://placehold.co/400x300?text=No+Image'}
                alt={product.title}
                className='w-full rounded-xl h-[200px] object-cover mb-4'
              />
              <h3 className='text-lg font-semibold mb-2 text-center h-[56px] overflow-hidden'>{product.title}</h3>
              <p className='text-gray-500 mb-2 text-center '>
                {(product.description ?? '').slice(0, 70) + '...'}
              </p>
              <p className='text-red-500 mb-4'>${product.price}</p>
              <button className='mt-auto bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 active:bg-blue-700'>Buy Now</button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default Discount
