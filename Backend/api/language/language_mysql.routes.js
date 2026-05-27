const express = require('express');
const router = express.Router();
const db = require('../../db');

// GET all languages from MySQL language_list table
router.get('/list', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM `language_list` ORDER BY `language_name` ASC');
        res.status(200).json({ Status: 'OK', count: rows.length, data: rows });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

module.exports = router;
