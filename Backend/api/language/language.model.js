const mongoose = require('mongoose');

const languageSchema = new mongoose.Schema(
    {
        // Foreign Key → links to ResourceCenter
        resource_center_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'ResourceCenter',
            default: null
        },

        // Foreign Key → links to Content
        content_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Content',
            default: null
        },

        code: {
            type: String,
            required: [true, 'Language code is required'],
            trim: true,
            uppercase: true,
            maxlength: [10, 'Code cannot exceed 10 characters'],
            unique: true
        },

        language_name: {
            type: String,
            required: [true, 'Language name is required'],
            trim: true,
            enum: [
                'Arabic',
                'English',
                'French',
                'Somali',
                'Tigrinya',
                'Amharic',
                'Turkish',
                'Swahili',
                'Hausa',
                'Other'
            ]
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Language', languageSchema);