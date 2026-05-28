const express = require('express');
const router = express.Router();
const bookingServices = require('./Booking.services');
const notifSvc = require('../notification/notification.services');

async function notifyBookingStatus(booking) {
    if (!booking?.user_id) return;
    const date = booking.booking_date ? new Date(booking.booking_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '';
    const status = (booking.booking_status || '').toLowerCase();
    let message = '';
    if (status === 'confirmed') message = `✅ Your appointment on ${date} has been confirmed.`;
    else if (status === 'cancelled') message = `❌ Your appointment on ${date} has been cancelled.`;
    else if (status === 'completed') message = `🏁 Your appointment on ${date} has been completed.`;
    if (message) await notifSvc.createNotification({ user_id: booking.user_id, message });
}

// ─── GET ALL BOOKINGS ─────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/booking
router.get('/', async (req, res) => {
    try {
        const bookings = await bookingServices.getAllBookings();
        res.status(200).json({
            Status: 'OK',
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET BOOKING BY ID ────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/booking/find?id=123
router.get('/find', async (req, res) => {
    try {
        const booking = await bookingServices.getBookingById(req.query.id);
        if (!booking) {
            return res.status(404).json({ Status: 'Error', message: 'Booking not found' });
        }
        res.status(200).json({ Status: 'OK', data: booking });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET BOOKINGS BY USERPROFILE ──────────────────────────────────────────────
// URL: GET http://localhost:5000/api/booking/user?id=123
router.get('/user', async (req, res) => {
    try {
        const bookings = await bookingServices.getBookingsByUserProfile(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET BOOKINGS BY STATUS ───────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/booking/status?type=Pending
router.get('/status', async (req, res) => {
    try {
        const bookings = await bookingServices.getBookingsByStatus(req.query.type);
        res.status(200).json({
            Status: 'OK',
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET BOOKINGS BY RESOURCE CENTER ─────────────────────────────────────────
// URL: GET http://localhost:5000/api/booking/center?id=123
router.get('/center', async (req, res) => {
    try {
        const bookings = await bookingServices.getBookingsByResourceCenter(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET BOOKINGS BY DATE ─────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/booking/date?date=2026-04-20
router.get('/date', async (req, res) => {
    try {
        const bookings = await bookingServices.getBookingsByDate(req.query.date);
        res.status(200).json({
            Status: 'OK',
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE NEW BOOKING ───────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/booking
router.post('/', async (req, res) => {
    try {
        const {
            booking_date,
            booking_status,
            purpose,
            user_id,
            resource_center_id,
            booked_at
        } = req.body;

        // Check required fields
        if (!booking_date || !purpose || !user_id) {
            return res.status(400).json({
                Status: 'Error',
                message: 'booking_date, purpose and user_id are required'
            });
        }

        const booking = await bookingServices.createBooking({
            booking_date,
            booking_status: booking_status || 'Pending',
            purpose,
            user_id,
            resource_center_id: resource_center_id || 1,
            booked_at: booked_at || Date.now()
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Booking created successfully',
            data: booking
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE BOOKING ───────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/booking/:id
router.put('/:id', async (req, res) => {
    try {
        const booking = await bookingServices.updateBooking(req.params.id, req.body);
        if (!booking) {
            return res.status(404).json({ Status: 'Error', message: 'Booking not found' });
        }
        if (req.body.booking_status) await notifyBookingStatus(booking);
        res.status(200).json({
            Status: 'OK',
            message: 'Booking updated successfully',
            data: booking
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CANCEL BOOKING ───────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/booking/cancel/:id
router.put('/cancel/:id', async (req, res) => {
    try {
        const booking = await bookingServices.cancelBooking(req.params.id);
        if (!booking) {
            return res.status(404).json({ Status: 'Error', message: 'Booking not found' });
        }
        await notifyBookingStatus(booking);
        res.status(200).json({
            Status: 'OK',
            message: 'Booking cancelled successfully',
            data: booking
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CONFIRM BOOKING ──────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/booking/confirm/:id
router.put('/confirm/:id', async (req, res) => {
    try {
        const booking = await bookingServices.confirmBooking(req.params.id);
        if (!booking) {
            return res.status(404).json({ Status: 'Error', message: 'Booking not found' });
        }
        await notifyBookingStatus(booking);
        res.status(200).json({
            Status: 'OK',
            message: 'Booking confirmed successfully',
            data: booking
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── COMPLETE BOOKING ─────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/booking/complete/:id
router.put('/complete/:id', async (req, res) => {
    try {
        const booking = await bookingServices.completeBooking(req.params.id);
        if (!booking) {
            return res.status(404).json({ Status: 'Error', message: 'Booking not found' });
        }
        await notifyBookingStatus(booking);
        res.status(200).json({
            Status: 'OK',
            message: 'Booking completed successfully',
            data: booking
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE BOOKING ───────────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/booking?id=123
router.delete('/', async (req, res) => {
    try {
        const booking = await bookingServices.deleteBooking(req.query.id);
        if (!booking) {
            return res.status(404).json({ Status: 'Error', message: 'Booking not found' });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Booking deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;