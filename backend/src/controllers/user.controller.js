const userModel = require('../models/user.model')
const storageService = require('../services/storage.services')
const { v4: uuid } = require('uuid');


const uploadProfileImage = async (req, res) => {
    const userDetails = req.user

    try {
        const file = await storageService.uploadFile(
            req.file.buffer.toString('base64'),
            uuid(),
            '/PineAndHearth/ProfileImages'
        )
        const updatedUser = await userModel.findByIdAndUpdate(
            userDetails._id,
            { profileImage: file.url }
        )

        res.status(200).json({ message: 'Profile image updated successfully', updatedUser })
    }
    catch (error) {
        res.status(500).json({ message: 'Error updating profile image', error: error.message })
    }
}

module.exports = {
    uploadProfileImage
}