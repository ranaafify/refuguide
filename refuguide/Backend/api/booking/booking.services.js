const db = require('../../db');

function mapBooking(r) {
    if (!r) return null;
    return { booking_id: r.booking_id, _id: r.booking_id, booking_date: r.booking_date, booking_status: r.booking_status, purpose: r.purpose, user_id: r.user_id, resource_center_id: r.resource_center_id, booked_at: r.booked_at };
}

const getAllBookings = async () => {
    const [rows] = await db.query('SELECT * FROM `booking` ORDER BY `booking_id` DESC');
    return rows.map(mapBooking);
};
const getBookingById = async (id) => {
    if (!id) return null;
    const [rows] = await db.query('SELECT * FROM `booking` WHERE `booking_id` = ?', [id]);
    return rows.length ? mapBooking(rows[0]) : null;
};
const getBookingsByUserProfile = async (userId) => {
    const [rows] = await db.query('SELECT * FROM `booking` WHERE `user_id` = ? ORDER BY `booking_id` DESC', [userId]);
    return rows.map(mapBooking);
};
const getBookingsByStatus = async (status) => {
    const [rows] = await db.query('SELECT * FROM `booking` WHERE `booking_status` = ?', [status]);
    return rows.map(mapBooking);
};
const getBookingsByResourceCenter = async (centerId) => {
    const [rows] = await db.query('SELECT * FROM `booking` WHERE `resource_center_id` = ?', [centerId]);
    return rows.map(mapBooking);
};
const getBookingsByDate = async (date) => {
    const [rows] = await db.query('SELECT * FROM `booking` WHERE `booking_date` = ?', [date]);
    return rows.map(mapBooking);
};
const createBooking = async (data) => {
    const [result] = await db.query(
        'INSERT INTO `booking` (`booking_date`, `booking_status`, `purpose`, `user_id`, `resource_center_id`, `booked_at`) VALUES (?, ?, ?, ?, ?, ?)',
        [data.booking_date, data.booking_status || 'Pending', data.purpose, data.user_id, data.resource_center_id, data.booked_at ? new Date(data.booked_at) : new Date()]
    );
    return getBookingById(result.insertId);
};
const updateBooking = async (id, data) => {
    const fields = []; const values = [];
    if (data.booking_status !== undefined) { fields.push('`booking_status` = ?'); values.push(data.booking_status); }
    if (data.purpose !== undefined) { fields.push('`purpose` = ?'); values.push(data.purpose); }
    if (data.booking_date !== undefined) { fields.push('`booking_date` = ?'); values.push(data.booking_date); }
    if (fields.length === 0) return getBookingById(id);
    values.push(id);
    await db.query(`UPDATE \`booking\` SET ${fields.join(', ')} WHERE \`booking_id\` = ?`, values);
    return getBookingById(id);
};
const cancelBooking   = async (id) => updateBooking(id, { booking_status: 'Cancelled' });
const confirmBooking  = async (id) => updateBooking(id, { booking_status: 'Confirmed' });
const completeBooking = async (id) => updateBooking(id, { booking_status: 'Completed' });
const deleteBooking   = async (id) => {
    const b = await getBookingById(id);
    if (!b) return null;
    await db.query('DELETE FROM `booking` WHERE `booking_id` = ?', [id]);
    return b;
};

module.exports = { getAllBookings, getBookingById, getBookingsByUserProfile, getBookingsByStatus, getBookingsByResourceCenter, getBookingsByDate, createBooking, updateBooking, cancelBooking, confirmBooking, completeBooking, deleteBooking };
