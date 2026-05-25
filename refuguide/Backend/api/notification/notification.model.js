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
            enum: ['Pending', 'Sent', 'Delivered', 'Read', 'Failed'],
            default: 'Pending',
            required: true
        },

        // Foreign Key → links to User
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User ID is required']
        }
    },
    {
        timestamps: true // auto adds createdAt
    }
);

module.exports = mongoose.model('Notification', notificationSchema);