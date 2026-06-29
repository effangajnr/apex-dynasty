const { fetchAllPayments, fetchPaymentById, fetchPaymentsByInvoice, fetchPaymentsByStudent, addPayment, removePayment } = require('./feePayments.service');
const path = require('path');

const getAllPayments = async (req, res, next) => {
  try {
    const { school_id } = req.query;
    const payments = await fetchAllPayments(school_id);
    res.status(200).json({ success: true, data: payments });
  } catch (err) {
    next(err);
  }
};

const getPaymentById = async (req, res, next) => {
  try {
    const payment = await fetchPaymentById(req.params.id);
    res.status(200).json({ success: true, data: payment });
  } catch (err) {
    next(err);
  }
};

const getPaymentsByInvoice = async (req, res, next) => {
  try {
    const payments = await fetchPaymentsByInvoice(req.params.invoice_id);
    res.status(200).json({ success: true, data: payments });
  } catch (err) {
    next(err);
  }
};

const getPaymentsByStudent = async (req, res, next) => {
  try {
    const payments = await fetchPaymentsByStudent(req.params.student_id);
    res.status(200).json({ success: true, data: payments });
  } catch (err) {
    next(err);
  }
};

const createPayment = async (req, res, next) => {
  try {
    const payment_proof = req.file ? `/uploads/${req.file.filename}` : null;
    const payment = await addPayment(req.body, req.user.id, payment_proof);
    res.status(201).json({ success: true, data: payment });
  } catch (err) {
    next(err);
  }
};

const deletePayment = async (req, res, next) => {
  try {
    await removePayment(req.params.id);
    res.status(200).json({ success: true, message: 'Payment deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllPayments,
  getPaymentById,
  getPaymentsByInvoice,
  getPaymentsByStudent,
  createPayment,
  deletePayment,
};