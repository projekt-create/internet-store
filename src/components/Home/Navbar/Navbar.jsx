import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import Bg from '../../../assets/img/Navbar-img.png';
import './Navbar.css';

const Navbar = ({ products = [], loading = false }) => {
  const slides = products.slice(0, 5).map((item, index) => ({
    id: item.id ?? `product-${index + 1}`,
    title: item.title ?? `Product ${index + 1}`,
    description: item.description ?? 'Premium quality product for your collection.',
    image:
      item.images?.[0] ??
      `https://placehold.co/420x420/f3f4f6/111827?text=Product+${index + 1}`,
  }));

  if (loading) {
    return (
      <section className="w-full mt-5 px-4 sm:px-6">
        <div className="rounded-2xl bg-white shadow-md">
          <div className="grid min-h-[420px] grid-cols-1 items-center gap-8 px-6 py-10 md:grid-cols-2 md:px-12 animate-pulse">
            <div className="space-y-4">
              <div className="h-4 w-28 rounded bg-slate-200" />
              <div className="h-10 w-3/4 rounded bg-slate-200" />
              <div className="h-5 w-full rounded bg-slate-200" />
              <div className="h-5 w-5/6 rounded bg-slate-200" />
              <div className="h-12 w-40 rounded bg-slate-200" />
            </div>

            <div className="flex items-center justify-center">
              <div className="h-[280px] w-[280px] rotate-45 rounded-3xl bg-slate-200 md:h-[330px] md:w-[330px]" />
            </div>
          </div>

          <div className="flex justify-center gap-3 pb-5">
            <div className="h-[5px] w-14 rounded-full bg-slate-300" />
            <div className="h-[5px] w-8 rounded-full bg-slate-200" />
            <div className="h-[5px] w-8 rounded-full bg-slate-200" />
            <div className="h-[5px] w-8 rounded-full bg-slate-200" />
            <div className="h-[5px] w-8 rounded-full bg-slate-200" />
          </div>
        </div>
      </section>
    );
  }

  if (slides.length === 0) {
    return (
      <section className="w-full mt-5 px-4 sm:px-6">
        <div className="rounded-2xl bg-white px-6 py-12 text-center text-gray-600 shadow-md">
          Products not found.
        </div>
      </section>
    );
  }

  return (
    <section className="w-full mt-5 px-4 sm:px-6" style={{ backgroundImage: `url(${Bg})` }}>
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="navbar-swiper rounded-2xl bg-white shadow-md"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="grid min-h-[420px] grid-cols-1 items-center gap-8 px-6 py-10 md:grid-cols-2 md:px-12">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Featured Product</p>
                <h2 className="text-3xl font-bold leading-tight text-gray-900 lg:text-4xl">{slide.title}</h2>
                <p className="max-w-[520px] text-base leading-7 text-gray-600">{slide.description}</p>
                <button className="rounded-md bg-sky-600 px-6 py-3 font-semibold text-white transition hover:bg-sky-700">
                  Shop now
                </button>
              </div>

              <div className="flex items-center justify-center">
                <div className="rounded-3xl bg-slate-100 p-4 shadow-inner">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="h-[280px] w-[280px] object-contain md:h-[330px] md:w-[330px]"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Navbar;
