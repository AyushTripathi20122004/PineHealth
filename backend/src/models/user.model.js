const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        unique: true,
        require: true,
        trim: true,
        lowercase: true,
    },
    profileImage:{
        type:String,
        default:'https://i.pinimg.com/1200x/ab/61/6a/ab616aaeaabdb2d3778d951f9b46fa38.jpg'
    },
    password: {
        type: String,
        required: true,
    },
    mobileNumber: {
        type: String,
        unique: true,
        require: true,
        trim: true,
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },
    bookings: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'bookingModel',
    }],
})

const userModel = mongoose.model('User', userSchema);

module.exports = userModel;