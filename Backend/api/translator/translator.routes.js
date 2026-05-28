const express = require('express');
const router = express.Router();
const svc = require('./translator.services');
const notifSvc = require('../notification/notification.services');

async function notifyTranslatorStatus(req) {
    console.log('[notify translator] user_id:', req?.user_id, 'status:', req?.status);
    if (!req?.user_id) { console.log('[notify translator] skipped — no user_id'); return; }
    const status = (req.status || '').toLowerCase();
    let message = '';
    if (status === 'confirmed') message = `🌐 Your language specialist request has been accepted. A specialist will assist you at your appointment.`;
    else if (status === 'cancelled') message = `❌ Your language specialist request has been cancelled.`;
    else if (status === 'completed') message = `✅ Your language specialist session has been completed.`;
    if (message) {
        const n = await notifSvc.createNotification({ user_id: req.user_id, message });
        console.log('[notify translator] created notification id:', n?.notification_id);
    }
}

// GET employees (users with RoleType='employee' + their profile)
router.get('/employees', async (req, res) => {
    try {
        const data = await svc.getEmployees();
        res.status(200).json({ Status: 'OK', count: data.length, data });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

// GET all
router.get('/', async (req, res) => {
    try {
        const data = await svc.getAllRequests();
        res.status(200).json({ Status: 'OK', count: data.length, data });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

// GET by user
router.get('/user', async (req, res) => {
    try {
        const data = await svc.getRequestsByUser(req.query.id);
        res.status(200).json({ Status: 'OK', count: data.length, data });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

// GET by employee
router.get('/employee', async (req, res) => {
    try {
        const data = await svc.getRequestsByEmployee(req.query.id);
        res.status(200).json({ Status: 'OK', count: data.length, data });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

// GET by id
router.get('/find', async (req, res) => {
    try {
        const data = await svc.getRequestById(req.query.id);
        if (!data) return res.status(404).json({ Status: 'Error', message: 'Request not found' });
        res.status(200).json({ Status: 'OK', data });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

// POST create
router.post('/', async (req, res) => {
    try {
        console.log('[translator POST] body:', JSON.stringify(req.body));
        const { full_name, language_needed, appointment_date, appointment_location } = req.body;
        if (!full_name || !language_needed || !appointment_date || !appointment_location) {
            return res.status(400).json({ Status: 'Error', message: 'full_name, language_needed, appointment_date and appointment_location are required' });
        }
        const data = await svc.createRequest(req.body);
        res.status(201).json({ Status: 'OK', message: 'Request submitted successfully', data });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

// PUT update
router.put('/:id', async (req, res) => {
    try {
        const data = await svc.updateRequest(req.params.id, req.body);
        if (!data) return res.status(404).json({ Status: 'Error', message: 'Request not found' });
        if (req.body.status) await notifyTranslatorStatus(data);
        res.status(200).json({ Status: 'OK', message: 'Request updated', data });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

// DELETE
router.delete('/', async (req, res) => {
    try {
        const data = await svc.deleteRequest(req.query.id);
        if (!data) return res.status(404).json({ Status: 'Error', message: 'Request not found' });
        res.status(200).json({ Status: 'OK', message: 'Request deleted' });
    } catch (e) { res.status(500).json({ Status: 'Error', message: e.message }); }
});

module.exports = router;
