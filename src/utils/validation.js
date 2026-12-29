const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M}\s'.-]*$/u
const PHONE_PATTERN = /^[+]?[\d\s().-]+$/

export function calculateAge(dateString) {
  const birth = new Date(`${dateString}T00:00:00`)
  if (Number.isNaN(birth.getTime())) return null

  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1
  }
  return age
}

export function validateStudent(values, students = [], editingId = null) {
  const errors = {}
  const fullName = values.fullName.trim()
  const email = values.email.trim()
  const phone = values.phone.trim()
  const address = values.address.trim()

  if (!fullName) {
    errors.fullName = 'Full name is required.'
  } else if (fullName.length < 2 || fullName.length > 60) {
    errors.fullName = 'Name must be between 2 and 60 characters.'
  } else if (!NAME_PATTERN.test(fullName)) {
    errors.fullName = 'Name may only contain letters, spaces, hyphens, apostrophes and periods.'
  }

  if (!email) {
    errors.email = 'Email address is required.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address (e.g. name@university.edu).'
  } else if (
    students.some(
      (student) =>
        student.id !== editingId &&
        student.email.toLowerCase() === email.toLowerCase(),
    )
  ) {
    errors.email = 'A student with this email is already registered.'
  }

  const digits = phone.replace(/\D/g, '')
  if (!phone) {
    errors.phone = 'Phone number is required.'
  } else if (!PHONE_PATTERN.test(phone) || digits.length < 7 || digits.length > 15) {
    errors.phone = 'Enter a valid phone number (7–15 digits).'
  }

  if (!values.dateOfBirth) {
    errors.dateOfBirth = 'Date of birth is required.'
  } else {
    const age = calculateAge(values.dateOfBirth)
    const birth = new Date(`${values.dateOfBirth}T00:00:00`)
    const resolvedDate = `${birth.getFullYear()}-${String(birth.getMonth() + 1).padStart(2, '0')}-${String(birth.getDate()).padStart(2, '0')}`
    if (age === null || resolvedDate !== values.dateOfBirth) {
      errors.dateOfBirth = 'Enter a valid date of birth.'
    } else if (birth > new Date()) {
      errors.dateOfBirth = 'Date of birth cannot be in the future.'
    } else if (age < 3 || age > 100) {
      errors.dateOfBirth = 'Age must be between 3 and 100 years.'
    }
  }

  if (!values.gender) {
    errors.gender = 'Please select a gender.'
  }

  if (!values.course) {
    errors.course = 'Please select a course.'
  }

  if (!values.yearLevel) {
    errors.yearLevel = 'Please select a year level.'
  }

  if (!address) {
    errors.address = 'Address is required.'
  } else if (address.length < 10) {
    errors.address = 'Address must be at least 10 characters.'
  } else if (address.length > 200) {
    errors.address = 'Address must be under 200 characters.'
  }

  return errors
}

export function normalizeStudentValues(values) {
  return {
    fullName: values.fullName.trim().replace(/\s+/g, ' '),
    email: values.email.trim().toLowerCase(),
    phone: values.phone.trim(),
    dateOfBirth: values.dateOfBirth,
    gender: values.gender,
    course: values.course,
    yearLevel: values.yearLevel,
    address: values.address.trim().replace(/\s+/g, ' '),
  }
}

export function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function formatDate(dateString) {
  if (!dateString) return '—'
  const date = new Date(`${dateString}T00:00:00`)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
