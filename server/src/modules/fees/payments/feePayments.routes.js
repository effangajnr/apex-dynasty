const router  = require('express').Router()
const ctrl    = require('./feePayments.controller')
const role    = require('../../../middleware/roleMiddleware')
const { SUPER_ADMIN } = require('../../../middleware/roles')
const { createUploader } = require('../../../utils/upload')

const upload = createUploader('payments')

router.get('/',                        role(...SUPER_ADMIN), ctrl.getAllPayments)
router.get('/invoice/:invoice_id',     role(...SUPER_ADMIN), ctrl.getPaymentsByInvoice)
router.get('/student/:student_id',     role(...SUPER_ADMIN), ctrl.getPaymentsByStudent)
router.get('/:id',                     role(...SUPER_ADMIN), ctrl.getPaymentById)
router.post('/',                       role(...SUPER_ADMIN), upload.single('payment_proof'), ctrl.createPayment)
router.delete('/:id',                  role(...SUPER_ADMIN), ctrl.deletePayment)

module.exports = router