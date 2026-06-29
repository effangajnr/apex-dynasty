import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:4000/api',
})

export const SCHOOL_IDS = {
  nursery: 1,
  high:    2,
}

export default api