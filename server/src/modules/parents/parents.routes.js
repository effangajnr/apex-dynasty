const router = require('express').Router()
const ctrl   = require('./parents.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER_ADMIN, SUPER_ADMIN_P } = require('../../middleware/roles')

router.get('/',       role(...SUPER_ADMIN_P), ctrl.getAllParents)
router.get('/:id',    role(...SUPER_ADMIN_P), ctrl.getParentById)
router.post('/',      role(...SUPER_ADMIN),   ctrl.createParent)
router.put('/:id',    role(...SUPER_ADMIN),   ctrl.updateParent)
router.delete('/:id', role(...SUPER_ADMIN),   ctrl.deleteParent)

module.exports = router