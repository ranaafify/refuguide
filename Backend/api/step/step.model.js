const mongoose = require('mongoose');

const stepSchema = new mongoose.Schema(
    {
        // Foreign Key → links to Procedure
        procedure_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Procedure',
            required: [true, 'Procedure ID is required']
        },

        StepNumber: {
            type: Number,
            required: [true, 'Step number is required'],
            min: [1, 'Step number must be at least 1']
        },

        StepTitle: {
            type: String,
            required: [true, 'Step title is required'],
            trim: true,
            maxlength: [200, 'Step title cannot exceed 200 characters']
        },

        StepDescription: {
            type: String,
            required: [true, 'Step description is required'],
            trim: true,
            maxlength: [1000, 'Step description cannot exceed 1000 characters']
        },

        IsMandatory: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Step', stepSchema);