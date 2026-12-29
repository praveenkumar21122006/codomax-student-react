import { useEffect } from 'react'

export default function ConfirmDialog({ student, onCancel, onConfirm }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onCancel])

  if (!student) return null

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div
        className="modal modal--compact"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-description"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="confirm-title">Delete student record?</h2>
        <p id="confirm-description" className="muted">
          Are you sure you want to delete <strong>{student.fullName}</strong> ({student.id})?
          This action cannot be undone.
        </p>
        <div className="modal__footer">
          <button type="button" className="btn btn--secondary" onClick={onCancel}>Cancel</button>
          <button type="button" className="btn btn--danger" onClick={() => onConfirm(student)}>
            Delete Student
          </button>
        </div>
      </div>
    </div>
  )
}
