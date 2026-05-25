const express = require('express');
const router = express.Router();
const agencyServices = require('./agency.services');

// ─── GET ALL AGENCIES ─────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/agency
router.get('/', async (req, res) => {
    try {
        const agencies = await agencyServices.getAllAgencies();
        res.status(200).json({
            Status: 'OK',
            count: agencies.length,
            data: agencies
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET AGENCY BY ID ─────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/agency/find?id=123
router.get('/find', async (req, res) => {
    try {
        const agency = await agencyServices.getAgencyById(req.query.id);
        if (!agency) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Agency not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: agency });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET AGENCY BY NAME ───────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/agency/name?value=UNHCR
router.get('/name', async (req, res) => {
    try {
        const agency = await agencyServices.getAgencyByName(req.query.value);
        if (!agency) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Agency not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: agency });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET AGENCIES BY TYPE ─────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/agency/type?value=NGO
router.get('/type', async (req, res) => {
    try {
        const agencies = await agencyServices.getAgenciesByType(req.query.value);
        res.status(200).json({
            Status: 'OK',
            count: agencies.length,
            data: agencies
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET AGENCIES BY ADDRESS ──────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/agency/address?value=Cairo
router.get('/address', async (req, res) => {
    try {
        const agencies = await agencyServices.getAgenciesByAddress(req.query.value);
        res.status(200).json({
            Status: 'OK',
            count: agencies.length,
            data: agencies
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE NEW AGENCY ────────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/agency
router.post('/', async (req, res) => {
    try {
        const {
            agency_name,
            agency_type,
            agency_address,
            agency_email,
            agency_ph_num
        } = req.body;

        // Check required fields
        if (!agency_name || !agency_type || !agency_address || !agency_email || !agency_ph_num) {
            return res.status(400).json({
                Status: 'Error',
                message: 'agency_name, agency_type, agency_address, agency_email and agency_ph_num are required'
            });
        }

        // Check if email already exists
        const emailExists = await agencyServices.getAgencyByEmail(agency_email);
        if (emailExists) {
            return res.status(400).json({
                Status: 'Error',
                message: 'Agency email already registered'
            });
        }

        // Check if name already exists
        const nameExists = await agencyServices.getAgencyByName(agency_name);
        if (nameExists) {
            return res.status(400).json({
                Status: 'Error',
                message: 'Agency name already exists'
            });
        }

        const agency = await agencyServices.createAgency({
            agency_name,
            agency_type,
            agency_address,
            agency_email,
            agency_ph_num
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Agency created successfully',
            data: agency
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE AGENCY ────────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/agency/:id
router.put('/:id', async (req, res) => {
    try {
        const agency = await agencyServices.updateAgency(
            req.params.id,
            req.body
        );
        if (!agency) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Agency not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Agency updated successfully',
            data: agency
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE AGENCY ────────────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/agency?id=123
router.delete('/', async (req, res) => {
    try {
        const agency = await agencyServices.deleteAgency(req.query.id);
        if (!agency) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Agency not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Agency deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;