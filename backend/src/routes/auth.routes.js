const express = require('express')
const router = express.Router()
const authController = require('../controllers/auth.controller')
const authMiddleware = require('../middleware/auth.middleware')

// api/auth/user/register
router.post('/user/register',authController.registerUser)

// api/auth/user/login
router.post('/user/login',authController.loginUser)

// api/auth/user/logout
router.post('/user/logout',authController.logoutUser);

// api/auth/user/details
router.get('/user/details',authMiddleware,authController.getUserDetails);

module.exports = router;



    