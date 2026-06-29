const router = require('express').Router()
const ctrl   = require('./subjects.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER_ADMIN, SUPER_ADMIN_P } = require('../../middleware/roles')

router.get('/',       ctrl.getAllSubjects)
router.get('/:id',    ctrl.getSubjectById)
router.post('/',      role(...SUPER_ADMIN), ctrl.createSubject)
router.put('/:id',    role(...SUPER_ADMIN), ctrl.updateSubject)
router.delete('/:id', role(...SUPER_ADMIN), ctrl.deleteSubject)

module.exports = router