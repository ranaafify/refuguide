const express = require('express');
const router = express.Router();
const appointmentServices = require('./appointment.services');

// ─── GET ALL APPOINTMENTS ─────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/appointment
router.get('/', async (req, res) => {
    try {
        const appointments = await appointmentServices.getAllAppointments();
        res.status(200).json({
            Status: 'OK',
            count: appointments.length,
            data: appointments
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET APPOINTMENT BY ID ────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/appointment/find?id=123
router.get('/find', async (req, res) => {
    try {
        const appointment = await appointmentServices.getAppointmentById(req.query.id);
        if (!appointment) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Appointment not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: appointment });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET APPOINTMENTS BY AGENCY ───────────────────────────────────────────────
// URL: GET http://localhost:5000/api/appointment/agency?id=123
router.get('/agency', async (req, res) => {
    try {
        const appointments = await appointmentServices.getAppointmentsByAgency(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: appointments.length,
            data: appointments
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET APPOINTMENTS BY BOOKING ──────────────────────────────────────────────
// URL: GET http://localhost:5000/api/appointment/booking?id=123
router.get('/booking', async (req, res) => {
    try {
        const appointments = await appointmentServices.getAppointmentsByBooking(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: appointments.length,
            data: appointments
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET APPOINTMENTS BY STATUS ───────────────────────────────────────────────
// URL: GET http://localhost:5000/api/appointment/status?type=Scheduled
router.get('/status', async (req, res) => {
    try {
        const appointments = await appointmentServices.getAppointmentsByStatus(req.query.type);
        res.status(200).json({
            Status: 'OK',
            count: appointments.length,
            data: appointments
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET APPOINTMENTS BY LOCATION ─────────────────────────────────────────────
// URL: GET http://localhost:5000/api/appointment/location?name=Cairo
router.get('/location', async (req, res) => {
    try {
        const appointments = await appointmentServices.getAppointmentsByLocation(req.query.name);
        res.status(200).json({
            Status: 'OK',
            count: appointments.length,
            data: appointments
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE NEW APPOINTMENT ───────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/appointment
router.post('/', async (req, res) => {
    try {
        const {
            agency_id,
            booking_id,
            ScheduledStartTime,
            ScheduledEndTime,
            location,
            Status
        } = req.body;

        // Check required fields
        if (!agency_id || !booking_id || !ScheduledStartTime || !ScheduledEndTime || !location) {
            return res.status(400).json({
                Status: 'Error',
                message: 'agency_id, booking_id, ScheduledStartTime, ScheduledEndTime and location are required'
            });
        }

        // Check end time is after start time
        if (new Date(ScheduledEndTime) <= new Date(ScheduledStartTime)) {
            return res.status(400).json({
                Status: 'Error',
                message: 'ScheduledEndTime must be after ScheduledStartTime'
            });
        }

        const appointment = await appointmentServices.createAppointment({
            agency_id,
            booking_id,
            ScheduledStartTime,
            ScheduledEndTime,
            location,
            Status: Status || 'Scheduled'
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Appointment created successfully',
            data: appointment
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE APPOINTMENT ───────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/appointment/:id
router.put('/:id', async (req, res) => {
    try {
        const appointment = await appointmentServices.updateAppointment(
            req.params.id,
            req.body
        );
        if (!appointment) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Appointment not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Appointment updated successfully',
            data: appointment
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CANCEL APPOINTMENT ───────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/appointment/cancel/:id
router.put('/cancel/:id', async (req, res) => {
    try {
        const appointment = await appointmentServices.cancelAppointment(req.params.id);
        if (!appointment) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Appointment not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Appointment cancelled successfully',
            data: appointment
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── COMPLETE APPOINTMENT ─────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/appointment/complete/:id
router.put('/complete/:id', async (req, res) => {
    try {
        const appointment = await appointmentServices.completeAppointment(req.params.id);
        if (!appointment) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Appointment not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Appointment completed successfully',
            data: appointment
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── NOSHOW APPOINTMENT ───────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/appointment/noshow/:id
router.put('/noshow/:id', async (req, res) => {
    try {
        const appointment = await appointmentServices.noShowAppointment(req.params.id);
        if (!appointment) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Appointment not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Appointment marked as NoShow',
            data: appointment
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE APPOINTMENT ───────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/appointment?id=123
router.delete('/', async (req, res) => {
    try {
        const appointment = await appointmentServices.deleteAppointment(req.query.id);
        if (!appointment) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Appointment not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Appointment deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;