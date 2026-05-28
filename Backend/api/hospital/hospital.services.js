const db = require('../../db');

function map(r) {
    return {
        hospital_id: r.hospital_id,
        service_id: r.service_id,
        name: r.name,
        specialty: r.specialty,
        discount: r.discount,
        icon: r.icon,
        description: r.description,
        sort_order: r.sort_order,
        is_active: r.is_active,
        created_at: r.created_at,
        updated_at: r.updated_at,
    };
}

const getAll = async () => {
    const [rows] = await db.query('SELECT * FROM `hospital` WHERE `is_active` = 1 ORDER BY `sort_order` ASC');
    return rows.map(map);
};

const getById = async (id) => {
    const [rows] = await db.query('SELECT * FROM `hospital` WHERE `hospital_id` = ?', [id]);
    return rows.length ? map(rows[0]) : null;
};

const create = async (data) => {
    const { service_id, name, specialty, discount, icon, description, sort_order } = data;
    const [result] = await db.query(
        'INSERT INTO `hospital` (`service_id`, `name`, `specialty`, `discount`, `icon`, `description`, `sort_order`) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [service_id || null, name, specialty || null, discount || null, icon || null, description || null, sort_order || 0]
    );
    return getById(result.insertId);
};

const update = async (id, data) => {
    const fields = ['name', 'specialty', 'discount', 'icon', 'description', 'sort_order', 'is_active', 'service_id'];
    const sets = fields.filter(f => data[f] !== undefined).map(f => `\`${f}\` = ?`);
    const vals = fields.filter(f => data[f] !== undefined).map(f => data[f]);
    if (!sets.length) return getById(id);
    await db.query(`UPDATE \`hospital\` SET ${sets.join(', ')} WHERE \`hospital_id\` = ?`, [...vals, id]);
    return getById(id);
};

const remove = async (id) => {
    const hospital = await getById(id);
    if (!hospital) return null;
    await db.query('DELETE FROM `hospital` WHERE `hospital_id` = ?', [id]);
    return hospital;
};

module.exports = { getAll, getById, create, update, remove };
