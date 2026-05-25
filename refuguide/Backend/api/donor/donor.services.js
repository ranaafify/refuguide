const db = require('../../db');

function mapDonor(r) {
    if (!r) return null;
    return { donor_id: r.donor_id, _id: r.donor_id, user_id: r.user_id, donor_name: r.donor_name, cardholder_name: r.cardholder_name, card_number: r.card_number, exp_date: r.exp_date, CVV: r.CVV, status: r.status, amount: r.amount, cause: r.cause };
}

const getAllDonors = async () => {
    const [rows] = await db.query('SELECT * FROM `donor` ORDER BY `donor_id` DESC');
    return rows.map(mapDonor);
};

const getDonorById = async (id) => {
    if (!id) return null;
    const [rows] = await db.query('SELECT * FROM `donor` WHERE `donor_id` = ?', [id]);
    return rows.length ? mapDonor(rows[0]) : null;
};

const getDonorsByUser = async (userId) => {
    const [rows] = await db.query('SELECT * FROM `donor` WHERE `user_id` = ? ORDER BY `donor_id` DESC', [userId]);
    return rows.map(mapDonor);
};

const getDonorsByStatus = async (status) => {
    const [rows] = await db.query('SELECT * FROM `donor` WHERE `status` = ? ORDER BY `donor_id` DESC', [status]);
    return rows.map(mapDonor);
};

const createDonor = async (data) => {
    const [result] = await db.query(
        'INSERT INTO `donor` (`user_id`, `donor_name`, `cardholder_name`, `card_number`, `exp_date`, `CVV`, `status`, `amount`, `cause`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [data.user_id || null, data.donor_name || '', data.cardholder_name || '', data.card_number || '', data.exp_date || '', data.CVV || '', data.status || 'pending', data.amount || null, data.cause || null]
    );
    return getDonorById(result.insertId);
};

const updateDonor = async (id, data) => {
    const fields = [];
    const values = [];
    if (data.donor_name !== undefined) { fields.push('`donor_name` = ?'); values.push(data.donor_name); }
    if (data.status !== undefined) { fields.push('`status` = ?'); values.push(data.status); }
    if (fields.length === 0) return getDonorById(id);
    values.push(id);
    await db.query(`UPDATE \`donor\` SET ${fields.join(', ')} WHERE \`donor_id\` = ?`, values);
    return getDonorById(id);
};

const deleteDonor = async (id) => {
    const donor = await getDonorById(id);
    if (!donor) return null;
    await db.query('DELETE FROM `donor` WHERE `donor_id` = ?', [id]);
    return donor;
};

module.exports = { getAllDonors, getDonorById, getDonorsByUser, getDonorsByStatus, createDonor, updateDonor, deleteDonor };
