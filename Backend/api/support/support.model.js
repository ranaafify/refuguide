const mongoose = require('mongoose');

const supportSchema = new mongoose.Schema(
    {
        // Foreign Key → links to UserProfile
        userprofile_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'UserProfile',
            required: [true, 'UserProfile ID is required']
        },

        subject: {
            type: String,
            required: [true, 'Subject is required'],
            trim: true,
            maxlength: [200, 'Subject cannot exceed 200 characters']
        },

        description: {
            type: String,
            required: [true, 'Description is required'],
            trim: true,
            maxlength: [1000, 'Description cannot exceed 1000 characters']
        },

        submission_date: {
            type: Date,
            default: Date.now
        },

        status: {
            type: String,
            enum: [
                'Open',
                'InProgress',
                'Resolved',
                'Closed',
                'Cancelled'
            ],
            default: 'Open',
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Support', supportSchema);