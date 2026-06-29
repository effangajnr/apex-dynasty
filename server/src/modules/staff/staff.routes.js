const router = require('express').Router()
const ctrl   = require('./staff.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER_ADMIN } = require('../../middleware/roles')
const { createUploader } = require('../../utils/upload')

const upload = createUploader('staff')

router.get('/',       ctrl.getAllStaff)
router.get('/:id',    ctrl.getStaffById)
router.post('/',      role(...SUPER_ADMIN), upload.single('photo'), ctrl.createStaff)
router.put('/:id',    role(...SUPER_ADMIN), upload.single('photo'), ctrl.updateStaff)
router.delete('/:id', role(...SUPER_ADMIN), ctrl.deleteStaff)

module.exports = router