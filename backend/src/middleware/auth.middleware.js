const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.cookies?.token
        if (!token) {
            return res.status(401).json({
                message: 'Unauthorized username',
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await userModel.findById(decoded.id)

        if (!user) {
            return res.status(401).json({
                message: 'Unauthorized user'
            })
        }

        req.user = user
        
        next()
    } catch (error) {
        return res.status(401).json({
            message: 'Unauthorized user'
        })
    }
}

module.exports = authMiddleware