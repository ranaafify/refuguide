const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
    {
        message_body: {
            type: String,
            required: [true, 'Message body is required'],
            trim: true
        },

        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true
        },

        notification_status: {
            type: String,
            enum: ['Unread', 'Read', 'Archived'],
            default: 'Unread',
            required: true
        },

        // Foreign Key → links to UserProfile
        userprofile_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'UserProfile',
            required: [true, 'UserProfile ID is required']
        }
    },
    {
        timestamps: true // auto adds createdAt
    }
);

module.exports = mongoose.model('Notification', notificationSchema);