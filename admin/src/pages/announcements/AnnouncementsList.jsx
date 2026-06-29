import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSchool } from '../../context/SchoolContext'
import { useAuth } from '../../context/AuthContext'
import announcementService from '../../services/announcementService'
import RoleGuard from '../../components/auth/RoleGuard.jsx'
import { MdAdd } from 'react-icons/md'
import DataTable from 'datatables.net-react'
import DT from 'datatables.net-dt'
import 'datatables.net-dt/css/dataTables.dataTables.css'
import Swal from 'sweetalert2'
import { toast } from 'react-toastify'

DataTable.use(DT)

export default function AnnouncementsList() {
  const { currentSchoolId }               = useSchool()
  const { user }                          = useAuth()
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading]             = useState(true)
  const navigate                          = useNavigate()

  const canEdit = ['super_admin', 'admin'].includes(user?.role)

  useEffect(() => {
    if (!currentSchoolId) return
    load()
  }, [currentSchoolId])

  const load = async () => {
    setLoading(true)
    try {
      const res = await announcementService.getAll(currentSchoolId)
      setAnnouncements(res.data.data)
    } catch {
      toast.error('Failed to load announcements')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Announcement?', text: 'This action cannot be undone.', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#dc2626', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete',
    })
    if (!result.isConfirmed) return
    try {
      await announcementService.delete(id)
      toast.success('Announcement deleted')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  const columns = [
    {
      title: 'Title', data: 'title',
      render: (data) => `<span class="font-medium text-gray-800">${data}</span>`,
    },
    {
      title: 'Audience', data: 'audience',
      render: (data) => `<span class="badge-info capitalize">${data}</span>`,
    },
    {
      title: 'Public', data: 'is_public',
      render: (data) => data
        ? `<span class="badge-success">Yes</span>`
        : `<span class="badge-danger">No</span>`,
    },
    { title: 'Posted By', data: 'posted_by_name', render: (data) => data || '-' },
    {
      title: 'Date', data: 'created_at',
      render: (data) => new Date(data).toLocaleDateString('en-GB'),
    },
    {
      title: 'Actions', data: 'id', orderable: false,
      render: (id) => `
        <div class="flex items-center gap-2">
          ${canEdit ? `
            <button onclick="editAnnouncement(${id})" class="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg" title="Edit">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
              </svg>
            </button>
            <button onclick="deleteAnnouncement(${id})" class="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Delete">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
              </svg>
            </button>
          ` : ''}
        </div>`,
    },
  ]

  useEffect(() => {
    window.editAnnouncement   = (id) => navigate(`/announcements/${id}/edit`)
    window.deleteAnnouncement = (id) => handleDelete(id)
    return () => { delete window.editAnnouncement; delete window.deleteAnnouncement }
  }, [navigate])

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Announcements</h1>
          <p className="text-gray-500 text-sm mt-1">{announcements.length} announcements</p>
        </div>
        <RoleGuard roles={['super_admin', 'admin']}>
          <button onClick={() => navigate('/announcements/new')} className="btn-primary flex items-center gap-2">
            <MdAdd className="text-lg" /> New Announcement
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
            <DataTable data={announcements} columns={columns} className="w-full"
              options={{ pageLength: 10, order: [[4,'desc']], responsive: true,
                language: { search: 'Search:', emptyTable: 'No announcements found' } }}>
              <thead>
                <tr>
                  <th>Title</th><th>Audience</th><th>Public</th><th>Posted By</th><th>Date</th><th>Actions</th>
                </tr>
              </thead>
            </DataTable>
          </div>
        )}
      </div>
    </div>
  )
}