const express = require('express');
const router = express.Router();
const db = require('../../db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT cp.*, lc.name AS course_name FROM `course_phone` cp LEFT JOIN `language_course` lc ON cp.course_id = lc.course_id ORDER BY cp.course_id ASC, cp.sort_order ASC'
        );
        res.json({ Status: 'OK', count: rows.length, data: rows });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

router.post('/', async (req, res) => {
    try {
        const { course_id, label, number, sort_order } = req.body;
        if (!course_id || !number) return res.status(400).json({ Status: 'Error', message: 'course_id and number are required' });
        const [result] = await db.query(
            'INSERT INTO `course_phone` (`course_id`, `label`, `number`, `sort_order`) VALUES (?, ?, ?, ?)',
            [course_id, label || null, number, sort_order || 0]
        );
        const [rows] = await db.query('SELECT * FROM `course_phone` WHERE `phone_id` = ?', [result.insertId]);
        res.status(201).json({ Status: 'OK', message: 'Phone created', data: rows[0] });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

router.put('/:id', async (req, res) => {
    try {
        const fields = ['course_id', 'label', 'number', 'sort_order'];
        const sets = fields.filter(f => req.body[f] !== undefined).map(f => `\`${f}\` = ?`);
        const vals = fields.filter(f => req.body[f] !== undefined).map(f => req.body[f]);
        if (sets.length) await db.query(`UPDATE \`course_phone\` SET ${sets.join(', ')} WHERE \`phone_id\` = ?`, [...vals, req.params.id]);
        const [rows] = await db.query('SELECT * FROM `course_phone` WHERE `phone_id` = ?', [req.params.id]);
        if (!rows.length) return res.status(404).json({ Status: 'Error', message: 'Not found' });
        res.json({ Status: 'OK', message: 'Phone updated', data: rows[0] });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

router.delete('/', async (req, res) => {
    try {
        const { id } = req.query;
        if (!id) return res.status(400).json({ Status: 'Error', message: 'id is required' });
        const [rows] = await db.query('SELECT * FROM `course_phone` WHERE `phone_id` = ?', [id]);
        if (!rows.length) return res.status(404).json({ Status: 'Error', message: 'Not found' });
        await db.query('DELETE FROM `course_phone` WHERE `phone_id` = ?', [id]);
        res.json({ Status: 'OK', message: 'Phone deleted' });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

module.exports = router;
