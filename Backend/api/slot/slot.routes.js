const express = require('express');
const router = express.Router();
const svc = require('./slot.services');

// GET available slots for a date (user)
// GET /api/slot?date=2024-01-15
router.get('/', async (req, res) => {
    try {
        const { date } = req.query;
        if (!date) return res.status(400).json({ Status: 'Error', message: 'date query param is required' });
        const data = await svc.getAvailableSlots(date);
        res.json({ Status: 'OK', count: data.length, data });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

// GET all slots for a date including booked (admin view)
// GET /api/slot/all?date=2024-01-15
router.get('/all', async (req, res) => {
    try {
        const { date } = req.query;
        if (!date) return res.status(400).json({ Status: 'Error', message: 'date query param is required' });
        const data = await svc.getAllSlotsByDate(date);
        res.json({ Status: 'OK', count: data.length, data });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

// POST create slot (admin)
// POST /api/slot  { slot_date, slot_time, location }
router.post('/', async (req, res) => {
    try {
        const { slot_date, slot_time, location } = req.body;
        if (!slot_date || !slot_time) return res.status(400).json({ Status: 'Error', message: 'slot_date and slot_time are required' });
        const data = await svc.createSlot(slot_date, slot_time, location);
        res.status(201).json({ Status: 'OK', message: 'Slot created', data });
    } catch (e) {
        if (e.code === 'ER_DUP_ENTRY') return res.status(400).json({ Status: 'Error', message: 'A slot for this date and time already exists' });
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

// PUT book a slot (user — called after booking is created)
// PUT /api/slot/book/:slotId  { booking_id }
router.put('/book/:slotId', async (req, res) => {
    try {
        const { booking_id } = req.body;
        if (!booking_id) return res.status(400).json({ Status: 'Error', message: 'booking_id is required' });
        const data = await svc.bookSlot(req.params.slotId, booking_id);
        if (!data) return res.status(409).json({ Status: 'Error', message: 'This slot is no longer available. Please pick another.' });
        res.json({ Status: 'OK', message: 'Slot booked', data });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

// DELETE slot (admin — soft delete)
// DELETE /api/slot?id=123
router.delete('/', async (req, res) => {
    try {
        if (!req.query.id) return res.status(400).json({ Status: 'Error', message: 'id is required' });
        await svc.deleteSlot(req.query.id);
        res.json({ Status: 'OK', message: 'Slot removed' });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

module.exports = router;
