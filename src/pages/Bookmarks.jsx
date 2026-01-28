import { useEffect, useState } from 'react'
import JobCard from '../components/JobCard'

export default function Bookmarks() {
  const [bookmarkedJobs, setBookmarkedJobs] = useState([])

  // Load bookmarks from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('bookmarkedJobs')) || []
    setBookmarkedJobs(saved)
  }, [])

  // Remove bookmark
  const removeBookmark = (id) => {
    const updated = bookmarkedJobs.filter(job => job.id !== id)
    setBookmarkedJobs(updated)
    localStorage.setItem('bookmarkedJobs', JSON.stringify(updated))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-6">
        Bookmarked Jobs ({bookmarkedJobs.length})
      </h2>

      {bookmarkedJobs.length === 0 ? (
        <p className="text-center text-gray-500 mt-20 text-lg">
          No bookmarked jobs yet.
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {bookmarkedJobs.map(job => (
            <div key={job.id} className="relative">
              <JobCard job={job} />

              {/* Remove button */}
              <button
                onClick={() => removeBookmark(job.id)}
                className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
