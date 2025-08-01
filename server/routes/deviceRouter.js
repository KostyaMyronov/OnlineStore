const Router = require('express')
const router = new Router()
const deviceController = require('../controllers/deviceController')

// POST /api/device
router.post('/', deviceController.create)

// GET /api/device
router.get('/', deviceController.getAll)

// GET /api/device/:id
router.get('/:id', deviceController.getOne)

module.exports = router
