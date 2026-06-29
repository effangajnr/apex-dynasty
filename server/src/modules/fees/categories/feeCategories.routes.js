const router = require('express').Router()
const ctrl   = require('./feeCategories.controller')
const role   = require('../../../middleware/roleMiddleware')
const { SUPER_ADMIN } = require('../../../middleware/roles')

router.get('/',       role(...SUPER_ADMIN), ctrl.getAllCategories)
router.get('/:id',    role(...SUPER_ADMIN), ctrl.getCategoryById)
router.post('/',      role(...SUPER_ADMIN), ctrl.createCategory)
router.put('/:id',    role(...SUPER_ADMIN), ctrl.updateCategory)
router.delete('/:id', role(...SUPER_ADMIN), ctrl.deleteCategory)

module.exports = router