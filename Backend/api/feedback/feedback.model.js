const mongoose = require('mongoose');

const feedBackSchema = new mongoose.Schema(
    {
        // Foreign Key → links to UserProfile
        userprofile_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'UserProfile',
            required: [true, 'UserProfile ID is required']
        },

        rating: {
            type: Number,
            required: [true, 'Rating is required'],
            min: [1, 'Rating must be at least 1'],
            max: [5, 'Rating cannot exceed 5']
        },

        comments: {
            type: String,
            required: [true, 'Comment is required'],
            trim: true,
            maxlength: [500, 'Comment cannot exceed 500 characters']
        }
    },
    {
        timestamps: true // auto adds createdAt
    }
);

module.exports = mongoose.model('FeedBack', feedBackSchema);