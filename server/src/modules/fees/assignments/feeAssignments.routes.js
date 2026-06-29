const router = require('express').Router()
const ctrl   = require('./feeAssignments.controller')
const role   = require('../../../middleware/roleMiddleware')
const { SUPER_ADMIN } = require('../../../middleware/roles')

router.get('/',                        role(...SUPER_ADMIN), ctrl.getAllAssignments)
router.get('/student/:student_id',     role(...SUPER_ADMIN), ctrl.getAssignmentsByStudent)
router.get('/:id',                     role(...SUPER_ADMIN), ctrl.getAssignmentById)
router.post('/',                       role(...SUPER_ADMIN), ctrl.createAssignment)
router.post('/bulk',                   role(...SUPER_ADMIN), ctrl.createBulkAssignments)
router.delete('/:id',                  role(...SUPER_ADMIN), ctrl.deleteAssignment)

module.exports = router