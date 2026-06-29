import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSchool } from '../../context/SchoolContext'
import { useAuth } from '../../context/AuthContext'
import subjectService from '../../services/subjectService'
import RoleGuard from '../../components/auth/RoleGuard.jsx'
import { MdAdd } from 'react-icons/md'
import DataTable from 'datatables.net-react'
import DT from 'datatables.net-dt'
import 'datatables.net-dt/css/dataTables.dataTables.css'
import Swal from 'sweetalert2'
import { toast } from 'react-toastify'

DataTable.use(DT)

export default function SubjectsList() {
  const { currentSchoolId } = useSchool()
  const { user }            = useAuth()
  const [subjects, setSubjects] = useState([])
  const [loading, setLoading]   = useState(true)
  const navigate                = useNavigate()

  const canEdit = ['super_admin', 'admin'].includes(user?.role)

  useEffect(() => {
    if (!currentSchoolId) return
    load()
  }, [currentSchoolId])

  const load = async () => {
    setLoading(true)
    try {
      const res = await subjectService.getAll(currentSchoolId)
      setSubjects(res.data.data)
    } catch {
      toast.error('Failed to load subjects')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title:              'Delete Subject?',
      text:               'This action cannot be undone.',
      icon:               'warning',
      showCancelButton:   true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor:  '#6b7280',
      confirmButtonText:  'Yes, delete',
      cancelButtonText:   'Cancel',
    })
    if (!result.isConfirmed) return
    try {
      await subjectService.delete(id)
      toast.success('Subject deleted successfully')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  const columns = [
    {
      title:  'Code',
      data:   'code',
      render: (data) => `<span class="font-medium text-primary-700">${data}</span>`,
    },
    { title: 'Name', data: 'name' },
    {
      title:  'Category',
      data:   'category',
      render: (data) => `<span class="capitalize">${data || '-'}</span>`,
    },
    {
      title:     'Actions',
      data:      'id',
      orderable: false,
      render: (id) => `
        <div class="flex items-center gap-2">
          ${canEdit ? `
            <button onclick="editSubject(${id})" class="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg" title="Edit">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
              </svg>
            </button>
            <button onclick="deleteSubject(${id})" class="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Delete">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
              </svg>
            </button>
          ` : ''}
        </div>
      `,
    },
  ]

  useEffect(() => {
    window.editSubject   = (id) => navigate(`/subjects/${id}/edit`)
    window.deleteSubject = (id) => handleDelete(id)
    return () => {
      delete window.editSubject
      delete window.deleteSubject
    }
  }, [navigate])

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Subjects</h1>
          <p className="text-gray-500 text-sm mt-1">{subjects.length} subjects</p>
        </div>
        <RoleGuard roles={['super_admin', 'admin']}>
          <button
            onClick={() => navigate('/subjects/new')}
            className="btn-primary flex items-center gap-2"
          >
            <MdAdd className="text-lg" /> Add Subject
          </button>
        </RoleGuard>
      </div>

      <div className="card p-0 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
          </div>
        ) : (
          <div className="p-4">
            <DataTable
              data={subjects}
              columns={columns}
              className="w-full"
              options={{
                pageLength: 10,
                lengthMenu: [10, 25, 50],
                order:      [[0, 'asc']],
                responsive: true,
                language: {
                  search:     'Search:',
                  info:       'Showing _START_ to _END_ of _TOTAL_ subjects',
                  emptyTable: 'No subjects found',
                },
              }}
            >
              <thead>
                <tr>
                  <th>Code</th><th>Name</th><th>Category</th><th>Actions</th>
                </tr>
              </thead>
            </DataTable>
          </div>
        )}
      </div>
    </div>
  )
}