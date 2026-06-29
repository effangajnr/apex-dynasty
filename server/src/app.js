const express        = require('express')
const cors           = require('cors')
const path           = require('path')
const auth           = require('./middleware/authMiddleware')
const role           = require('./middleware/roleMiddleware')
const { SUPER, SUPER_ADMIN, SUPER_ADMIN_P, SUPER_ADMIN_T, SUPER_ADMIN_P_T, ALL } = require('./middleware/roles')
const errorHandler   = require('./middleware/errorHandler')

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

// ── Public routes ──────────────────────────────────────
app.use('/api/auth', require('./modules/auth/auth.routes'))

// ── Protected routes ───────────────────────────────────
// All routes below require a valid JWT
app.use('/api', auth)

// Schools
app.use('/api/schools',        require('./modules/schools/schools.routes'))

// Students — all roles view, admin/super write
app.use('/api/students',       require('./modules/students/students.routes'))

// Staff — principal+ view, admin/super write
app.use('/api/staff',          require('./modules/staff/staff.routes'))

// Classes — principal+ view, admin/super write
app.use('/api/classes',        require('./modules/classes/classes.routes'))

// Subjects — principal+ view, admin/super write
app.use('/api/subjects',       require('./modules/subjects/subjects.routes'))

// Class subjects
app.use('/api/class-subjects', require('./modules/class_subjects/class_subjects.routes'))

// Parents — principal+ view, admin/super write
app.use('/api/parents',        require('./modules/parents/parents.routes'))

// Attendance — admin/teacher write, principal view history
app.use('/api/attendance/students', require('./modules/attendance/student/studentAttendance.routes'))
app.use('/api/attendance/staff',    require('./modules/attendance/staff/staffAttendance.routes'))

// Results — admin/teacher write, principal view
app.use('/api/results',        require('./modules/results/results.routes'))

// Fees — admin/super only
app.use('/api/fees/categories',  require('./modules/fees/categories/feeCategories.routes'))
app.use('/api/fees/structures',  require('./modules/fees/structures/feeStructures.routes'))
app.use('/api/fees/assignments', require('./modules/fees/assignments/feeAssignments.routes'))
app.use('/api/fees/payments',    require('./modules/fees/payments/feePayments.routes'))

// Announcements — all view, admin/super write
app.use('/api/announcements',  require('./modules/announcements/announcements.routes'))

// Gallery — all view, admin/super write
app.use('/api/gallery/albums', require('./modules/gallery/albums/galleryAlbums.routes'))
app.use('/api/gallery/photos', require('./modules/gallery/photos/galleryPhotos.routes'))

// Admissions — principal+ view, admin/super write
app.use('/api/admissions',     require('./modules/admissions/admissions.routes'))

// Settings — admin/super only
app.use('/api/settings',       require('./modules/settings/settings.routes'))

// Timetable — all view, admin/super write
app.use('/api/timetable',      require('./modules/timetable/timetable.routes'))

// Salary — principal+ view, admin/super write, principal approve
app.use('/api/salary',         require('./modules/salary/salary.routes'))

// Users — super admin only
app.use('/api/users',          require('./modules/users/users.routes'))

app.use(errorHandler)

module.exports = app