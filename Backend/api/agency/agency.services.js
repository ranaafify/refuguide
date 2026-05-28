const db = require('../../db');

function tryParse(str, fallback) {
    try { return str ? JSON.parse(str) : fallback; } catch { return fallback; }
}

function mapAgency(r) {
    if (!r) return null;
    return {
        agency_id:     r.agency_id,
        _id:           r.agency_id,
        agency_name:   r.agency_name,
        agency_type:   r.agency_type,
        agency_address: r.agency_address,
        agency_email:  r.agency_email,
        agency_ph_num: r.agency_ph_num,
        subtitle:      r.subtitle  || null,
        phones:        tryParse(r.phones_json, []),
        emails:        tryParse(r.emails_json, []),
        hours:         tryParse(r.hours_json,  []),
        sort_order:    r.sort_order || 0,
        is_active:     r.is_active,
    };
}

const getAllAgencies = async () => {
    const [rows] = await db.query('SELECT * FROM `agency` WHERE `is_active` = 1 ORDER BY `sort_order` ASC');
    return rows.map(mapAgency);
};
const getAgencyById = async (id) => {
    if (!id) return null;
    const [rows] = await db.query('SELECT * FROM `agency` WHERE `agency_id` = ?', [id]);
    return rows.length ? mapAgency(rows[0]) : null;
};
const getAgencyByName = async (name) => {
    const [rows] = await db.query('SELECT * FROM `agency` WHERE `agency_name` LIKE ?', [`%${name}%`]);
    return rows.length ? mapAgency(rows[0]) : null;
};
const getAgencyByEmail = async (email) => {
    const [rows] = await db.query('SELECT * FROM `agency` WHERE LOWER(`agency_email`) = ?', [email.toLowerCase()]);
    return rows.length ? mapAgency(rows[0]) : null;
};
const getAgenciesByType = async (type) => {
    const [rows] = await db.query('SELECT * FROM `agency` WHERE `agency_type` = ?', [type]);
    return rows.map(mapAgency);
};
const getAgenciesByAddress = async (address) => {
    const [rows] = await db.query('SELECT * FROM `agency` WHERE `agency_address` LIKE ?', [`%${address}%`]);
    return rows.map(mapAgency);
};
const createAgency = async (data) => {
    const [result] = await db.query(
        'INSERT INTO `agency` (`agency_name`, `agency_type`, `agency_address`, `agency_email`, `agency_ph_num`) VALUES (?, ?, ?, ?, ?)',
        [data.agency_name, data.agency_type, data.agency_address, data.agency_email, data.agency_ph_num]
    );
    return getAgencyById(result.insertId);
};
const updateAgency = async (id, data) => {
    const fields = []; const values = [];
    if (data.agency_name !== undefined) { fields.push('`agency_name` = ?'); values.push(data.agency_name); }
    if (data.agency_type !== undefined) { fields.push('`agency_type` = ?'); values.push(data.agency_type); }
    if (data.agency_address !== undefined) { fields.push('`agency_address` = ?'); values.push(data.agency_address); }
    if (data.agency_email !== undefined) { fields.push('`agency_email` = ?'); values.push(data.agency_email); }
    if (data.agency_ph_num !== undefined) { fields.push('`agency_ph_num` = ?'); values.push(data.agency_ph_num); }
    if (fields.length === 0) return getAgencyById(id);
    values.push(id);
    await db.query(`UPDATE \`agency\` SET ${fields.join(', ')} WHERE \`agency_id\` = ?`, values);
    return getAgencyById(id);
};
const deleteAgency = async (id) => {
    const agency = await getAgencyById(id);
    if (!agency) return null;
    await db.query('DELETE FROM `agency` WHERE `agency_id` = ?', [id]);
    return agency;
};

module.exports = { getAllAgencies, getAgencyById, getAgencyByName, getAgencyByEmail, getAgenciesByType, getAgenciesByAddress, createAgency, updateAgency, deleteAgency };
