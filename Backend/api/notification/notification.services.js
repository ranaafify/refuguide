const db = require('../../db');

function mapNotification(r) {
    if (!r) return null;
    return {
        notification_id: r.notification_id,
        user_id: r.user_id,
        message: r.message,
        is_read: r.is_read,
        created_at: r.created_at,
    };
}

const getAllNotifications = async () => {
    const [rows] = await db.query('SELECT * FROM `notification` ORDER BY `notification_id` DESC');
    return rows.map(mapNotification);
};

const getNotificationById = async (id) => {
    const [rows] = await db.query('SELECT * FROM `notification` WHERE `notification_id` = ?', [id]);
    return rows.length ? mapNotification(rows[0]) : null;
};

const getNotificationsByUserProfile = async (userId) => {
    const [rows] = await db.query('SELECT * FROM `notification` WHERE `user_id` = ? ORDER BY `notification_id` DESC', [userId]);
    return rows.map(mapNotification);
};

const getNotificationsByStatus = async (status) => {
    const isRead = (status === 'Read' || status === '1') ? 1 : 0;
    const [rows] = await db.query('SELECT * FROM `notification` WHERE `is_read` = ?', [isRead]);
    return rows.map(mapNotification);
};

const getUnreadByUserProfile = async (userId) => {
    const [rows] = await db.query('SELECT * FROM `notification` WHERE `user_id` = ? AND `is_read` = 0 ORDER BY `notification_id` DESC', [userId]);
    return rows.map(mapNotification);
};

const countUnreadByUserProfile = async (userId) => {
    const [rows] = await db.query('SELECT COUNT(*) AS count FROM `notification` WHERE `user_id` = ? AND `is_read` = 0', [userId]);
    return rows[0]?.count || 0;
};

const createNotification = async (data) => {
    const message = data.message || data.message_body || '';
    const [result] = await db.query(
        'INSERT INTO `notification` (`user_id`, `message`, `is_read`) VALUES (?, ?, ?)',
        [data.user_id || null, message, 0]
    );
    return getNotificationById(result.insertId);
};

const markAsRead = async (id) => {
    await db.query('UPDATE `notification` SET `is_read` = 1 WHERE `notification_id` = ?', [id]);
    return getNotificationById(id);
};

const markAsArchived = async (id) => markAsRead(id);

const markAllAsRead = async (userId) => {
    await db.query('UPDATE `notification` SET `is_read` = 1 WHERE `user_id` = ? AND `is_read` = 0', [userId]);
};

const updateNotification = async (id, data) => {
    const fields = []; const values = [];
    if (data.message    !== undefined) { fields.push('`message` = ?');  values.push(data.message); }
    if (data.is_read    !== undefined) { fields.push('`is_read` = ?');  values.push(data.is_read); }
    if (fields.length === 0) return getNotificationById(id);
    values.push(id);
    await db.query(`UPDATE \`notification\` SET ${fields.join(', ')} WHERE \`notification_id\` = ?`, values);
    return getNotificationById(id);
};

const deleteNotification = async (id) => {
    const n = await getNotificationById(id);
    if (!n) return null;
    await db.query('DELETE FROM `notification` WHERE `notification_id` = ?', [id]);
    return n;
};

const deleteAllByUserProfile = async (userId) => {
    await db.query('DELETE FROM `notification` WHERE `user_id` = ?', [userId]);
};

module.exports = {
    getAllNotifications, getNotificationById, getNotificationsByUserProfile,
    getNotificationsByStatus, getUnreadByUserProfile, countUnreadByUserProfile,
    createNotification, markAsRead, markAsArchived, markAllAsRead,
    updateNotification, deleteNotification, deleteAllByUserProfile,
};
