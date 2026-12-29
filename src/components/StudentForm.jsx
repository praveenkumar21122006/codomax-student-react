import { useEffect, useRef, useState } from 'react'
import { COURSES, EMPTY_FORM, GENDERS, YEAR_LEVELS } from '../constants.js'
import { normalizeStudentValues, validateStudent } from '../utils/validation.js'

function Field({ label, htmlFor, error, required, children, hint }) {
  return (
    <div className={`form-field ${error ? 'form-field--error' : ''}`}>
      <label htmlFor={htmlFor}>
        {label} {required && <span className="required-mark" aria-hidden="true">*</span>}
      </label>
      {children}
      {error ? (
        <span className="field-error" id={`${htmlFor}-error`} role="alert">{error}</span>
      ) : hint ? (
        <span className="field-hint">{hint}</span>
      ) : null}
    </div>
  )
}

export default function StudentForm({
  initialStudent,
  students,
  onSubmit,
  onCancel,
}) {
  const isEditing = Boolean(initialStudent)
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const firstFieldRef = useRef(null)

  useEffect(() => {
    setValues(initialStudent ? { ...EMPTY_FORM, ...initialStudent } : EMPTY_FORM)
    setErrors({})
    setTouched({})
    firstFieldRef.current?.focus()
  }, [initialStudent])

  function handleChange(event) {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)

    if (touched[name] || errors[name]) {
      const nextError = validateStudent(
        nextValues,
        students,
        initialStudent?.id,
      )[name]
      setErrors((prev) => ({ ...prev, [name]: nextError }))
    }
  }

  function handleBlur(event) {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const fieldError = validateStudent(values, students, initialStudent?.id)[name]
    setErrors((prev) => ({ ...prev, [name]: fieldError }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validateStudent(values, students, initialStudent?.id)
    setErrors(validationErrors)
    setTouched(
      Object.keys(EMPTY_FORM).reduce((acc, key) => ({ ...acc, [key]: true }), {}),
    )

    if (Object.keys(validationErrors).length > 0) {
      const firstInvalid = Object.keys(validationErrors)[0]
      document.getElementById(`student-${firstInvalid}`)?.focus()
      return
    }

    onSubmit(normalizeStudentValues(values))
    if (!isEditing) {
      setValues(EMPTY_FORM)
      setErrors({})
      setTouched({})
    }
  }

  return (
    <section className="card form-card" aria-labelledby="form-heading">
      <div className="card-header">
        <div>
          <h2 id="form-heading">{isEditing ? 'Edit Student' : 'Register a Student'}</h2>
          <p className="muted">
            {isEditing
              ? `Updating record ${initialStudent.id}`
              : 'Fill in the details below to create a new student record.'}
          </p>
        </div>
        {isEditing && (
          <button type="button" className="btn btn--ghost" onClick={onCancel}>
            Cancel edit
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <Field
            label="Full Name"
            htmlFor="student-fullName"
            error={errors.fullName}
            required
          >
            <input
              ref={firstFieldRef}
              id="student-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="e.g. Jordan Lee"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'student-fullName-error' : undefined}
            />
          </Field>

          <Field
            label="Email Address"
            htmlFor="student-email"
            error={errors.email}
            required
          >
            <input
              id="student-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="jordan.lee@university.edu"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.email)}
            />
          </Field>

          <Field
            label="Phone Number"
            htmlFor="student-phone"
            error={errors.phone}
            required
          >
            <input
              id="student-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 (555) 123-4567"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.phone)}
            />
          </Field>

          <Field
            label="Date of Birth"
            htmlFor="student-dateOfBirth"
            error={errors.dateOfBirth}
            required
          >
            <input
              id="student-dateOfBirth"
              name="dateOfBirth"
              type="date"
              value={values.dateOfBirth}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.dateOfBirth)}
            />
          </Field>

          <Field label="Gender" htmlFor="student-gender" error={errors.gender} required>
            <select
              id="student-gender"
              name="gender"
              value={values.gender}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.gender)}
            >
              <option value="">Select gender</option>
              {GENDERS.map((gender) => (
                <option key={gender} value={gender}>{gender}</option>
              ))}
            </select>
          </Field>

          <Field label="Course" htmlFor="student-course" error={errors.course} required>
            <select
              id="student-course"
              name="course"
              value={values.course}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.course)}
            >
              <option value="">Select course</option>
              {COURSES.map((course) => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>
          </Field>

          <Field
            label="Year Level"
            htmlFor="student-yearLevel"
            error={errors.yearLevel}
            required
          >
            <select
              id="student-yearLevel"
              name="yearLevel"
              value={values.yearLevel}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.yearLevel)}
            >
              <option value="">Select year level</option>
              {YEAR_LEVELS.map((level) => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </Field>

          <Field
            label="Address"
            htmlFor="student-address"
            error={errors.address}
            required
          >
            <textarea
              id="student-address"
              name="address"
              rows="2"
              placeholder="Street, city, state"
              value={values.address}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.address)}
            />
          </Field>
        </div>

        <div className="form-actions">
          <p className="muted form-note"><span className="required-mark">*</span> Required fields</p>
          <div className="form-actions__buttons">
            {isEditing && (
              <button type="button" className="btn btn--secondary" onClick={onCancel}>
                Discard
              </button>
            )}
            <button type="submit" className="btn btn--primary">
              {isEditing ? 'Save Changes' : 'Register Student'}
            </button>
          </div>
        </div>
      </form>
    </section>
  )
}
