const router = require('express').Router()
const ctrl   = require('./schools.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER_ADMIN } = require('../../middleware/roles')

router.get('/',       ctrl.getAll)
router.get('/:id',    ctrl.getById)
router.post('/',      role(...SUPER_ADMIN), ctrl.create)
router.put('/:id',    role(...SUPER_ADMIN), ctrl.update)
router.delete('/:id', role(...SUPER_ADMIN), ctrl.remove)

module.exports = router