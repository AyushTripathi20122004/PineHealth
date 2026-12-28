const cottageModel = require('../models/cottages.model')
const bookingModel = require('../models/booking.model')
const storageService = require('../services/storage.services')
const { v4: uuid } = require('uuid');

// controller for to add cottage
const addCottageController = async (req, res) => {
    try {
        if (req.user?.role !== 'admin') {
            return res.status(402).json({
                message: 'Permission not granted'
            });
        }

        const imageFiles = req.files?.images || [];
        // const videoFile = req.files?.video?.[0];

        const { name, discription, pricePerNight, maxOccupancy } = req.body || {};

        if (imageFiles.length == 0) {
            return res.status(400).json({
                message: 'Please upload images'
            });
        }

        if (imageFiles.some(file => !file?.buffer)) {
            return res.status(400).json({ message: 'Uploaded files are invalid' });
        }

        // Upload images one by one
        const imageUrls = [];

        for (const file of imageFiles) {
            const result = await storageService.uploadFile(
                file.buffer.toString('base64'),
                uuid(),
                '/PineAndHearth/Images'
            );

            if (!result?.url) {
                throw new Error('Image upload failed');
            }

            imageUrls.push(result.url);
        }

        // // Upload video separately
        // const videoUploadResult = await storageService.uploadFile(
        //     videoFile.buffer.toString('base64'),
        //     uuid(),
        //     '/PineAndHearth/videos'
        // );

        // if (!videoUploadResult?.url) {
        //     throw new Error('Video upload failed');
        // }

        // const videoUrl = videoUploadResult.url;

        // Save in MongoDB
        const cottage = await cottageModel.create({
            name: name.trim(),
            discription: discription.trim(),
            pricePerNight: pricePerNight,
            maxOccupancy: maxOccupancy,
            images: imageUrls
        });


        return res.status(201).json({
            message: 'cottage creation successfully',
            cottage
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Cottage creation failed'
        });
    }

}

// controller for to update cottage

const updateCottageController = async (req, res) => {
    try {

        if (req.user?.role !== 'admin') {
            return res.status(402).json({
                message: 'Permission not granted'
            });
        }

        const imageFiles = req.files?.images || [];

        const { name, discription, pricePerNight, maxOccupancy } = req.body || {};

        const GetCottage = await cottageModel.findById(req.params.id);

        if (!GetCottage) {
            return res.status(404).json({
                message: 'Cottage not found'
            });
        }

        // Keep existing images if no new images are uploaded
        let imageUrls = GetCottage.images;

        if (imageFiles.length > 0) {
            imageUrls = [];

            for (const file of imageFiles) {
                if (!file?.buffer) {
                    return res.status(400).json({
                        message: 'Invalid image file'
                    });
                }

                const result = await storageService.uploadFile(
                    file.buffer.toString('base64'),
                    uuid(),
                    '/PineAndHearth/Images'
                );

                if (!result?.url) {
                    throw new Error('Image upload failed');
                }

                imageUrls.push(result.url);
            }
        }

        const cottage = await cottageModel.findByIdAndUpdate(
            req.params.id,
            {
                name: name?.trim() ?? GetCottage.name,
                discription: discription?.trim() ?? GetCottage.discription,
                pricePerNight: pricePerNight ?? GetCottage.pricePerNight,
                maxOccupancy: maxOccupancy ?? GetCottage.maxOccupancy,
                images: imageUrls,
            },
            { new: true, runValidators: true }
        );

        return res.status(200).json({
            message: 'Cottage updated successfully',
            cottage
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Cottage updation failed'
        });
    }
};




// controller to delete cottages
const deleteCottageController = async (req, res) => {
    try {

        if (req.user?.role !== 'admin') {
            return res.status(402).json({
                message: 'Permission not granted'
            });
        }

        const cottage = await cottageModel.findByIdAndDelete(req.params.id);

        if (!cottage) {
            return res.status(404).json({
                message: 'Cottage not found'
            });
        }

        return res.status(200).json({
            message: 'Cottage deleted successfully',
            cottage
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: 'Cottage deletion failed'
        });
    }
};



// controller for to get all the cottages
const getAllCottagesController = async (req, res) => {
    try {
        const cottages = await cottageModel.find();
        return res.status(200).json({
            message: 'Cottages fetched successfully',
            cottages
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Failed to fetch cottages' });
    }
};


// controller to get recent bookings

const getRecentBooking = async (req, res) => {
    try {
        if (req.user?.role !== 'admin') {
            return res.status(402).json({ message: 'Permission not granted' });
        }

        const now = new Date();
        const recentBookings = await bookingModel
            .find({ createdAt: { $lte: now } })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: 'Recent bookings fetched successfully',
            recentBookings
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Failed to fetch recent bookings' });
    }
}


// controller to get all bookings

const getBooking = async (req, res) => {
    try {
        if (req.user?.role !== 'admin') {
            return res.status(402).json({ message: 'Permission not granted' });
        }

        const bookings = await bookingModel.find()

        return res.status(200).json({
            message: 'bookings fetched successfully',
            bookings
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Failed to fetch bookings' });
    }
}



const bookingStatus = async (req, res) => {
    try {
        if (req.user?.role !== 'admin') {
            return res.status(403).json({
                message: 'Permission not granted'
            });
        }

        const { bookingId, status } = req.body;

        if (!bookingId || !status) {
            return res.status(400).json({
                message: 'Booking ID and status are required'
            });
        }

        const allowedStatus = ['confirmed', 'rejected', 'complete'];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                message: 'Invalid booking status'
            });
        }

        const updateData = {
            status
        };

        if (status === 'rejected') {
            updateData.PaymentPayed = false;
        }
        if (status === 'confirmed') {
            updateData.PaymentPayed = false;
        }

        if (status === 'complete') {
            updateData.PaymentPayed = true;
        }

        const booking = await bookingModel.findByIdAndUpdate(
            bookingId,
            { $set: updateData }
        );

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        if (status === 'confirmed') {
            await cottageModel.findByIdAndUpdate(
                booking.cottageId,
                { $set: { isAlreadyBooked: true } }
            );
        }

        if (status === 'complete' || status === 'rejected') {
            await cottageModel.findByIdAndUpdate(
                booking.cottageId,
                { $set: { isAlreadyBooked: false } }
            );
        }

        return res.status(200).json({
            message: 'Booking status updated successfully',
            booking
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Internal server error',
            error: error.message
        });
    }
};





module.exports = {
    addCottageController, updateCottageController, deleteCottageController, getAllCottagesController, getRecentBooking, getBooking, bookingStatus
};