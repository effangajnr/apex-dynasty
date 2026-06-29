const router = require('express').Router()
const ctrl   = require('./settings.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER_ADMIN } = require('../../middleware/roles')

router.get('/',  ctrl.getSettingsBySchool)
router.post('/', role(...SUPER_ADMIN), ctrl.updateSettings)

module.exports = router