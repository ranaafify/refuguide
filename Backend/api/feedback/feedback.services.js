const db = require('../../db');

function mapFeedback(r) {
    if (!r) return null;
    return { feedback_id: r.feedback_id, _id: r.feedback_id, user_id: r.user_id, rating: r.rating, comments: r.comments, createdAt: r.created_at };
}

const getAllFeedBacks = async () => {
    const [rows] = await db.query('SELECT * FROM `feedback` ORDER BY `created_at` DESC');
    return rows.map(mapFeedback);
};
const getFeedBackById = async (id) => {
    if (!id) return null;
    const [rows] = await db.query('SELECT * FROM `feedback` WHERE `feedback_id` = ?', [id]);
    return rows.length ? mapFeedback(rows[0]) : null;
};
const getFeedBacksByUserProfile = async (userId) => {
    const [rows] = await db.query('SELECT * FROM `feedback` WHERE `user_id` = ? ORDER BY `created_at` DESC', [userId]);
    return rows.map(mapFeedback);
};
const getFeedBacksByRating = async (rating) => {
    const [rows] = await db.query('SELECT * FROM `feedback` WHERE `rating` = ?', [rating]);
    return rows.map(mapFeedback);
};
const getAverageRating = async () => {
    const [rows] = await db.query('SELECT AVG(`rating`) as avg, COUNT(*) as total FROM `feedback`');
    return { averageRating: rows[0].avg || 0, totalFeedbacks: rows[0].total || 0 };
};
const getRatingBreakdown = async () => {
    const [rows] = await db.query('SELECT `rating`, COUNT(*) as count FROM `feedback` GROUP BY `rating` ORDER BY `rating` DESC');
    return rows.map(r => ({ _id: r.rating, count: r.count }));
};
const createFeedBack = async (data) => {
    const [result] = await db.query(
        'INSERT INTO `feedback` (`user_id`, `rating`, `comments`, `created_at`) VALUES (?, ?, ?, ?)',
        [data.user_id || null, data.rating, data.comments, new Date()]
    );
    return getFeedBackById(result.insertId);
};
const updateFeedBack = async (id, data) => {
    const fields = []; const values = [];
    if (data.rating !== undefined) { fields.push('`rating` = ?'); values.push(data.rating); }
    if (data.comments !== undefined) { fields.push('`comments` = ?'); values.push(data.comments); }
    if (fields.length === 0) return getFeedBackById(id);
    values.push(id);
    await db.query(`UPDATE \`feedback\` SET ${fields.join(', ')} WHERE \`feedback_id\` = ?`, values);
    return getFeedBackById(id);
};
const deleteFeedBack = async (id) => {
    const fb = await getFeedBackById(id);
    if (!fb) return null;
    await db.query('DELETE FROM `feedback` WHERE `feedback_id` = ?', [id]);
    return fb;
};
const deleteAllByUserProfile = async (userId) => {
    await db.query('DELETE FROM `feedback` WHERE `user_id` = ?', [userId]);
};

module.exports = { getAllFeedBacks, getFeedBackById, getFeedBacksByUserProfile, getFeedBacksByRating, getAverageRating, getRatingBreakdown, createFeedBack, updateFeedBack, deleteFeedBack, deleteAllByUserProfile };
