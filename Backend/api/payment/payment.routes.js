const express = require('express');
const router = express.Router();
const paymentServices = require('./payment.services');

// ─── GET ALL PAYMENTS ─────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/payment
router.get('/', async (req, res) => {
    try {
        const payments = await paymentServices.getAllPayments();
        res.status(200).json({
            Status: 'OK',
            count: payments.length,
            data: payments
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET PAYMENT BY ID ────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/payment/find?id=123
router.get('/find', async (req, res) => {
    try {
        const payment = await paymentServices.getPaymentById(req.query.id);
        if (!payment) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Payment not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: payment });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET PAYMENTS BY BOOKING ──────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/payment/booking?id=123
router.get('/booking', async (req, res) => {
    try {
        const payments = await paymentServices.getPaymentsByBooking(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: payments.length,
            data: payments
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET PAYMENTS BY USERPROFILE ──────────────────────────────────────────────
// URL: GET http://localhost:5000/api/payment/user?id=123
router.get('/user', async (req, res) => {
    try {
        const payments = await paymentServices.getPaymentsByUserProfile(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: payments.length,
            data: payments
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET PAYMENTS BY STATUS ───────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/payment/status?type=Pending
router.get('/status', async (req, res) => {
    try {
        const payments = await paymentServices.getPaymentsByStatus(req.query.type);
        res.status(200).json({
            Status: 'OK',
            count: payments.length,
            data: payments
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET PAYMENTS BY METHOD ───────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/payment/method?type=CreditCard
router.get('/method', async (req, res) => {
    try {
        const payments = await paymentServices.getPaymentsByMethod(req.query.type);
        res.status(200).json({
            Status: 'OK',
            count: payments.length,
            data: payments
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET TOTAL AMOUNT BY USER ─────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/payment/total?id=123
router.get('/total', async (req, res) => {
    try {
        const total = await paymentServices.getTotalAmountByUser(req.query.id);
        res.status(200).json({
            Status: 'OK',
            userprofile_id: req.query.id,
            total_amount: total
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE NEW PAYMENT ───────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/payment
router.post('/', async (req, res) => {
    try {
        const {
            booking_id,
            step_id,
            userprofile_id,
            payment_method,
            card_type,
            cardholder_name,
            card_number,
            expiry_date,
            amount,
            payment_date,
            payment_status
        } = req.body;

        // Check required fields
        if (!booking_id || !userprofile_id || !payment_method || !amount) {
            return res.status(400).json({
                Status: 'Error',
                message: 'booking_id, userprofile_id, payment_method and amount are required'
            });
        }

        // Validate card fields if payment method is card
        if (
            payment_method === 'CreditCard' ||
            payment_method === 'DebitCard'
        ) {
            if (!cardholder_name || !card_number || !expiry_date) {
                return res.status(400).json({
                    Status: 'Error',
                    message: 'cardholder_name, card_number and expiry_date are required for card payments'
                });
            }
        }

        const payment = await paymentServices.createPayment({
            booking_id,
            step_id,
            userprofile_id,
            payment_method,
            card_type,
            cardholder_name,
            card_number: card_number ? card_number.slice(-4) : null,
            expiry_date,
            amount,
            payment_date: payment_date || Date.now(),
            payment_status: payment_status || 'Pending'
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Payment created successfully',
            data: payment
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE PAYMENT ───────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/payment/:id
router.put('/:id', async (req, res) => {
    try {
        const payment = await paymentServices.updatePayment(
            req.params.id,
            req.body
        );
        if (!payment) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Payment not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Payment updated successfully',
            data: payment
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── COMPLETE PAYMENT ─────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/payment/complete/:id
router.put('/complete/:id', async (req, res) => {
    try {
        const payment = await paymentServices.completePayment(req.params.id);
        if (!payment) {
            return res.status(404).json({ Status: 'Error', message: 'Payment not found' });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Payment completed successfully',
            data: payment
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── FAIL PAYMENT ─────────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/payment/fail/:id
router.put('/fail/:id', async (req, res) => {
    try {
        const payment = await paymentServices.failPayment(req.params.id);
        if (!payment) {
            return res.status(404).json({ Status: 'Error', message: 'Payment not found' });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Payment marked as failed',
            data: payment
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── REFUND PAYMENT ───────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/payment/refund/:id
router.put('/refund/:id', async (req, res) => {
    try {
        const payment = await paymentServices.refundPayment(req.params.id);
        if (!payment) {
            return res.status(404).json({ Status: 'Error', message: 'Payment not found' });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Payment refunded successfully',
            data: payment
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CANCEL PAYMENT ───────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/payment/cancel/:id
router.put('/cancel/:id', async (req, res) => {
    try {
        const payment = await paymentServices.cancelPayment(req.params.id);
        if (!payment) {
            return res.status(404).json({ Status: 'Error', message: 'Payment not found' });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Payment cancelled successfully',
            data: payment
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE PAYMENT ───────────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/payment?id=123
router.delete('/', async (req, res) => {
    try {
        const payment = await paymentServices.deletePayment(req.query.id);
        if (!payment) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Payment not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Payment deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;