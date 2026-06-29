const router = require('express').Router()
const ctrl   = require('./users.controller')
const role   = require('../../middleware/roleMiddleware')
const { SUPER } = require('../../middleware/roles')

router.get('/',                role(...SUPER), ctrl.getAllUsers)
router.get('/:id',             role(...SUPER), ctrl.getUserById)
router.post('/',               role(...SUPER), ctrl.createUser)
router.put('/:id',             role(...SUPER), ctrl.updateUser)
router.patch('/:id/password',  role(...SUPER), ctrl.updatePassword)
router.delete('/:id',          role(...SUPER), ctrl.deleteUser)

module.exports = router