const mongoose = require('mongoose')

const cottageSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    discription: {
        type: String,
        required: true
    },
    pricePerNight: {
        type: Number,
        required: true
    },
    maxOccupancy: {
        type: Number,
        required: true
    },
    images: [{
        type: String
    }],
    isAlreadyBooked: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const cottageModel = mongoose.model('Cottage', cottageSchema);

module.exports = cottageModel