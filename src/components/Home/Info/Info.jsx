import React from 'react'
import { FaHeadset, FaShieldAlt, FaTruck, FaUndoAlt } from 'react-icons/fa'

const Info = () => {
  const infoItems = [
    {
      id: 1,
      icon: <FaTruck className="text-2xl" />,
      title: 'Fast delivery',
      description: 'Orders are shipped within 24 hours and can be tracked in real time.',
    },
    {
      id: 2,
      icon: <FaShieldAlt className="text-2xl" />,
      title: '100% secure payment',
      description: 'Card and payment data are processed through protected channels.',
    },
    {
      id: 3,
      icon: <FaHeadset className="text-2xl" />,
      title: '24/7 support',
      description: 'Our operators answer your questions quickly at any time.',
    }
  ]

  return (
    <section className="w-full max-w-[1340px] mx-auto mt-10 px-4 sm:px-6">
      <div className="rounded-2xl p-6 md:p-8 bg-white border border-slate-200 shadow-sm">
        <div className="mb-6 md:mb-7">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Why choose us?</h2>
          <p className="text-sm md:text-base text-slate-600 mt-2">
            We focus on making your shopping experience simple, secure, and fast.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {infoItems.map((item) => (
            <article key={item.id} className="rounded-xl bg-slate-50 p-5 border border-slate-200">
              <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="font-semibold text-lg mb-2 text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Info
