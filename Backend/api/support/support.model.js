const mongoose = require('mongoose');

const supportSchema = new mongoose.Schema(
    {
        // Foreign Key → links to User (optional for guest contact submissions)
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null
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
            enum: ['pending', 'confirmed', 'declined'],
            default: 'pending',
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Support', supportSchema);