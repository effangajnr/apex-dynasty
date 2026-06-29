const router  = require('express').Router()
const ctrl    = require('./galleryAlbums.controller')
const role    = require('../../../middleware/roleMiddleware')
const { SUPER_ADMIN } = require('../../../middleware/roles')
const { createUploader } = require('../../../utils/upload')

const upload = createUploader('gallery')

router.get('/',       ctrl.getAllAlbums)
router.get('/:id',    ctrl.getAlbumById)
router.post('/',      role(...SUPER_ADMIN), upload.single('cover'), ctrl.createAlbum)
router.put('/:id',    role(...SUPER_ADMIN), upload.single('cover'), ctrl.updateAlbum)
router.delete('/:id', role(...SUPER_ADMIN), ctrl.deleteAlbum)

module.exports = router