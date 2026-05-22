const Notification = require('./notification.model');

// Get all notifications
const getAllNotifications = async () => {
    return await Notification.find()
        .populate('userprofile_id', 'first_name last_name email')
        .sort({ createdAt: -1 });
};

// Get notification by ID
const getNotificationById = async (id) => {
    return await Notification.findById(id)
        .populate('userprofile_id', 'first_name last_name email');
};

// Get notifications by userprofile
const getNotificationsByUserProfile = async (userprofileId) => {
    return await Notification.find({ userprofile_id: userprofileId })
        .populate('userprofile_id', 'first_name last_name email')
        .sort({ createdAt: -1 });
};

// Get notifications by status
const getNotificationsByStatus = async (status) => {
    return await Notification.find({ notification_status: status })
        .populate('userprofile_id', 'first_name last_name email')
        .sort({ createdAt: -1 });
};

// Get unread notifications by userprofile
const getUnreadByUserProfile = async (userprofileId) => {
    return await Notification.find({
        userprofile_id: userprofileId,
        notification_status: 'Unread'
    })
        .populate('userprofile_id', 'first_name last_name email')
        .sort({ createdAt: -1 });
};

// Count unread notifications
const countUnreadByUserProfile = async (userprofileId) => {
    return await Notification.countDocuments({
        userprofile_id: userprofileId,
        notification_status: 'Unread'
    });
};

// Create new notification
const createNotification = async (data) => {
    const notification = new Notification(data);
    return await notification.save();
};

// Mark as read
const markAsRead = async (id) => {
    return await Notification.findByIdAndUpdate(
        id,
        { notification_status: 'Read' },
        { new: true }
    );
};

// Mark as archived
const markAsArchived = async (id) => {
    return await Notification.findByIdAndUpdate(
        id,
        { notification_status: 'Archived' },
        { new: true }
    );
};

// Mark ALL as read for a user
const markAllAsRead = async (userprofileId) => {
    return await Notification.updateMany(
        { userprofile_id: userprofileId, notification_status: 'Unread' },
        { notification_status: 'Read' }
    );
};

// Update notification
const updateNotification = async (id, data) => {
    return await Notification.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

// Delete notification
const deleteNotification = async (id) => {
    return await Notification.findByIdAndDelete(id);
};

// Delete all notifications for a user
const deleteAllByUserProfile = async (userprofileId) => {
    return await Notification.deleteMany({ userprofile_id: userprofileId });
};

module.exports = {
    getAllNotifications,
    getNotificationById,
    getNotificationsByUserProfile,
    getNotificationsByStatus,
    getUnreadByUserProfile,
    countUnreadByUserProfile,
    createNotification,
    markAsRead,
    markAsArchived,
    markAllAsRead,
    updateNotification,
    deleteNotification,
    deleteAllByUserProfile
};