const express = require('express');
const router = express.Router();
const userProfileServices = require('./userprofile.model');

// ─── GET ALL PROFILES ────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/userprofile
router.get('/', async (req, res) => {
    try {
        const profiles = await userProfileServices.getAllProfiles();
        res.status(200).json({
            Status: 'OK',
            count: profiles.length,
            data: profiles
        });
    } catch (error) {
        res.status(500).json({
            Status: 'Error',
            message: error.message
        });
    }
});

// ─── GET PROFILE BY ID ───────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/userprofile/find?id=123
router.get('/find', async (req, res) => {
    try {
        const profile = await userProfileServices.getProfileById(req.query.id);
        if (!profile) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Profile not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: profile });
    } catch (error) {
        res.status(500).json({
            Status: 'Error',
            message: error.message
        });
    }
});

// ─── GET PROFILE BY USER ID ──────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/userprofile/user?id=123
router.get('/user', async (req, res) => {
    try {
        const profile = await userProfileServices.getProfileByUserId(req.query.id);
        if (!profile) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Profile not found for this user'
            });
        }
        res.status(200).json({ Status: 'OK', data: profile });
    } catch (error) {
        res.status(500).json({
            Status: 'Error',
            message: error.message
        });
    }
});

// ─── GET PROFILES BY NATIONALITY ─────────────────────────────────────────────
// URL: GET http://localhost:5000/api/userprofile/nationality?type=Syria
router.get('/nationality', async (req, res) => {
    try {
        const profiles = await userProfileServices.getProfilesByNationality(req.query.type);
        res.status(200).json({
            Status: 'OK',
            count: profiles.length,
            data: profiles
        });
    } catch (error) {
        res.status(500).json({
            Status: 'Error',
            message: error.message
        });
    }
});

// ─── GET PROFILES BY GENDER ───────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/userprofile/gender?type=Male
router.get('/gender', async (req, res) => {
    try {
        const profiles = await userProfileServices.getProfilesByGender(req.query.type);
        res.status(200).json({
            Status: 'OK',
            count: profiles.length,
            data: profiles
        });
    } catch (error) {
        res.status(500).json({
            Status: 'Error',
            message: error.message
        });
    }
});

// ─── LOGIN ────────────────────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/userprofile/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                Status: 'Error',
                message: 'Please provide email and password'
            });
        }

        // Find profile by email
        const profile = await userProfileServices.getProfileByEmailWithPassword(email);
        if (!profile) {
            return res.status(401).json({
                Status: 'Error',
                message: 'Invalid email or password'
            });
        }

        // Check password
        if (profile.password !== password) {
            return res.status(401).json({
                Status: 'Error',
                message: 'Invalid email or password'
            });
        }

        res.status(200).json({
            Status: 'OK',
            message: 'Logged in successfully',
            data: profile
        });
    } catch (error) {
        res.status(500).json({
            Status: 'Error',
            message: error.message
        });
    }
});

// ─── CREATE NEW PROFILE ───────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/userprofile
router.post('/', async (req, res) => {
    try {
        const {
            first_name,
            last_name,
            phone_number,
            email,
            password,
            gender,
            DOB,
            nationality,
            profile_picture,
            user_location,
            user_id,
            language_id
        } = req.body;

        // Check required fields
        if (!first_name || !last_name || !email || !password || !user_id) {
            return res.status(400).json({
                Status: 'Error',
                message: 'first_name, last_name, email, password and user_id are required'
            });
        }

        // Check if email already exists
        const exists = await userProfileServices.getProfileByEmail(email);
        if (exists) {
            return res.status(400).json({
                Status: 'Error',
                message: 'Email already registered'
            });
        }

        const profile = await userProfileServices.createProfile({
            first_name,
            last_name,
            phone_number,
            email,
            password,
            gender,
            DOB,
            nationality,
            profile_picture,
            user_location,
            user_id,
            language_id
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Profile created successfully',
            data: profile
        });
    } catch (error) {
        res.status(500).json({
            Status: 'Error',
            message: error.message
        });
    }
});

// ─── UPDATE PROFILE ───────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/userprofile/:id
router.put('/:id', async (req, res) => {
    try {
        const profile = await userProfileServices.updateProfile(
            req.params.id,
            req.body
        );

        if (!profile) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Profile not found'
            });
        }

        res.status(200).json({
            Status: 'OK',
            message: 'Profile updated successfully',
            data: profile
        });
    } catch (error) {
        res.status(500).json({
            Status: 'Error',
            message: error.message
        });
    }
});

// ─── DELETE PROFILE ───────────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/userprofile?id=123
router.delete('/', async (req, res) => {
    try {
        const profile = await userProfileServices.deleteProfile(req.query.id);

        if (!profile) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Profile not found'
            });
        }

        res.status(200).json({
            Status: 'OK',
            message: 'Profile deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            Status: 'Error',
            message: error.message
        });
    }
});

module.exports = router;