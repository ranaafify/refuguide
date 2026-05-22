const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema(
    {
        // Foreign Key → links to UserProfile
        userprofile_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'UserProfile',
            required: [true, 'UserProfile ID is required']
        },

        document_type: {
            type: String,
            enum: [
                'Passport',
                'NationalID',
                'BirthCertificate',
                'MarriageCertificate',
                'UNHCRCard',
                'ResidencePermit',
                'MedicalRecord',
                'EducationCertificate',
                'Other'
            ],
            required: [true, 'Document type is required']
        },

        file_path: {
            type: String,
            required: [true, 'File path is required'],
            trim: true
        },

        Status: {
            type: String,
            enum: ['Pending', 'Approved', 'Rejected', 'UnderReview'],
            default: 'Pending',
            required: true
        },

        upload_at: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Document', documentSchema);