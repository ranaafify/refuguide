const mongoose = require('mongoose');

const backupSchema = new mongoose.Schema(
    {
        // Foreign Key → links to Document
        document_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Document',
            required: [true, 'Document ID is required']
        },

        backup_date: {
            type: Date,
            required: [true, 'Backup date is required'],
            default: Date.now
        },

        backup_storage: {
            type: String,
            required: [true, 'Backup storage location is required'],
            trim: true,
            enum: [
                'LocalStorage',
                'CloudStorage',
                'GoogleDrive',
                'AmazonS3',
                'OneDrive',
                'Other'
            ]
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Backup', backupSchema);