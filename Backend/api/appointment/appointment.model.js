const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
    {
        // Foreign Key → links to Agency
        agency_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Agency',
            required: [true, 'Agency ID is required']
        },

        // Foreign Key → links to Booking
        booking_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Booking',
            required: [true, 'Booking ID is required']
        },

        ScheduledStartTime: {
            type: Date,
            required: [true, 'Scheduled start time is required']
        },

        ScheduledEndTime: {
            type: Date,
            required: [true, 'Scheduled end time is required']
        },

        location: {
            type: String,
            required: [true, 'Location is required'],
            trim: true
        },

        Status: {
            type: String,
            enum: ['Scheduled', 'InProgress', 'Completed', 'Cancelled', 'NoShow'],
            default: 'Scheduled',
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Appointment', appointmentSchema);