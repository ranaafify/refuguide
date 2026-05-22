const express = require('express');
const router = express.Router();
const documentServices = require('./document.services');

// ─── GET ALL DOCUMENTS ────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/document
router.get('/', async (req, res) => {
    try {
        const documents = await documentServices.getAllDocuments();
        res.status(200).json({
            Status: 'OK',
            count: documents.length,
            data: documents
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET DOCUMENT BY ID ───────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/document/find?id=123
router.get('/find', async (req, res) => {
    try {
        const document = await documentServices.getDocumentById(req.query.id);
        if (!document) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Document not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: document });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET DOCUMENTS BY USERPROFILE ─────────────────────────────────────────────
// URL: GET http://localhost:5000/api/document/user?id=123
router.get('/user', async (req, res) => {
    try {
        const documents = await documentServices.getDocumentsByUserProfile(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: documents.length,
            data: documents
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET DOCUMENTS BY TYPE ────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/document/type?name=Passport
router.get('/type', async (req, res) => {
    try {
        const documents = await documentServices.getDocumentsByType(req.query.name);
        res.status(200).json({
            Status: 'OK',
            count: documents.length,
            data: documents
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET DOCUMENTS BY STATUS ──────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/document/status?type=Pending
router.get('/status', async (req, res) => {
    try {
        const documents = await documentServices.getDocumentsByStatus(req.query.type);
        res.status(200).json({
            Status: 'OK',
            count: documents.length,
            data: documents
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE NEW DOCUMENT ──────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/document
router.post('/', async (req, res) => {
    try {
        const {
            userprofile_id,
            document_type,
            file_path,
            Status,
            upload_at
        } = req.body;

        // Check required fields
        if (!userprofile_id || !document_type || !file_path) {
            return res.status(400).json({
                Status: 'Error',
                message: 'userprofile_id, document_type and file_path are required'
            });
        }

        const document = await documentServices.createDocument({
            userprofile_id,
            document_type,
            file_path,
            Status: Status || 'Pending',
            upload_at: upload_at || Date.now()
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Document uploaded successfully',
            data: document
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE DOCUMENT ──────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/document/:id
router.put('/:id', async (req, res) => {
    try {
        const document = await documentServices.updateDocument(
            req.params.id,
            req.body
        );
        if (!document) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Document not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Document updated successfully',
            data: document
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── APPROVE DOCUMENT ─────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/document/approve/:id
router.put('/approve/:id', async (req, res) => {
    try {
        const document = await documentServices.approveDocument(req.params.id);
        if (!document) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Document not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Document approved successfully',
            data: document
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── REJECT DOCUMENT ──────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/document/reject/:id
router.put('/reject/:id', async (req, res) => {
    try {
        const document = await documentServices.rejectDocument(req.params.id);
        if (!document) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Document not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Document rejected',
            data: document
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UNDER REVIEW DOCUMENT ────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/document/review/:id
router.put('/review/:id', async (req, res) => {
    try {
        const document = await documentServices.underReviewDocument(req.params.id);
        if (!document) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Document not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Document marked as under review',
            data: document
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE DOCUMENT ──────────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/document?id=123
router.delete('/', async (req, res) => {
    try {
        const document = await documentServices.deleteDocument(req.query.id);
        if (!document) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Document not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Document deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;