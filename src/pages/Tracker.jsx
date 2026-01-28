import { useState, useEffect } from 'react'
import JobCard from '../components/JobCard'
import jobsData from '../data/mock-data.json'

export default function Tracker() {
  const [bookmarkedIds, setBookmarkedIds] = useState([])

  useEffect(() => {
    const load = () => {
      setBookmarkedIds(JSON.parse(localStorage.getItem('bookmarkedJobs') || '[]'))
    }

    load()
    window.addEventListener('storage', load)
    return () => window.removeEventListener('storage', load)
  }, [])

  const bookmarkedJobs = jobsData.jobs.filter(j => bookmarkedIds.includes(j.id))

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-6">
        Application Tracker ({bookmarkedJobs.length} bookmarked)
      </h2>

      {bookmarkedJobs.length === 0 ? (
        <p className="text-gray-500">No jobs bookmarked yet.</p>
      ) : (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {bookmarkedJobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  )
}
