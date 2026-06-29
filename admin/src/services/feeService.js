import api from './api'

const feeService = {
  // Categories
  getCategories:   (school_id) => api.get('/fees/categories',         { params: { school_id } }),
  createCategory:  (data)      => api.post('/fees/categories',         data),
  updateCategory:  (id, data)  => api.put(`/fees/categories/${id}`,    data),
  deleteCategory:  (id)        => api.delete(`/fees/categories/${id}`),

  // Structures
  getStructures:   (school_id) => api.get('/fees/structures',          { params: { school_id } }),
  createStructure: (data)      => api.post('/fees/structures',          data),
  updateStructure: (id, data)  => api.put(`/fees/structures/${id}`,     data),
  deleteStructure: (id)        => api.delete(`/fees/structures/${id}`),

  // Assignments
  getAssignments:         (school_id, status) => api.get('/fees/assignments',         { params: { school_id, status } }),
  getAssignmentsByStudent:(student_id)        => api.get(`/fees/assignments/student/${student_id}`),
  createAssignment:       (data)              => api.post('/fees/assignments/bulk',    data),
  deleteAssignment:       (id)                => api.delete(`/fees/assignments/${id}`),

  // Payments
  getPayments:     (school_id)  => api.get('/fees/payments',           { params: { school_id } }),
  getPaymentsByInvoice: (id)    => api.get(`/fees/payments/invoice/${id}`),
  createPayment:   (data)       => api.post('/fees/payments',           data),
  deletePayment:   (id)         => api.delete(`/fees/payments/${id}`),
}

export default feeService