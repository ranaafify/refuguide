const db = require('../../db');

const map = r => !r ? null : {
    slot_id:    r.slot_id,
    slot_date:  r.slot_date,
    slot_time:  r.slot_time,
    location:   r.location,
    booking_id: r.booking_id,
    is_active:  r.is_active,
    available:  r.booking_id === null,
    created_at: r.created_at,
};

const getAvailableSlots = async (date) => {
    const [rows] = await db.query(
        'SELECT * FROM `appointment_slot` WHERE `slot_date` = ? AND `booking_id` IS NULL AND `is_active` = 1 ORDER BY `slot_time` ASC',
        [date]
    );
    return rows.map(map);
};

const getAllSlotsByDate = async (date) => {
    const [rows] = await db.query(
        'SELECT * FROM `appointment_slot` WHERE `slot_date` = ? AND `is_active` = 1 ORDER BY `slot_time` ASC',
        [date]
    );
    return rows.map(map);
};

const getById = async (id) => {
    const [rows] = await db.query('SELECT * FROM `appointment_slot` WHERE `slot_id` = ?', [id]);
    return rows.length ? map(rows[0]) : null;
};

const createSlot = async (date, time, location) => {
    const [result] = await db.query(
        'INSERT INTO `appointment_slot` (`slot_date`, `slot_time`, `location`) VALUES (?, ?, ?)',
        [date, time, location || null]
    );
    return getById(result.insertId);
};

// Atomically marks slot taken — returns null if slot was already booked
const bookSlot = async (slotId, bookingId) => {
    const [result] = await db.query(
        'UPDATE `appointment_slot` SET `booking_id` = ? WHERE `slot_id` = ? AND `booking_id` IS NULL AND `is_active` = 1',
        [bookingId, slotId]
    );
    if (result.affectedRows === 0) return null;
    return getById(slotId);
};

const deleteSlot = async (slotId) => {
    await db.query('UPDATE `appointment_slot` SET `is_active` = 0 WHERE `slot_id` = ?', [slotId]);
    return { slot_id: slotId };
};

module.exports = { getAvailableSlots, getAllSlotsByDate, createSlot, bookSlot, deleteSlot };
