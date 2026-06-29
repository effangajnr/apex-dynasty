import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute.jsx'
import RoleRoute      from './RoleRoute.jsx'
import AdminLayout    from '../layouts/AdminLayout.jsx'

import Login     from '../pages/auth/Login.jsx'
import Dashboard from '../pages/dashboard/Dashboard.jsx'

import StudentsList from '../pages/students/StudentsList.jsx'
import StudentForm  from '../pages/students/StudentForm.jsx'
import StudentView  from '../pages/students/StudentView.jsx'

import StaffList from '../pages/staff/StaffList.jsx'
import StaffForm from '../pages/staff/StaffForm.jsx'
import StaffView from '../pages/staff/StaffView.jsx'

import ClassesList from '../pages/classes/ClassesList.jsx'
import ClassForm   from '../pages/classes/ClassForm.jsx'

import SubjectsList from '../pages/subjects/SubjectsList.jsx'
import SubjectForm  from '../pages/subjects/SubjectForm.jsx'

import ParentsList from '../pages/parents/ParentsList.jsx'
import ParentForm  from '../pages/parents/ParentForm.jsx'

import AttendanceStudents from '../pages/attendance/AttendanceStudents.jsx'
import AttendanceStaff    from '../pages/attendance/AttendanceStaff.jsx'
import AttendanceHistory  from '../pages/attendance/AttendanceHistory.jsx'

import ResultsEnter      from '../pages/results/ResultsEnter.jsx'
import ResultsBroadsheet from '../pages/results/ResultsBroadsheet.jsx'
import ResultsReport     from '../pages/results/ResultsReport.jsx'

import FeesCategories  from '../pages/fees/FeesCategories.jsx'
import FeesStructures  from '../pages/fees/FeesStructures.jsx'
import FeesAssignments from '../pages/fees/FeesAssignments.jsx'
import FeesPayments    from '../pages/fees/FeesPayments.jsx'

import AnnouncementsList from '../pages/announcements/AnnouncementsList.jsx'
import AnnouncementForm  from '../pages/announcements/AnnouncementForm.jsx'

import AdmissionsList from '../pages/admissions/AdmissionsList.jsx'

import GalleryAlbums    from '../pages/gallery/GalleryAlbums.jsx'
import GalleryAlbumView from '../pages/gallery/GalleryAlbumView.jsx'

import SalaryPage    from '../pages/salary/SalaryPage.jsx'
import TimetablePage from '../pages/timetable/TimetablePage.jsx'
import SettingsPage  from '../pages/settings/SettingsPage.jsx'

import UsersList from '../pages/users/UsersList.jsx'
import UserForm  from '../pages/users/UserForm.jsx'

// Role groups
const ALL             = ['super_admin', 'admin', 'principal', 'teacher', 'staff']
const SUPER           = ['super_admin']
const SUPER_ADMIN     = ['super_admin', 'admin']
const SUPER_ADMIN_PRINCIPAL = ['super_admin', 'admin', 'principal']
const SUPER_ADMIN_TEACHER   = ['super_admin', 'admin', 'teacher']
const SUPER_ADMIN_PRINCIPAL_TEACHER = ['super_admin', 'admin', 'principal', 'teacher']

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>

          <Route path="/"          element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Students — all view, admin/super can add/edit */}
          <Route path="/students"          element={<StudentsList />} />
          <Route path="/students/:id"      element={<StudentView />} />
          <Route path="/students/new"      element={<RoleRoute roles={SUPER_ADMIN}><StudentForm /></RoleRoute>} />
          <Route path="/students/:id/edit" element={<RoleRoute roles={SUPER_ADMIN}><StudentForm /></RoleRoute>} />

          {/* Staff — all view, admin/super can add/edit */}
          <Route path="/staff"             element={<StaffList />} />
          <Route path="/staff/:id"         element={<StaffView />} />
          <Route path="/staff/new"         element={<RoleRoute roles={SUPER_ADMIN}><StaffForm /></RoleRoute>} />
          <Route path="/staff/:id/edit"    element={<RoleRoute roles={SUPER_ADMIN}><StaffForm /></RoleRoute>} />

          {/* Classes — admin/super only */}
          <Route path="/classes"           element={<RoleRoute roles={SUPER_ADMIN_PRINCIPAL}><ClassesList /></RoleRoute>} />
          <Route path="/classes/new"       element={<RoleRoute roles={SUPER_ADMIN}><ClassForm /></RoleRoute>} />
          <Route path="/classes/:id/edit"  element={<RoleRoute roles={SUPER_ADMIN}><ClassForm /></RoleRoute>} />

          {/* Subjects — admin/super only */}
          <Route path="/subjects"          element={<RoleRoute roles={SUPER_ADMIN_PRINCIPAL}><SubjectsList /></RoleRoute>} />
          <Route path="/subjects/new"      element={<RoleRoute roles={SUPER_ADMIN}><SubjectForm /></RoleRoute>} />
          <Route path="/subjects/:id/edit" element={<RoleRoute roles={SUPER_ADMIN}><SubjectForm /></RoleRoute>} />

          {/* Parents — admin/super add/edit, principal view */}
          <Route path="/parents"           element={<RoleRoute roles={SUPER_ADMIN_PRINCIPAL}><ParentsList /></RoleRoute>} />
          <Route path="/parents/new"       element={<RoleRoute roles={SUPER_ADMIN}><ParentForm /></RoleRoute>} />
          <Route path="/parents/:id/edit"  element={<RoleRoute roles={SUPER_ADMIN}><ParentForm /></RoleRoute>} />

          {/* Attendance — admin/super/teacher mark, principal view history */}
          <Route path="/attendance"                element={<Navigate to="/attendance/students" replace />} />
          <Route path="/attendance/students"       element={<RoleRoute roles={SUPER_ADMIN_TEACHER}><AttendanceStudents /></RoleRoute>} />
          <Route path="/attendance/staff"          element={<RoleRoute roles={SUPER_ADMIN}><AttendanceStaff /></RoleRoute>} />
          <Route path="/attendance/history"        element={<RoleRoute roles={SUPER_ADMIN_PRINCIPAL_TEACHER}><AttendanceHistory /></RoleRoute>} />

          {/* Results — admin/super/teacher enter, principal view */}
          <Route path="/results"                   element={<Navigate to="/results/enter" replace />} />
          <Route path="/results/enter"             element={<RoleRoute roles={SUPER_ADMIN_TEACHER}><ResultsEnter /></RoleRoute>} />
          <Route path="/results/broadsheet"        element={<RoleRoute roles={SUPER_ADMIN_PRINCIPAL_TEACHER}><ResultsBroadsheet /></RoleRoute>} />
          <Route path="/results/report"            element={<RoleRoute roles={SUPER_ADMIN_PRINCIPAL_TEACHER}><ResultsReport /></RoleRoute>} />

          {/* Fees — admin/super only */}
          <Route path="/fees"                      element={<Navigate to="/fees/categories" replace />} />
          <Route path="/fees/categories"           element={<RoleRoute roles={SUPER_ADMIN}><FeesCategories /></RoleRoute>} />
          <Route path="/fees/structures"           element={<RoleRoute roles={SUPER_ADMIN}><FeesStructures /></RoleRoute>} />
          <Route path="/fees/assignments"          element={<RoleRoute roles={SUPER_ADMIN}><FeesAssignments /></RoleRoute>} />
          <Route path="/fees/payments"             element={<RoleRoute roles={SUPER_ADMIN}><FeesPayments /></RoleRoute>} />

          {/* Announcements — admin/super manage, principal/teacher/staff view */}
          <Route path="/announcements"             element={<AnnouncementsList />} />
          <Route path="/announcements/new"         element={<RoleRoute roles={SUPER_ADMIN}><AnnouncementForm /></RoleRoute>} />
          <Route path="/announcements/:id/edit"    element={<RoleRoute roles={SUPER_ADMIN}><AnnouncementForm /></RoleRoute>} />

          {/* Admissions — admin/super/principal */}
          <Route path="/admissions"                element={<RoleRoute roles={SUPER_ADMIN_PRINCIPAL}><AdmissionsList /></RoleRoute>} />

          {/* Gallery — all */}
          <Route path="/gallery"                   element={<GalleryAlbums />} />
          <Route path="/gallery/:id"               element={<GalleryAlbumView />} />

          {/* Salary — admin/super manage, principal view/approve */}
          <Route path="/salary"                    element={<RoleRoute roles={SUPER_ADMIN_PRINCIPAL}><SalaryPage /></RoleRoute>} />

          {/* Timetable — admin/super manage, teacher/principal view */}
          <Route path="/timetable"                 element={<RoleRoute roles={SUPER_ADMIN_PRINCIPAL_TEACHER}><TimetablePage /></RoleRoute>} />

          {/* Settings — admin/super only */}
          <Route path="/settings"                  element={<RoleRoute roles={SUPER_ADMIN}><SettingsPage /></RoleRoute>} />

          {/* Users — super admin only */}
          <Route path="/users"                     element={<RoleRoute roles={SUPER}><UsersList /></RoleRoute>} />
          <Route path="/users/new"                 element={<RoleRoute roles={SUPER}><UserForm /></RoleRoute>} />
          <Route path="/users/:id/edit"            element={<RoleRoute roles={SUPER}><UserForm /></RoleRoute>} />

        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}