const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
    {
        // Foreign Key → links to Booking
        booking_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Booking',
            required: [true, 'Booking ID is required']
        },

        // Foreign Key → links to Step
        step_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Step',
            default: null
        },

        // Foreign Key → links to User
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User ID is required']
        },

        payment_method: {
            type: String,
            enum: ['bank', 'instapay'],
            required: [true, 'Payment method is required']
        },

        card_type: {
            type: String,
            enum: ['mastercard', 'Visa', 'Meeza', null],
            default: null
        },

        cardholder_name: {
            type: String,
            trim: true,
            default: null
        },

        card_number: {
            type: String,
            trim: true,
            default: null
        },

        expiry_date: {
            type: String,
            trim: true,
            default: null
        },

        amount: {
            type: String,
            required: [true, 'Amount is required']
        },

        payment_date: {
            type: Date,
            default: Date.now
        },

        payment_status: {
            type: String,
            enum: ['Pending', 'Processing', 'Completed', 'Failed'],
            default: 'Pending',
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Payment', paymentSchema);