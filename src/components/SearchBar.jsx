import { COURSES } from '../constants.js'

export default function SearchBar({
  query,
  onQueryChange,
  courseFilter,
  onCourseChange,
  resultCount,
  totalCount,
  onClear,
}) {
  const hasFilters = Boolean(query.trim()) || Boolean(courseFilter)

  return (
    <div className="toolbar">
      <div className="toolbar__inputs">
        <div className="search-input">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="search-input__icon">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            aria-label="Search students"
            placeholder="Search by name, email, phone, ID or course…"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
        </div>

        <select
          aria-label="Filter by course"
          className="filter-select"
          value={courseFilter}
          onChange={(event) => onCourseChange(event.target.value)}
        >
          <option value="">All courses</option>
          {COURSES.map((course) => (
            <option key={course} value={course}>{course}</option>
          ))}
        </select>

        {hasFilters && (
          <button type="button" className="btn btn--ghost btn--sm" onClick={onClear}>
            Clear filters
          </button>
        )}
      </div>

      <p className="result-count" aria-live="polite">
        Showing <strong>{resultCount}</strong> of {totalCount} students
      </p>
    </div>
  )
}
