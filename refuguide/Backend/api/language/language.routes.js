const express = require('express');
const router = express.Router();
const languageServices = require('./language.services');

// ─── GET ALL LANGUAGES ────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/language
router.get('/', async (req, res) => {
    try {
        const languages = await languageServices.getAllLanguages();
        res.status(200).json({
            Status: 'OK',
            count: languages.length,
            data: languages
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET LANGUAGE BY ID ───────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/language/find?id=123
router.get('/find', async (req, res) => {
    try {
        const language = await languageServices.getLanguageById(req.query.id);
        if (!language) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Language not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: language });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET LANGUAGE BY CODE ─────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/language/code?value=AR
router.get('/code', async (req, res) => {
    try {
        const language = await languageServices.getLanguageByCode(req.query.value);
        if (!language) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Language not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: language });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET LANGUAGE BY NAME ─────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/language/name?value=Arabic
router.get('/name', async (req, res) => {
    try {
        const language = await languageServices.getLanguageByName(req.query.value);
        if (!language) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Language not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: language });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET LANGUAGES BY RESOURCE CENTER ────────────────────────────────────────
// URL: GET http://localhost:5000/api/language/center?id=123
router.get('/center', async (req, res) => {
    try {
        const languages = await languageServices.getLanguagesByResourceCenter(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: languages.length,
            data: languages
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET LANGUAGES BY CONTENT ─────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/language/content?id=123
router.get('/content', async (req, res) => {
    try {
        const languages = await languageServices.getLanguagesByContent(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: languages.length,
            data: languages
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE NEW LANGUAGE ──────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/language
router.post('/', async (req, res) => {
    try {
        const {
            resource_center_id,
            content_id,
            code,
            language_name
        } = req.body;

        // Check required fields
        if (!code || !language_name) {
            return res.status(400).json({
                Status: 'Error',
                message: 'code and language_name are required'
            });
        }

        // Check if code already exists
        const exists = await languageServices.getLanguageByCode(code);
        if (exists) {
            return res.status(400).json({
                Status: 'Error',
                message: 'Language code already exists'
            });
        }

        const language = await languageServices.createLanguage({
            resource_center_id,
            content_id,
            code,
            language_name
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Language created successfully',
            data: language
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE LANGUAGE ──────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/language/:id
router.put('/:id', async (req, res) => {
    try {
        const language = await languageServices.updateLanguage(
            req.params.id,
            req.body
        );
        if (!language) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Language not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Language updated successfully',
            data: language
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE LANGUAGE ──────────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/language?id=123
router.delete('/', async (req, res) => {
    try {
        const language = await languageServices.deleteLanguage(req.query.id);
        if (!language) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Language not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Language deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;