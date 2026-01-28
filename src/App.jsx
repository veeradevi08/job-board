import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Bookmarks from './pages/Bookmarks'
import Tracker from './pages/Tracker'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        {/* HEADER */}
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Job Board</h1>
            <nav>
              <Link
                to="/"
                className="mr-4 text-blue-600 hover:underline"
              >
                Home
              </Link>
              <Link
                to="/bookmarks"
                className="mr-4 text-blue-600 hover:underline"
              >
                Bookmarks
              </Link>
              <Link
                to="/tracker"
                className="text-blue-600 hover:underline"
              >
                Tracker
              </Link>
            </nav>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="max-w-7xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/bookmarks" element={<Bookmarks />} />
            <Route path="/tracker" element={<Tracker />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
