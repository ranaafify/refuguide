const express = require('express');
const router = express.Router();
const donorServices = require('./donor.services');

// ─── GET ALL DONORS ───────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/donor
router.get('/', async (req, res) => {
    try {
        const donors = await donorServices.getAllDonors();
        res.status(200).json({ Status: 'OK', count: donors.length, data: donors });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET DONOR BY ID ──────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/donor/find?id=123
router.get('/find', async (req, res) => {
    try {
        const donor = await donorServices.getDonorById(req.query.id);
        if (!donor) return res.status(404).json({ Status: 'Error', message: 'Donor not found' });
        res.status(200).json({ Status: 'OK', data: donor });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET DONORS BY USER ───────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/donor/user?id=123
router.get('/user', async (req, res) => {
    try {
        const donors = await donorServices.getDonorsByUser(req.query.id);
        res.status(200).json({ Status: 'OK', count: donors.length, data: donors });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET DONORS BY STATUS ─────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/donor/status?type=paid
router.get('/status', async (req, res) => {
    try {
        const donors = await donorServices.getDonorsByStatus(req.query.type);
        res.status(200).json({ Status: 'OK', count: donors.length, data: donors });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE NEW DONOR ─────────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/donor
router.post('/', async (req, res) => {
    try {
        const { user_id, donor_name, cardholder_name, card_number, exp_date, CVV, status, amount, cause } = req.body;

        if (!donor_name || !cardholder_name || !card_number || !exp_date || !CVV) {
            return res.status(400).json({
                Status: 'Error',
                message: 'donor_name, cardholder_name, card_number, exp_date and CVV are required'
            });
        }

        const donor = await donorServices.createDonor({ user_id: user_id || null, donor_name, cardholder_name, card_number, exp_date, CVV, status, amount, cause });
        res.status(201).json({ Status: 'OK', message: 'Donor created successfully', data: donor });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE DONOR ─────────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/donor/:id
router.put('/:id', async (req, res) => {
    try {
        const donor = await donorServices.updateDonor(req.params.id, req.body);
        if (!donor) return res.status(404).json({ Status: 'Error', message: 'Donor not found' });
        res.status(200).json({ Status: 'OK', message: 'Donor updated successfully', data: donor });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE DONOR ─────────────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/donor?id=123
router.delete('/', async (req, res) => {
    try {
        const donor = await donorServices.deleteDonor(req.query.id);
        if (!donor) return res.status(404).json({ Status: 'Error', message: 'Donor not found' });
        res.status(200).json({ Status: 'OK', message: 'Donor deleted successfully' });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;
