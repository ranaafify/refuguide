const express = require('express');
const router = express.Router();
const svc = require('./education_institution.services');

router.get('/', async (req, res) => {
    try {
        const data = req.query.type
            ? await svc.getByType(req.query.type)
            : await svc.getAll();
        res.json({ Status: 'OK', count: data.length, data });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

router.get('/find', async (req, res) => {
    try {
        const item = await svc.getById(req.query.id);
        if (!item) return res.status(404).json({ Status: 'Error', message: 'Not found' });
        res.json({ Status: 'OK', data: item });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const item = await svc.create(req.body);
        res.status(201).json({ Status: 'OK', message: 'Institution created', data: item });
    } catch (e) {
        res.status(400).json({ Status: 'Error', message: e.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const item = await svc.update(req.params.id, req.body);
        if (!item) return res.status(404).json({ Status: 'Error', message: 'Not found' });
        res.json({ Status: 'OK', message: 'Institution updated', data: item });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

router.delete('/', async (req, res) => {
    try {
        const item = await svc.remove(req.query.id);
        if (!item) return res.status(404).json({ Status: 'Error', message: 'Not found' });
        res.json({ Status: 'OK', message: 'Institution deleted' });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

module.exports = router;
