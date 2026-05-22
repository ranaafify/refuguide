const express = require('express');
const router = express.Router();
const supportServices = require('./support.services');

// ─── GET ALL SUPPORT TICKETS ──────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/support
router.get('/', async (req, res) => {
    try {
        const supports = await supportServices.getAllSupports();
        res.status(200).json({
            Status: 'OK',
            count: supports.length,
            data: supports
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET SUPPORT BY ID ────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/support/find?id=123
router.get('/find', async (req, res) => {
    try {
        const support = await supportServices.getSupportById(req.query.id);
        if (!support) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Support ticket not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: support });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET SUPPORTS BY USERPROFILE ──────────────────────────────────────────────
// URL: GET http://localhost:5000/api/support/user?id=123
router.get('/user', async (req, res) => {
    try {
        const supports = await supportServices.getSupportsByUserProfile(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: supports.length,
            data: supports
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET SUPPORTS BY STATUS ───────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/support/status?type=Open
router.get('/status', async (req, res) => {
    try {
        const supports = await supportServices.getSupportsByStatus(req.query.type);
        res.status(200).json({
            Status: 'OK',
            count: supports.length,
            data: supports
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── SEARCH SUPPORTS BY SUBJECT ───────────────────────────────────────────────
// URL: GET http://localhost:5000/api/support/search?value=appointment
router.get('/search', async (req, res) => {
    try {
        const supports = await supportServices.getSupportsBySubject(req.query.value);
        res.status(200).json({
            Status: 'OK',
            count: supports.length,
            data: supports
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET COUNT BY STATUS ──────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/support/count
router.get('/count', async (req, res) => {
    try {
        const counts = await supportServices.countByStatus();
        res.status(200).json({
            Status: 'OK',
            data: counts
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE NEW SUPPORT TICKET ────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/support
router.post('/', async (req, res) => {
    try {
        const {
            userprofile_id,
            subject,
            description,
            submission_date,
            status
        } = req.body;

        // Check required fields
        if (!userprofile_id || !subject || !description) {
            return res.status(400).json({
                Status: 'Error',
                message: 'userprofile_id, subject and description are required'
            });
        }

        const support = await supportServices.createSupport({
            userprofile_id,
            subject,
            description,
            submission_date: submission_date || Date.now(),
            status: status || 'Open'
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Support ticket created successfully',
            data: support
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE SUPPORT ───────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/support/:id
router.put('/:id', async (req, res) => {
    try {
        const support = await supportServices.updateSupport(
            req.params.id,
            req.body
        );
        if (!support) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Support ticket not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Support ticket updated successfully',
            data: support
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── MARK AS INPROGRESS ───────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/support/inprogress/:id
router.put('/inprogress/:id', async (req, res) => {
    try {
        const support = await supportServices.markInProgress(req.params.id);
        if (!support) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Support ticket not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Support ticket marked as InProgress',
            data: support
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── MARK AS RESOLVED ─────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/support/resolve/:id
router.put('/resolve/:id', async (req, res) => {
    try {
        const support = await supportServices.markResolved(req.params.id);
        if (!support) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Support ticket not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Support ticket marked as Resolved',
            data: support
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── MARK AS CLOSED ───────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/support/close/:id
router.put('/close/:id', async (req, res) => {
    try {
        const support = await supportServices.markClosed(req.params.id);
        if (!support) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Support ticket not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Support ticket closed',
            data: support
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── MARK AS CANCELLED ────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/support/cancel/:id
router.put('/cancel/:id', async (req, res) => {
    try {
        const support = await supportServices.markCancelled(req.params.id);
        if (!support) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Support ticket not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Support ticket cancelled',
            data: support
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE SUPPORT TICKET ────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/support?id=123
router.delete('/', async (req, res) => {
    try {
        const support = await supportServices.deleteSupport(req.query.id);
        if (!support) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Support ticket not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Support ticket deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;