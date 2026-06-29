import { useState, useEffect } from 'react'
import { useSchool } from '../../context/SchoolContext'
import { useAuth } from '../../context/AuthContext'
import admissionService from '../../services/admissionService'
import { MdFilterList } from 'react-icons/md'
import DataTable from 'datatables.net-react'
import DT from 'datatables.net-dt'
import 'datatables.net-dt/css/dataTables.dataTables.css'
import Swal from 'sweetalert2'
import { toast } from 'react-toastify'

DataTable.use(DT)

export default function AdmissionsList() {
  const { currentSchoolId }         = useSchool()
  const { user }                    = useAuth()
  const [admissions, setAdmissions] = useState([])
  const [status, setStatus]         = useState('')
  const [loading, setLoading]       = useState(true)

  const canReview = ['super_admin', 'admin', 'principal'].includes(user?.role)
  const canDelete = ['super_admin', 'admin'].includes(user?.role)

  useEffect(() => {
    if (!currentSchoolId) return
    load()
  }, [currentSchoolId, status])

  const load = async () => {
    setLoading(true)
    try {
      const res = await admissionService.getAll(currentSchoolId, status)
      setAdmissions(res.data.data)
    } catch {
      toast.error('Failed to load admissions')
    } finally {
      setLoading(false)
    }
  }

  const handleReview = async (id, newStatus) => {
    const label  = newStatus === 'approved' ? 'Approve' : 'Reject'
    const result = await Swal.fire({
      title: `${label} Admission?`,
      text:  `Are you sure you want to ${label.toLowerCase()} this application?`,
      icon:  newStatus === 'approved' ? 'question' : 'warning',
      showCancelButton:   true,
      confirmButtonColor: newStatus === 'approved' ? '#16a34a' : '#dc2626',
      cancelButtonColor:  '#6b7280',
      confirmButtonText:  `Yes, ${label.toLowerCase()}`,
    })
    if (!result.isConfirmed) return
    try {
      await admissionService.review(id, newStatus)
      toast.success(`Admission ${label.toLowerCase()}d successfully`)
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed')
    }
  }

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Admission?', text: 'This action cannot be undone.', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#dc2626', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete',
    })
    if (!result.isConfirmed) return
    try {
      await admissionService.delete(id)
      toast.success('Admission deleted')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  const columns = [
    {
      title: 'Applicant', data: null,
      render: (data) => `<span class="font-medium text-gray-800">${data.applicant_first_name} ${data.applicant_last_name}</span>`,
    },
    { title: 'Class',  data: 'desired_class', render: (data) => data || '-' },
    { title: 'Parent', data: 'parent_name',   render: (data) => data || '-' },
    { title: 'Phone',  data: 'parent_phone',  render: (data) => data || '-' },
    {
      title: 'Status', data: 'status',
      render: (data) => {
        const map = { pending: 'badge-warning', approved: 'badge-success', rejected: 'badge-danger' }
        return `<span class="${map[data] || 'badge-info'} capitalize">${data}</span>`
      },
    },
    {
      title: 'Date', data: 'created_at',
      render: (data) => new Date(data).toLocaleDateString('en-GB'),
    },
    {
      title: 'Actions', data: null, orderable: false,
      render: (data) => `
        <div class="flex items-center gap-2">
          ${canReview && data.status === 'pending' ? `
            <button onclick="approveAdmission(${data.id})" class="p-1.5 text-green-600 hover:bg-green-50 rounded-lg" title="Approve">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
            </button>
            <button onclick="rejectAdmission(${data.id})" class="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Reject">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </button>
          ` : ''}
          ${canDelete ? `
            <button onclick="deleteAdmission(${data.id})" class="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Delete">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
            </button>
          ` : ''}
        </div>`,
    },
  ]

  useEffect(() => {
    window.approveAdmission = (id) => handleReview(id, 'approved')
    window.rejectAdmission  = (id) => handleReview(id, 'rejected')
    window.deleteAdmission  = (id) => handleDelete(id)
    return () => {
      delete window.approveAdmission
      delete window.rejectAdmission
      delete window.deleteAdmission
    }
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Admissions</h1>
          <p className="text-gray-500 text-sm mt-1">{admissions.length} applications</p>
        </div>
        <div className="flex items-center gap-3">
          <MdFilterList className="text-gray-400" />
          <select value={status} onChange={e => setStatus(e.target.value)} className="input w-auto">
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>
      <div className="card p-0 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
          </div>
        ) : (
          <div className="p-4">
            <DataTable data={admissions} columns={columns} className="w-full"
              options={{ pageLength: 10, order: [[5,'desc']], responsive: true,
                language: { search: 'Search:', emptyTable: 'No admissions found' } }}>
              <thead>
                <tr>
                  <th>Applicant</th><th>Class</th><th>Parent</th><th>Phone</th><th>Status</th><th>Date</th><th>Actions</th>
                </tr>
              </thead>
            </DataTable>
          </div>
        )}
      </div>
    </div>
  )
}