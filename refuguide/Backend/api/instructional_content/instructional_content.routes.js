const express = require('express');
const router = express.Router();
const contentServices = require('./instructional_content.services');

router.get('/', async (req, res) => {
    try {
        const contents = await contentServices.getAllContents();
        res.status(200).json({
            Status: 'OK',
            count: contents.length,
            data: contents
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.get('/find', async (req, res) => {
    try {
        const content = await contentServices.getContentById(req.query.id);
        if (!content) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Content not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: content });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.get('/step', async (req, res) => {
    try {
        const contents = await contentServices.getContentsByStep(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: contents.length,
            data: contents
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.get('/procedure', async (req, res) => {
    try {
        const contents = await contentServices.getContentsByProcedure(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: contents.length,
            data: contents
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.get('/language', async (req, res) => {
    try {
        const contents = await contentServices.getContentsByLanguage(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: contents.length,
            data: contents
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.get('/search', async (req, res) => {
    try {
        const contents = await contentServices.searchByTitle(req.query.value);
        res.status(200).json({
            Status: 'OK',
            count: contents.length,
            data: contents
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const {
            step_id,
            procedure_id,
            language_id,
            video_url,
            image_url,
            content_text,
            title,
            last_updated
        } = req.body;

        if (!step_id || !procedure_id || !language_id || !content_text || !title) {
            return res.status(400).json({
                Status: 'Error',
                message: 'step_id, procedure_id, language_id, content_text and title are required'
            });
        }

        const content = await contentServices.createContent({
            step_id,
            procedure_id,
            language_id,
            video_url: video_url || null,
            image_url: image_url || null,
            content_text,
            title,
            last_updated: last_updated || Date.now()
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Content created successfully',
            data: content
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const content = await contentServices.updateContent(
            req.params.id,
            req.body
        );
        if (!content) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Content not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Content updated successfully',
            data: content
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.delete('/', async (req, res) => {
    try {
        const content = await contentServices.deleteContent(req.query.id);
        if (!content) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Content not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Content deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.delete('/step', async (req, res) => {
    try {
        await contentServices.deleteAllByStep(req.query.id);
        res.status(200).json({
            Status: 'OK',
            message: 'All contents deleted for this step'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

router.delete('/procedure', async (req, res) => {
    try {
        await contentServices.deleteAllByProcedure(req.query.id);
        res.status(200).json({
            Status: 'OK',
            message: 'All contents deleted for this procedure'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;