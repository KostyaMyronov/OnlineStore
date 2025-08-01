const Router = require('express')
const router = new Router()
const typeController = require('../controllers/typeController')
// POST /api/type
router.post('/', typeController.create)

// GET /api/type
router.get('/', typeController.getAll)

module.exports = router
