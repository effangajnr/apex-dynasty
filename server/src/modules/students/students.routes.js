const router = require('express').Router()
const ctrl   = require('./students.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER_ADMIN } = require('../../middleware/roles')
const { createUploader } = require('../../utils/upload')

const upload = createUploader('students')

router.get('/',            ctrl.getAllStudents)
router.get('/:id',         ctrl.getStudentById)
router.post('/',           role(...SUPER_ADMIN), upload.single('photo'), ctrl.createStudent)
router.put('/:id',         role(...SUPER_ADMIN), upload.single('photo'), ctrl.updateStudent)
router.delete('/:id',      role(...SUPER_ADMIN), ctrl.deleteStudent)
router.post('/promote',    role(...SUPER_ADMIN), ctrl.promote)
router.post('/graduate',   role(...SUPER_ADMIN), ctrl.graduate)

module.exports = router