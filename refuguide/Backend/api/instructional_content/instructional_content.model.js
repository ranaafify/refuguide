const mongoose = require('mongoose');

const instructionalContentSchema = new mongoose.Schema(
    {
        step_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Step',
            required: [true, 'Step ID is required']
        },

        procedure_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Procedure',
            required: [true, 'Procedure ID is required']
        },

        language_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Language',
            required: [true, 'Language ID is required']
        },

        video_url: {
            type: String,
            trim: true,
            default: null
        },

        image_url: {
            type: String,
            trim: true,
            default: null
        },

        content_text: {
            type: String,
            required: [true, 'Content text is required'],
            trim: true,
            maxlength: [5000, 'Content cannot exceed 5000 characters']
        },

        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            maxlength: [200, 'Title cannot exceed 200 characters']
        },

        last_updated: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('InstructionalContent', instructionalContentSchema);