import { calculateAge, formatDate, getInitials } from '../utils/validation.js'

export default function StudentList({
  students,
  query,
  hasFilters,
  onClearFilters,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <section className="card list-card" aria-labelledby="list-heading">
      <div className="card-header">
        <div>
          <h2 id="list-heading">Student Directory</h2>
          <p className="muted">View, inspect, edit or remove registered students.</p>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon" aria-hidden="true">🎓</div>
          <h3>{hasFilters ? 'No matching students' : 'No students registered yet'}</h3>
          <p className="muted">
            {hasFilters
              ? `Nothing matched "${query.trim()}" or the selected course filter.`
              : 'Use the registration form to add the first student.'}
          </p>
          {hasFilters && (
            <button type="button" className="btn btn--secondary" onClick={onClearFilters}>
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="student-table" role="table" aria-label="Registered students">
          <div className="student-table__head" role="row">
            <span role="columnheader">Student</span>
            <span role="columnheader">Course &amp; Year</span>
            <span role="columnheader">Contact</span>
            <span role="columnheader">Date of Birth</span>
            <span role="columnheader" className="align-right">Actions</span>
          </div>

          {students.map((student) => {
            const age = calculateAge(student.dateOfBirth)
            return (
              <div className="student-row" role="row" key={student.id}>
                <div className="student-row__cell student-identity" role="cell" data-label="Student">
                  <div className="avatar" aria-hidden="true">{getInitials(student.fullName)}</div>
                  <div className="student-identity__text">
                    <button
                      type="button"
                      className="link-button"
                      onClick={() => onView(student)}
                    >
                      {student.fullName}
                    </button>
                    <span className="student-id">{student.id}</span>
                  </div>
                </div>

                <div className="student-row__cell" role="cell" data-label="Course & Year">
                  <span className="course-badge">{student.course}</span>
                  <span className="subtle">{student.yearLevel}</span>
                </div>

                <div className="student-row__cell" role="cell" data-label="Contact">
                  <span className="text-truncate">{student.email}</span>
                  <span className="subtle">{student.phone}</span>
                </div>

                <div className="student-row__cell" role="cell" data-label="Date of Birth">
                  <span>{formatDate(student.dateOfBirth)}</span>
                  <span className="subtle">{age !== null ? `${age} yrs` : ''}</span>
                </div>

                <div className="student-row__cell student-actions" role="cell" data-label="Actions">
                  <button
                    type="button"
                    className="icon-btn"
                    title={`View ${student.fullName}`}
                    aria-label={`View details for ${student.fullName}`}
                    onClick={() => onView(student)}
                  >
                    View
                  </button>
                  <button
                    type="button"
                    className="icon-btn icon-btn--edit"
                    title={`Edit ${student.fullName}`}
                    aria-label={`Edit ${student.fullName}`}
                    onClick={() => onEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="icon-btn icon-btn--danger"
                    title={`Delete ${student.fullName}`}
                    aria-label={`Delete ${student.fullName}`}
                    onClick={() => onDelete(student)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
