const db = require('../../db');

function mapRequest(r) {
    if (!r) return null;
    return {
        request_id: r.request_id,
        user_id: r.user_id,
        employee_user_id: r.employee_user_id,
        full_name: r.full_name,
        phone_number: r.phone_number,
        language_needed: r.language_needed,
        appointment_date: r.appointment_date,
        appointment_location: r.appointment_location,
        notes: r.notes,
        status: r.status,
        payment_method: r.payment_method,
        card_type: r.card_type,
        created_at: r.created_at,
    };
}

const getEmployees = async () => {
    let rows;
    [rows] = await db.query(`
        SELECT u.user_id, u.email,
               COALESCE(e.\`f-name\`, up.first_name, '') AS first_name,
               COALESCE(e.\`l-name\`, up.last_name, '')  AS last_name,
               up.ProfilePicture                          AS profile_picture,
               COALESCE(e.language, up.specialty_language) AS language
        FROM \`user\` u
        LEFT JOIN \`employee\`    e  ON u.user_id = e.user_id
        LEFT JOIN \`userprofile\` up ON u.user_id = up.user_id
        WHERE LOWER(u.RoleType) = 'employee'
        ORDER BY COALESCE(e.\`f-name\`, up.first_name, u.email) ASC
    `);
    return rows.map(r => ({
        user_id: r.user_id,
        email: r.email || '',
        first_name: r.first_name || '',
        last_name: r.last_name || '',
        profile_picture: r.profile_picture || null,
        language: r.language || null,
    }));
};

const getAllRequests = async () => {
    const [rows] = await db.query('SELECT * FROM `translator_request` ORDER BY `request_id` DESC');
    return rows.map(mapRequest);
};

const getRequestById = async (id) => {
    const [rows] = await db.query('SELECT * FROM `translator_request` WHERE `request_id` = ?', [id]);
    return rows.length ? mapRequest(rows[0]) : null;
};

const getRequestsByUser = async (userId) => {
    const [rows] = await db.query('SELECT * FROM `translator_request` WHERE `user_id` = ? ORDER BY `request_id` DESC', [userId]);
    return rows.map(mapRequest);
};

const getRequestsByEmployee = async (employeeId) => {
    const [rows] = await db.query('SELECT * FROM `translator_request` WHERE `employee_user_id` = ? ORDER BY `request_id` DESC', [employeeId]);
    return rows.map(mapRequest);
};

const createRequest = async (data) => {
    const [result] = await db.query(
        'INSERT INTO `translator_request` (`user_id`, `employee_user_id`, `full_name`, `phone_number`, `language_needed`, `appointment_date`, `appointment_location`, `notes`, `status`, `payment_method`, `card_type`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [data.user_id || null, data.employee_user_id || null, data.full_name, data.phone_number || null, data.language_needed, data.appointment_date, data.appointment_location, data.notes || null, 'Pending', data.payment_method || null, data.card_type || null]
    );
    return getRequestById(result.insertId);
};

const updateRequest = async (id, data) => {
    const fields = []; const values = [];
    if (data.status !== undefined)               { fields.push('`status` = ?');               values.push(data.status); }
    if (data.notes !== undefined)                { fields.push('`notes` = ?');                values.push(data.notes); }
    if (data.appointment_date !== undefined)     { fields.push('`appointment_date` = ?');     values.push(data.appointment_date); }
    if (data.appointment_location !== undefined) { fields.push('`appointment_location` = ?'); values.push(data.appointment_location); }
    if (fields.length === 0) return getRequestById(id);
    values.push(id);
    await db.query(`UPDATE \`translator_request\` SET ${fields.join(', ')} WHERE \`request_id\` = ?`, values);
    return getRequestById(id);
};

const deleteRequest = async (id) => {
    const r = await getRequestById(id);
    if (!r) return null;
    await db.query('DELETE FROM `translator_request` WHERE `request_id` = ?', [id]);
    return r;
};

module.exports = { getEmployees, getAllRequests, getRequestById, getRequestsByUser, getRequestsByEmployee, createRequest, updateRequest, deleteRequest };
