const router = require('express').Router()
const ctrl   = require('./announcements.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER_ADMIN } = require('../../middleware/roles')

router.get('/',       ctrl.getAllAnnouncements)
router.get('/:id',    ctrl.getAnnouncementById)
router.post('/',      role(...SUPER_ADMIN), ctrl.createAnnouncement)
router.put('/:id',    role(...SUPER_ADMIN), ctrl.updateAnnouncement)
router.delete('/:id', role(...SUPER_ADMIN), ctrl.deleteAnnouncement)

module.exports = router