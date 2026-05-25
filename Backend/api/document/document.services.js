const db = require('../../db');

function mapDocument(r) {
    if (!r) return null;
    return { document_id: r.document_id, _id: r.document_id, profile_id: r.profile_id, document_type: r.document_type, file_path: r.file_path, Status: r.Status, upload_at: r.upload_at };
}

const getAllDocuments = async () => {
    const [rows] = await db.query('SELECT * FROM `document` ORDER BY `document_id` DESC');
    return rows.map(mapDocument);
};
const getDocumentById = async (id) => {
    if (!id) return null;
    const [rows] = await db.query('SELECT * FROM `document` WHERE `document_id` = ?', [id]);
    return rows.length ? mapDocument(rows[0]) : null;
};
const getDocumentsByUserProfile = async (profileId) => {
    const [rows] = await db.query('SELECT * FROM `document` WHERE `profile_id` = ?', [profileId]);
    return rows.map(mapDocument);
};
const getDocumentsByType = async (type) => {
    const [rows] = await db.query('SELECT * FROM `document` WHERE `document_type` = ?', [type]);
    return rows.map(mapDocument);
};
const getDocumentsByStatus = async (status) => {
    const [rows] = await db.query('SELECT * FROM `document` WHERE `Status` = ?', [status]);
    return rows.map(mapDocument);
};
const createDocument = async (data) => {
    const [result] = await db.query(
        'INSERT INTO `document` (`profile_id`, `document_type`, `file_path`, `Status`, `upload_at`) VALUES (?, ?, ?, ?, ?)',
        [data.profile_id || null, data.document_type, data.file_path, data.Status || 'Pending', data.upload_at ? new Date(data.upload_at) : new Date()]
    );
    return getDocumentById(result.insertId);
};
const updateDocument = async (id, data) => {
    const fields = []; const values = [];
    if (data.document_type !== undefined) { fields.push('`document_type` = ?'); values.push(data.document_type); }
    if (data.file_path !== undefined) { fields.push('`file_path` = ?'); values.push(data.file_path); }
    if (data.Status !== undefined) { fields.push('`Status` = ?'); values.push(data.Status); }
    if (fields.length === 0) return getDocumentById(id);
    values.push(id);
    await db.query(`UPDATE \`document\` SET ${fields.join(', ')} WHERE \`document_id\` = ?`, values);
    return getDocumentById(id);
};
const approveDocument      = async (id) => updateDocument(id, { Status: 'Approved' });
const rejectDocument       = async (id) => updateDocument(id, { Status: 'Rejected' });
const underReviewDocument  = async (id) => updateDocument(id, { Status: 'Pending' });
const deleteDocument = async (id) => {
    const doc = await getDocumentById(id);
    if (!doc) return null;
    await db.query('DELETE FROM `document` WHERE `document_id` = ?', [id]);
    return doc;
};

module.exports = { getAllDocuments, getDocumentById, getDocumentsByUserProfile, getDocumentsByType, getDocumentsByStatus, createDocument, updateDocument, approveDocument, rejectDocument, underReviewDocument, deleteDocument };
