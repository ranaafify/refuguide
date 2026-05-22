const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        RoleType: {
            type: String,
            enum: ['refugee', 'admin', 'employee', 'donor'],
            default: 'refugee',
            required: true
        },

        AccountStatus: {
            type: String,
            enum: ['Active', 'Inactive', 'Suspended'],
            default: 'Active',
            required: true
        }
    },
    {
        timestamps: true // auto adds createdAt and updatedAt
    }
);

module.exports = mongoose.model('User', userSchema);