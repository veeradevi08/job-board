import { useState, useEffect } from 'react'

export default function Filters({ jobs, setFilteredJobs }) {
  const [search, setSearch] = useState('')
  const [jobType, setJobType] = useState('')
  const [selectedSkills, setSelectedSkills] = useState([])
  const [salaryRange, setSalaryRange] = useState([0, 200000])

  // extract all unique skills from jobs
  const allSkills = Array.from(
    new Set(jobs.flatMap(job => job.skills))
  )

  useEffect(() => {
    applyFilters()
  }, [search, jobType, selectedSkills, salaryRange])

  const applyFilters = () => {
    let result = [...jobs]

    // 🔍 Search
    if (search) {
      result = result.filter(job =>
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase())
      )
    }

    // 🧭 Job Type
    if (jobType) {
      result = result.filter(job => job.jobType === jobType)
    }

    // 🧠 Skills (must contain ALL selected skills)
    if (selectedSkills.length > 0) {
      result = result.filter(job =>
        selectedSkills.every(skill => job.skills.includes(skill))
      )
    }

    // 💰 Salary range
    result = result.filter(
      job =>
        job.salary >= salaryRange[0] &&
        job.salary <= salaryRange[1]
    )

    setFilteredJobs(result)
  }

  const toggleSkill = skill => {
    setSelectedSkills(prev =>
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    )
  }

  const clearFilters = () => {
    setSearch('')
    setJobType('')
    setSelectedSkills([])
    setSalaryRange([0, 200000])
    setFilteredJobs(jobs)
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border">
      <h3 className="text-lg font-bold mb-4">Filters</h3>

      {/* Search */}
      <input
        data-testid="search-input"
        type="text"
        placeholder="Search title or company"
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />

      {/* Job Type */}
      <div className="mb-4">
        <p className="font-medium mb-2">Job Type</p>

        <label className="block">
          <input
            data-testid="filter-job-type-remote"
            type="radio"
            name="jobType"
            value="Remote"
            checked={jobType === 'Remote'}
            onChange={() => setJobType('Remote')}
          />{' '}
          Remote
        </label>

        <label className="block">
          <input
            data-testid="filter-job-type-hybrid"
            type="radio"
            name="jobType"
            value="Hybrid"
            checked={jobType === 'Hybrid'}
            onChange={() => setJobType('Hybrid')}
          />{' '}
          Hybrid
        </label>

        <label className="block">
          <input
            type="radio"
            name="jobType"
            value="Onsite"
            checked={jobType === 'Onsite'}
            onChange={() => setJobType('Onsite')}
          />{' '}
          Onsite
        </label>
      </div>

      {/* Skills Multi Select */}
      <div className="mb-4">
        <p className="font-medium mb-2">Skills</p>
        <div
          data-testid="filter-skills"
          className="flex flex-wrap gap-2"
        >
          {allSkills.map(skill => (
            <button
              key={skill}
              type="button"
              onClick={() => toggleSkill(skill)}
              className={`px-3 py-1 rounded-full text-sm border ${
                selectedSkills.includes(skill)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      {/* Salary Range */}
      <div className="mb-6">
        <p className="font-medium mb-2">
          Salary: ${salaryRange[0].toLocaleString()} – $
          {salaryRange[1].toLocaleString()}
        </p>

        <div data-testid="filter-salary-slider">
          <input
            type="range"
            min="0"
            max="200000"
            step="5000"
            value={salaryRange[0]}
            onChange={e =>
              setSalaryRange([+e.target.value, salaryRange[1]])
            }
            className="w-full"
          />

          <input
            type="range"
            min="0"
            max="200000"
            step="5000"
            value={salaryRange[1]}
            onChange={e =>
              setSalaryRange([salaryRange[0], +e.target.value])
            }
            className="w-full mt-2"
          />
        </div>
      </div>

      {/* Clear */}
      <button
        data-testid="clear-filters-btn"
        onClick={clearFilters}
        className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
      >
        Clear All Filters
      </button>
    </div>
  )
}
