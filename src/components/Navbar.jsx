import { NavLink } from 'react-router-dom'
import navLinks from '../routes/navLinks.js'

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `font-body text-sm tracking-wide ${
      isActive ? 'text-gold border-b-2 border-gold' : 'text-chalk/85 hover:text-gold'
    } pb-1 transition-colors`

  return (
    <div className="chalkboard sticky top-0 z-40 shadow-md">
      <div className="navbar max-w-6xl mx-auto px-4 md:px-6">
        <div className="navbar-start">
          <NavLink to="/" className="flex items-center gap-2 py-2">
            <span className="font-display text-2xl text-chalk font-semibold">
              Prottasha
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold border border-gold/50 rounded-sm px-1.5 py-0.5">
              Academy
            </span>
          </NavLink>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="navbar-end gap-2">
          <NavLink
            to="/contact"
            className="hidden md:inline-flex btn btn-sm bg-gold hover:bg-gold-soft border-none text-ink font-body font-semibold rounded-sm"
          >
            Book a Seat Test
          </NavLink>

          <div className="dropdown dropdown-end lg:hidden">
            <label tabIndex={0} className="btn btn-ghost btn-sm text-chalk">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="menu dropdown-content mt-3 z-50 p-3 shadow bg-paper rounded-sm w-52 gap-1 border border-ink/10"
            >
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `font-body ${isActive ? 'text-brick font-semibold' : 'text-ink'}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
