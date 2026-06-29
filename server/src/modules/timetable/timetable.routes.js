const router = require('express').Router()
const ctrl   = require('./timetable.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER_ADMIN, ALL } = require('../../middleware/roles')

router.get('/',                  ctrl.getTimetableByClass)
router.get('/teacher/:teacher_id', ctrl.getTimetableByTeacher)
router.post('/',                 role(...SUPER_ADMIN), ctrl.createTimetableEntry)
router.put('/:id',               role(...SUPER_ADMIN), ctrl.updateTimetableEntry)
router.delete('/clear',          role(...SUPER_ADMIN), ctrl.clearTimetable)
router.delete('/:id',            role(...SUPER_ADMIN), ctrl.deleteTimetableEntry)

module.exports = router