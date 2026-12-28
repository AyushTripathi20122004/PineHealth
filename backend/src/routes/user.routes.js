const express = require('express')
const userController = require('../controllers/user.controller')
const authMiddleware = require('../middleware/auth.middleware')
const multer = require('multer')


const router = express.Router()

const upload = multer({
    storage: multer.memoryStorage()
});//covert file data into object format

// api/user/profile/image
router.post('/user/profile/image', upload.single('profileImage'), authMiddleware, userController.uploadProfileImage)

module.exports = router