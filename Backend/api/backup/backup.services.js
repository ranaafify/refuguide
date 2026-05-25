const db = require('../../db');

function mapBackup(r) {
    if (!r) return null;
    return { backup_id: r.backup_id, _id: r.backup_id, document_id: r.document_id, backup_date: r.backup_date, backup_storage: r.backup_storage };
}

const getAllBackups = async () => {
    const [rows] = await db.query('SELECT * FROM `backup` ORDER BY `backup_date` DESC');
    return rows.map(mapBackup);
};
const getBackupById = async (id) => {
    if (!id) return null;
    const [rows] = await db.query('SELECT * FROM `backup` WHERE `backup_id` = ?', [id]);
    return rows.length ? mapBackup(rows[0]) : null;
};
const getBackupsByDocument = async (docId) => {
    const [rows] = await db.query('SELECT * FROM `backup` WHERE `document_id` = ? ORDER BY `backup_date` DESC', [docId]);
    return rows.map(mapBackup);
};
const getBackupsByStorage = async (storage) => {
    const [rows] = await db.query('SELECT * FROM `backup` WHERE `backup_storage` = ?', [storage]);
    return rows.map(mapBackup);
};
const getBackupsByDateRange = async (startDate, endDate) => {
    const [rows] = await db.query('SELECT * FROM `backup` WHERE `backup_date` BETWEEN ? AND ?', [startDate, endDate]);
    return rows.map(mapBackup);
};
const getLatestBackupByDocument = async (docId) => {
    const [rows] = await db.query('SELECT * FROM `backup` WHERE `document_id` = ? ORDER BY `backup_date` DESC LIMIT 1', [docId]);
    return rows.length ? mapBackup(rows[0]) : null;
};
const countByStorage = async () => {
    const [rows] = await db.query('SELECT `backup_storage`, COUNT(*) as count FROM `backup` GROUP BY `backup_storage` ORDER BY count DESC');
    return rows.map(r => ({ _id: r.backup_storage, count: r.count }));
};
const createBackup = async (data) => {
    const [result] = await db.query(
        'INSERT INTO `backup` (`document_id`, `backup_date`, `backup_storage`) VALUES (?, ?, ?)',
        [data.document_id, data.backup_date || new Date(), data.backup_storage || '']
    );
    return getBackupById(result.insertId);
};
const updateBackup = async (id, data) => {
    const fields = []; const values = [];
    if (data.backup_date !== undefined) { fields.push('`backup_date` = ?'); values.push(data.backup_date); }
    if (data.backup_storage !== undefined) { fields.push('`backup_storage` = ?'); values.push(data.backup_storage); }
    if (fields.length === 0) return getBackupById(id);
    values.push(id);
    await db.query(`UPDATE \`backup\` SET ${fields.join(', ')} WHERE \`backup_id\` = ?`, values);
    return getBackupById(id);
};
const deleteBackup = async (id) => {
    const b = await getBackupById(id);
    if (!b) return null;
    await db.query('DELETE FROM `backup` WHERE `backup_id` = ?', [id]);
    return b;
};
const deleteAllByDocument = async (docId) => {
    await db.query('DELETE FROM `backup` WHERE `document_id` = ?', [docId]);
};

module.exports = { getAllBackups, getBackupById, getBackupsByDocument, getBackupsByStorage, getBackupsByDateRange, getLatestBackupByDocument, countByStorage, createBackup, updateBackup, deleteBackup, deleteAllByDocument };
