import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import schoolService from '../services/schoolService'

const SchoolContext = createContext()

export function SchoolProvider({ children }) {
  const { user, token }                   = useAuth()
  const [schools, setSchools]             = useState([])
  const [currentSchoolId, setCurrentSchoolId] = useState(null)
  const [loading, setLoading]             = useState(false)

  useEffect(() => {
    if (token && user) {
      loadSchools()
    } else {
      setSchools([])
      setCurrentSchoolId(null)
    }
  }, [token, user])

  const loadSchools = async () => {
    setLoading(true)
    try {
      const res = await schoolService.getAll()
      const allSchools = res.data.data || []

      // If user is admin/super_admin show all schools, otherwise lock to their school
      if (['super_admin', 'admin'].includes(user?.role)) {
        setSchools(allSchools)
        setCurrentSchoolId(prev => prev || allSchools[0]?.id || null)
      } else {
        // Non-admin users are locked to their assigned school
        const userSchool = allSchools.find(s => s.id === user?.school_id)
        setSchools(userSchool ? [userSchool] : [])
        setCurrentSchoolId(user?.school_id || null)
      }
    } catch (err) {
      console.error('Failed to load schools', err)
    } finally {
      setLoading(false)
    }
  }

  const changeSchool = (id) => {
    if (['super_admin', 'admin'].includes(user?.role)) {
      setCurrentSchoolId(id)
    }
  }

  const currentSchool = schools.find(s => s.id === currentSchoolId)

  return (
    <SchoolContext.Provider value={{
      schools,
      currentSchoolId,
      currentSchool,
      changeSchool,
      loading,
    }}>
      {children}
    </SchoolContext.Provider>
  )
}

export const useSchool = () => useContext(SchoolContext)