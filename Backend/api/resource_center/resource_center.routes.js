const express = require('express');
const router = express.Router();
const resourceServices = require('./resource_center.services');

// ─── GET ALL RESOURCES ────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/resource_center
router.get('/', async (req, res) => {
    try {
        const resources = await resourceServices.getAllResources();
        res.status(200).json({
            Status: 'OK',
            count: resources.length,
            data: resources
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET RESOURCE BY ID ───────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/resource_center/find?id=123
router.get('/find', async (req, res) => {
    try {
        const resource = await resourceServices.getResourceById(req.query.id);
        if (!resource) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Resource not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: resource });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET RESOURCES BY LANGUAGE ────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/resource_center/language?id=123
router.get('/language', async (req, res) => {
    try {
        const resources = await resourceServices.getResourcesByLanguage(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: resources.length,
            data: resources
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET RESOURCES BY CATEGORY ────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/resource_center/category?type=Legal
router.get('/category', async (req, res) => {
    try {
        const resources = await resourceServices.getResourcesByCategory(req.query.type);
        res.status(200).json({
            Status: 'OK',
            count: resources.length,
            data: resources
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET RESOURCES BY LANGUAGE AND CATEGORY ───────────────────────────────────
// URL: GET http://localhost:5000/api/resource_center/filter?language_id=123&category=Legal
router.get('/filter', async (req, res) => {
    try {
        const { language_id, category } = req.query;

        if (!language_id || !category) {
            return res.status(400).json({
                Status: 'Error',
                message: 'Please provide language_id and category'
            });
        }

        const resources = await resourceServices.getResourcesByLanguageAndCategory(
            language_id,
            category
        );
        res.status(200).json({
            Status: 'OK',
            count: resources.length,
            data: resources
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── SEARCH BY TITLE ──────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/resource_center/search/title?value=housing
router.get('/search/title', async (req, res) => {
    try {
        const resources = await resourceServices.searchByTitle(req.query.value);
        res.status(200).json({
            Status: 'OK',
            count: resources.length,
            data: resources
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── SEARCH BY CONTENT ────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/resource_center/search/content?value=asylum
router.get('/search/content', async (req, res) => {
    try {
        const resources = await resourceServices.searchByContent(req.query.value);
        res.status(200).json({
            Status: 'OK',
            count: resources.length,
            data: resources
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── COUNT BY CATEGORY ────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/resource_center/count/category
router.get('/count/category', async (req, res) => {
    try {
        const counts = await resourceServices.countByCategory();
        res.status(200).json({
            Status: 'OK',
            data: counts
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── COUNT BY LANGUAGE ────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/resource_center/count/language
router.get('/count/language', async (req, res) => {
    try {
        const counts = await resourceServices.countByLanguage();
        res.status(200).json({
            Status: 'OK',
            data: counts
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE NEW RESOURCE ──────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/resource_center
router.post('/', async (req, res) => {
    try {
        const {
            language_id,
            content,
            title,
            category
        } = req.body;

        // Check required fields
        if (!language_id || !content || !title || !category) {
            return res.status(400).json({
                Status: 'Error',
                message: 'language_id, content, title and category are required'
            });
        }

        // Validate category
        const validCategories = [
            'Legal',
            'Health',
            'Education',
            'Housing',
            'Employment',
            'Financial',
            'Social',
            'Emergency',
            'Documentation',
            'Other'
        ];

        if (!validCategories.includes(category)) {
            return res.status(400).json({
                Status: 'Error',
                message: `category must be one of: ${validCategories.join(', ')}`
            });
        }

        const resource = await resourceServices.createResource({
            language_id,
            content,
            title,
            category
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Resource created successfully',
            data: resource
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE RESOURCE ──────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/resource_center/:id
router.put('/:id', async (req, res) => {
    try {
        const resource = await resourceServices.updateResource(
            req.params.id,
            req.body
        );
        if (!resource) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Resource not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Resource updated successfully',
            data: resource
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE RESOURCE ──────────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/resource_center?id=123
router.delete('/', async (req, res) => {
    try {
        const resource = await resourceServices.deleteResource(req.query.id);
        if (!resource) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Resource not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Resource deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE ALL BY LANGUAGE ───────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/resource_center/language?id=123
router.delete('/language', async (req, res) => {
    try {
        await resourceServices.deleteAllByLanguage(req.query.id);
        res.status(200).json({
            Status: 'OK',
            message: 'All resources deleted for this language'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE ALL BY CATEGORY ───────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/resource_center/category?type=Legal
router.delete('/category', async (req, res) => {
    try {
        await resourceServices.deleteAllByCategory(req.query.type);
        res.status(200).json({
            Status: 'OK',
            message: 'All resources deleted for this category'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;