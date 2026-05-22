const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
    {
        booking_date: {
            type: Date,
            required: [true, 'Booking date is required']
        },

        booking_status: {
            type: String,
            enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
            default: 'Pending',
            required: true
        },

        purpose: {
            type: String,
            required: [true, 'Purpose is required'],
            trim: true,
            maxlength: [255, 'Purpose cannot exceed 255 characters']
        },

        // Foreign Key → links to UserProfile
        userprofile_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'UserProfile',
            required: [true, 'UserProfile ID is required']
        },

        // Foreign Key → links to ResourceCenter
        resource_center_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'ResourceCenter',
            required: [true, 'Resource Center ID is required']
        },

        booked_at: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Booking', bookingSchema);