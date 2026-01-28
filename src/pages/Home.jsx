import { useState, useEffect } from 'react'
import JobCard from '../components/JobCard'
import Filters from '../components/Filters'
import jobsData from '../data/mock-data.json'

export default function Home() {
  const [jobs] = useState(jobsData.jobs)
  const [filteredJobs, setFilteredJobs] = useState(jobs)
  const [viewMode, setViewMode] = useState('grid')
  const [page, setPage] = useState(1)
  const [sortOrder, setSortOrder] = useState('') // "" | "low-high" | "high-low"
  const pageSize = 9

  // 🔹 Apply sort without mutating original array
  const applySort = (list) => {
    if (sortOrder === 'low-high') {
      return [...list].sort((a, b) => a.salary - b.salary)
    }
    if (sortOrder === 'high-low') {
      return [...list].sort((a, b) => b.salary - a.salary)
    }
    return list
  }

  // 🔹 Handler for Filters component
  const handleFilterChange = (filtered) => {
    const sorted = applySort(filtered)
    setFilteredJobs(sorted)
    setPage(1) // reset pagination when filters change
  }

  // 🔹 Reapply sort when sortOrder changes
  useEffect(() => {
    setFilteredJobs(prev => applySort(prev))
    setPage(1)
  }, [sortOrder])

  const paginated = filteredJobs.slice(
    (page - 1) * pageSize,
    page * pageSize
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-80">
          <Filters jobs={jobs} setFilteredJobs={handleFilterChange} />
        </aside>

        {/* Main Job Listings */}
        <main className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <h2 className="text-2xl font-semibold">
              Jobs ({filteredJobs.length})
            </h2>

            {/* Sorting + View Toggle */}
            <div className="flex flex-wrap gap-3 items-center">
              {/* Salary Sort */}
              <select
                data-testid="sort-salary"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="border p-2 rounded-lg"
              >
                <option value="">Sort by Salary</option>
                <option value="low-high">Low to High</option>
                <option value="high-low">High to Low</option>
              </select>

              {/* Grid/List View Toggle */}
              <button
                data-testid="grid-view-btn"
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-lg ${
                  viewMode === 'grid'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                Grid
              </button>

              <button
                data-testid="list-view-btn"
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg ${
                  viewMode === 'list'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                List
              </button>
            </div>
          </div>

          {/* Job Cards Container */}
          <div
            data-testid="job-list-container"
            className={`grid gap-6 ${
              viewMode === 'grid'
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                : 'grid-cols-1'
            }`}
          >
            {paginated.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          {/* No Jobs Message */}
          {filteredJobs.length === 0 && (
            <p className="text-center text-gray-500 mt-10 text-lg">
              No jobs match your filters.
            </p>
          )}

          {/* Pagination Controls */}
          {filteredJobs.length > pageSize && (
            <div className="mt-10 flex justify-center gap-4">
              <button
                disabled={page === 1}
                onClick={() => setPage(p => Math.max(1, p - 1))}
                className="px-6 py-3 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300"
              >
                Prev
              </button>

              <span className="px-6 py-3 text-lg font-medium">
                Page {page} of {Math.ceil(filteredJobs.length / pageSize)}
              </span>

              <button
                disabled={page * pageSize >= filteredJobs.length}
                onClick={() => setPage(p => p + 1)}
                className="px-6 py-3 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300"
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
