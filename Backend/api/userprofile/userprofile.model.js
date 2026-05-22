const mongoose = require('mongoose');

const userProfileSchema = new mongoose.Schema(
    {
        first_name: {
            type: String,
            required: [true, 'First name is required'],
            trim: true
        },

        last_name: {
            type: String,
            required: [true, 'Last name is required'],
            trim: true
        },

        phone_number: {
            type: String,
            trim: true,
            default: null
        },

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

        gender: {
            type: String,
            enum: ['Male', 'Female', 'Other'],
            default: null
        },

        DOB: {
            type: Date,
            default: null
        },

        nationality: {
            type: String,
            trim: true,
            default: null
        },

        profile_picture: {
            type: String,
            default: null
        },

        user_location: {
            type: String,
            trim: true,
            default: null
        },

        // Foreign Key → links to User
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User ID is required']
        },

        // Foreign Key → links to Language
        language_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Language',
            default: null
        }
    },
    {
        timestamps: true
    }
);

// Hide password when sending data
userProfileSchema.methods.toJSON = function () {
    const profile = this.toObject();
    delete profile.password;
    return profile;
};

module.exports = mongoose.model('UserProfile', userProfileSchema);