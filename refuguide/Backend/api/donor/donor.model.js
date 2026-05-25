const mongoose = require('mongoose');

const donorSchema = new mongoose.Schema(
    {
        // Foreign Key → links to User
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User ID is required']
        },

        donor_name: {
            type: String,
            required: [true, 'Donor name is required'],
            trim: true
        },

        cardholder_name: {
            type: String,
            required: [true, 'Cardholder name is required'],
            trim: true
        },

        card_number: {
            type: String,
            required: [true, 'Card number is required'],
            trim: true
        },

        exp_date: {
            type: Date,
            required: [true, 'Expiry date is required']
        },

        CVV: {
            type: String,
            required: [true, 'CVV is required'],
            trim: true
        },

        status: {
            type: String,
            enum: ['pending', 'failed', 'paid'],
            default: 'pending',
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Donor', donorSchema);
