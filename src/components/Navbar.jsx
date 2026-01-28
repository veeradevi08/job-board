import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">
          Job Board
        </h1>

        <div className="flex gap-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-medium ${
                isActive ? 'text-blue-600' : 'text-gray-600'
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/bookmarks"
            data-testid="nav-bookmarks"
            className={({ isActive }) =>
              `font-medium ${
                isActive ? 'text-blue-600' : 'text-gray-600'
              }`
            }
          >
            Bookmarks
          </NavLink>
        </div>
      </div>
    </nav>
  )
}
