const express = require('express');
const router = express.Router();
const userServices = require('./user.services');

// ─── GET ALL USERS ────────────────────────────────────────────────────────────
router.get('/', async (req, res) => {
    try {
        const users = await userServices.getAllUsers();
        res.status(200).json({
            Status: 'OK',
            count: users.length,
            data: users
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET USER BY ID ───────────────────────────────────────────────────────────
router.get('/find', async (req, res) => {
    try {
        const user = await userServices.getUserById(req.query.id);
        if (!user) {
            return res.status(404).json({
                Status: 'Error',
                message: 'User not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: user });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET USERS BY ROLETYPE ────────────────────────────────────────────────────
router.get('/role', async (req, res) => {
    try {
        const users = await userServices.getUsersByRole(req.query.type);
        res.status(200).json({
            Status: 'OK',
            count: users.length,
            data: users
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET USERS BY STATUS ──────────────────────────────────────────────────────
router.get('/status', async (req, res) => {
    try {
        const users = await userServices.getUsersByStatus(req.query.type);
        res.status(200).json({
            Status: 'OK',
            count: users.length,
            data: users
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE MANY USERS ← MUST BE BEFORE POST '/' ─────────────────────────────
router.post('/many', async (req, res) => {
    try {
        const users = req.body;

        if (!Array.isArray(users)) {
            return res.status(400).json({
                Status: 'Error',
                message: 'Please send an array of users'
            });
        }

        const validRoles = ['refugee', 'admin', 'employee', 'donor'];
        for (const user of users) {
            if (!user.RoleType || !validRoles.includes(user.RoleType)) {
                return res.status(400).json({
                    Status: 'Error',
                    message: `RoleType must be one of: ${validRoles.join(', ')}`
                });
            }
        }

        const createdUsers = await userServices.createManyUsers(users);

        res.status(201).json({
            Status: 'OK',
            message: `${createdUsers.length} users created successfully`,
            data: createdUsers
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE ONE USER ← AFTER /many ───────────────────────────────────────────
router.post('/', async (req, res) => {
    try {
        const { RoleType, AccountStatus } = req.body;

        if (!RoleType) {
            return res.status(400).json({
                Status: 'Error',
                message: 'RoleType is required'
            });
        }

        const validRoles = ['refugee', 'admin', 'employee', 'donor'];
        if (!validRoles.includes(RoleType)) {
            return res.status(400).json({
                Status: 'Error',
                message: `RoleType must be one of: ${validRoles.join(', ')}`
            });
        }

        const user = await userServices.createUser({
            RoleType,
            AccountStatus: AccountStatus || 'Active'
        });

        res.status(201).json({
            Status: 'OK',
            message: 'User created successfully',
            data: user
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE USER ──────────────────────────────────────────────────────────────
router.put('/:id', async (req, res) => {
    try {
        const { RoleType, AccountStatus } = req.body;

        const user = await userServices.updateUser(
            req.params.id,
            { RoleType, AccountStatus }
        );

        if (!user) {
            return res.status(404).json({
                Status: 'Error',
                message: 'User not found'
            });
        }

        res.status(200).json({
            Status: 'OK',
            message: 'User updated successfully',
            data: user
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE USER ──────────────────────────────────────────────────────────────
router.delete('/', async (req, res) => {
    try {
        const user = await userServices.deleteUser(req.query.id);

        if (!user) {
            return res.status(404).json({
                Status: 'Error',
                message: 'User not found'
            });
        }

        res.status(200).json({
            Status: 'OK',
            message: 'User deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;