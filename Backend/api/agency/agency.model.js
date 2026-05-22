const mongoose = require('mongoose');

const agencySchema = new mongoose.Schema(
    {
        agency_name: {
            type: String,
            required: [true, 'Agency name is required'],
            trim: true,
            unique: true,
            maxlength: [100, 'Agency name cannot exceed 100 characters']
        },

        agency_type: {
            type: String,
            required: [true, 'Agency type is required'],
            enum: [
                'UNHCR',
                'NGO',
                'Government',
                'Hospital',
                'EducationCenter',
                'LegalAid',
                'HousingSupport',
                'Other'
            ]
        },

        agency_address: {
            type: String,
            required: [true, 'Agency address is required'],
            trim: true
        },

        agency_email: {
            type: String,
            required: [true, 'Agency email is required'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
        },

        agency_ph_num: {
            type: String,
            required: [true, 'Agency phone number is required'],
            trim: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Agency', agencySchema);