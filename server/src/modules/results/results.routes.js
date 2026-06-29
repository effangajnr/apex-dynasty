const router = require('express').Router()
const ctrl   = require('./results.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER_ADMIN_T, SUPER_ADMIN_P_T } = require('../../middleware/roles')

router.get('/student/:student_id', role(...SUPER_ADMIN_P_T), ctrl.getResultsByStudent)
router.get('/class',               role(...SUPER_ADMIN_P_T), ctrl.getResultsByClass)
router.post('/',                   role(...SUPER_ADMIN_T),   ctrl.createResult)
router.post('/bulk',               role(...SUPER_ADMIN_T),   ctrl.createBulkResults)
router.delete('/:id',              role(...SUPER_ADMIN_T),   ctrl.deleteResult)

module.exports = router