const Router = require('express')
const router = new Router()
const brandController = require('../controllers/brandController')

// POST /api/brand
router.post('/', brandController.create)

// GET /api/brand
router.get('/', brandController.getAll)

module.exports = router
