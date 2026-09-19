import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navItems } from '../data/siteContent'
import advikInfraLogo from '../assets/advik-infra-logo.png'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 border-b border-[#D6D3CE]/80 bg-[#F8F7F4]/90 backdrop-blur-xl">
      <div className="section-shell flex items-center justify-between gap-4 py-3.5">
        <Link to="/" className="flex items-center" aria-label="Adhvik Infra Projects home">
          <img
            src={advikInfraLogo}
            alt="Adhvik Infra Projects Pvt Ltd"
            className="h-11 w-auto max-w-[210px] object-contain sm:h-12 lg:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive || (location.pathname === '/' && item.path === '/')
                    ? 'text-sand'
                    : 'text-[#252525] hover:text-sand'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-flex items-center rounded-md bg-sand px-5 py-3 text-sm font-semibold text-white transition hover:bg-copper"
          >
            Get in Touch
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="inline-flex items-center justify-center rounded-md border border-[#D6D3CE] bg-white p-2 text-[#252525] lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-[#D6D3CE] bg-white lg:hidden">
          <div className="section-shell flex flex-col gap-2 py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-sand text-white' : 'text-[#252525] hover:bg-[#E7E5E1]'
                  }`
                }
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-2 inline-flex items-center justify-center rounded-md bg-sand px-4 py-3 text-sm font-semibold text-white"
              onClick={() => setIsOpen(false)}
            >
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
