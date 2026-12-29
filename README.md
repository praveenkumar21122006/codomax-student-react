# codomax-student-react

Student Registration & Management App — a responsive React application for registering and managing student records. Data is persisted in the browser's `localStorage`, with sample records loaded on first visit.

## Features

- **Registration form** with fields for full name, email, phone, date of birth, gender, course, year level, and address
- **Form validation** on blur and submit: required fields, name/email/phone/date checks, age range (3–100), and duplicate-email prevention (case-insensitive)
- **Student directory** with responsive table (desktop) and stacked cards (mobile)
- **Detail view** modal showing the full student record
- **Search** across name, email, phone, ID, course, year level and address, plus a **course filter**
- **Edit** records by loading them into the form
- **Delete** with a confirmation dialog
- Toast notifications and automatic `localStorage` persistence

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed by Vite (default `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.jsx                       # Main state, persistence, filtering, CRUD handlers
  constants.js                  # Course, gender, year-level options and sample data
  styles.css                    # Responsive styling
  utils/validation.js           # Validation, normalization and formatting helpers
  components/
    StudentForm.jsx             # Add/edit form with inline validation
    SearchBar.jsx               # Search input and course filter
    StudentList.jsx             # Responsive student table/cards
    StudentDetailModal.jsx      # Full record view
    ConfirmDialog.jsx           # Delete confirmation
```
