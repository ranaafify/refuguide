const express = require('express');
const router = express.Router();
const feedBackServices = require('./feedBack.services');

// ─── GET ALL FEEDBACKS ────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/feedback
router.get('/', async (req, res) => {
    try {
        const feedBacks = await feedBackServices.getAllFeedBacks();
        res.status(200).json({
            Status: 'OK',
            count: feedBacks.length,
            data: feedBacks
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET FEEDBACK BY ID ───────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/feedback/find?id=123
router.get('/find', async (req, res) => {
    try {
        const feedBack = await feedBackServices.getFeedBackById(req.query.id);
        if (!feedBack) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Feedback not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: feedBack });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET FEEDBACKS BY USERPROFILE ─────────────────────────────────────────────
// URL: GET http://localhost:5000/api/feedback/user?id=123
router.get('/user', async (req, res) => {
    try {
        const feedBacks = await feedBackServices.getFeedBacksByUserProfile(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: feedBacks.length,
            data: feedBacks
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET FEEDBACKS BY RATING ──────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/feedback/rating?value=5
router.get('/rating', async (req, res) => {
    try {
        const feedBacks = await feedBackServices.getFeedBacksByRating(req.query.value);
        res.status(200).json({
            Status: 'OK',
            count: feedBacks.length,
            data: feedBacks
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET AVERAGE RATING ───────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/feedback/average
router.get('/average', async (req, res) => {
    try {
        const result = await feedBackServices.getAverageRating();
        res.status(200).json({
            Status: 'OK',
            average_rating: result.averageRating.toFixed(1),
            total_feedbacks: result.totalFeedbacks
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET RATING BREAKDOWN ─────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/feedback/breakdown
router.get('/breakdown', async (req, res) => {
    try {
        const breakdown = await feedBackServices.getRatingBreakdown();
        res.status(200).json({
            Status: 'OK',
            data: breakdown
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE NEW FEEDBACK ──────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/feedback
router.post('/', async (req, res) => {
    try {
        const {
            userprofile_id,
            rating,
            comments
        } = req.body;

        // Check required fields
        if (!userprofile_id || !rating || !comments) {
            return res.status(400).json({
                Status: 'Error',
                message: 'userprofile_id, rating and comments are required'
            });
        }

        // Validate rating
        if (rating < 1 || rating > 5) {
            return res.status(400).json({
                Status: 'Error',
                message: 'Rating must be between 1 and 5'
            });
        }

        const feedBack = await feedBackServices.createFeedBack({
            userprofile_id,
            rating,
            comments
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Feedback submitted successfully',
            data: feedBack
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE FEEDBACK ──────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/feedback/:id
router.put('/:id', async (req, res) => {
    try {
        const feedBack = await feedBackServices.updateFeedBack(
            req.params.id,
            req.body
        );
        if (!feedBack) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Feedback not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Feedback updated successfully',
            data: feedBack
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE FEEDBACK ──────────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/feedback?id=123
router.delete('/', async (req, res) => {
    try {
        const feedBack = await feedBackServices.deleteFeedBack(req.query.id);
        if (!feedBack) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Feedback not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Feedback deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE ALL FEEDBACKS BY USER ─────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/feedback/all?id=123
router.delete('/all', async (req, res) => {
    try {
        await feedBackServices.deleteAllByUserProfile(req.query.id);
        res.status(200).json({
            Status: 'OK',
            message: 'All feedbacks deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;