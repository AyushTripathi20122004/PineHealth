const bookingModel = require('../models/booking.model');
const cottageModel = require('../models/cottages.model');

const bookingController = async (req, res) => {
    try {
        const {
            cottageId,
            checkIn,
            checkOut,
            guests,
            fullName,
            email,
            mobileNumber,
            specialRequest,
            PaymentPayed,
            totalCharges,
            totalDays,
            status
        } = req.body;

        // Validate dates
        const startDate = new Date(checkIn);
        const endDate = new Date(checkOut);

        if (
            isNaN(startDate.getTime()) ||
            isNaN(endDate.getTime()) ||
            startDate >= endDate
        ) {
            return res.status(400).json({
                message: 'Invalid check-in or check-out dates'
            });
        }

        // Check cottage exists
        const cottage = await cottageModel.findById(cottageId);

        if (!cottage) {
            return res.status(404).json({
                message: 'Cottage not found'
            });
        }

        // Check overlapping confirmed bookings
        const existingBooking = await bookingModel.findOne({
            cottage: cottageId,
            status: 'confirmed',
            checkIn: { $lt: endDate },
            checkOut: { $gt: startDate }
        });

        if (existingBooking) {
            return res.status(409).json({
                message: 'Cottage is already booked for these dates'
            });
        }

        // Create booking request
        const booking = await bookingModel.create({
            userId: req.user._id,
            cottageId,
            checkIn: startDate,
            checkOut: endDate,
            guests,
            fullName,
            email,
            mobileNumber,
            specialRequest,
            PaymentPayed,
            totalCharges,
            totalDays,
            status
        });

        return res.status(201).json({
            success: true,
            message: 'Booking request submitted successfully. Our team will contact you shortly.',
            booking
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Something went wrong while submitting your booking request'
        });
    }
};


const getUserBooking = async (req, res) => {
    try {
        const userId = req.user?._id;

        if (!userId) {
            return res.status(401).json({
                message: 'Authentication required'
            });
        }
        console.log(userId);
        const bookings = await bookingModel.find({ userId: userId });

        return res.status(200).json({
            message:'Booking fetch successfully',
            bookings
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Something went wrong while retrieving your bookings'
        });
    }
};



module.exports = { bookingController, getUserBooking };