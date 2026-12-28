const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    checkIn: {
        type: Date,
        required: true
    },
    checkOut: {
        type: Date,
        required: true
    },
    guests: {
        type: Number,
        required: true
    },
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    mobileNumber: {
        type: String,
        required: true
    },
    specialRequest: {
        type: String,
        default: ""
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    cottageId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cottage'
    },
    PaymentPayed: {
        type: Boolean,
        default: false
    },
    totalCharges: {
        type: Number,
        required: true
    },
    totalDays: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'rejected', 'cancelled','completed'],
        default: 'pending'
    },
}, {
    timestamps: true
})

const bookingModel = mongoose.model('bookingModel', bookingSchema);

module.exports = bookingModel