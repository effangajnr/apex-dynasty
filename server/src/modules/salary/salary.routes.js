const router = require('express').Router()
const ctrl   = require('./salary.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER_ADMIN, SUPER_ADMIN_P } = require('../../middleware/roles')

router.get('/',                  role(...SUPER_ADMIN_P), ctrl.getAllVouchers)
router.get('/staff/:staff_id',   role(...SUPER_ADMIN_P), ctrl.getVouchersByStaff)
router.get('/:id',               role(...SUPER_ADMIN_P), ctrl.getVoucherById)
router.post('/',                 role(...SUPER_ADMIN),   ctrl.createVoucher)
router.put('/:id',               role(...SUPER_ADMIN),   ctrl.updateVoucher)
router.patch('/:id/approve',     role(...SUPER_ADMIN_P), ctrl.approveVoucher)
router.patch('/:id/pay',         role(...SUPER_ADMIN),   ctrl.payVoucher)
router.delete('/:id',            role(...SUPER_ADMIN),   ctrl.deleteVoucher)

module.exports = router