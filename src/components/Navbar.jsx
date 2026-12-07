
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, GraduationCap, ArrowRight } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Request a Service', path: '/request-service' },
    { name: 'Help & Contact', path: '/help' },
  ]

  return (
    <nav className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="h-20 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-3">
            <div className="bg-[#174638] text-white p-2.5 rounded-xl">
              <GraduationCap size={27} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-[#174638]">
                CampusConnect
              </h1>
              <p className="text-[10px] tracking-widest text-gray-500 uppercase">
                Campus made easier
              </p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `text-sm font-semibold transition ${
                    isActive
                      ? 'text-[#174638] border-b-2 border-[#174638] py-2'
                      : 'text-gray-600 hover:text-[#174638]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <Link
            to="/request-service"
            className="hidden lg:flex items-center gap-2 bg-[#174638] text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-[#225c4b] transition"
          >
            Get Support <ArrowRight size={17} />
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#174638] hover:bg-gray-100"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-gray-100 py-5 space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg font-semibold ${
                    isActive
                      ? 'bg-green-50 text-[#174638]'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/request-service"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-[#174638] text-white px-5 py-3 rounded-xl font-semibold mt-3"
            >
              Get Support <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
