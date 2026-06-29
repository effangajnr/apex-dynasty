const { getAllAdmissions, getAdmissionById, createAdmission, updateAdmissionStatus, deleteAdmission } = require('./admissions.model');

const fetchAllAdmissions = async (school_id, status) => {
  return await getAllAdmissions(school_id, status);
};

const fetchAdmissionById = async (id) => {
  const admission = await getAdmissionById(id);
  if (!admission) throw new Error('Admission not found');
  return admission;
};

const addAdmission = async (data) => {
  return await createAdmission(data);
};

const reviewAdmission = async (id, status, reviewed_by) => {
  const admission = await getAdmissionById(id);
  if (!admission) throw new Error('Admission not found');

  if (!['approved', 'rejected'].includes(status)) {
    throw new Error('Status must be approved or rejected');
  }

  if (admission.status !== 'pending') {
    throw new Error('Only pending admissions can be reviewed');
  }

  return await updateAdmissionStatus(id, status, reviewed_by);
};

const removeAdmission = async (id) => {
  const admission = await getAdmissionById(id);
  if (!admission) throw new Error('Admission not found');
  await deleteAdmission(id);
};

module.exports = { fetchAllAdmissions, fetchAdmissionById, addAdmission, reviewAdmission, removeAdmission };