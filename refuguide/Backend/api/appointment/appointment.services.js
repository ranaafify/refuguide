const db = require('../../db');

function mapAppointment(r) {
    if (!r) return null;
    return { appointment_id: r.appointment_id, _id: r.appointment_id, agency_id: r.agency_id, booking_id: r.booking_id, ScheduledStartTime: r.ScheduledStartTime, ScheduledEndTime: r.ScheduledEndTime, location: r.location, Status: r.Status };
}

const getAllAppointments = async () => {
    const [rows] = await db.query('SELECT * FROM `appointment` ORDER BY `appointment_id` DESC');
    return rows.map(mapAppointment);
};
const getAppointmentById = async (id) => {
    if (!id) return null;
    const [rows] = await db.query('SELECT * FROM `appointment` WHERE `appointment_id` = ?', [id]);
    return rows.length ? mapAppointment(rows[0]) : null;
};
const getAppointmentsByAgency = async (agencyId) => {
    const [rows] = await db.query('SELECT * FROM `appointment` WHERE `agency_id` = ?', [agencyId]);
    return rows.map(mapAppointment);
};
const getAppointmentsByBooking = async (bookingId) => {
    const [rows] = await db.query('SELECT * FROM `appointment` WHERE `booking_id` = ?', [bookingId]);
    return rows.map(mapAppointment);
};
const getAppointmentsByStatus = async (status) => {
    const [rows] = await db.query('SELECT * FROM `appointment` WHERE `Status` = ?', [status]);
    return rows.map(mapAppointment);
};
const getAppointmentsByLocation = async (location) => {
    const [rows] = await db.query('SELECT * FROM `appointment` WHERE `location` LIKE ?', [`%${location}%`]);
    return rows.map(mapAppointment);
};
const createAppointment = async (data) => {
    const [result] = await db.query(
        'INSERT INTO `appointment` (`agency_id`, `booking_id`, `ScheduledStartTime`, `ScheduledEndTime`, `location`, `Status`) VALUES (?, ?, ?, ?, ?, ?)',
        [data.agency_id, data.booking_id, data.ScheduledStartTime, data.ScheduledEndTime, data.location, data.Status || 'Pending']
    );
    return getAppointmentById(result.insertId);
};
const updateAppointment = async (id, data) => {
    const fields = []; const values = [];
    if (data.Status !== undefined) { fields.push('`Status` = ?'); values.push(data.Status); }
    if (data.location !== undefined) { fields.push('`location` = ?'); values.push(data.location); }
    if (data.ScheduledStartTime !== undefined) { fields.push('`ScheduledStartTime` = ?'); values.push(data.ScheduledStartTime); }
    if (data.ScheduledEndTime !== undefined) { fields.push('`ScheduledEndTime` = ?'); values.push(data.ScheduledEndTime); }
    if (fields.length === 0) return getAppointmentById(id);
    values.push(id);
    await db.query(`UPDATE \`appointment\` SET ${fields.join(', ')} WHERE \`appointment_id\` = ?`, values);
    return getAppointmentById(id);
};
const cancelAppointment  = async (id) => updateAppointment(id, { Status: 'No-Show' });
const completeAppointment = async (id) => updateAppointment(id, { Status: 'Completed' });
const noShowAppointment   = async (id) => updateAppointment(id, { Status: 'No-Show' });
const deleteAppointment   = async (id) => {
    const appt = await getAppointmentById(id);
    if (!appt) return null;
    await db.query('DELETE FROM `appointment` WHERE `appointment_id` = ?', [id]);
    return appt;
};

module.exports = { getAllAppointments, getAppointmentById, getAppointmentsByAgency, getAppointmentsByBooking, getAppointmentsByStatus, getAppointmentsByLocation, createAppointment, updateAppointment, cancelAppointment, completeAppointment, noShowAppointment, deleteAppointment };
