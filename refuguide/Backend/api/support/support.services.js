const db = require('../../db');

function mapSupport(r) {
    if (!r) return null;
    return { support_id: r.support_id, _id: r.support_id, user_id: r.user_id, subject: r.subject, description: r.description, submission_date: r.submission_date, status: r.status };
}

const getAllSupports = async () => {
    const [rows] = await db.query('SELECT * FROM `support` ORDER BY `submission_date` DESC');
    return rows.map(mapSupport);
};

const getSupportById = async (id) => {
    if (!id) return null;
    const [rows] = await db.query('SELECT * FROM `support` WHERE `support_id` = ?', [id]);
    return rows.length ? mapSupport(rows[0]) : null;
};

const getSupportsByUser = async (userId) => {
    const [rows] = await db.query('SELECT * FROM `support` WHERE `user_id` = ? ORDER BY `submission_date` DESC', [userId]);
    return rows.map(mapSupport);
};

const getSupportsByStatus = async (status) => {
    const [rows] = await db.query('SELECT * FROM `support` WHERE `status` = ? ORDER BY `submission_date` DESC', [status]);
    return rows.map(mapSupport);
};

const getSupportsBySubject = async (subject) => {
    const [rows] = await db.query('SELECT * FROM `support` WHERE `subject` LIKE ? ORDER BY `submission_date` DESC', [`%${subject}%`]);
    return rows.map(mapSupport);
};

const countByStatus = async () => {
    const [rows] = await db.query('SELECT `status`, COUNT(*) as count FROM `support` GROUP BY `status` ORDER BY `status`');
    return rows.map(r => ({ _id: r.status, count: r.count }));
};

const createSupport = async (data) => {
    const [result] = await db.query(
        'INSERT INTO `support` (`user_id`, `subject`, `description`, `submission_date`, `status`) VALUES (?, ?, ?, ?, ?)',
        [data.user_id || null, data.subject || '', data.description || '', data.submission_date ? new Date(data.submission_date) : new Date(), data.status || 'pending']
    );
    return getSupportById(result.insertId);
};

const updateSupport = async (id, data) => {
    const fields = [];
    const values = [];
    if (data.subject !== undefined) { fields.push('`subject` = ?'); values.push(data.subject); }
    if (data.description !== undefined) { fields.push('`description` = ?'); values.push(data.description); }
    if (data.status !== undefined) { fields.push('`status` = ?'); values.push(data.status); }
    if (fields.length === 0) return getSupportById(id);
    values.push(id);
    await db.query(`UPDATE \`support\` SET ${fields.join(', ')} WHERE \`support_id\` = ?`, values);
    return getSupportById(id);
};

const markInProgress = async (id) => updateSupport(id, { status: 'confirmed' });
const markResolved    = async (id) => updateSupport(id, { status: 'confirmed' });
const markClosed      = async (id) => updateSupport(id, { status: 'declined' });
const markCancelled   = async (id) => updateSupport(id, { status: 'declined' });

const deleteSupport = async (id) => {
    const support = await getSupportById(id);
    if (!support) return null;
    await db.query('DELETE FROM `support` WHERE `support_id` = ?', [id]);
    return support;
};

module.exports = { getAllSupports, getSupportById, getSupportsByUser, getSupportsByStatus, getSupportsBySubject, countByStatus, createSupport, updateSupport, markInProgress, markResolved, markClosed, markCancelled, deleteSupport };
