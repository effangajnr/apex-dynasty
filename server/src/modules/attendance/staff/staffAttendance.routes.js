const router = require('express').Router()
const ctrl   = require('./staffAttendance.controller')
const role   = require('../../../middleware/roleMiddleware')
const { SUPER_ADMIN, SUPER_ADMIN_P } = require('../../../middleware/roles')

router.get('/',              role(...SUPER_ADMIN_P), ctrl.getAttendanceByDate)
router.get('/staff/:staff_id', role(...SUPER_ADMIN_P), ctrl.getAttendanceByStaff)
router.post('/single',       role(...SUPER_ADMIN),   ctrl.markSingle)
router.post('/bulk',         role(...SUPER_ADMIN),   ctrl.markBulk)

module.exports = router