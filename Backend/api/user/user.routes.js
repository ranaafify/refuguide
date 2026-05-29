const express = require('express');
const router = express.Router();
const userServices = require('./user.services');

router.get('/', async (req, res) => {
    try {
        const users = await userServices.getAllUsers();
        res.status(200).json({ Status: 'OK', count: users.length, data: users });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.get('/find', async (req, res) => {
    try {
        const user = await userServices.getUserById(req.query.id);
        if (!user) return res.status(404).json({ Status: 'Error', message: 'User not found' });
        res.status(200).json({ Status: 'OK', data: user });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.get('/role', async (req, res) => {
    try {
        const users = await userServices.getUsersByRole(req.query.type);
        res.status(200).json({ Status: 'OK', count: users.length, data: users });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.get('/status', async (req, res) => {
    try {
        const users = await userServices.getUsersByStatus(req.query.type);
        res.status(200).json({ Status: 'OK', count: users.length, data: users });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── REGISTER ─────────────────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/user/register
router.post('/register', async (req, res) => {
    try {
        const { email, password, RoleType, first_name, last_name, phone_number, address, profile_picture } = req.body;

        if (!email || !password) {
            return res.status(400).json({ Status: 'Error', message: 'email and password are required' });
        }
        if (password.length < 8) {
            return res.status(400).json({ Status: 'Error', message: 'Password must be at least 8 characters' });
        }

        const existing = await userServices.getUserByEmail(email);
        if (existing) {
            return res.status(400).json({ Status: 'Error', message: 'Email already registered' });
        }

        const user = await userServices.createUser({
            email,
            password,
            RoleType: RoleType || 'refugee',
            AccountStatus: 'pending verification'
        });

        const userprofileServices = require('../userprofile/userprofile.services');
        if (first_name) {
            await userprofileServices.createProfile({
                first_name,
                last_name: last_name || '',
                phone_number: phone_number || null,
                profile_picture: profile_picture || null,
                user_location: address || null,
                user_id: user._id
            });
        }

        const { password: _p, ...safeUser } = user.toObject();
        res.status(201).json({ Status: 'OK', message: 'Account created successfully', data: safeUser });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── LOGIN ────────────────────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/user/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ Status: 'Error', message: 'email and password are required' });
        }

        const user = await userServices.getUserByEmailWithPassword(email);
        if (!user || user.password !== password) {
            return res.status(401).json({ Status: 'Error', message: 'Invalid email or password' });
        }

        const userprofileServices = require('../userprofile/userprofile.services');
        let profile = await userprofileServices.getProfileByUserId(user._id);
        if (!profile) {
            const namePart = (user.email || '').split('@')[0];
            profile = await userprofileServices.createProfile({ first_name: namePart, user_id: user._id });
        }

        const { password: _p, ...safeUser } = user.toObject();
        res.status(200).json({
            Status: 'OK',
            message: 'Logged in successfully',
            data: { ...safeUser, profile: profile || null }
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE USER ──────────────────────────────────────────────────────────────
router.post('/many', async (req, res) => {
    try {
        const users = req.body;
        if (!Array.isArray(users)) {
            return res.status(400).json({ Status: 'Error', message: 'Please send an array of users' });
        }
        const created = await userServices.createManyUsers(users);
        res.status(201).json({ Status: 'OK', message: `${created.length} users created`, data: created });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const { email, password, RoleType, AccountStatus } = req.body;

        if (!RoleType) {
            return res.status(400).json({ Status: 'Error', message: 'RoleType is required' });
        }

        const user = await userServices.createUser({ email, password, RoleType, AccountStatus: AccountStatus || 'pending verification' });
        const { password: _p, ...safeUser } = user.toObject();
        res.status(201).json({ Status: 'OK', message: 'User created successfully', data: safeUser });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CHANGE PASSWORD ──────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/user/change-password
router.put('/change-password', async (req, res) => {
    try {
        const { user_id, old_password, new_password } = req.body;
        if (!user_id || !old_password || !new_password) {
            return res.status(400).json({ Status: 'Error', message: 'user_id, old_password and new_password are required' });
        }
        if (new_password.length < 8) {
            return res.status(400).json({ Status: 'Error', message: 'New password must be at least 8 characters' });
        }
        const db = require('../../db');
        const [rows] = await db.query('SELECT `password` FROM `user` WHERE `user_id` = ?', [user_id]);
        if (!rows.length || rows[0].password !== old_password) {
            return res.status(401).json({ Status: 'Error', message: 'Current password is incorrect' });
        }
        await userServices.updateUser(user_id, { password: new_password });
        res.status(200).json({ Status: 'OK', message: 'Password updated successfully' });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const user = await userServices.updateUser(req.params.id, req.body);
        if (!user) return res.status(404).json({ Status: 'Error', message: 'User not found' });
        res.status(200).json({ Status: 'OK', message: 'User updated successfully', data: user });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.delete('/', async (req, res) => {
    try {
        const user = await userServices.deleteUser(req.query.id);
        if (!user) return res.status(404).json({ Status: 'Error', message: 'User not found' });
        res.status(200).json({ Status: 'OK', message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;
