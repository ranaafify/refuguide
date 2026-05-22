const mongoose = require('mongoose');

const resourceCenterSchema = new mongoose.Schema(
    {
        // Foreign Key → links to Language
        language_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Language',
            required: [true, 'Language ID is required']
        },

        content: {
            type: String,
            required: [true, 'Content is required'],
            trim: true,
            maxlength: [5000, 'Content cannot exceed 5000 characters']
        },

        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            maxlength: [200, 'Title cannot exceed 200 characters']
        },

        category: {
            type: String,
            required: [true, 'Category is required'],
            enum: [
                'Legal',
                'Health',
                'Education',
                'Housing',
                'Employment',
                'Financial',
                'Social',
                'Emergency',
                'Documentation',
                'Other'
            ]
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('ResourceCenter', resourceCenterSchema);