const mongoose = require('mongoose');

const procedureSchema = new mongoose.Schema(
    {
        // Foreign Key → links to Agency
        agency_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Agency',
            required: [true, 'Agency ID is required']
        },

        procedure_name: {
            type: String,
            required: [true, 'Procedure name is required'],
            trim: true,
            unique: true,
            maxlength: [200, 'Procedure name cannot exceed 200 characters']
        },

        procedure_description: {
            type: String,
            required: [true, 'Procedure description is required'],
            trim: true,
            maxlength: [2000, 'Description cannot exceed 2000 characters']
        },

        LastUpdated: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Procedure', procedureSchema);