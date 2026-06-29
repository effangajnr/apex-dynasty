import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSchool } from '../../context/SchoolContext'
import { useAuth } from '../../context/AuthContext'
import staffService from '../../services/staffService'
import RoleGuard from '../../components/auth/RoleGuard.jsx'
import { MdAdd } from 'react-icons/md'
import DataTable from 'datatables.net-react'
import DT from 'datatables.net-dt'
import 'datatables.net-dt/css/dataTables.dataTables.css'
import Swal from 'sweetalert2'
import { toast } from 'react-toastify'

DataTable.use(DT)

export default function StaffList() {
  const { currentSchoolId } = useSchool()
  const { user }            = useAuth()
  const [staff, setStaff]   = useState([])
  const [loading, setLoading] = useState(true)
  const navigate              = useNavigate()

  const canEdit = ['super_admin', 'admin'].includes(user?.role)

  useEffect(() => {
    if (!currentSchoolId) return
    load()
  }, [currentSchoolId])

  const load = async () => {
    setLoading(true)
    try {
      const res = await staffService.getAll(currentSchoolId)
      setStaff(res.data.data)
    } catch {
      toast.error('Failed to load staff')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Staff Member?', text: 'This action cannot be undone.', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#dc2626', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete',
    })
    if (!result.isConfirmed) return
    try {
      await staffService.delete(id)
      toast.success('Staff member deleted successfully')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  const columns = [
    {
      title: 'Staff No', data: 'staff_no',
      render: (data) => `<span class="text-primary-700 font-medium">${data}</span>`,
    },
    {
      title: 'Name', data: null,
      render: (data) => {
        const initials = `${data.first_name[0]}${data.last_name[0]}`
        const photo    = data.photo_url
          ? `<img src="http://localhost:4000${data.photo_url}" class="w-8 h-8 rounded-full object-cover" />`
          : `<div class="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 text-xs font-semibold">${initials}</div>`
        return `<div class="flex items-center gap-2">${photo}<span class="font-medium text-gray-800">${data.first_name} ${data.last_name}</span></div>`
      },
    },
    { title: 'Role',       data: 'role',       render: (data) => `<span class="capitalize">${data || '-'}</span>` },
    { title: 'Department', data: 'department', render: (data) => data || '-' },
    { title: 'Phone',      data: 'phone',      render: (data) => data || '-' },
    {
      title: 'Status', data: 'is_active',
      render: (data) => data
        ? `<span class="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Active</span>`
        : `<span class="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Inactive</span>`,
    },
    {
      title: 'Actions', data: 'id', orderable: false,
      render: (id) => `
        <div class="flex items-center gap-2">
          <button onclick="viewStaff(${id})" class="p-1.5 text-green-600 hover:bg-green-50 rounded-lg" title="View">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
          </button>
          ${canEdit ? `
            <button onclick="editStaff(${id})" class="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg" title="Edit">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
            </button>
            <button onclick="deleteStaff(${id})" class="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Delete">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
            </button>
          ` : ''}
        </div>`,
    },
  ]

  useEffect(() => {
    window.viewStaff   = (id) => navigate(`/staff/${id}`)
    window.editStaff   = (id) => navigate(`/staff/${id}/edit`)
    window.deleteStaff = (id) => handleDelete(id)
    return () => { delete window.viewStaff; delete window.editStaff; delete window.deleteStaff }
  }, [navigate])

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Staff</h1>
          <p className="text-gray-500 text-sm mt-1">{staff.length} staff members</p>
        </div>
        <RoleGuard roles={['super_admin', 'admin']}>
          <button onClick={() => navigate('/staff/new')} className="btn-primary flex items-center gap-2">
            <MdAdd className="text-lg" /> Add Staff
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
            <DataTable data={staff} columns={columns} className="w-full"
              options={{ pageLength: 10, lengthMenu: [10,25,50], order: [[0,'asc']], responsive: true,
                language: { search: 'Search:', info: 'Showing _START_ to _END_ of _TOTAL_ staff', emptyTable: 'No staff found' } }}>
              <thead><tr><th>Staff No</th><th>Name</th><th>Role</th><th>Department</th><th>Phone</th><th>Status</th><th>Actions</th></tr></thead>
            </DataTable>
          </div>
        )}
      </div>
    </div>
  )
}