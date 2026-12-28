const bcrypt = require('bcrypt');
const userModel = require('../models/user.model');
const connectDb = require('../db/db');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const createAdmin = async () => {
    try {
        await connectDb();

        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;
        const mobileNumber = process.env.ADMIN_MOBILE_NUMBER

        if (!email || !password) {
            throw new Error('Admin credentials missing in .env');
        }

        const existingAdmin = await userModel.findOne({ email });

        if (existingAdmin) {
            console.log('Admin already exists');
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        await userModel.create({
            userName: 'Pine Admin',
            email,
            password: hashedPassword,
            mobileNumber: mobileNumber,
            role: 'admin'
        });

        console.log('Admin created successfully');

    } catch (error) {
        console.error('Admin creation failed:', error);
        process.exitCode = 1;
    }
};

module.exports = createAdmin;
