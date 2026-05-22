const express = require('express');
const router = express.Router();
const notificationServices = require('./notification.services');

// ─── GET ALL NOTIFICATIONS ────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/notification
router.get('/', async (req, res) => {
    try {
        const notifications = await notificationServices.getAllNotifications();
        res.status(200).json({
            Status: 'OK',
            count: notifications.length,
            data: notifications
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET NOTIFICATION BY ID ───────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/notification/find?id=123
router.get('/find', async (req, res) => {
    try {
        const notification = await notificationServices.getNotificationById(req.query.id);
        if (!notification) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Notification not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: notification });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET NOTIFICATIONS BY USERPROFILE ────────────────────────────────────────
// URL: GET http://localhost:5000/api/notification/user?id=123
router.get('/user', async (req, res) => {
    try {
        const notifications = await notificationServices.getNotificationsByUserProfile(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: notifications.length,
            data: notifications
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET NOTIFICATIONS BY STATUS ─────────────────────────────────────────────
// URL: GET http://localhost:5000/api/notification/status?type=Unread
router.get('/status', async (req, res) => {
    try {
        const notifications = await notificationServices.getNotificationsByStatus(req.query.type);
        res.status(200).json({
            Status: 'OK',
            count: notifications.length,
            data: notifications
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET UNREAD NOTIFICATIONS BY USER ────────────────────────────────────────
// URL: GET http://localhost:5000/api/notification/unread?id=123
router.get('/unread', async (req, res) => {
    try {
        const notifications = await notificationServices.getUnreadByUserProfile(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: notifications.length,
            data: notifications
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── COUNT UNREAD NOTIFICATIONS ───────────────────────────────────────────────
// URL: GET http://localhost:5000/api/notification/count?id=123
router.get('/count', async (req, res) => {
    try {
        const count = await notificationServices.countUnreadByUserProfile(req.query.id);
        res.status(200).json({
            Status: 'OK',
            userprofile_id: req.query.id,
            unread_count: count
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE NEW NOTIFICATION ──────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/notification
router.post('/', async (req, res) => {
    try {
        const {
            message_body,
            title,
            notification_status,
            userprofile_id
        } = req.body;

        // Check required fields
        if (!message_body || !title || !userprofile_id) {
            return res.status(400).json({
                Status: 'Error',
                message: 'message_body, title and userprofile_id are required'
            });
        }

        const notification = await notificationServices.createNotification({
            message_body,
            title,
            notification_status: notification_status || 'Unread',
            userprofile_id
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Notification created successfully',
            data: notification
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── MARK AS READ ─────────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/notification/read/:id
router.put('/read/:id', async (req, res) => {
    try {
        const notification = await notificationServices.markAsRead(req.params.id);
        if (!notification) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Notification not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Notification marked as read',
            data: notification
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── MARK AS ARCHIVED ─────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/notification/archive/:id
router.put('/archive/:id', async (req, res) => {
    try {
        const notification = await notificationServices.markAsArchived(req.params.id);
        if (!notification) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Notification not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Notification archived',
            data: notification
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── MARK ALL AS READ ─────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/notification/readall?id=123
router.put('/readall', async (req, res) => {
    try {
        await notificationServices.markAllAsRead(req.query.id);
        res.status(200).json({
            Status: 'OK',
            message: 'All notifications marked as read'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE NOTIFICATION ──────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/notification/:id
router.put('/:id', async (req, res) => {
    try {
        const notification = await notificationServices.updateNotification(
            req.params.id,
            req.body
        );
        if (!notification) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Notification not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Notification updated successfully',
            data: notification
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE NOTIFICATION ──────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/notification?id=123
router.delete('/', async (req, res) => {
    try {
        const notification = await notificationServices.deleteNotification(req.query.id);
        if (!notification) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Notification not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Notification deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE ALL NOTIFICATIONS FOR USER ───────────────────────────────────────
// URL: DELETE http://localhost:5000/api/notification/all?id=123
router.delete('/all', async (req, res) => {
    try {
        await notificationServices.deleteAllByUserProfile(req.query.id);
        res.status(200).json({
            Status: 'OK',
            message: 'All notifications deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;