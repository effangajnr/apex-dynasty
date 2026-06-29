const router = require('express').Router()
const ctrl   = require('./studentAttendance.controller')
const role   = require('../../../middleware/roleMiddleware')
const { SUPER_ADMIN_T, SUPER_ADMIN_P_T } = require('../../../middleware/roles')

router.get('/class',               role(...SUPER_ADMIN_T),   ctrl.getAttendanceByClassAndDate)
router.get('/student/:student_id', role(...SUPER_ADMIN_P_T), ctrl.getAttendanceByStudent)
router.post('/single',             role(...SUPER_ADMIN_T),   ctrl.markSingle)
router.post('/bulk',               role(...SUPER_ADMIN_T),   ctrl.markBulk)

module.exports = router