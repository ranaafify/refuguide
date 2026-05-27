const db = require('../../db');

function mapPayment(r) {
    if (!r) return null;
    return {
        payment_id: r.payment_id,
        booking_id: r.booking_id,
        user_id: r.user_id,
        payment_method: r.payment_method,
        card_type: r.card_type,
        cardholder_name: r.cardholder_name,
        card_number: r.card_number,
        expiry_date: r.expiry_date,
        amount: r.amount,
        payment_date: r.payment_date,
        payment_status: r.payment_status,
        created_at: r.created_at,
        updated_at: r.updated_at,
    };
}

const getAllPayments = async () => {
    const [rows] = await db.query('SELECT * FROM `payment` ORDER BY `payment_id` DESC');
    return rows.map(mapPayment);
};

const getPaymentById = async (id) => {
    const [rows] = await db.query('SELECT * FROM `payment` WHERE `payment_id` = ?', [id]);
    return rows.length ? mapPayment(rows[0]) : null;
};

const getPaymentsByBooking = async (bookingId) => {
    const [rows] = await db.query('SELECT * FROM `payment` WHERE `booking_id` = ? ORDER BY `payment_id` DESC', [bookingId]);
    return rows.map(mapPayment);
};

const getPaymentsByUserProfile = async (userId) => {
    const [rows] = await db.query('SELECT * FROM `payment` WHERE `user_id` = ? ORDER BY `payment_id` DESC', [userId]);
    return rows.map(mapPayment);
};

const getPaymentsByStatus = async (status) => {
    const [rows] = await db.query('SELECT * FROM `payment` WHERE `payment_status` = ?', [status]);
    return rows.map(mapPayment);
};

const getPaymentsByMethod = async (method) => {
    const [rows] = await db.query('SELECT * FROM `payment` WHERE `payment_method` = ?', [method]);
    return rows.map(mapPayment);
};

const getTotalAmountByUser = async (userId) => {
    const [rows] = await db.query(
        "SELECT SUM(CAST(`amount` AS DECIMAL(10,2))) AS total FROM `payment` WHERE `user_id` = ? AND `payment_status` = 'Completed'",
        [userId]
    );
    return rows[0]?.total || 0;
};

const createPayment = async (data) => {
    const [result] = await db.query(
        `INSERT INTO \`payment\` (\`booking_id\`, \`user_id\`, \`payment_method\`, \`card_type\`, \`cardholder_name\`, \`card_number\`, \`expiry_date\`, \`amount\`, \`payment_date\`, \`payment_status\`)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            data.booking_id || null,
            data.user_id || null,
            data.payment_method,
            data.card_type || null,
            data.cardholder_name || null,
            data.card_number ? String(data.card_number).slice(-4) : null,
            data.expiry_date || null,
            data.amount,
            data.payment_date ? new Date(data.payment_date) : new Date(),
            data.payment_status || 'Pending',
        ]
    );
    return getPaymentById(result.insertId);
};

const updatePayment = async (id, data) => {
    const fields = []; const values = [];
    if (data.payment_method  !== undefined) { fields.push('`payment_method` = ?');  values.push(data.payment_method); }
    if (data.payment_status  !== undefined) { fields.push('`payment_status` = ?');  values.push(data.payment_status); }
    if (data.amount          !== undefined) { fields.push('`amount` = ?');           values.push(data.amount); }
    if (data.card_type       !== undefined) { fields.push('`card_type` = ?');        values.push(data.card_type); }
    if (data.cardholder_name !== undefined) { fields.push('`cardholder_name` = ?');  values.push(data.cardholder_name); }
    if (fields.length === 0) return getPaymentById(id);
    values.push(id);
    await db.query(`UPDATE \`payment\` SET ${fields.join(', ')} WHERE \`payment_id\` = ?`, values);
    return getPaymentById(id);
};

const completePayment = async (id) => updatePayment(id, { payment_status: 'Completed' });
const failPayment     = async (id) => updatePayment(id, { payment_status: 'Failed' });
const refundPayment   = async (id) => updatePayment(id, { payment_status: 'Refunded' });
const cancelPayment   = async (id) => updatePayment(id, { payment_status: 'Cancelled' });

const deletePayment = async (id) => {
    const p = await getPaymentById(id);
    if (!p) return null;
    await db.query('DELETE FROM `payment` WHERE `payment_id` = ?', [id]);
    return p;
};

module.exports = {
    getAllPayments, getPaymentById, getPaymentsByBooking, getPaymentsByUserProfile,
    getPaymentsByStatus, getPaymentsByMethod, getTotalAmountByUser,
    createPayment, updatePayment, completePayment, failPayment, refundPayment,
    cancelPayment, deletePayment,
};
