const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
        },

        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: [8, 'Password must be at least 8 characters']
        },

        RoleType: {
            type: String,
            enum: ['refugee', 'admin', 'employee', 'donor'],
            default: 'refugee',
            required: true
        },

        AccountStatus: {
            type: String,
            enum: ['active', 'pending verification', 'suspended'],
            default: 'pending verification',
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('User', userSchema);