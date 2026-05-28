const express = require('express');
const router = express.Router();
const db = require('../../db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM `language_list` ORDER BY `language_name` ASC');
        res.json({ Status: 'OK', count: rows.length, data: rows });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

router.post('/', async (req, res) => {
    try {
        const { language_name } = req.body;
        if (!language_name) return res.status(400).json({ Status: 'Error', message: 'language_name is required' });
        const [result] = await db.query('INSERT INTO `language_list` (`language_name`) VALUES (?)', [language_name]);
        const [rows] = await db.query('SELECT * FROM `language_list` WHERE `language_id` = ?', [result.insertId]);
        res.status(201).json({ Status: 'OK', message: 'Language created', data: rows[0] });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

router.put('/:id', async (req, res) => {
    try {
        const { language_name } = req.body;
        if (!language_name) return res.status(400).json({ Status: 'Error', message: 'language_name is required' });
        await db.query('UPDATE `language_list` SET `language_name` = ? WHERE `language_id` = ?', [language_name, req.params.id]);
        const [rows] = await db.query('SELECT * FROM `language_list` WHERE `language_id` = ?', [req.params.id]);
        if (!rows.length) return res.status(404).json({ Status: 'Error', message: 'Not found' });
        res.json({ Status: 'OK', message: 'Language updated', data: rows[0] });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

router.delete('/', async (req, res) => {
    try {
        const { id } = req.query;
        if (!id) return res.status(400).json({ Status: 'Error', message: 'id is required' });
        const [rows] = await db.query('SELECT * FROM `language_list` WHERE `language_id` = ?', [id]);
        if (!rows.length) return res.status(404).json({ Status: 'Error', message: 'Not found' });
        await db.query('DELETE FROM `language_list` WHERE `language_id` = ?', [id]);
        res.json({ Status: 'OK', message: 'Language deleted' });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

module.exports = router;
