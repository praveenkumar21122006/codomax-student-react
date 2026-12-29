import { useEffect, useMemo, useRef, useState } from 'react'
import ConfirmDialog from './components/ConfirmDialog.jsx'
import SearchBar from './components/SearchBar.jsx'
import StudentDetailModal from './components/StudentDetailModal.jsx'
import StudentForm from './components/StudentForm.jsx'
import StudentList from './components/StudentList.jsx'
import { SAMPLE_STUDENTS } from './constants.js'

const STORAGE_KEY = 'student-management:students:v1'

function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // Fall back to sample data if storage is unavailable or corrupt.
  }
  return SAMPLE_STUDENTS
}

function nextStudentId(students) {
  const numbers = students
    .map((student) => /^STU-(\d+)$/.exec(student.id)?.[1])
    .filter(Boolean)
    .map(Number)
  const next = Math.max(1000, ...numbers) + 1
  return `STU-${String(next).padStart(4, '0')}`
}

export default function App() {
  const [students, setStudents] = useState(loadStudents)
  const [editingStudent, setEditingStudent] = useState(null)
  const [detailStudent, setDetailStudent] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [courseFilter, setCourseFilter] = useState('')
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)
  const formRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
    } catch {
      // Ignore storage quota or privacy-mode errors.
    }
  }, [students])

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  function showToast(message, type = 'success') {
    clearTimeout(toastTimer.current)
    setToast({ message, type })
    toastTimer.current = setTimeout(() => setToast(null), 3500)
  }

  const filteredStudents = useMemo(() => {
    const term = searchQuery.trim().toLowerCase()
    return students.filter((student) => {
      if (courseFilter && student.course !== courseFilter) return false
      if (!term) return true
      return [
        student.id,
        student.fullName,
        student.email,
        student.phone,
        student.course,
        student.yearLevel,
        student.address,
      ].some((field) => field?.toLowerCase().includes(term))
    })
  }, [students, searchQuery, courseFilter])

  const courseCount = useMemo(
    () => new Set(students.map((student) => student.course)).size,
    [students],
  )

  const hasFilters = Boolean(searchQuery.trim()) || Boolean(courseFilter)

  function handleAdd(values) {
    const student = {
      ...values,
      id: nextStudentId(students),
      createdAt: new Date().toISOString(),
    }
    setStudents((prev) => [student, ...prev])
    showToast(`${student.fullName} registered successfully.`)
  }

  function handleUpdate(values) {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === editingStudent.id ? { ...student, ...values } : student,
      ),
    )
    showToast(`${values.fullName}'s record updated.`)
    setEditingStudent(null)
  }

  function handleEdit(student) {
    setEditingStudent(student)
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function handleDelete(student) {
    setStudents((prev) => prev.filter((item) => item.id !== student.id))
    if (editingStudent?.id === student.id) setEditingStudent(null)
    if (detailStudent?.id === student.id) setDetailStudent(null)
    setDeleteTarget(null)
    showToast(`${student.fullName}'s record deleted.`, 'info')
  }

  function clearFilters() {
    setSearchQuery('')
    setCourseFilter('')
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container app-header__inner">
          <div className="brand">
            <span className="brand__mark" aria-hidden="true">SM</span>
            <div>
              <h1>Student Registration &amp; Management</h1>
              <p>Create, search and maintain student records in one place.</p>
            </div>
          </div>
          <div className="stats" aria-label="Summary">
            <div className="stat">
              <span className="stat__value">{students.length}</span>
              <span className="stat__label">Students</span>
            </div>
            <div className="stat">
              <span className="stat__value">{courseCount}</span>
              <span className="stat__label">Courses</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container main-content">
        <div ref={formRef}>
          <StudentForm
            initialStudent={editingStudent}
            students={students}
            onSubmit={editingStudent ? handleUpdate : handleAdd}
            onCancel={() => setEditingStudent(null)}
          />
        </div>

        <div className="directory">
          <SearchBar
            query={searchQuery}
            onQueryChange={setSearchQuery}
            courseFilter={courseFilter}
            onCourseChange={setCourseFilter}
            resultCount={filteredStudents.length}
            totalCount={students.length}
            onClear={clearFilters}
          />

          <StudentList
            students={filteredStudents}
            query={searchQuery}
            hasFilters={hasFilters}
            onClearFilters={clearFilters}
            onView={setDetailStudent}
            onEdit={handleEdit}
            onDelete={setDeleteTarget}
          />
        </div>
      </main>

      <footer className="app-footer container">
        Data is saved automatically in your browser's local storage.
      </footer>

      <StudentDetailModal
        student={detailStudent}
        onClose={() => setDetailStudent(null)}
        onEdit={handleEdit}
      />

      <ConfirmDialog
        student={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />

      {toast && (
        <div className={`toast toast--${toast.type}`} role="status" aria-live="polite">
          {toast.message}
          <button type="button" aria-label="Dismiss notification" onClick={() => setToast(null)}>×</button>
        </div>
      )}
    </div>
  )
}
