import { useEffect } from 'react'
import { calculateAge, formatDate, getInitials } from '../utils/validation.js'

function DetailItem({ label, value }) {
  return (
    <div className="detail-item">
      <dt>{label}</dt>
      <dd>{value || '—'}</dd>
    </div>
  )
}

export default function StudentDetailModal({ student, onClose, onEdit }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  if (!student) return null
  const age = calculateAge(student.dateOfBirth)

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal__header">
          <div className="modal__identity">
            <div className="avatar avatar--lg" aria-hidden="true">
              {getInitials(student.fullName)}
            </div>
            <div>
              <h2 id="detail-title">{student.fullName}</h2>
              <p className="muted">{student.id} · {student.course}</p>
            </div>
          </div>
          <button type="button" className="modal__close" aria-label="Close details" onClick={onClose}>
            ×
          </button>
        </div>

        <dl className="detail-grid">
          <DetailItem label="Email Address" value={student.email} />
          <DetailItem label="Phone Number" value={student.phone} />
          <DetailItem label="Date of Birth" value={`${formatDate(student.dateOfBirth)}${age !== null ? ` (${age} yrs)` : ''}`} />
          <DetailItem label="Gender" value={student.gender} />
          <DetailItem label="Course" value={student.course} />
          <DetailItem label="Year Level" value={student.yearLevel} />
          <DetailItem label="Address" value={student.address} />
          <DetailItem label="Registered On" value={formatDate(student.createdAt?.slice(0, 10))} />
        </dl>

        <div className="modal__footer">
          <button type="button" className="btn btn--secondary" onClick={onClose}>Close</button>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              onEdit(student)
              onClose()
            }}
          >
            Edit Student
          </button>
        </div>
      </div>
    </div>
  )
}
