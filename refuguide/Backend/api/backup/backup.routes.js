const express = require('express');
const router = express.Router();
const backupServices = require('./backup.services');

// ─── GET ALL BACKUPS ──────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/backup
router.get('/', async (req, res) => {
    try {
        const backups = await backupServices.getAllBackups();
        res.status(200).json({
            Status: 'OK',
            count: backups.length,
            data: backups
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET BACKUP BY ID ─────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/backup/find?id=123
router.get('/find', async (req, res) => {
    try {
        const backup = await backupServices.getBackupById(req.query.id);
        if (!backup) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Backup not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: backup });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET BACKUPS BY DOCUMENT ──────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/backup/document?id=123
router.get('/document', async (req, res) => {
    try {
        const backups = await backupServices.getBackupsByDocument(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: backups.length,
            data: backups
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET BACKUPS BY STORAGE ───────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/backup/storage?type=CloudStorage
router.get('/storage', async (req, res) => {
    try {
        const backups = await backupServices.getBackupsByStorage(req.query.type);
        res.status(200).json({
            Status: 'OK',
            count: backups.length,
            data: backups
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET BACKUPS BY DATE RANGE ────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/backup/daterange?start=2026-01-01&end=2026-04-30
router.get('/daterange', async (req, res) => {
    try {
        const { start, end } = req.query;

        if (!start || !end) {
            return res.status(400).json({
                Status: 'Error',
                message: 'Please provide start and end dates'
            });
        }

        const backups = await backupServices.getBackupsByDateRange(start, end);
        res.status(200).json({
            Status: 'OK',
            count: backups.length,
            data: backups
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET LATEST BACKUP BY DOCUMENT ───────────────────────────────────────────
// URL: GET http://localhost:5000/api/backup/latest?id=123
router.get('/latest', async (req, res) => {
    try {
        const backup = await backupServices.getLatestBackupByDocument(req.query.id);
        if (!backup) {
            return res.status(404).json({
                Status: 'Error',
                message: 'No backup found for this document'
            });
        }
        res.status(200).json({ Status: 'OK', data: backup });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── COUNT BACKUPS BY STORAGE ─────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/backup/count
router.get('/count', async (req, res) => {
    try {
        const counts = await backupServices.countByStorage();
        res.status(200).json({
            Status: 'OK',
            data: counts
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE NEW BACKUP ────────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/backup
router.post('/', async (req, res) => {
    try {
        const {
            document_id,
            backup_date,
            backup_storage
        } = req.body;

        // Check required fields
        if (!document_id || !backup_storage) {
            return res.status(400).json({
                Status: 'Error',
                message: 'document_id and backup_storage are required'
            });
        }

        // Validate storage type
        const validStorage = [
            'LocalStorage',
            'CloudStorage',
            'GoogleDrive',
            'AmazonS3',
            'OneDrive',
            'Other'
        ];

        if (!validStorage.includes(backup_storage)) {
            return res.status(400).json({
                Status: 'Error',
                message: `backup_storage must be one of: ${validStorage.join(', ')}`
            });
        }

        const backup = await backupServices.createBackup({
            document_id,
            backup_date: backup_date || Date.now(),
            backup_storage
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Backup created successfully',
            data: backup
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE BACKUP ────────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/backup/:id
router.put('/:id', async (req, res) => {
    try {
        const backup = await backupServices.updateBackup(
            req.params.id,
            req.body
        );
        if (!backup) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Backup not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Backup updated successfully',
            data: backup
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE BACKUP ────────────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/backup?id=123
router.delete('/', async (req, res) => {
    try {
        const backup = await backupServices.deleteBackup(req.query.id);
        if (!backup) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Backup not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Backup deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE ALL BACKUPS BY DOCUMENT ──────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/backup/all?id=123
router.delete('/all', async (req, res) => {
    try {
        await backupServices.deleteAllByDocument(req.query.id);
        res.status(200).json({
            Status: 'OK',
            message: 'All backups deleted for this document'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;