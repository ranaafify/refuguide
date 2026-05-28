const db = require('../../db');

function map(r) {
    return {
        institution_id: r.institution_id,
        service_id: r.service_id,
        type: r.type,
        name: r.name,
        tag: r.tag,
        tag_color: r.tag_color,
        icon: r.icon,
        description: r.description,
        location: r.location,
        phone: r.phone,
        website: r.website,
        hours: r.hours,
        fees: r.fees,
        sort_order: r.sort_order,
        is_active: r.is_active,
        created_at: r.created_at,
        updated_at: r.updated_at,
    };
}

const getAll = async () => {
    const [rows] = await db.query('SELECT * FROM `education_institution` WHERE `is_active` = 1 ORDER BY `type` ASC, `sort_order` ASC');
    return rows.map(map);
};

const getByType = async (type) => {
    const [rows] = await db.query('SELECT * FROM `education_institution` WHERE `is_active` = 1 AND `type` = ? ORDER BY `sort_order` ASC', [type]);
    return rows.map(map);
};

const getById = async (id) => {
    const [rows] = await db.query('SELECT * FROM `education_institution` WHERE `institution_id` = ?', [id]);
    return rows.length ? map(rows[0]) : null;
};

const create = async (data) => {
    const { service_id, type, name, tag, tag_color, icon, description, location, phone, website, hours, fees, sort_order } = data;
    if (!type || !name) throw new Error('type and name are required');
    const [result] = await db.query(
        'INSERT INTO `education_institution` (`service_id`, `type`, `name`, `tag`, `tag_color`, `icon`, `description`, `location`, `phone`, `website`, `hours`, `fees`, `sort_order`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [service_id || null, type, name, tag || null, tag_color || null, icon || null, description || null, location || null, phone || null, website || null, hours || null, fees || null, sort_order || 0]
    );
    return getById(result.insertId);
};

const update = async (id, data) => {
    const fields = ['type', 'name', 'tag', 'tag_color', 'icon', 'description', 'location', 'phone', 'website', 'hours', 'fees', 'sort_order', 'is_active', 'service_id'];
    const sets = fields.filter(f => data[f] !== undefined).map(f => `\`${f}\` = ?`);
    const vals = fields.filter(f => data[f] !== undefined).map(f => data[f]);
    if (!sets.length) return getById(id);
    await db.query(`UPDATE \`education_institution\` SET ${sets.join(', ')} WHERE \`institution_id\` = ?`, [...vals, id]);
    return getById(id);
};

const remove = async (id) => {
    const item = await getById(id);
    if (!item) return null;
    await db.query('DELETE FROM `education_institution` WHERE `institution_id` = ?', [id]);
    return item;
};

module.exports = { getAll, getByType, getById, create, update, remove };
