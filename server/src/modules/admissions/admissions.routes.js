const router = require('express').Router()
const ctrl   = require('./admissions.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER_ADMIN, SUPER_ADMIN_P } = require('../../middleware/roles')

router.get('/',             role(...SUPER_ADMIN_P), ctrl.getAllAdmissions)
router.get('/:id',          role(...SUPER_ADMIN_P), ctrl.getAdmissionById)
router.post('/',                                    ctrl.createAdmission)
router.patch('/:id/review', role(...SUPER_ADMIN_P), ctrl.reviewAdmission)
router.delete('/:id',       role(...SUPER_ADMIN),   ctrl.deleteAdmission)

module.exports = router