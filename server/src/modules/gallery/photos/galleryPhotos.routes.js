const router  = require('express').Router()
const ctrl    = require('./galleryPhotos.controller')
const role    = require('../../../middleware/roleMiddleware')
const { SUPER_ADMIN } = require('../../../middleware/roles')
const { createUploader } = require('../../../utils/upload')

const upload = createUploader('gallery')

router.get('/',       ctrl.getPhotosByAlbum)
router.get('/:id',    ctrl.getPhotoById)
router.post('/',      role(...SUPER_ADMIN), upload.single('image'),      ctrl.createPhoto)
router.post('/bulk',  role(...SUPER_ADMIN), upload.array('images', 50),  ctrl.createBulkPhotos)
router.put('/:id',    role(...SUPER_ADMIN),                              ctrl.updatePhoto)
router.delete('/:id', role(...SUPER_ADMIN),                              ctrl.deletePhoto)

module.exports = router