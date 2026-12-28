const express = require('express');
const router = express.Router();
const multer = require('multer');
const adminController = require('../controllers/admin.controller')
const authMiddleware = require('../middleware/auth.middleware')


const uplode = multer({
    storage: multer.memoryStorage()
});//covert file data into object format


// This route is used to add the cottages
// /api/admin/addCottage
router.post(
    '/admin/addCottage',
    authMiddleware,
    uplode.fields([
        { name: 'images', maxCount: 8 },
        // { name: 'video', maxCount: 1 }
    ]),
    adminController.addCottageController
);

// this route is used to update the cottages
// /api/admin/updateCottage
router.post(
    '/admin/updateCottage/:id',
    authMiddleware,
    uplode.fields([
        { name: 'images', maxCount: 5 },
        { name: 'video', maxCount: 1 }
    ]),
    adminController.updateCottageController
);

// this route is used to delete the cottages
// /api/admin/deleteCottage
router.delete(
    '/admin/deleteCottage/:id',
    authMiddleware,
    adminController.deleteCottageController
);

// /api/admin/Cottages
router.get('/admin/Cottages', adminController.getAllCottagesController);


// api/admin/recentBookings
router.get('/admin/recentBookings',authMiddleware,adminController.getRecentBooking)

// api/admin/bookings
router.get('/admin/bookings',authMiddleware,adminController.getBooking)

// api/admin/booking/status
router.post('/admin/booking/status',authMiddleware,adminController.bookingStatus)

module.exports = router;

