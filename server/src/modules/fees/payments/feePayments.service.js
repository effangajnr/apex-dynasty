const { getAllPayments, getPaymentById, getPaymentsByInvoice, getPaymentsByStudent, createPayment, updateInvoiceStatus, deletePayment } = require('./feePayments.model');
const { getAssignmentById } = require('../assignments/feeAssignments.model');

const fetchAllPayments = async (school_id) => {
  return await getAllPayments(school_id);
};

const fetchPaymentById = async (id) => {
  const payment = await getPaymentById(id);
  if (!payment) throw new Error('Payment not found');
  return payment;
};

const fetchPaymentsByInvoice = async (invoice_id) => {
  return await getPaymentsByInvoice(invoice_id);
};

const fetchPaymentsByStudent = async (student_id) => {
  return await getPaymentsByStudent(student_id);
};

const addPayment = async (data, received_by, payment_proof) => {
  const invoice = await getAssignmentById(data.invoice_id);
  if (!invoice) throw new Error('Fee assignment not found');

  if (invoice.status === 'paid') throw new Error('This invoice is already fully paid');

  const remaining = invoice.amount_due - invoice.amount_paid;
  if (data.amount > remaining) throw new Error(`Amount exceeds remaining balance of ${remaining}`);

  const payment = await createPayment({ ...data, received_by, payment_proof });
  await updateInvoiceStatus(data.invoice_id);
  return payment;
};

const removePayment = async (id) => {
  const payment = await getPaymentById(id);
  if (!payment) throw new Error('Payment not found');
  await deletePayment(id);
  await updateInvoiceStatus(payment.invoice_id);
};

module.exports = {
  fetchAllPayments,
  fetchPaymentById,
  fetchPaymentsByInvoice,
  fetchPaymentsByStudent,
  addPayment,
  removePayment,
};