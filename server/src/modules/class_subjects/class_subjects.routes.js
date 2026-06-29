const router = require('express').Router()
const ctrl   = require('./class_subjects.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER_ADMIN } = require('../../middleware/roles')

router.get('/',                              ctrl.getSubjectsByClass)
router.post('/',        role(...SUPER_ADMIN), ctrl.assignSubjectToClass)
router.delete('/:class_id/:subject_id', role(...SUPER_ADMIN), ctrl.removeSubjectFromClass)
router.put('/:class_id/:subject_id',    role(...SUPER_ADMIN), ctrl.updateTeacherForSubject)

module.exports = router