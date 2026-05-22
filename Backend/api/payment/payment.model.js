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

        // Foreign Key → links to UserProfile
        userprofile_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'UserProfile',
            required: [true, 'UserProfile ID is required']
        },

        payment_method: {
            type: String,
            enum: ['CreditCard', 'DebitCard', 'Cash', 'BankTransfer', 'Online'],
            required: [true, 'Payment method is required']
        },

        card_type: {
            type: String,
            enum: ['Visa', 'Mastercard', 'AmericanExpress', 'Other', null],
            default: null
        },

        cardholder_name: {
            type: String,
            trim: true,
            default: null
        },

        // Store only last 4 digits for security
        card_number: {
            type: String,
            trim: true,
            maxlength: [4, 'Only store last 4 digits'],
            default: null
        },

        expiry_date: {
            type: String,
            trim: true,
            default: null
        },

        amount: {
            type: Number,
            required: [true, 'Amount is required'],
            min: [0, 'Amount cannot be negative']
        },

        payment_date: {
            type: Date,
            default: Date.now
        },

        payment_status: {
            type: String,
            enum: ['Pending', 'Completed', 'Failed', 'Refunded', 'Cancelled'],
            default: 'Pending',
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Payment', paymentSchema);