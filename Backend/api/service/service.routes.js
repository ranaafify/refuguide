const express = require('express');
const router = express.Router();
const db = require('../../db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM `service` ORDER BY `sort_order` ASC');
        res.json({ Status: 'OK', count: rows.length, data: rows });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

router.post('/', async (req, res) => {
    try {
        const { service_key, title, description, icon, color, sort_order } = req.body;
        if (!service_key || !title) return res.status(400).json({ Status: 'Error', message: 'service_key and title are required' });
        const [result] = await db.query(
            'INSERT INTO `service` (`service_key`, `title`, `description`, `icon`, `color`, `sort_order`) VALUES (?, ?, ?, ?, ?, ?)',
            [service_key, title, description || null, icon || null, color || null, sort_order || 0]
        );
        const [rows] = await db.query('SELECT * FROM `service` WHERE `service_id` = ?', [result.insertId]);
        res.status(201).json({ Status: 'OK', message: 'Service created', data: rows[0] });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

router.put('/:id', async (req, res) => {
    try {
        const fields = ['service_key', 'title', 'description', 'icon', 'color', 'sort_order', 'is_active'];
        const sets = fields.filter(f => req.body[f] !== undefined).map(f => `\`${f}\` = ?`);
        const vals = fields.filter(f => req.body[f] !== undefined).map(f => req.body[f]);
        if (sets.length) await db.query(`UPDATE \`service\` SET ${sets.join(', ')} WHERE \`service_id\` = ?`, [...vals, req.params.id]);
        const [rows] = await db.query('SELECT * FROM `service` WHERE `service_id` = ?', [req.params.id]);
        if (!rows.length) return res.status(404).json({ Status: 'Error', message: 'Not found' });
        res.json({ Status: 'OK', message: 'Service updated', data: rows[0] });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

router.delete('/', async (req, res) => {
    try {
        const { id } = req.query;
        if (!id) return res.status(400).json({ Status: 'Error', message: 'id is required' });
        const [rows] = await db.query('SELECT * FROM `service` WHERE `service_id` = ?', [id]);
        if (!rows.length) return res.status(404).json({ Status: 'Error', message: 'Not found' });
        await db.query('DELETE FROM `service` WHERE `service_id` = ?', [id]);
        res.json({ Status: 'OK', message: 'Service deleted' });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

module.exports = router;
