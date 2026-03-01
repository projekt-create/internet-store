import React from 'react'
import { FaFacebookF, FaInstagram, FaTelegramPlane, FaYoutube } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  const quickLinks = [
    { id: 1, title: 'Home', to: '/' },
    { id: 2, title: 'Discounts', to: '/' },
    { id: 3, title: 'New products', to: '/' },
    { id: 4, title: 'Contact', to: '/contact' },
  ]

  const supportLinks = [
    { id: 1, title: 'Delivery', to: '/' },
    { id: 2, title: 'Payment methods', to: '/' },
    { id: 3, title: 'FAQ', to: '/' },
    { id: 4, title: 'Terms of use', to: '/' },
  ]

  const socialLinks = [
    { id: 1, icon: <FaInstagram />, to: 'https://instagram.com' },
    { id: 2, icon: <FaTelegramPlane />, to: 'https://t.me' },
    { id: 3, icon: <FaYoutube />, to: 'https://youtube.com' },
    { id: 4, icon: <FaFacebookF />, to: 'https://facebook.com' },
  ]

  return (
    <footer className="w-full max-w-[1340px] mx-auto mt-10 px-4 sm:px-6 pb-10">
      <div className="rounded-3xl bg-[#111827] text-gray-200 p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white">Internet Store</h3>
            <p className="text-sm text-gray-400 mt-3 leading-6">
              We make online shopping easier with quality products, fast delivery, and fair prices.
            </p>
            <div className="flex items-center gap-2 mt-5">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.to}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition flex items-center justify-center"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Quick links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <NavLink to={link.to} className="hover:text-white transition">
                    {link.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {supportLinks.map((link) => (
                <li key={link.id}>
                  <NavLink to={link.to} className="hover:text-white transition">
                    {link.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-3">News</h4>
            <p className="text-sm text-gray-400 mb-4">
              Be the first to hear about discounts and new collections.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full rounded-lg bg-white/10 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-gray-400 outline-none focus:border-blue-400"
              />
              <button
                type="button"
                className="w-full rounded-lg bg-blue-600 hover:bg-blue-500 transition text-white font-semibold py-2 text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Internet Store. All rights reserved.</p>
          <p>Address: Tashkent city, Yunusobod district</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
