import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSchool } from '../../context/SchoolContext'
import { useAuth } from '../../context/AuthContext'
import classService from '../../services/classService'
import RoleGuard from '../../components/auth/RoleGuard.jsx'
import { MdAdd } from 'react-icons/md'
import DataTable from 'datatables.net-react'
import DT from 'datatables.net-dt'
import 'datatables.net-dt/css/dataTables.dataTables.css'
import Swal from 'sweetalert2'
import { toast } from 'react-toastify'

DataTable.use(DT)

export default function ClassesList() {
  const { currentSchoolId } = useSchool()
  const { user }            = useAuth()
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate              = useNavigate()

  const canEdit = ['super_admin', 'admin'].includes(user?.role)

  useEffect(() => { if (!currentSchoolId) return; load() }, [currentSchoolId])

  const load = async () => {
    setLoading(true)
    try {
      const res = await classService.getAll(currentSchoolId)
      setClasses(res.data.data)
    } catch { toast.error('Failed to load classes') }
    finally { setLoading(false) }
  }

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Class?', text: 'This will also remove all subjects assigned to this class.', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#dc2626', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete',
    })
    if (!result.isConfirmed) return
    try {
      await classService.delete(id)
      toast.success('Class deleted successfully')
      load()
    } catch (err) { toast.error(err.response?.data?.message || 'Delete failed') }
  }

  const columns = [
    { title: 'Class Name', data: 'name',     render: (data) => `<span class="font-medium text-gray-800">${data}</span>` },
    { title: 'Arm',        data: 'arm',      render: (data) => data || '-' },
    { title: 'Level',      data: 'level',    render: (data) => `<span class="capitalize">${data || '-'}</span>` },
    { title: 'Capacity',   data: 'capacity', render: (data) => data || '-' },
    {
      title: 'Actions', data: 'id', orderable: false,
      render: (id) => `
        <div class="flex items-center gap-2">
          ${canEdit ? `
            <button onclick="editClass(${id})" class="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg" title="Edit">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
            </button>
            <button onclick="deleteClass(${id})" class="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Delete">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
            </button>
          ` : '-'}
        </div>`,
    },
  ]

  useEffect(() => {
    window.editClass   = (id) => navigate(`/classes/${id}/edit`)
    window.deleteClass = (id) => handleDelete(id)
    return () => { delete window.editClass; delete window.deleteClass }
  }, [navigate])

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Classes</h1>
          <p className="text-gray-500 text-sm mt-1">{classes.length} classes</p>
        </div>
        <RoleGuard roles={['super_admin', 'admin']}>
          <button onClick={() => navigate('/classes/new')} className="btn-primary flex items-center gap-2">
            <MdAdd className="text-lg" /> Add Class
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
            <DataTable data={classes} columns={columns} className="w-full"
              options={{ pageLength: 10, order: [[0,'asc']], responsive: true,
                language: { search: 'Search:', emptyTable: 'No classes found' } }}>
              <thead><tr><th>Class Name</th><th>Arm</th><th>Level</th><th>Capacity</th><th>Actions</th></tr></thead>
            </DataTable>
          </div>
        )}
      </div>
    </div>
  )
}