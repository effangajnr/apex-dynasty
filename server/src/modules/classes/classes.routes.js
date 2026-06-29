const router = require('express').Router()
const ctrl   = require('./classes.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER_ADMIN } = require('../../middleware/roles')

router.get('/',       ctrl.getAllClasses)
router.get('/:id',    ctrl.getClassById)
router.post('/',      role(...SUPER_ADMIN), ctrl.createClass)
router.put('/:id',    role(...SUPER_ADMIN), ctrl.updateClass)
router.delete('/:id', role(...SUPER_ADMIN), ctrl.deleteClass)

module.exports = router