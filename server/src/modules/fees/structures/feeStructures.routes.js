const router = require('express').Router()
const ctrl   = require('./feeStructures.controller')
const role   = require('../../../middleware/roleMiddleware')
const { SUPER_ADMIN } = require('../../../middleware/roles')

router.get('/',       role(...SUPER_ADMIN), ctrl.getAllStructures)
router.get('/:id',    role(...SUPER_ADMIN), ctrl.getStructureById)
router.post('/',      role(...SUPER_ADMIN), ctrl.createStructure)
router.put('/:id',    role(...SUPER_ADMIN), ctrl.updateStructure)
router.delete('/:id', role(...SUPER_ADMIN), ctrl.deleteStructure)

module.exports = router