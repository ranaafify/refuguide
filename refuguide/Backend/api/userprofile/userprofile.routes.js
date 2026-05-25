const express = require('express');
const router = express.Router();
const userProfileServices = require('./userprofile.services');

router.get('/', async (req, res) => {
    try {
        const profiles = await userProfileServices.getAllProfiles();
        res.status(200).json({ Status: 'OK', count: profiles.length, data: profiles });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.get('/find', async (req, res) => {
    try {
        const profile = await userProfileServices.getProfileById(req.query.id);
        if (!profile) return res.status(404).json({ Status: 'Error', message: 'Profile not found' });
        res.status(200).json({ Status: 'OK', data: profile });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.get('/user', async (req, res) => {
    try {
        const profile = await userProfileServices.getProfileByUserId(req.query.id);
        if (!profile) return res.status(404).json({ Status: 'Error', message: 'Profile not found' });
        res.status(200).json({ Status: 'OK', data: profile });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE PROFILE ───────────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/userprofile
router.post('/', async (req, res) => {
    try {
        const { first_name, last_name, phone_number, profile_picture, user_location, user_id, language_id } = req.body;

        if (!first_name || !user_id) {
            return res.status(400).json({ Status: 'Error', message: 'first_name and user_id are required' });
        }

        const profile = await userProfileServices.createProfile({
            first_name,
            last_name,
            phone_number,
            profile_picture,
            user_location,
            user_id,
            language_id
        });

        res.status(201).json({ Status: 'OK', message: 'Profile created successfully', data: profile });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const profile = await userProfileServices.updateProfile(req.params.id, req.body);
        if (!profile) return res.status(404).json({ Status: 'Error', message: 'Profile not found' });
        res.status(200).json({ Status: 'OK', message: 'Profile updated successfully', data: profile });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.delete('/', async (req, res) => {
    try {
        const profile = await userProfileServices.deleteProfile(req.query.id);
        if (!profile) return res.status(404).json({ Status: 'Error', message: 'Profile not found' });
        res.status(200).json({ Status: 'OK', message: 'Profile deleted successfully' });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;
