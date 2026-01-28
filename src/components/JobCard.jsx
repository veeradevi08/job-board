import { useState, useEffect } from 'react'

export default function JobCard({ job }) {
  const [bookmarked, setBookmarked] = useState(false)
  const [status, setStatus] = useState('Saved')

  // Load bookmark + status on mount
  useEffect(() => {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarkedJobs') || '[]')
    setBookmarked(bookmarks.includes(job.id))

    const savedStatus = localStorage.getItem(`status-${job.id}`)
    if (savedStatus) {
      setStatus(savedStatus)
    }
  }, [job.id])

  const toggleBookmark = () => {
    let bookmarks = JSON.parse(localStorage.getItem('bookmarkedJobs') || '[]')

    if (bookmarked) {
      bookmarks = bookmarks.filter(id => id !== job.id)
      localStorage.removeItem(`status-${job.id}`)
    } else {
      bookmarks.push(job.id)
      localStorage.setItem(`status-${job.id}`, status)
    }

    localStorage.setItem('bookmarkedJobs', JSON.stringify(bookmarks))
    setBookmarked(!bookmarked)

    // Notify Tracker page
    window.dispatchEvent(new Event('storage'))
  }

  const handleStatusChange = (e) => {
    const newStatus = e.target.value
    setStatus(newStatus)
    localStorage.setItem(`status-${job.id}`, newStatus)
    window.dispatchEvent(new Event('storage'))
  }

  return (
    <div
      data-testid={`job-card-${job.id}`}
      className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 relative"
    >
      {/* Bookmark Button */}
      <button
        data-testid={`bookmark-btn-${job.id}`}
        onClick={toggleBookmark}
        className="absolute top-5 right-5 text-3xl focus:outline-none hover:scale-110 transition-transform"
        data-bookmarked={bookmarked ? 'true' : 'false'}
      >
        {bookmarked ? '★' : '☆'}
      </button>

      {/* Job Info */}
      <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
        {job.title}
      </h3>

      <p className="text-gray-600 mb-1">{job.company}</p>

      <p className="text-sm text-gray-500 mb-3">
        {job.location} • {job.jobType}
      </p>

      {/* ✅ REQUIRED FOR SORT VERIFICATION */}
      <p
        data-testid="job-salary"
        className="text-lg font-semibold text-green-600 mb-4"
      >
        ${job.salary.toLocaleString()}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mb-4">
        {job.skills.map(skill => (
          <span
            key={skill}
            className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Application Status */}
      {bookmarked && (
        <select
          value={status}
          onChange={handleStatusChange}
          className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="Saved">Saved</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
        </select>
      )}
    </div>
  )
}
