const express = require('express');
const router = express.Router();
const svc = require('./hospital.services');

// GET all
router.get('/', async (req, res) => {
    try {
        const data = await svc.getAll();
        res.json({ Status: 'OK', count: data.length, data });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

// GET by id
router.get('/find', async (req, res) => {
    try {
        const item = await svc.getById(req.query.id);
        if (!item) return res.status(404).json({ Status: 'Error', message: 'Not found' });
        res.json({ Status: 'OK', data: item });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

// POST create
router.post('/', async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).json({ Status: 'Error', message: 'name is required' });
        const item = await svc.create(req.body);
        res.status(201).json({ Status: 'OK', message: 'Hospital created', data: item });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

// PUT update
router.put('/:id', async (req, res) => {
    try {
        const item = await svc.update(req.params.id, req.body);
        if (!item) return res.status(404).json({ Status: 'Error', message: 'Not found' });
        res.json({ Status: 'OK', message: 'Hospital updated', data: item });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

// DELETE
router.delete('/', async (req, res) => {
    try {
        const item = await svc.remove(req.query.id);
        if (!item) return res.status(404).json({ Status: 'Error', message: 'Not found' });
        res.json({ Status: 'OK', message: 'Hospital deleted' });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

module.exports = router;
