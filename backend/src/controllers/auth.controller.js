const userModel = require('../models/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const registerUser = async (req, res) => {
    const { userName, email, password, mobileNumber } = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        email
    })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: 'User Already exists'
        })
    }

    const hashPassword = await bcrypt.hash(password, 12)

    const user = await userModel.create(
        {
            userName,
            email,
            password: hashPassword,
            mobileNumber
        }
    )

    const token = jwt.sign(
        {
            id: user._id
        },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    )

    res.cookie('token', token, {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        path: '/',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(201).json({
        message: 'User registered successfully',
        data: {
            userId: user._id,
            userName: user.userName,
            email: email,
            mobileNumber: user.mobileNumber,
            role: user.role
        }
    })
}

const loginUser = async (req, res) => {
    const { email, mobileNumber, password } = req.body;

    const user = await userModel.findOne({
        $or: [
            { email },
            { mobileNumber }
        ],
    })

    if (!user) {
        return res.status(401).json({
            message: 'Incorrect email, mobile number or password'
        })
    }

    const checkPassword = await bcrypt.compare(password, user.password)

    if (!checkPassword) {
        return res.status(401).json({
            message: 'Incorrect email, mobile number or password'
        })
    }

    const token = jwt.sign(
        {
            id: user._id,
        },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    )

    res.cookie('token', token, {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        path: '/',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    if (user.role == 'admin') {
        return res.status(200).json({
            message: "admin logged in successfully",
            user: {
                AdminId: user._id,
                AdminName: user.userName,
                email: user.email,
                mobileNumber: user.mobileNumber,
                role: user.role
            }
        })
    }

    res.status(200).json({
        message: "User logged in successfully",
        user: {
            userId: user._id,
            userName: user.userName,
            email: user.email,
            mobileNumber: user.mobileNumber
        }
    })
}

const logoutUser = async (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        path: '/'
    });
    res.status(200).json({
        message: 'User logged out successfully'
    })
}

const getUserDetails = async (req, res) => {
    try {
        const userData = req.user;

        res.status(200).json({
            message: 'User details fetched successfully',
            data: userData
        })
    }
    catch (error) {
        res.status(500).json({
            message: 'Error fetching user details',
            error: error.message
        })
    }
}


module.exports = { registerUser, loginUser, logoutUser, getUserDetails }